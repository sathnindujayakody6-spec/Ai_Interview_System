const { User, Interview, QuizAttempt, Resume } = require('../database/db');
const { createUniqueQuizQuestion } = require('../services/quizBankService');

const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'student' });
    const totalInterviews = await Interview.countDocuments({});
    const totalQuizzes = await QuizAttempt.countDocuments({});
    const totalResumes = await Resume.countDocuments({});

    // Calculate averages
    const interviews = await Interview.find({});
    const quizAttempts = await QuizAttempt.find({});

    let avgInterviewScore = 0;
    if (interviews.length > 0) {
      const sum = interviews.reduce((acc, curr) => acc + (curr.score || 0), 0);
      avgInterviewScore = Math.round(sum / interviews.length);
    }

    let avgQuizScore = 0;
    if (quizAttempts.length > 0) {
      const sum = quizAttempts.reduce((acc, curr) => acc + (curr.score || 0), 0);
      avgQuizScore = Math.round(sum / quizAttempts.length);
    }

    res.json({
      totalUsers,
      totalInterviews,
      totalQuizzes,
      totalResumes,
      avgInterviewScore,
      avgQuizScore
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({ message: 'Server error generating admin stats' });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'student' });
    // Strip passwords before responding
    const safeUsers = users.map(u => ({
      _id: u._id,
      name: u.name,
      email: u.email,
      createdAt: u.createdAt
    }));
    res.json(safeUsers);
  } catch (error) {
    console.error('Admin get users error:', error);
    res.status(500).json({ message: 'Server error fetching user list' });
  }
};

const addQuizQuestion = async (req, res) => {
  try {
    const { topic, question, options, correctAnswer, explanation } = req.body;

    if (!topic || !question || !options || !correctAnswer) {
      return res.status(400).json({ message: 'Please provide all question details' });
    }

    const result = await createUniqueQuizQuestion({
      topic,
      question,
      options,
      correctAnswer,
      explanation: explanation || ''
    });

    if (!result.ok) {
      return res.status(result.status || 400).json({ message: result.message });
    }

    res.status(201).json({
      message: 'Question added successfully',
      question: result.question
    });
  } catch (error) {
    console.error('Admin add question error:', error);
    res.status(500).json({ message: 'Server error adding quiz question' });
  }
};

const generateReport = async (req, res) => {
  try {
    const users = await User.find({ role: 'student' });
    const interviews = await Interview.find({});
    const quizzes = await QuizAttempt.find({});

    let csvContent = 'User Name,Email,Interviews Count,Avg Interview Score,Quizzes Count,Avg Quiz Score\n';

    for (let u of users) {
      const uInterviews = interviews.filter(i => i.userId === u._id);
      const uQuizzes = quizzes.filter(q => q.userId === u._id);

      const avgInt = uInterviews.length > 0
        ? Math.round(uInterviews.reduce((acc, curr) => acc + curr.score, 0) / uInterviews.length)
        : 0;

      const avgQuiz = uQuizzes.length > 0
        ? Math.round(uQuizzes.reduce((acc, curr) => acc + curr.score, 0) / uQuizzes.length)
        : 0;

      csvContent += `"${u.name}","${u.email}",${uInterviews.length},${avgInt},${uQuizzes.length},${avgQuiz}\n`;
    }

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=platform_report.csv');
    res.status(200).send(csvContent);
  } catch (error) {
    console.error('Admin report generation error:', error);
    res.status(500).json({ message: 'Server error exporting report' });
  }
};

module.exports = {
  getStats,
  getUsers,
  addQuizQuestion,
  generateReport
};
