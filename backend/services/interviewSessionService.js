const crypto = require('crypto');
const { Interview, AssessmentSession } = require('../database/db');
const aiService = require('./aiService');
const { CURATED_INTERVIEW_BANK } = require('../data/curatedInterviewBank');
const { getUserQuestionHistory, recordPresentedQuestions } = require('./questionHistoryService');
const {
  INTERVIEW_DOMAINS,
  INTERVIEW_QUESTION_LIMIT,
  normalizeText,
  normalizeUnicode,
  isPlaceholderVariant,
  isParaphrasedDuplicate,
  computeQuestionFingerprint,
  resolveCanonicalTopic,
  shuffleArray
} = require('../utils/questionUtils');

const sessionLocks = new Map();

function sanitizeSessionForClient(session) {
  if (!session) return null;
  const questions = (session.questions || []).map((q, idx) => ({
    questionNumber: q.questionNumber || idx + 1,
    questionId: q.questionId,
    topic: q.topic || session.subjectOrDomain,
    question: q.question,
    competency: q.competency || session.subjectOrDomain,
    difficulty: q.difficulty || 'Intermediate',
    answer: q.answer || '',
    evaluation: q.evaluation || null
  }));
  return {
    sessionId: session.sessionId,
    topic: session.subjectOrDomain,
    questions,
    currentIndex: Math.min(
      Math.max(0, Number(session.currentIndex) || 0),
      Math.max(0, questions.length - 1)
    ),
    status: session.status,
    startedAt: session.startedAt
  };
}

/**
 * Generates, validates, deduplicates, and atomically persists a 10-question
 * mock interview session for `userId` and `topic` (Assessment Domain).
 */
async function startInterviewSession(userId, rawTopic) {
  const uid = String(userId);
  const canonicalTopic = resolveCanonicalTopic(rawTopic, INTERVIEW_DOMAINS);
  if (!canonicalTopic) {
    const err = new Error('Please select a valid Assessment Domain.');
    err.status = 400;
    throw err;
  }

  const lockKey = `interview:${uid}`;
  if (sessionLocks.get(lockKey)) {
    const err = new Error('Interview initialization is already in progress. Please wait a moment.');
    err.status = 409;
    throw err;
  }
  sessionLocks.set(lockKey, true);

  try {
    // 1. Load persistent Level-2 question history for this user & domain
    const historyItems = await getUserQuestionHistory(uid, 'interview', canonicalTopic);
    const avoidTexts = historyItems.map((h) => h.question).filter(Boolean);
    const historyIds = new Set(historyItems.map((h) => h.questionId).filter(Boolean));

    const collected = [];
    let aiErrorType = null;

    // 2. Generate validated batch via AI (with bounded recovery inside aiService)
    const batchResult = await aiService.generateInterviewQuestionBatch(
      canonicalTopic,
      INTERVIEW_QUESTION_LIMIT,
      avoidTexts
    );
    aiErrorType = batchResult.errorType;

    for (const candidate of batchResult.questions) {
      if (collected.length >= INTERVIEW_QUESTION_LIMIT) break;
      const qText = normalizeUnicode(candidate.question);
      if (!qText || isPlaceholderVariant(qText)) continue;
      if (isParaphrasedDuplicate(qText, [...avoidTexts, ...collected.map((c) => c.question)])) {
        continue;
      }

      collected.push({
        questionNumber: collected.length + 1,
        questionId: candidate.questionId,
        topic: canonicalTopic,
        question: qText,
        competency: candidate.competency || canonicalTopic,
        difficulty: candidate.difficulty || 'Intermediate',
        answer: '',
        evaluation: null,
        fingerprint: computeQuestionFingerprint(qText)
      });
    }

    // 3. Top up cleanly from unseen domain-specific CURATED_INTERVIEW_BANK if AI returned < 10
    if (collected.length < INTERVIEW_QUESTION_LIMIT) {
      const domainBank = CURATED_INTERVIEW_BANK[canonicalTopic] || [];
      const unseenBank = shuffleArray(
        domainBank.filter(
          (item) =>
            !historyIds.has(item.questionId) &&
            !isParaphrasedDuplicate(item.question, [...avoidTexts, ...collected.map((c) => c.question)])
        )
      );

      for (const bankItem of unseenBank) {
        if (collected.length >= INTERVIEW_QUESTION_LIMIT) break;
        const qText = normalizeUnicode(bankItem.question);
        if (isParaphrasedDuplicate(qText, [...avoidTexts, ...collected.map((c) => c.question)])) {
          continue;
        }
        collected.push({
          questionNumber: collected.length + 1,
          questionId: bankItem.questionId,
          topic: canonicalTopic,
          question: qText,
          competency: canonicalTopic,
          difficulty: 'Intermediate',
          answer: '',
          evaluation: null,
          fingerprint: computeQuestionFingerprint(qText)
        });
      }

      // If all 100 curated questions were already seen and AI could not generate more,
      // top up with distinct remaining domain questions (least-recently seen) so the session never errors.
      if (collected.length < INTERVIEW_QUESTION_LIMIT) {
        const fallbackCandidates = shuffleArray(domainBank);
        for (const bankItem of fallbackCandidates) {
          if (collected.length >= INTERVIEW_QUESTION_LIMIT) break;
          const qText = normalizeUnicode(bankItem.question);
          if (
            collected.some((c) => c.questionId === bankItem.questionId) ||
            isParaphrasedDuplicate(qText, collected.map((c) => c.question))
          ) {
            continue;
          }
          collected.push({
            questionNumber: collected.length + 1,
            questionId: bankItem.questionId,
            topic: canonicalTopic,
            question: qText,
            competency: canonicalTopic,
            difficulty: 'Intermediate',
            answer: '',
            evaluation: null,
            fingerprint: computeQuestionFingerprint(qText)
          });
        }
      }
    }

    // 4. Never start an incomplete (< 10) session
    if (collected.length < INTERVIEW_QUESTION_LIMIT) {
      const err = new Error(
        aiErrorType === 'AI_AUTH_ERROR'
          ? 'AI provider credentials are invalid and unseen fallback questions are exhausted for this domain.'
          : aiErrorType === 'AI_RATE_LIMIT'
            ? 'AI provider rate limit reached while generating unique questions. Please wait a moment and try again.'
            : `Only ${collected.length} unseen unique questions are available for ${canonicalTopic} right now. Please try again when AI generation is available.`
      );
      err.code = aiErrorType || 'INSUFFICIENT_UNIQUE_QUESTIONS';
      err.status = 503;
      throw err;
    }

    // Close any prior active interview sessions for this user
    const existingSessions = await AssessmentSession.find({ userId: uid, moduleType: 'interview' });
    for (const s of Array.isArray(existingSessions) ? existingSessions : []) {
      if (s.status === 'active') {
        await AssessmentSession.findByIdAndUpdate(s._id, { status: 'completed' });
      }
    }

    const sessionId = crypto.randomUUID();
    const startedAt = new Date().toISOString();

    const sessionDoc = await AssessmentSession.create({
      sessionId,
      userId: uid,
      moduleType: 'interview',
      subjectOrDomain: canonicalTopic,
      questions: collected,
      answers: {},
      currentIndex: 0,
      startedAt,
      status: 'active',
      result: null
    });

    await recordPresentedQuestions(uid, 'interview', canonicalTopic, sessionId, collected);

    return sanitizeSessionForClient(sessionDoc);
  } finally {
    sessionLocks.delete(lockKey);
  }
}

async function getActiveInterviewSession(userId) {
  const uid = String(userId);
  const sessions = await AssessmentSession.find({ userId: uid, moduleType: 'interview' });
  const active = (Array.isArray(sessions) ? sessions : [])
    .filter((s) => s.status === 'active')
    .sort((a, b) => new Date(b.startedAt) - new Date(a.startedAt))[0];

  return active ? sanitizeSessionForClient(active) : null;
}

async function updateInterviewSessionProgress(userId, sessionId, { currentIndex }) {
  const uid = String(userId);
  const session = await AssessmentSession.findOne({ sessionId });
  if (!session || session.moduleType !== 'interview') {
    const err = new Error('Interview session not found.');
    err.status = 404;
    throw err;
  }
  if (String(session.userId) !== uid) {
    const err = new Error('Unauthorized access to interview session.');
    err.status = 403;
    throw err;
  }
  if (session.status !== 'active') {
    const err = new Error('Interview session is no longer active.');
    err.status = 400;
    throw err;
  }

  if (Number.isInteger(currentIndex) && currentIndex >= 0 && currentIndex < (session.questions || []).length) {
    await AssessmentSession.findByIdAndUpdate(session._id, { currentIndex });
  }
  return { ok: true };
}

async function evaluateSessionAnswer(userId, { sessionId, questionId, topic, question, answer, isVoice }) {
  const uid = String(userId);
  const rawAnswer = normalizeUnicode(answer || '');
  const rawQuestion = normalizeUnicode(question || '');
  const canonicalTopic = resolveCanonicalTopic(topic || '', INTERVIEW_DOMAINS);

  if (!canonicalTopic || !rawQuestion || !rawAnswer) {
    const err = new Error('Please provide all answer submission fields.');
    err.status = 400;
    throw err;
  }

  let session = null;
  if (sessionId) {
    session = await AssessmentSession.findOne({ sessionId });
    if (!session || session.moduleType !== 'interview') {
      const err = new Error('Interview session not found.');
      err.status = 404;
      throw err;
    }
    if (String(session.userId) !== uid) {
      const err = new Error('Unauthorized access to interview session.');
      err.status = 403;
      throw err;
    }
  }

  // Evaluate via AI service
  const evaluation = await aiService.evaluateAnswer(rawQuestion, rawAnswer, canonicalTopic);
  const technicalAccuracy = Math.max(1, Math.min(10, Number(evaluation?.technicalAccuracy) || 5));
  const grammar = Math.max(1, Math.min(10, Number(evaluation?.grammar) || 5));
  const completeness = Math.max(1, Math.min(10, Number(evaluation?.completeness) || 5));
  const confidenceScore = Math.max(1, Math.min(10, Number(evaluation?.confidenceScore) || 5));
  const feedback = typeof evaluation?.feedback === 'string' && evaluation.feedback.trim()
    ? evaluation.feedback.trim()
    : 'Evaluation completed.';

  const rawScore = (technicalAccuracy + grammar + completeness) / 3;
  const finalScore = Math.max(0, Math.min(100, Math.round(rawScore * 10)));

  // Prevent duplicate Interview DB records for the same (sessionId, questionId) re-submit:
  // update existing record if already evaluated in this session, else create once.
  let savedInterview = null;
  if (sessionId && questionId) {
    const existing = await Interview.findOne({
      userId: uid,
      sessionId: String(sessionId),
      questionId: String(questionId)
    });
    if (existing) {
      savedInterview = await Interview.findByIdAndUpdate(existing._id, {
        answer: rawAnswer,
        evaluation: { technicalAccuracy, grammar, completeness, feedback, confidenceScore },
        score: finalScore,
        isVoice: !!isVoice
      });
    }
  }

  if (!savedInterview) {
    savedInterview = await Interview.create({
      userId: uid,
      sessionId: sessionId ? String(sessionId) : undefined,
      questionId: questionId ? String(questionId) : undefined,
      topic: canonicalTopic,
      question: rawQuestion,
      answer: rawAnswer,
      evaluation: {
        technicalAccuracy,
        grammar,
        completeness,
        feedback,
        confidenceScore
      },
      score: finalScore,
      isVoice: !!isVoice
    });
  }

  // Ensure question is recorded in persistent history
  await recordPresentedQuestions(uid, 'interview', canonicalTopic, sessionId || '', [
    { questionId: questionId || '', question: rawQuestion }
  ]);

  if (session && Array.isArray(session.questions)) {
    const updatedQuestions = session.questions.map((q) => {
      const matchesId = questionId && String(q.questionId) === String(questionId);
      const matchesText = normalizeText(q.question) === normalizeText(rawQuestion);
      if (matchesId || matchesText) {
        return {
          ...q,
          answer: rawAnswer,
          evaluation: savedInterview
        };
      }
      return q;
    });
    await AssessmentSession.findByIdAndUpdate(session._id, { questions: updatedQuestions });
  }

  return savedInterview;
}

async function completeInterviewSession(userId, sessionId) {
  const uid = String(userId);
  const session = await AssessmentSession.findOne({ sessionId });
  if (!session || session.moduleType !== 'interview') {
    const err = new Error('Interview session not found.');
    err.status = 404;
    throw err;
  }
  if (String(session.userId) !== uid) {
    const err = new Error('Unauthorized access to interview session.');
    err.status = 403;
    throw err;
  }

  await AssessmentSession.findByIdAndUpdate(session._id, { status: 'completed' });
  return { ok: true, sessionId };
}

module.exports = {
  startInterviewSession,
  getActiveInterviewSession,
  updateInterviewSessionProgress,
  evaluateSessionAnswer,
  completeInterviewSession
};
