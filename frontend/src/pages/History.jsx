import React, { useEffect, useState } from 'react';
import API from '../utils/api';
import { 
  History as HistoryIcon, 
  MessageSquare, 
  BookOpen, 
  Calendar, 
  Trophy, 
  Eye, 
  X,
  Search,
  Sparkles
} from 'lucide-react';

export default function History() {
  const [activeTab, setActiveTab] = useState('interviews'); // 'interviews' | 'quizzes'
  const [interviews, setInterviews] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null); // Detailed modal focus
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchHistory() {
      try {
        const [interviewsRes, quizzesRes] = await Promise.all([
          API.get('/interview/history'),
          API.get('/quiz/history')
        ]);
        setInterviews(interviewsRes.data);
        setQuizzes(quizzesRes.data);
      } catch (err) {
        console.error('Error fetching history:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, []);

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5';
    if (score >= 60) return 'text-indigo-400 border-indigo-500/20 bg-indigo-500/5';
    return 'text-amber-400 border-amber-500/20 bg-amber-500/5';
  };

  const filteredInterviews = interviews.filter(item => 
    item.topic.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.question.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredQuizzes = quizzes.filter(item => 
    item.topic.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-slate-400">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-indigo-500 mr-3"></div>
        Compiling session history...
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-400 bg-clip-text text-transparent">
            Assessment History
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Browse and inspect your past mock interview evaluations and technical quiz grading outputs.
          </p>
        </div>

        {/* Tab switchers */}
        <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => { setActiveTab('interviews'); setSelectedItem(null); setSearchQuery(''); }}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'interviews' 
                ? 'bg-slate-850 text-indigo-400 border border-slate-700/50 shadow' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Mock Interviews
          </button>
          <button
            onClick={() => { setActiveTab('quizzes'); setSelectedItem(null); setSearchQuery(''); }}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'quizzes' 
                ? 'bg-slate-850 text-indigo-400 border border-slate-700/50 shadow' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Quizzes
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="relative max-w-md">
        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
          <Search className="w-4 h-4" />
        </span>
        <input
          type="text"
          className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
          placeholder={`Search ${activeTab === 'interviews' ? 'interviews by topic or query...' : 'quizzes by topic...'}`}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        {/* History table list */}
        <div className="lg:col-span-3 space-y-4">
          {activeTab === 'interviews' ? (
            filteredInterviews.length > 0 ? (
              filteredInterviews.map((item) => (
                <div 
                  key={item._id}
                  onClick={() => setSelectedItem(item)}
                  className={`p-4 rounded-xl glass border cursor-pointer transition-all flex items-center justify-between gap-4 group ${
                    selectedItem?._id === item._id ? 'border-indigo-500 bg-indigo-500/5 shadow' : 'hover:border-slate-800/80'
                  }`}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 flex-shrink-0 group-hover:scale-105 transition-transform">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <h4 className="font-semibold text-xs text-white truncate">{item.topic}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 truncate">{item.question}</p>
                      <span className="text-[9px] text-slate-600 font-mono mt-1 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" /> {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${getScoreColor(item.score)}`}>
                      {item.score}%
                    </span>
                    <Eye className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors flex-shrink-0" />
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center rounded-2xl glass">
                <HistoryIcon className="w-10 h-10 text-slate-700 mx-auto mb-2" />
                <p className="text-xs text-slate-500 italic">No interview sessions match the query.</p>
              </div>
            )
          ) : (
            filteredQuizzes.length > 0 ? (
              filteredQuizzes.map((item) => (
                <div 
                  key={item._id}
                  className="p-4 rounded-xl glass border flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2.5 rounded-lg bg-violet-500/10 text-violet-400 flex-shrink-0">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-white">{item.topic}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        Score: {item.score}% ({item.totalQuestions} questions)
                      </p>
                      <span className="text-[9px] text-slate-600 font-mono mt-1 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" /> {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${getScoreColor(item.score)}`}>
                    {item.score}%
                  </span>
                </div>
              ))
            ) : (
              <div className="p-12 text-center rounded-2xl glass">
                <HistoryIcon className="w-10 h-10 text-slate-700 mx-auto mb-2" />
                <p className="text-xs text-slate-500 italic">No quiz logs match the query.</p>
              </div>
            )
          )}
        </div>

        {/* Right side: Session detail panel */}
        <div className="lg:col-span-2">
          {selectedItem && activeTab === 'interviews' ? (
            <div className="rounded-2xl glass p-6 space-y-6 relative border border-indigo-500/20">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div>
                <span className="text-[9px] text-indigo-400 font-mono uppercase tracking-wider font-semibold">
                  Session Log details
                </span>
                <h3 className="text-sm font-bold text-white mt-1 leading-relaxed">
                  Topic: {selectedItem.topic}
                </h3>
              </div>

              {/* Score visualizer */}
              <div className="flex justify-between items-center p-3.5 bg-slate-950/60 border border-slate-900 rounded-xl">
                <div>
                  <h4 className="text-xs font-semibold text-slate-300">Grade Score</h4>
                  <span className="text-[9px] text-slate-500 font-mono flex items-center gap-1 mt-0.5">
                    <Calendar className="w-3 h-3" /> {new Date(selectedItem.createdAt).toLocaleString()}
                  </span>
                </div>
                <span className={`text-sm font-mono font-bold px-3 py-1 rounded-xl border ${getScoreColor(selectedItem.score)}`}>
                  {selectedItem.score}%
                </span>
              </div>

              {/* Question & Answer Details */}
              <div className="space-y-4 text-xs">
                <div>
                  <h4 className="font-semibold text-indigo-300 mb-1">Interview Question</h4>
                  <p className="text-slate-300 bg-slate-950/40 p-3 border border-slate-900 rounded-xl leading-relaxed">
                    {selectedItem.question}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-indigo-300 mb-1">Your Submission</h4>
                  <p className="text-slate-400 bg-slate-950/40 p-3 border border-slate-900 rounded-xl leading-relaxed whitespace-pre-wrap">
                    {selectedItem.answer}
                  </p>
                </div>

                {/* AI evaluation scores */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-xl space-y-3">
                  <h5 className="font-semibold text-slate-300 flex items-center gap-1.5 mb-1 text-[11px] uppercase tracking-wider">
                    <Trophy className="w-3.5 h-3.5 text-indigo-400" /> Scoring breakdown
                  </h5>
                  
                  <div className="grid grid-cols-2 gap-3 text-[10px]">
                    <div>
                      <span className="text-slate-500">Accuracy:</span>
                      <span className="text-white font-semibold ml-1.5">{selectedItem.evaluation.technicalAccuracy}/10</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Completeness:</span>
                      <span className="text-white font-semibold ml-1.5">{selectedItem.evaluation.completeness}/10</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Grammar:</span>
                      <span className="text-white font-semibold ml-1.5">{selectedItem.evaluation.grammar}/10</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Confidence:</span>
                      <span className="text-white font-semibold ml-1.5">{selectedItem.evaluation.confidenceScore || 7}/10</span>
                    </div>
                  </div>
                </div>

                {/* Feedback */}
                <div>
                  <h4 className="font-semibold text-indigo-300 mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> AI Coach Observations
                  </h4>
                  <p className="text-slate-300 bg-slate-950/40 p-3 border border-slate-900 rounded-xl leading-relaxed">
                    {selectedItem.evaluation.feedback}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl glass border border-slate-800/80 p-12 text-center h-full flex flex-col items-center justify-center">
              <Eye className="w-12 h-12 text-slate-700 mb-3 animate-pulse" />
              <h4 className="font-bold text-slate-300 text-sm">Select an Entry</h4>
              <p className="text-[10px] text-slate-500 max-w-[200px] mt-1 leading-relaxed">
                Click any mock interview entry on the left to display its full question, answer, and AI coach breakdowns.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
