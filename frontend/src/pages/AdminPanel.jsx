import React, { useEffect, useState } from 'react';
import API from '../utils/api';
import { 
  ShieldAlert, 
  Users, 
  BookOpen, 
  MessageSquare, 
  FileText, 
  Download, 
  PlusCircle, 
  Trophy,
  CheckCircle
} from 'lucide-react';

export default function AdminPanel() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalInterviews: 0,
    totalQuizzes: 0,
    totalResumes: 0,
    avgInterviewScore: 0,
    avgQuizScore: 0
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Quiz creation states
  const [newQuestion, setNewQuestion] = useState({
    topic: 'HTML',
    question: '',
    optA: '',
    optB: '',
    optC: '',
    optD: '',
    correctAnswer: '',
    explanation: ''
  });

  const topics = ['HTML', 'CSS', 'JavaScript', 'React', 'Java', 'Database', 'Networking'];

  useEffect(() => {
    async function fetchAdminData() {
      try {
        const [statsRes, usersRes] = await Promise.all([
          API.get('/admin/stats'),
          API.get('/admin/users')
        ]);
        setStats(statsRes.data);
        setUsers(usersRes.data);
      } catch (err) {
        setError('Failed to fetch administrator statistics.');
      } finally {
        setLoading(false);
      }
    }
    fetchAdminData();
  }, []);

  const handleCreateQuestion = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const { topic, question, optA, optB, optC, optD, correctAnswer, explanation } = newQuestion;
    if (!question || !optA || !optB || !optC || !optD || !correctAnswer) {
      setError('Please provide all question fields.');
      return;
    }

    try {
      await API.post('/admin/quiz/question', {
        topic,
        question,
        options: [optA, optB, optC, optD],
        correctAnswer,
        explanation
      });

      setSuccess('Quiz question added successfully!');
      setNewQuestion({
        topic: 'HTML',
        question: '',
        optA: '',
        optB: '',
        optC: '',
        optD: '',
        correctAnswer: '',
        explanation: ''
      });

      // Refresh stats
      const statsRes = await API.get('/admin/stats');
      setStats(statsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to inject new quiz question.');
    }
  };

  const handleExportReport = async () => {
    try {
      const response = await API.get('/admin/report', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `platform_report_${new Date().toISOString().slice(0,10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      setError('Error exporting system reports.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-slate-400">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-indigo-500 mr-3"></div>
        Authorizing security nodes...
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-400 bg-clip-text text-transparent">
            Security Control & Analytics
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Global metrics, question management, student logs, and downloadable summaries.
          </p>
        </div>

        <button
          onClick={handleExportReport}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-500/10 active:scale-[0.98] transition-all"
        >
          <Download className="w-4 h-4" />
          Export Platform CSV Report
        </button>
      </div>

      {error && (
        <div className="p-3 bg-red-950/40 border border-red-500/30 rounded-xl text-red-400 text-xs font-medium">
          {error}
        </div>
      )}

      {success && (
        <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs font-medium flex items-center gap-1.5">
          <CheckCircle className="w-4 h-4" />
          {success}
        </div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
        {[
          { label: 'Platform Students', val: stats.totalUsers, icon: Users, color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' },
          { label: 'Interviews Conducted', val: stats.totalInterviews, icon: MessageSquare, color: 'text-violet-400 bg-violet-500/10 border-violet-500/20' },
          { label: 'Quizzes Taken', val: stats.totalQuizzes, icon: BookOpen, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
          { label: 'Resumes Analyzed', val: stats.totalResumes, icon: FileText, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
          { label: 'Avg Interview Score', val: `${stats.avgInterviewScore}%`, icon: Trophy, color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' },
          { label: 'Avg Quiz Grade', val: `${stats.avgQuizScore}%`, icon: Trophy, color: 'text-violet-400 bg-violet-500/10 border-violet-500/20' }
        ].map((item, idx) => (
          <div key={idx} className="p-4 rounded-xl glass flex items-center gap-3">
            <div className={`p-2 rounded-lg border flex-shrink-0 ${item.color}`}>
              <item.icon className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[9px] text-slate-500 font-semibold block uppercase tracking-wider">{item.label}</span>
              <h4 className="text-lg font-bold text-white mt-0.5">{item.val}</h4>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        {/* Left Side: Create Quiz question form */}
        <div className="lg:col-span-3 rounded-2xl glass p-6 space-y-6">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-indigo-400" />
            Add Quiz Question MCQ
          </h3>

          <form onSubmit={handleCreateQuestion} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 mb-1.5 uppercase tracking-wider font-semibold">Select Topic</label>
                <select
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl py-2.5 px-3.5 text-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all appearance-none"
                  value={newQuestion.topic}
                  onChange={(e) => setNewQuestion({ ...newQuestion, topic: e.target.value })}
                >
                  {topics.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1.5 uppercase tracking-wider font-semibold">Correct Option Text</label>
                <input
                  type="text"
                  placeholder="Must match one option below exactly"
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl py-2.5 px-3.5 text-slate-100 placeholder:text-slate-700 focus:outline-none focus:border-indigo-500 transition-all"
                  value={newQuestion.correctAnswer}
                  onChange={(e) => setNewQuestion({ ...newQuestion, correctAnswer: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-400 mb-1.5 uppercase tracking-wider font-semibold">Question Content</label>
              <textarea
                rows={3}
                placeholder="Type the conceptual technical question..."
                className="w-full bg-slate-950 border border-slate-900 rounded-xl p-3 text-slate-100 placeholder:text-slate-700 focus:outline-none focus:border-indigo-500 transition-all"
                value={newQuestion.question}
                onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
              />
            </div>

            {/* MCQ Options inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 mb-1.5 uppercase tracking-wider font-semibold">Option A</label>
                <input
                  type="text"
                  placeholder="Provide Option A text"
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl py-2.5 px-3.5 text-slate-100 placeholder:text-slate-700 focus:outline-none focus:border-indigo-500 transition-all"
                  value={newQuestion.optA}
                  onChange={(e) => setNewQuestion({ ...newQuestion, optA: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1.5 uppercase tracking-wider font-semibold">Option B</label>
                <input
                  type="text"
                  placeholder="Provide Option B text"
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl py-2.5 px-3.5 text-slate-100 placeholder:text-slate-700 focus:outline-none focus:border-indigo-500 transition-all"
                  value={newQuestion.optB}
                  onChange={(e) => setNewQuestion({ ...newQuestion, optB: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1.5 uppercase tracking-wider font-semibold">Option C</label>
                <input
                  type="text"
                  placeholder="Provide Option C text"
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl py-2.5 px-3.5 text-slate-100 placeholder:text-slate-700 focus:outline-none focus:border-indigo-500 transition-all"
                  value={newQuestion.optC}
                  onChange={(e) => setNewQuestion({ ...newQuestion, optC: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1.5 uppercase tracking-wider font-semibold">Option D</label>
                <input
                  type="text"
                  placeholder="Provide Option D text"
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl py-2.5 px-3.5 text-slate-100 placeholder:text-slate-700 focus:outline-none focus:border-indigo-500 transition-all"
                  value={newQuestion.optD}
                  onChange={(e) => setNewQuestion({ ...newQuestion, optD: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-400 mb-1.5 uppercase tracking-wider font-semibold">Detailed Solution Explanation</label>
              <textarea
                rows={2}
                placeholder="Explain why the selected correct option is correct..."
                className="w-full bg-slate-950 border border-slate-900 rounded-xl p-3 text-slate-100 placeholder:text-slate-700 focus:outline-none focus:border-indigo-500 transition-all"
                value={newQuestion.explanation}
                onChange={(e) => setNewQuestion({ ...newQuestion, explanation: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-xl py-3 text-xs font-semibold shadow-lg shadow-indigo-500/10 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
            >
              Add Question
            </button>
          </form>
        </div>

        {/* Right Side: Users log list */}
        <div className="lg:col-span-2 rounded-2xl glass p-6 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" />
            Registered Students
          </h3>

          <div className="space-y-3.5 max-h-[480px] overflow-y-auto pr-1">
            {users.length > 0 ? (
              users.map((u) => (
                <div key={u._id} className="p-3 bg-slate-950/60 border border-slate-900 rounded-xl flex justify-between items-center gap-4">
                  <div className="overflow-hidden">
                    <h5 className="font-bold text-xs text-white truncate">{u.name}</h5>
                    <p className="text-[10px] text-slate-500 truncate mt-0.5">{u.email}</p>
                  </div>
                  <span className="text-[9px] text-slate-600 font-mono flex-shrink-0">
                    Joined: {new Date(u.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-500 italic text-center py-6">No registered student accounts found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
