const mongoose = require('mongoose');
const { getLocalModel } = require('./localDb');
const {
  normalizeText,
  isPlaceholderVariant,
  isParaphrasedDuplicate
} = require('../utils/questionUtils');
require('dotenv').config();

let useMongoose = false;

const connectDB = async () => {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 3000
      });
      console.log('MongoDB connected successfully!');
      useMongoose = true;
    } catch (err) {
      console.warn('MongoDB connection failed. Falling back to JSON local file storage database.', err.message);
      useMongoose = false;
    }
  } else {
    console.log('No MONGODB_URI found. Using local JSON database storage.');
    useMongoose = false;
  }
};

// Define Mongoose Schemas
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'student', enum: ['student', 'admin'] }
}, { timestamps: true });

const InterviewSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  sessionId: { type: String },
  questionId: { type: String },
  topic: { type: String, required: true },
  question: { type: String, required: true },
  answer: { type: String, required: true },
  evaluation: {
    technicalAccuracy: { type: Number },
    grammar: { type: Number },
    completeness: { type: Number },
    feedback: { type: String },
    confidenceScore: { type: Number }
  },
  score: { type: Number, required: true },
  isVoice: { type: Boolean, default: false }
}, { timestamps: true });

const QuizSchema = new mongoose.Schema({
  topic: { type: String, required: true },
  quizSet: { type: Number },
  questionNumber: { type: Number },
  question: { type: String, required: true },
  options: [{ type: String }],
  correctAnswer: { type: String, required: true },
  explanation: { type: String },
  fingerprint: { type: String }
}, { timestamps: true });

const QuizAttemptSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  sessionId: { type: String },
  topic: { type: String, required: true },
  quizNumber: { type: Number },
  score: { type: Number, required: true },
  totalQuestions: { type: Number, required: true },
  answers: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

const ResumeSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  fileName: { type: String },
  missingSections: [{ type: String }],
  skills: [{ type: String }],
  experienceLevel: { type: String },
  grammarIssues: [{ type: String }],
  feedback: [{ type: String }],
  score: { type: Number }
}, { timestamps: true });

const QuestionHistorySchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  moduleType: { type: String, required: true, enum: ['quiz', 'interview'] },
  subjectOrDomain: { type: String, required: true },
  subjectKey: { type: String, required: true, index: true },
  questionId: { type: String },
  sessionId: { type: String },
  questionText: { type: String, required: true },
  normalizedText: { type: String, required: true },
  fingerprint: { type: String, required: true },
  options: [{ type: String }],
  presentedAt: { type: Date, default: Date.now }
}, { timestamps: true });

const AssessmentSessionSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true },
  userId: { type: String, required: true, index: true },
  moduleType: { type: String, required: true, enum: ['quiz', 'interview'] },
  subjectOrDomain: { type: String, required: true },
  quizNumber: { type: Number },
  questions: [{ type: mongoose.Schema.Types.Mixed }],
  answers: { type: mongoose.Schema.Types.Mixed, default: {} },
  currentIndex: { type: Number, default: 0 },
  startedAt: { type: Date, default: Date.now },
  expiresAt: { type: Date },
  status: { type: String, default: 'active', enum: ['active', 'completed', 'expired'] },
  result: { type: mongoose.Schema.Types.Mixed, default: null }
}, { timestamps: true });

// Compile Mongoose models
let MongooseUser, MongooseInterview, MongooseQuiz, MongooseQuizAttempt, MongooseResume, MongooseQuestionHistory, MongooseAssessmentSession;
try {
  MongooseUser = mongoose.model('User', UserSchema);
  MongooseInterview = mongoose.model('Interview', InterviewSchema);
  MongooseQuiz = mongoose.model('Quiz', QuizSchema);
  MongooseQuizAttempt = mongoose.model('QuizAttempt', QuizAttemptSchema);
  MongooseResume = mongoose.model('Resume', ResumeSchema);
  MongooseQuestionHistory = mongoose.model('QuestionHistory', QuestionHistorySchema);
  MongooseAssessmentSession = mongoose.model('AssessmentSession', AssessmentSessionSchema);
} catch (e) {
  MongooseUser = mongoose.model('User');
  MongooseInterview = mongoose.model('Interview');
  MongooseQuiz = mongoose.model('Quiz');
  MongooseQuizAttempt = mongoose.model('QuizAttempt');
  MongooseResume = mongoose.model('Resume');
  MongooseQuestionHistory = mongoose.model('QuestionHistory');
  MongooseAssessmentSession = mongoose.model('AssessmentSession');
}

// Wrapper object that acts as a proxy for the chosen database system
const ModelProxy = (modelName, mongooseModel) => {
  return {
    async find(query = {}) {
      if (useMongoose) return mongooseModel.find(query);
      return getLocalModel(modelName).find(query);
    },
    async findOne(query = {}) {
      if (useMongoose) return mongooseModel.findOne(query);
      return getLocalModel(modelName).findOne(query);
    },
    async findById(id) {
      if (useMongoose) return mongooseModel.findById(id);
      return getLocalModel(modelName).findById(id);
    },
    async create(doc) {
      if (modelName === 'Quiz') {
        if (!doc || typeof doc.question !== 'string' || !doc.question.trim()) {
          throw new Error('Quiz question text is required');
        }
        if (isPlaceholderVariant(doc.question)) {
          throw new Error('Placeholder variant questions are not allowed');
        }
        const targetTopic = normalizeText(doc.topic);
        const existingAll = useMongoose
          ? await mongooseModel.find({})
          : await getLocalModel(modelName).find({});
        const sameTopicItems = (Array.isArray(existingAll) ? existingAll : [])
          .filter((item) => normalizeText(item.topic) === targetTopic && typeof item.question === 'string')
          .map((item) => ({ question: item.question, options: item.options || [] }));
        if (isParaphrasedDuplicate(doc.question, sameTopicItems, doc.options || [])) {
          throw new Error('Duplicate quiz question for this topic');
        }
      }
      if (useMongoose) {
        const item = new mongooseModel(doc);
        return item.save();
      }
      return getLocalModel(modelName).create(doc);
    },
    async findByIdAndUpdate(id, update, options = {}) {
      if (useMongoose) return mongooseModel.findByIdAndUpdate(id, update, { new: true, ...options });
      return getLocalModel(modelName).findByIdAndUpdate(id, update, options);
    },
    async findOneAndUpdate(query, update, options = {}) {
      if (useMongoose) return mongooseModel.findOneAndUpdate(query, update, { new: true, ...options });
      return getLocalModel(modelName).findOneAndUpdate(query, update, options);
    },
    async findByIdAndDelete(id) {
      if (useMongoose) return mongooseModel.findByIdAndDelete(id);
      return getLocalModel(modelName).findByIdAndDelete(id);
    },
    async deleteOne(query) {
      if (useMongoose) return mongooseModel.deleteOne(query);
      return getLocalModel(modelName).deleteOne(query);
    },
    async deleteMany(query = {}) {
      if (useMongoose) return mongooseModel.deleteMany(query);
      return getLocalModel(modelName).deleteMany(query);
    },
    async countDocuments(query = {}) {
      if (useMongoose) return mongooseModel.countDocuments(query);
      return getLocalModel(modelName).countDocuments(query);
    }
  };
};

const User = ModelProxy('User', MongooseUser);
const Interview = ModelProxy('Interview', MongooseInterview);
const Quiz = ModelProxy('Quiz', MongooseQuiz);
const QuizAttempt = ModelProxy('QuizAttempt', MongooseQuizAttempt);
const Resume = ModelProxy('Resume', MongooseResume);
const QuestionHistory = ModelProxy('QuestionHistory', MongooseQuestionHistory);
const AssessmentSession = ModelProxy('AssessmentSession', MongooseAssessmentSession);

module.exports = {
  connectDB,
  User,
  Interview,
  Quiz,
  QuizAttempt,
  Resume,
  QuestionHistory,
  AssessmentSession,
  isMongooseActive: () => useMongoose
};
