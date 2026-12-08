const crypto = require('crypto');
const { Quiz, QuizAttempt, AssessmentSession } = require('../database/db');
const { CURATED_QUIZ_BANK } = require('../data/curatedQuizBank');
const { getUserQuestionHistory, recordPresentedQuestions } = require('./questionHistoryService');
const {
  QUIZ_TOPICS,
  QUIZ_QUESTION_LIMIT,
  normalizeText,
  isPlaceholderVariant,
  isParaphrasedDuplicate,
  computeQuestionFingerprint,
  resolveCanonicalTopic,
  sanitizeQuizQuestion,
  shuffleArray
} = require('../utils/questionUtils');

const QUIZ_DURATION_SECONDS = 600;
const sessionLocks = new Map();

async function getAllQuizDocsForTopic(topic) {
  const canonicalTopic = resolveCanonicalTopic(topic, QUIZ_TOPICS);
  const allDocs = await Quiz.find({});
  const targetLower = normalizeText(canonicalTopic);
  return (Array.isArray(allDocs) ? allDocs : []).filter(
    (doc) => normalizeText(doc.topic) === targetLower
  );
}

function toSafeClientQuestions(questions = []) {
  return questions.map((q, idx) => ({
    _id: String(q._id || q.questionId),
    questionNumber: q.questionNumber || idx + 1,
    topic: q.topic,
    question: q.question,
    options: Array.isArray(q.options) ? q.options : [],
    explanation: q.explanation || ''
  }));
}

/**
 * Removes placeholder "(Variant N)" / "(Scenario Context N)" clones, invalid records,
 * and exact or paraphrased duplicate questions from the Quiz collection, then ensures
 * every standard Assessment Subject has the curated unique questions.
 */
async function syncAndCleanQuizDatabase() {
  const allDocs = await Quiz.find({});
  const docs = Array.isArray(allDocs) ? allDocs : [];

  const itemsByTopic = new Map();
  const idsToDelete = [];

  for (const doc of docs) {
    const sanitized = sanitizeQuizQuestion(doc);
    if (!sanitized) {
      if (doc && doc._id) idsToDelete.push(doc._id);
      continue;
    }

    const topicKey = normalizeText(sanitized.topic);
    const existingForTopic = itemsByTopic.get(topicKey) || [];

    if (isParaphrasedDuplicate(sanitized.question, existingForTopic, sanitized.options)) {
      if (doc && doc._id) idsToDelete.push(doc._id);
      continue;
    }

    existingForTopic.push({ question: sanitized.question, options: sanitized.options });
    itemsByTopic.set(topicKey, existingForTopic);
  }

  for (const id of idsToDelete) {
    try {
      await Quiz.findByIdAndDelete(id);
    } catch (err) {
      console.error(`Failed to delete duplicate/invalid quiz doc ${id}:`, err.message);
    }
  }

  if (idsToDelete.length > 0) {
    console.log(`Cleaned ${idsToDelete.length} duplicate or invalid quiz records.`);
  }

  let insertedCount = 0;
  let updatedSetCount = 0;
  for (const topic of QUIZ_TOPICS) {
    const topicKey = normalizeText(topic);
    const existingForTopic = itemsByTopic.get(topicKey) || [];
    const existingDocsForTopic = docs.filter(
      (d) => d && d._id && !idsToDelete.includes(d._id) && normalizeText(d.topic) === topicKey
    );
    const docByQuestion = new Map();
    for (const d of existingDocsForTopic) {
      const s = sanitizeQuizQuestion(d, topic);
      if (s) docByQuestion.set(s.fingerprint, d);
    }

    const curatedForTopic = CURATED_QUIZ_BANK.filter(
      (q) => normalizeText(q.topic) === topicKey
    );

    for (const candidate of curatedForTopic) {
      const sanitized = sanitizeQuizQuestion(candidate, topic);
      if (!sanitized) continue;

      const existingDoc = docByQuestion.get(sanitized.fingerprint);
      if (existingDoc) {
        if (candidate.quizSet && existingDoc.quizSet !== candidate.quizSet) {
          await Quiz.findByIdAndUpdate(existingDoc._id, { quizSet: candidate.quizSet });
          updatedSetCount++;
        }
        continue;
      }

      if (isParaphrasedDuplicate(sanitized.question, existingForTopic, sanitized.options)) continue;

      await Quiz.create({
        topic: sanitized.topic,
        quizSet: candidate.quizSet || undefined,
        question: sanitized.question,
        options: sanitized.options,
        correctAnswer: sanitized.correctAnswer,
        explanation: sanitized.explanation,
        fingerprint: sanitized.fingerprint
      });
      existingForTopic.push({ question: sanitized.question, options: sanitized.options });
      itemsByTopic.set(topicKey, existingForTopic);
      insertedCount++;
    }
  }

  if (insertedCount > 0 || updatedSetCount > 0) {
    console.log(`Synced quiz bank: ${insertedCount} inserted, ${updatedSetCount} quizSet tags updated.`);
  }
}

/**
 * Ensures the given topic returns `limit` (10) strictly distinct, non-paraphrased questions,
 * excluding any previously presented questions in the user's persistent QuestionHistory.
 */
async function getUniqueQuestionsForTopic(topic, options = {}) {
  const {
    userId = null,
    limit = QUIZ_QUESTION_LIMIT,
    excludeIds = [],
    quizNumber = null,
    generateMoreFn = null
  } = options;

  const canonicalTopic = resolveCanonicalTopic(topic, QUIZ_TOPICS);
  const rawDocs = await getAllQuizDocsForTopic(canonicalTopic);

  const existingItems = [];
  const uniqueDocs = [];
  const invalidOrDuplicateIds = [];

  for (const doc of rawDocs) {
    const sanitized = sanitizeQuizQuestion(doc, canonicalTopic);
    if (!sanitized) {
      if (doc && doc._id) invalidOrDuplicateIds.push(doc._id);
      continue;
    }

    if (isParaphrasedDuplicate(sanitized.question, existingItems, sanitized.options)) {
      if (doc && doc._id) invalidOrDuplicateIds.push(doc._id);
      continue;
    }

    existingItems.push({ question: sanitized.question, options: sanitized.options });
    uniqueDocs.push({
      _id: doc._id,
      topic: canonicalTopic,
      quizSet: Number.isInteger(doc.quizSet) ? doc.quizSet : undefined,
      question: sanitized.question,
      options: sanitized.options,
      correctAnswer: sanitized.correctAnswer,
      explanation: sanitized.explanation,
      fingerprint: sanitized.fingerprint
    });
  }

  for (const badId of invalidOrDuplicateIds) {
    try {
      await Quiz.findByIdAndDelete(badId);
    } catch (err) {
      console.error(`Failed cleaning invalid quiz doc ${badId}:`, err.message);
    }
  }

  // Ensure curated bank items for this topic are present in DB with quizSet
  const curatedForTopic = CURATED_QUIZ_BANK.filter(
    (q) => normalizeText(q.topic) === normalizeText(canonicalTopic)
  );
  const docByFingerprint = new Map(uniqueDocs.map((d) => [d.fingerprint, d]));

  for (const candidate of curatedForTopic) {
    const sanitized = sanitizeQuizQuestion(candidate, canonicalTopic);
    if (!sanitized) continue;

    const existingDoc = docByFingerprint.get(sanitized.fingerprint);
    if (existingDoc) {
      if (candidate.quizSet && existingDoc.quizSet !== candidate.quizSet) {
        existingDoc.quizSet = candidate.quizSet;
        await Quiz.findByIdAndUpdate(existingDoc._id, { quizSet: candidate.quizSet });
      }
      continue;
    }

    if (isParaphrasedDuplicate(sanitized.question, existingItems, sanitized.options)) continue;

    const saved = await Quiz.create({
      topic: canonicalTopic,
      quizSet: candidate.quizSet || undefined,
      question: sanitized.question,
      options: sanitized.options,
      correctAnswer: sanitized.correctAnswer,
      explanation: sanitized.explanation,
      fingerprint: sanitized.fingerprint
    });
    existingItems.push({ question: sanitized.question, options: sanitized.options });
    const docObj = {
      _id: saved._id,
      topic: canonicalTopic,
      quizSet: candidate.quizSet || undefined,
      question: sanitized.question,
      options: sanitized.options,
      correctAnswer: sanitized.correctAnswer,
      explanation: sanitized.explanation,
      fingerprint: sanitized.fingerprint
    };
    uniqueDocs.push(docObj);
    docByFingerprint.set(sanitized.fingerprint, docObj);
  }

  // If a specific Quiz 1..10 is requested, return its dedicated 10 unique questions
  const parsedQuizNum = Number(quizNumber);
  if (Number.isInteger(parsedQuizNum) && parsedQuizNum >= 1 && parsedQuizNum <= 10) {
    const setDocs = uniqueDocs.filter((d) => d.quizSet === parsedQuizNum);
    if (setDocs.length >= limit) {
      return setDocs.slice(0, limit).map((q, idx) => ({
        ...q,
        questionNumber: idx + 1
      }));
    }
  }

  // Load persistent Level-2 user question history for this subject
  const historyItems = userId
    ? await getUserQuestionHistory(userId, 'quiz', canonicalTopic)
    : [];
  const historyIds = new Set(historyItems.map((h) => h.questionId).filter(Boolean));
  const historyFingerprints = new Set(historyItems.map((h) => h.fingerprint).filter(Boolean));
  const excludedSet = new Set((excludeIds || []).map((id) => String(id)));

  let unseenDocs = uniqueDocs.filter((doc) => {
    const idStr = String(doc._id);
    if (excludedSet.has(idStr) || historyIds.has(idStr)) return false;
    if (doc.fingerprint && historyFingerprints.has(doc.fingerprint)) return false;
    if (isParaphrasedDuplicate(doc.question, historyItems, doc.options)) return false;
    return true;
  });

  // If fewer than `limit` (10) unseen unique questions remain, generate fresh ones via AI
  if (unseenDocs.length < limit && typeof generateMoreFn === 'function') {
    const needed = limit - unseenDocs.length;
    const avoidAll = [...existingItems, ...historyItems];
    try {
      const generated = await generateMoreFn(canonicalTopic, needed, avoidAll);
      if (Array.isArray(generated)) {
        for (const candidate of generated) {
          if (unseenDocs.length >= limit) break;
          const sanitized = sanitizeQuizQuestion(candidate, canonicalTopic);
          if (!sanitized) continue;

          if (isParaphrasedDuplicate(sanitized.question, existingItems, sanitized.options)) continue;
          if (isParaphrasedDuplicate(sanitized.question, historyItems, sanitized.options)) continue;

          const saved = await Quiz.create({
            topic: canonicalTopic,
            question: sanitized.question,
            options: sanitized.options,
            correctAnswer: sanitized.correctAnswer,
            explanation: sanitized.explanation,
            fingerprint: sanitized.fingerprint
          });

          existingItems.push({ question: sanitized.question, options: sanitized.options });
          const docObj = {
            _id: saved._id,
            topic: canonicalTopic,
            question: sanitized.question,
            options: sanitized.options,
            correctAnswer: sanitized.correctAnswer,
            explanation: sanitized.explanation,
            fingerprint: sanitized.fingerprint
          };
          uniqueDocs.push(docObj);
          unseenDocs.push(docObj);
        }
      }
    } catch (err) {
      console.error(`Failed generating fresh quiz questions for ${canonicalTopic}:`, err.message);
    }
  }

  // Fallback if user exhausted all 100 curated questions and AI is unavailable:
  // pick 10 strictly distinct questions (preferring least-recently seen) so quiz never breaks.
  let pool = unseenDocs;
  if (pool.length < limit && uniqueDocs.length >= limit) {
    const remainingPool = uniqueDocs.filter(
      (d) => !unseenDocs.some((u) => String(u._id) === String(d._id))
    );
    pool = [...unseenDocs, ...shuffleArray(remainingPool)];
  }

  if (pool.length < limit) {
    const error = new Error(
      `Insufficient unique questions available for ${canonicalTopic} (${pool.length}/${limit}).`
    );
    error.code = 'INSUFFICIENT_UNIQUE_QUESTIONS';
    error.status = 503;
    throw error;
  }

  const selected = unseenDocs.length >= limit
    ? shuffleArray(unseenDocs).slice(0, limit)
    : pool.slice(0, limit);

  // Final defensive deduplication & 1..10 numbering
  const finalSeenIds = new Set();
  const finalItems = [];
  const safeUnique = [];
  for (const q of selected) {
    const idStr = String(q._id);
    if (finalSeenIds.has(idStr) || isParaphrasedDuplicate(q.question, finalItems, q.options)) continue;
    finalSeenIds.add(idStr);
    finalItems.push({ question: q.question, options: q.options });
    safeUnique.push({
      ...q,
      questionNumber: safeUnique.length + 1
    });
  }

  if (safeUnique.length !== limit) {
    const error = new Error(`Failed to assemble ${limit} strictly unique questions for ${canonicalTopic}.`);
    error.code = 'INSUFFICIENT_UNIQUE_QUESTIONS';
    error.status = 503;
    throw error;
  }

  return safeUnique;
}

/**
 * Atomically starts a new 10-question quiz session for `userId` and `topic`.
 */
async function startQuizSession(userId, rawTopic, generateMoreFn, quizNumber = null) {
  const uid = String(userId);
  const canonicalTopic = resolveCanonicalTopic(rawTopic, QUIZ_TOPICS);
  if (!canonicalTopic) {
    const err = new Error('Assessment Subject is required.');
    err.status = 400;
    throw err;
  }

  const parsedQuizNum = quizNumber !== null && quizNumber !== undefined && quizNumber !== ''
    ? Number(quizNumber)
    : null;
  const validQuizNumber = Number.isInteger(parsedQuizNum) && parsedQuizNum >= 1 && parsedQuizNum <= 10
    ? parsedQuizNum
    : null;

  // Prevent concurrent session creation for the same user
  const lockKey = `quiz:${uid}`;
  if (sessionLocks.get(lockKey)) {
    const err = new Error('Quiz initialization is already in progress. Please wait a moment.');
    err.status = 409;
    throw err;
  }
  sessionLocks.set(lockKey, true);

  try {
    const questions = await getUniqueQuestionsForTopic(canonicalTopic, {
      userId: uid,
      limit: QUIZ_QUESTION_LIMIT,
      quizNumber: validQuizNumber,
      generateMoreFn
    });

    // Mark any prior active quiz sessions for this user as expired
    const existingSessions = await AssessmentSession.find({ userId: uid, moduleType: 'quiz' });
    for (const s of Array.isArray(existingSessions) ? existingSessions : []) {
      if (s.status === 'active') {
        await AssessmentSession.findByIdAndUpdate(s._id, { status: 'expired' });
      }
    }

    const sessionId = crypto.randomUUID();
    const startedAt = new Date();
    const expiresAt = new Date(startedAt.getTime() + QUIZ_DURATION_SECONDS * 1000);

    // Store server-side session snapshot (keeping correctAnswer server-side only)
    const storedQuestions = questions.map((q, idx) => ({
      _id: String(q._id),
      questionNumber: idx + 1,
      topic: q.topic,
      quizSet: q.quizSet || validQuizNumber || undefined,
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      fingerprint: q.fingerprint || computeQuestionFingerprint(q.question, q.options)
    }));

    await AssessmentSession.create({
      sessionId,
      userId: uid,
      moduleType: 'quiz',
      subjectOrDomain: canonicalTopic,
      quizNumber: validQuizNumber || undefined,
      questions: storedQuestions,
      answers: {},
      currentIndex: 0,
      startedAt: startedAt.toISOString(),
      expiresAt: expiresAt.toISOString(),
      status: 'active',
      result: null
    });

    await recordPresentedQuestions(uid, 'quiz', canonicalTopic, sessionId, storedQuestions);

    return {
      sessionId,
      topic: canonicalTopic,
      quizNumber: validQuizNumber,
      questions: toSafeClientQuestions(storedQuestions),
      answers: {},
      currentIndex: 0,
      startedAt: startedAt.toISOString(),
      expiresAt: expiresAt.toISOString(),
      durationSeconds: QUIZ_DURATION_SECONDS,
      remainingSeconds: QUIZ_DURATION_SECONDS
    };
  } finally {
    sessionLocks.delete(lockKey);
  }
}

async function getQuizSetsOverview(userId, rawTopic) {
  const uid = String(userId);
  const canonicalTopic = resolveCanonicalTopic(rawTopic, QUIZ_TOPICS);
  if (!canonicalTopic) return [];

  const attempts = await QuizAttempt.find({ userId: uid });
  const topicAttempts = (Array.isArray(attempts) ? attempts : []).filter(
    (a) => normalizeText(a.topic) === normalizeText(canonicalTopic) && Number.isInteger(a.quizNumber)
  );

  const bestBySet = new Map();
  for (const att of topicAttempts) {
    const prev = bestBySet.get(att.quizNumber);
    if (prev === undefined || att.score > prev) {
      bestBySet.set(att.quizNumber, att.score);
    }
  }

  return Array.from({ length: 10 }, (_, idx) => {
    const num = idx + 1;
    const bestScore = bestBySet.has(num) ? bestBySet.get(num) : null;
    return {
      quizNumber: num,
      label: `Quiz ${num}`,
      questionCount: QUIZ_QUESTION_LIMIT,
      completed: bestScore !== null,
      bestScore
    };
  });
}

async function getActiveQuizSession(userId) {
  const uid = String(userId);
  const sessions = await AssessmentSession.find({ userId: uid, moduleType: 'quiz' });
  const active = (Array.isArray(sessions) ? sessions : [])
    .filter((s) => s.status === 'active')
    .sort((a, b) => new Date(b.startedAt) - new Date(a.startedAt))[0];

  if (!active) return { session: null, expiredResult: null };

  const nowMs = Date.now();
  const expiresMs = new Date(active.expiresAt).getTime();
  if (Number.isFinite(expiresMs) && nowMs >= expiresMs) {
    const expiredResult = await gradeQuizSession(uid, {
      sessionId: active.sessionId,
      topic: active.subjectOrDomain,
      submissions: (active.questions || []).map((q) => ({
        questionId: String(q._id),
        selectedAnswer: (active.answers && active.answers[String(q._id)]) || ''
      })),
      allowExpiredAutoGrade: true
    });
    return { session: null, expiredResult };
  }

  const remainingSeconds = Math.max(1, Math.ceil((expiresMs - nowMs) / 1000));
  return {
    session: {
      sessionId: active.sessionId,
      topic: active.subjectOrDomain,
      quizNumber: active.quizNumber || null,
      questions: toSafeClientQuestions(active.questions || []),
      answers: active.answers || {},
      currentIndex: Math.min(
        Math.max(0, Number(active.currentIndex) || 0),
        Math.max(0, (active.questions || []).length - 1)
      ),
      startedAt: active.startedAt,
      expiresAt: active.expiresAt,
      durationSeconds: QUIZ_DURATION_SECONDS,
      remainingSeconds
    },
    expiredResult: null
  };
}

async function updateQuizSessionProgress(userId, sessionId, { answers, currentIndex }) {
  const uid = String(userId);
  const session = await AssessmentSession.findOne({ sessionId });
  if (!session || session.moduleType !== 'quiz') {
    const err = new Error('Quiz session not found.');
    err.status = 404;
    throw err;
  }
  if (String(session.userId) !== uid) {
    const err = new Error('Unauthorized access to quiz session.');
    err.status = 403;
    throw err;
  }
  if (session.status !== 'active') {
    const err = new Error('Quiz session is no longer active.');
    err.status = 400;
    throw err;
  }

  const updateFields = {};
  if (answers && typeof answers === 'object' && !Array.isArray(answers)) {
    updateFields.answers = answers;
  }
  if (Number.isInteger(currentIndex) && currentIndex >= 0 && currentIndex < (session.questions || []).length) {
    updateFields.currentIndex = currentIndex;
  }

  await AssessmentSession.findByIdAndUpdate(session._id, updateFields);
  return { ok: true };
}

async function gradeQuizSession(userId, { sessionId, topic, submissions = [], allowExpiredAutoGrade = false }) {
  const uid = String(userId);
  let session = null;

  if (sessionId) {
    session = await AssessmentSession.findOne({ sessionId });
    if (!session || session.moduleType !== 'quiz') {
      const err = new Error('Quiz session not found.');
      err.status = 404;
      throw err;
    }
    if (String(session.userId) !== uid) {
      const err = new Error('Unauthorized access to quiz session.');
      err.status = 403;
      throw err;
    }
    if (session.status === 'completed' && session.result) {
      return session.result;
    }
    if (session.status === 'expired' && !allowExpiredAutoGrade) {
      if (session.result) return session.result;
      const err = new Error('This quiz session has expired.');
      err.status = 400;
      throw err;
    }
  }

  const canonicalTopic = resolveCanonicalTopic(
    String(session?.subjectOrDomain || topic || ''),
    QUIZ_TOPICS
  );

  // Build deduplicated submission map
  const submittedMap = new Map();
  for (const sub of Array.isArray(submissions) ? submissions : []) {
    if (!sub || !sub.questionId) continue;
    const idStr = String(sub.questionId);
    if (!submittedMap.has(idStr)) {
      submittedMap.set(idStr, typeof sub.selectedAnswer === 'string' ? sub.selectedAnswer : '');
    }
  }

  let correctCount = 0;
  const feedbackDetails = [];

  if (session && Array.isArray(session.questions) && session.questions.length > 0) {
    for (const q of session.questions) {
      const qId = String(q._id);
      const selectedAnswer = submittedMap.has(qId)
        ? submittedMap.get(qId)
        : (session.answers && session.answers[qId]) || '';

      let correctAnswer = q.correctAnswer;
      let explanation = q.explanation || '';
      if (!correctAnswer) {
        const dbQ = await Quiz.findById(qId);
        if (dbQ) {
          correctAnswer = dbQ.correctAnswer;
          explanation = dbQ.explanation || explanation;
        }
      }

      const isCorrect = !!correctAnswer && correctAnswer === selectedAnswer;
      if (isCorrect) correctCount++;

      feedbackDetails.push({
        questionId: qId,
        questionNumber: q.questionNumber || feedbackDetails.length + 1,
        question: q.question,
        options: q.options,
        selectedAnswer,
        correctAnswer,
        isCorrect,
        explanation
      });
    }
  } else {
    for (const [qId, selectedAnswer] of submittedMap.entries()) {
      const dbQuestion = await Quiz.findById(qId);
      if (dbQuestion) {
        const isCorrect = dbQuestion.correctAnswer === selectedAnswer;
        if (isCorrect) correctCount++;

        feedbackDetails.push({
          questionId: dbQuestion._id,
          questionNumber: feedbackDetails.length + 1,
          question: dbQuestion.question,
          options: dbQuestion.options,
          selectedAnswer,
          correctAnswer: dbQuestion.correctAnswer,
          isCorrect,
          explanation: dbQuestion.explanation
        });
      }
    }
  }

  if (feedbackDetails.length === 0) {
    const err = new Error('Submitted questions could not be found.');
    err.status = 400;
    throw err;
  }

  const totalQuestions = feedbackDetails.length;
  const score = Math.round((correctCount / totalQuestions) * 100);

  const attempt = await QuizAttempt.create({
    userId: uid,
    sessionId: sessionId || undefined,
    topic: canonicalTopic,
    quizNumber: session?.quizNumber || undefined,
    score,
    totalQuestions,
    answers: feedbackDetails.map((d) => d.selectedAnswer)
  });

  const resultPayload = {
    attemptId: attempt._id,
    sessionId: sessionId || null,
    topic: canonicalTopic,
    quizNumber: session?.quizNumber || null,
    score,
    correctCount,
    totalQuestions,
    details: feedbackDetails,
    createdAt: attempt.createdAt
  };

  if (session) {
    await AssessmentSession.findByIdAndUpdate(session._id, {
      status: 'completed',
      result: resultPayload
    });
  }

  return resultPayload;
}

/**
 * Validates and inserts a single unique quiz question (used by Admin panel / API).
 */
async function createUniqueQuizQuestion(rawDoc) {
  if (!rawDoc || typeof rawDoc !== 'object') {
    return { ok: false, status: 400, message: 'Invalid question payload.' };
  }

  if (isPlaceholderVariant(rawDoc.question)) {
    return {
      ok: false,
      status: 400,
      message: 'Placeholder variant suffixes like "(Variant N)" are not allowed.'
    };
  }

  const sanitized = sanitizeQuizQuestion(rawDoc);
  if (!sanitized) {
    return {
      ok: false,
      status: 400,
      message: 'Please provide a valid topic, question, 4 distinct options, and a matching correctAnswer.'
    };
  }

  const existing = await getAllQuizDocsForTopic(sanitized.topic);
  const existingItems = existing.map((item) => ({
    question: item.question,
    options: item.options || []
  }));

  if (isParaphrasedDuplicate(sanitized.question, existingItems, sanitized.options)) {
    return {
      ok: false,
      status: 409,
      message: 'A question with the same or paraphrased prompt already exists for this Assessment Subject.'
    };
  }

  const created = await Quiz.create({
    topic: sanitized.topic,
    question: sanitized.question,
    options: sanitized.options,
    correctAnswer: sanitized.correctAnswer,
    explanation: sanitized.explanation,
    fingerprint: sanitized.fingerprint
  });

  return { ok: true, question: created };
}

module.exports = {
  QUIZ_DURATION_SECONDS,
  syncAndCleanQuizDatabase,
  getUniqueQuestionsForTopic,
  getQuizSetsOverview,
  startQuizSession,
  getActiveQuizSession,
  updateQuizSessionProgress,
  gradeQuizSession,
  createUniqueQuizQuestion,
  getAllQuizDocsForTopic
};
