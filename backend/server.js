const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const { connectDB, User, QuizAttempt, Interview } = require('./database/db');
const { protect, adminOnly } = require('./middleware/authMiddleware');
const { syncAndCleanQuizDatabase } = require('./services/quizBankService');

// Import controllers
const authCtrl = require('./controllers/authController');
const resumeCtrl = require('./controllers/resumeController');
const interviewCtrl = require('./controllers/interviewController');
const quizCtrl = require('./controllers/quizController');
const adminCtrl = require('./controllers/adminController');
const aiService = require('./services/aiService');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Setup file uploads folder
const UPLOADS_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Database Seeder & Deduplication Guard
const seedQuizQuestions = async () => {
  try {
    await syncAndCleanQuizDatabase();

    // Seed default admin account if none exists
    const adminExists = await User.findOne({ email: 'admin@interviewprep.com' });
    if (!adminExists) {
      const bcrypt = require('bcryptjs');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);
      await User.create({
        name: 'System Admin',
        email: 'admin@interviewprep.com',
        password: hashedPassword,
        role: 'admin'
      });
      console.log('Seeded default admin account: admin@interviewprep.com / admin123');
    }
  } catch (error) {
    console.error('Database seeding failed:', error.message);
  }
};

// Route Definitions

// Authentication
app.post('/api/auth/register', authCtrl.register);
app.post('/api/auth/login', authCtrl.login);
app.get('/api/auth/profile', protect, authCtrl.getProfile);
app.put('/api/auth/profile', protect, authCtrl.updateProfile);
app.post('/api/auth/forgot-password', authCtrl.forgotPassword);

// Resume Analysis
app.post('/api/resume/analyze', protect, upload.single('resume'), resumeCtrl.analyzeResume);
app.get('/api/resume/history', protect, resumeCtrl.getHistory);

// Mock Interview
app.post('/api/interview/session/start', protect, interviewCtrl.startSession);
app.get('/api/interview/session/active', protect, interviewCtrl.getActiveSession);
app.put('/api/interview/session/:sessionId/progress', protect, interviewCtrl.saveProgress);
app.post('/api/interview/session/:sessionId/complete', protect, interviewCtrl.completeSession);
app.post('/api/interview/generate', protect, interviewCtrl.generateQuestion);
app.post('/api/interview/evaluate', protect, interviewCtrl.submitAnswer);
app.get('/api/interview/history', protect, interviewCtrl.getHistory);

// Quiz
app.post('/api/quiz/session/start', protect, quizCtrl.startSession);
app.get('/api/quiz/sets', protect, quizCtrl.getQuizSets);
app.get('/api/quiz/session/active', protect, quizCtrl.getActiveSession);
app.put('/api/quiz/session/:sessionId/progress', protect, quizCtrl.saveProgress);
app.get('/api/quiz/questions', protect, quizCtrl.getQuestions);
app.post('/api/quiz/submit', protect, quizCtrl.submitQuiz);
app.get('/api/quiz/history', protect, quizCtrl.getHistory);

// Career Recommendation
app.get('/api/career/recommendation', protect, async (req, res) => {
  try {
    const quizAttempts = await QuizAttempt.find({ userId: req.user.id });
    const interviewAttempts = await Interview.find({ userId: req.user.id });
    
    const recs = aiService.getCareerRecommendation(quizAttempts, interviewAttempts);
    res.json(recs);
  } catch (error) {
    console.error('Career recommendation error:', error);
    res.status(500).json({ message: 'Server error generating career recommendation' });
  }
});

// Admin Panel
app.get('/api/admin/stats', protect, adminOnly, adminCtrl.getStats);
app.get('/api/admin/users', protect, adminOnly, adminCtrl.getUsers);
app.post('/api/admin/quiz/question', protect, adminOnly, adminCtrl.addQuizQuestion);
app.get('/api/admin/report', protect, adminOnly, adminCtrl.generateReport);

// Health Check
app.get('/', (req, res) => {
  res.json({ message: 'AI Interview Platform API is running!' });
});

// Initialize server
const startServer = async () => {
  await connectDB();
  await seedQuizQuestions();
  app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
  });
};

startServer();

// Server trigger reload comment
