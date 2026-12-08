const { Interview } = require('../database/db');
const aiService = require('../services/aiService');
const {
  startInterviewSession,
  getActiveInterviewSession,
  updateInterviewSessionProgress,
  evaluateSessionAnswer,
  completeInterviewSession
} = require('../services/interviewSessionService');
const { getUserQuestionHistory, recordPresentedQuestions } = require('../services/questionHistoryService');
const {
  INTERVIEW_DOMAINS,
  normalizeText,
  normalizeQuestionKey,
  resolveCanonicalTopic
} = require('../utils/questionUtils');

const sessionAskedStore = new Map();

function getSessionTracker(userId, sessionId, topicKey) {
  if (!sessionId) return null;
  const key = `${userId}:${sessionId}:${topicKey}`;
  if (!sessionAskedStore.has(key)) {
    sessionAskedStore.set(key, { ids: new Set(), questions: new Set() });
    if (sessionAskedStore.size > 500) {
      const oldestKey = sessionAskedStore.keys().next().value;
      sessionAskedStore.delete(oldestKey);
    }
  }
  return sessionAskedStore.get(key);
}

const startSession = async (req, res) => {
  try {
    const rawTopic = typeof req.body.topic === 'string' ? req.body.topic.trim() : '';
    if (!rawTopic) {
      return res.status(400).json({ message: 'Please select a valid Assessment Domain' });
    }

    const session = await startInterviewSession(req.user.id, rawTopic);
    res.status(201).json(session);
  } catch (error) {
    console.error('Interview session start error:', error);
    res.status(error.status || 500).json({
      message: error.message || 'Server error initializing mock interview session',
      code: error.code || 'INTERVIEW_SESSION_ERROR'
    });
  }
};

const getActiveSession = async (req, res) => {
  try {
    const session = await getActiveInterviewSession(req.user.id);
    res.json({ session });
  } catch (error) {
    console.error('Active interview session fetch error:', error);
    res.status(500).json({ message: 'Server error restoring interview session' });
  }
};

const saveProgress = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { currentIndex } = req.body;
    const result = await updateInterviewSessionProgress(req.user.id, sessionId, { currentIndex });
    res.json(result);
  } catch (error) {
    console.error('Interview progress save error:', error);
    res.status(error.status || 500).json({ message: error.message || 'Server error saving interview progress' });
  }
};

const completeSession = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const result = await completeInterviewSession(req.user.id, sessionId);
    res.json(result);
  } catch (error) {
    console.error('Interview complete session error:', error);
    res.status(error.status || 500).json({ message: error.message || 'Server error completing interview session' });
  }
};

const generateQuestion = async (req, res) => {
  try {
    const rawTopic = typeof req.body.topic === 'string' ? req.body.topic.trim() : '';

    if (!rawTopic) {
      return res.status(400).json({ message: 'Please select a valid interview topic' });
    }

    const topic = resolveCanonicalTopic(rawTopic, INTERVIEW_DOMAINS);
    const topicKey = normalizeText(topic);
    const userId = String(req.user?.id || 'anonymous');
    const sessionId = typeof req.body.sessionId === 'string' ? req.body.sessionId.trim() : '';

    const clientIds = Array.isArray(req.body.askedQuestionIds)
      ? req.body.askedQuestionIds.map((id) => String(id).trim()).filter(Boolean)
      : [];
    const clientQuestions = Array.isArray(req.body.askedQuestions)
      ? req.body.askedQuestions.map((q) => String(q).trim()).filter(Boolean)
      : [];

    const sessionTracker = getSessionTracker(userId, sessionId, topicKey);
    if (sessionTracker) {
      clientIds.forEach((id) => sessionTracker.ids.add(id));
      clientQuestions.forEach((q) => sessionTracker.questions.add(q));
    }

    const sessionAskedIds = sessionTracker ? Array.from(sessionTracker.ids) : clientIds;
    const sessionAskedQuestions = sessionTracker ? Array.from(sessionTracker.questions) : clientQuestions;

    const persistentHistory = await getUserQuestionHistory(userId, 'interview', topic);
    const historyAskedQuestions = persistentHistory.map((h) => h.question).filter(Boolean);

    const generated = await aiService.generateInterviewQuestion(topic, {
      sessionAskedIds,
      sessionAskedQuestions,
      historyAskedQuestions
    });

    if (!generated) {
      return res.status(503).json({
        message: 'No unseen unique questions remain for this domain while AI generation is unavailable.',
        code: 'INSUFFICIENT_UNIQUE_QUESTIONS'
      });
    }

    if (sessionTracker) {
      if (generated.questionId) sessionTracker.ids.add(String(generated.questionId));
      if (generated.question) sessionTracker.questions.add(generated.question);
    }

    await recordPresentedQuestions(userId, 'interview', topic, sessionId, [generated]);

    res.json({
      questionId: generated.questionId,
      topic: generated.topic,
      question: generated.question
    });
  } catch (error) {
    console.error('Question generation error:', error);
    res.status(500).json({ message: 'Server error generating question' });
  }
};

const submitAnswer = async (req, res) => {
  try {
    const { sessionId, questionId, topic, question, answer, isVoice } = req.body;

    const savedInterview = await evaluateSessionAnswer(req.user.id, {
      sessionId: typeof sessionId === 'string' ? sessionId.trim() : '',
      questionId: typeof questionId === 'string' ? questionId.trim() : '',
      topic,
      question,
      answer,
      isVoice
    });

    res.status(200).json({
      message: 'Evaluation completed successfully',
      evaluation: savedInterview
    });
  } catch (error) {
    console.error('Answer evaluation error:', error);
    res.status(error.status || 500).json({ message: error.message || 'Server error evaluating answer' });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await Interview.find({ userId: req.user.id });
    const sorted = Array.isArray(history)
      ? history.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      : history;
    res.json(sorted);
  } catch (error) {
    console.error('Interview history fetch error:', error);
    res.status(500).json({ message: 'Server error fetching interview history' });
  }
};

module.exports = {
  startSession,
  getActiveSession,
  saveProgress,
  completeSession,
  generateQuestion,
  submitAnswer,
  getHistory
};
