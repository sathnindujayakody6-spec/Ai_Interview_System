const { QuizAttempt } = require('../database/db');
const aiService = require('../services/aiService');
const {
  getUniqueQuestionsForTopic,
  getQuizSetsOverview,
  startQuizSession,
  getActiveQuizSession,
  updateQuizSessionProgress,
  gradeQuizSession
} = require('../services/quizBankService');
const { recordPresentedQuestions } = require('../services/questionHistoryService');
const { QUIZ_QUESTION_LIMIT, QUIZ_TOPICS, resolveCanonicalTopic } = require('../utils/questionUtils');

const startSession = async (req, res) => {
  try {
    const rawTopic = typeof req.body.topic === 'string' ? req.body.topic.trim() : '';
    if (!rawTopic) {
      return res.status(400).json({ message: 'Assessment Subject is required' });
    }

    const quizNumber = req.body.quizNumber ?? null;
    const session = await startQuizSession(
      req.user.id,
      rawTopic,
      aiService.generateQuizQuestions,
      quizNumber
    );
    res.status(201).json(session);
  } catch (error) {
    console.error('Quiz session start error:', error);
    res.status(error.status || 500).json({
      message: error.message || 'Server error initializing quiz session',
      code: error.code || 'QUIZ_SESSION_ERROR'
    });
  }
};

const getQuizSets = async (req, res) => {
  try {
    const rawTopic = typeof req.query.topic === 'string' ? req.query.topic.trim() : '';
    if (!rawTopic) {
      return res.status(400).json({ message: 'Topic is required' });
    }
    const sets = await getQuizSetsOverview(req.user.id, rawTopic);
    res.json({ topic: resolveCanonicalTopic(rawTopic, QUIZ_TOPICS), sets });
  } catch (error) {
    console.error('Quiz sets fetch error:', error);
    res.status(500).json({ message: 'Server error fetching quiz sets' });
  }
};

const getActiveSession = async (req, res) => {
  try {
    const data = await getActiveQuizSession(req.user.id);
    res.json(data);
  } catch (error) {
    console.error('Active quiz session fetch error:', error);
    res.status(500).json({ message: 'Server error restoring quiz session' });
  }
};

const saveProgress = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { answers, currentIndex } = req.body;
    const result = await updateQuizSessionProgress(req.user.id, sessionId, {
      answers,
      currentIndex
    });
    res.json(result);
  } catch (error) {
    console.error('Quiz progress save error:', error);
    res.status(error.status || 500).json({ message: error.message || 'Server error saving quiz progress' });
  }
};

const getQuestions = async (req, res) => {
  try {
    const rawTopic = typeof req.query.topic === 'string' ? req.query.topic.trim() : '';

    if (!rawTopic) {
      return res.status(400).json({ message: 'Topic is required' });
    }

    const topic = resolveCanonicalTopic(rawTopic, QUIZ_TOPICS);
    const excludeIds = typeof req.query.excludeIds === 'string'
      ? req.query.excludeIds.split(',').map((id) => id.trim()).filter(Boolean)
      : Array.isArray(req.query.excludeIds)
        ? req.query.excludeIds.map((id) => String(id).trim()).filter(Boolean)
        : [];

    const selected = await getUniqueQuestionsForTopic(topic, {
      userId: req.user?.id || null,
      limit: QUIZ_QUESTION_LIMIT,
      excludeIds,
      generateMoreFn: aiService.generateQuizQuestions
    });

    if (req.user?.id) {
      await recordPresentedQuestions(req.user.id, 'quiz', topic, '', selected);
    }

    // Remove correctAnswer from response to prevent cheating
    const safeQuestions = selected.map((q, idx) => ({
      _id: q._id,
      questionNumber: q.questionNumber || idx + 1,
      topic: q.topic,
      question: q.question,
      options: q.options,
      explanation: q.explanation
    }));

    res.json(safeQuestions);
  } catch (error) {
    console.error('Quiz questions fetch error:', error);
    res.status(error.status || 500).json({
      message: error.message || 'Server error fetching quiz questions',
      code: error.code || 'QUIZ_FETCH_ERROR'
    });
  }
};

const submitQuiz = async (req, res) => {
  try {
    const { sessionId, topic, submissions } = req.body;

    if ((!topic && !sessionId) || !Array.isArray(submissions) || submissions.length === 0) {
      return res.status(400).json({ message: 'Invalid submission data' });
    }

    const graded = await gradeQuizSession(req.user.id, {
      sessionId: typeof sessionId === 'string' ? sessionId.trim() : '',
      topic: typeof topic === 'string' ? topic.trim() : '',
      submissions
    });

    res.json(graded);
  } catch (error) {
    console.error('Quiz submission error:', error);
    res.status(error.status || 500).json({ message: error.message || 'Server error grading quiz' });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await QuizAttempt.find({ userId: req.user.id });
    const sorted = Array.isArray(history)
      ? history.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      : history;
    res.json(sorted);
  } catch (error) {
    console.error('Quiz history fetch error:', error);
    res.status(500).json({ message: 'Server error fetching quiz history' });
  }
};

module.exports = {
  startSession,
  getQuizSets,
  getActiveSession,
  saveProgress,
  getQuestions,
  submitQuiz,
  getHistory
};
