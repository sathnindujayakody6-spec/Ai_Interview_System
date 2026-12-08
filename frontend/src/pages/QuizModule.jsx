import React, { useState, useEffect, useRef, useCallback } from 'react';
import API from '../utils/api';
import {
  BookOpen,
  Clock,
  CheckCircle2,
  XCircle,
  Sparkles,
  Play,
  ArrowRight,
  RotateCcw
} from 'lucide-react';

const REQUIRED_QUESTION_COUNT = 10;

const normalizeQuestionText = (text) =>
  typeof text === 'string'
    ? text.trim().replace(/\s+/g, ' ').replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase()
    : '';

const validateUniqueTenQuestions = (items) => {
  if (!Array.isArray(items)) return [];
  const seenIds = new Set();
  const seenPrompts = new Set();
  const unique = [];

  for (const item of items) {
    if (!item || !item._id || typeof item.question !== 'string' || !Array.isArray(item.options) || item.options.length !== 4) {
      continue;
    }
    const idKey = String(item._id);
    const promptKey = normalizeQuestionText(item.question);
    if (!promptKey || seenIds.has(idKey) || seenPrompts.has(promptKey)) continue;
    seenIds.add(idKey);
    seenPrompts.add(promptKey);
    unique.push({
      ...item,
      _id: idKey,
      questionNumber: unique.length + 1
    });
  }

  return unique;
};

export default function QuizModule() {
  const [topic, setTopic] = useState('HTML');
  const [selectedQuizNumber, setSelectedQuizNumber] = useState(1);
  const [quizSets, setQuizSets] = useState(
    Array.from({ length: 10 }, (_, idx) => ({
      quizNumber: idx + 1,
      label: `Quiz ${idx + 1}`,
      questionCount: 10,
      completed: false,
      bestScore: null
    }))
  );
  const [sessionId, setSessionId] = useState('');
  const [activeQuizNumber, setActiveQuizNumber] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);

  // Timer states
  const [timer, setTimer] = useState(600);
  const [expiresAt, setExpiresAt] = useState(null);
  const [quizActive, setQuizActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [restoring, setRestoring] = useState(true);
  const [error, setError] = useState('');

  const isRequestInFlightRef = useRef(false);
  const autoSubmittedRef = useRef(false);
  const abortControllerRef = useRef(null);

  const topics = ['HTML', 'CSS', 'JavaScript', 'React', 'Java', 'Database', 'Networking'];

  const syncProgress = useCallback((sid, nextAnswers, nextIndex) => {
    if (!sid) return;
    API.put(`/quiz/session/${sid}/progress`, {
      answers: nextAnswers,
      currentIndex: nextIndex
    }).catch(() => {
      // Non-blocking progress sync
    });
  }, []);

  // Restore active quiz session on mount (if user refreshed mid-assessment)
  useEffect(() => {
    let mounted = true;
    async function restoreSession() {
      try {
        const res = await API.get('/quiz/session/active');
        if (!mounted) return;
        const { session, expiredResult } = res.data || {};
        if (expiredResult) {
          setResults(expiredResult);
          setQuizActive(false);
        } else if (session && Array.isArray(session.questions) && session.questions.length === REQUIRED_QUESTION_COUNT) {
          const validated = validateUniqueTenQuestions(session.questions);
          if (validated.length === REQUIRED_QUESTION_COUNT) {
            setSessionId(session.sessionId);
            setTopic(session.topic || 'HTML');
            setActiveQuizNumber(session.quizNumber || null);
            setQuestions(validated);
            setAnswers(session.answers || {});
            setCurrentIdx(Math.min(Math.max(0, session.currentIndex || 0), validated.length - 1));
            setExpiresAt(session.expiresAt ? new Date(session.expiresAt).getTime() : Date.now() + (session.remainingSeconds || 600) * 1000);
            setTimer(session.remainingSeconds || 600);
            setQuizActive(true);
          }
        }
      } catch {
        // Ignore restore errors cleanly and allow fresh start
      } finally {
        if (mounted) setRestoring(false);
      }
    }
    restoreSession();
    return () => {
      mounted = false;
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // Load completion metadata for the 10 separate unique quizzes whenever subject changes
  const fetchQuizSets = useCallback(async (targetTopic) => {
    try {
      const res = await API.get('/quiz/sets', { params: { topic: targetTopic } });
      const sets = Array.isArray(res.data?.sets) ? res.data.sets : [];
      if (sets.length === 10) {
        setQuizSets(sets);
        const nextUnfinished = sets.find((s) => !s.completed);
        setSelectedQuizNumber(nextUnfinished ? nextUnfinished.quizNumber : 1);
      }
    } catch {
      // Fallback gracefully with default 1..10 quiz slots
      setQuizSets(
        Array.from({ length: 10 }, (_, idx) => ({
          quizNumber: idx + 1,
          label: `Quiz ${idx + 1}`,
          questionCount: 10,
          completed: false,
          bestScore: null
        }))
      );
    }
  }, []);

  useEffect(() => {
    if (!restoring && !quizActive && !results) {
      fetchQuizSets(topic);
    }
  }, [topic, restoring, quizActive, results, fetchQuizSets]);

  const handleSubmitQuiz = useCallback(async (timeExpired = false) => {
    if (isRequestInFlightRef.current || questions.length === 0) return;
    isRequestInFlightRef.current = true;
    setLoading(true);
    setError('');

    const submissions = questions.map((q) => ({
      questionId: q._id,
      selectedAnswer: answers[q._id] || ''
    }));

    try {
      const response = await API.post('/quiz/submit', {
        sessionId: sessionId || undefined,
        topic,
        submissions
      });
      setQuizActive(false);
      setExpiresAt(null);
      setResults(response.data);
    } catch (err) {
      if (timeExpired) {
        setQuizActive(false);
      }
      setError(err.response?.data?.message || 'Error submitting quiz answers. Please try again.');
    } finally {
      setLoading(false);
      isRequestInFlightRef.current = false;
    }
  }, [answers, questions, sessionId, topic]);

  const submitQuizRef = useRef(handleSubmitQuiz);
  useEffect(() => {
    submitQuizRef.current = handleSubmitQuiz;
  }, [handleSubmitQuiz]);

  // Single accurate countdown timer driven by expiresAt timestamp
  useEffect(() => {
    if (!quizActive || !expiresAt) return undefined;

    const updateTick = () => {
      const remaining = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));
      setTimer(remaining);
      if (remaining <= 0 && !autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        submitQuizRef.current(true);
      }
    };

    updateTick();
    const interval = setInterval(updateTick, 1000);
    return () => clearInterval(interval);
  }, [quizActive, expiresAt]);

  const handleStartQuiz = async () => {
    if (isRequestInFlightRef.current) return;
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    isRequestInFlightRef.current = true;
    autoSubmittedRef.current = false;
    setLoading(true);
    setError('');
    setResults(null);
    setAnswers({});
    setCurrentIdx(0);

    try {
      const response = await API.post(
        '/quiz/session/start',
        { topic, quizNumber: selectedQuizNumber },
        { signal: controller.signal }
      );

      const data = response.data || {};
      const validated = validateUniqueTenQuestions(data.questions);

      if (validated.length !== REQUIRED_QUESTION_COUNT) {
        setQuestions([]);
        setQuizActive(false);
        setError(`Expected 10 unique questions for ${topic}, but received ${validated.length}. Please try again.`);
        return;
      }

      setSessionId(data.sessionId || '');
      setActiveQuizNumber(data.quizNumber || selectedQuizNumber);
      setQuestions(validated);
      setAnswers(data.answers || {});
      setCurrentIdx(0);
      const targetExpiry = data.expiresAt
        ? new Date(data.expiresAt).getTime()
        : Date.now() + (data.durationSeconds || 600) * 1000;
      setExpiresAt(targetExpiry);
      setTimer(data.remainingSeconds || 600);
      setQuizActive(true);
    } catch (err) {
      if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
      setQuestions([]);
      setQuizActive(false);
      setError(err.response?.data?.message || 'Failed to generate 10 unique quiz questions. Please try again.');
    } finally {
      setLoading(false);
      isRequestInFlightRef.current = false;
    }
  };

  const handleNextQuestion = () => {
    setCurrentIdx((prev) => {
      const next = Math.min(questions.length - 1, prev + 1);
      if (next !== prev) syncProgress(sessionId, answers, next);
      return next;
    });
  };

  const handlePrevQuestion = () => {
    setCurrentIdx((prev) => {
      const next = Math.max(0, prev - 1);
      if (next !== prev) syncProgress(sessionId, answers, next);
      return next;
    });
  };

  const handleSelectOption = (opt) => {
    const currentQuestion = questions[currentIdx];
    if (!currentQuestion || !quizActive) return;
    const nextAnswers = {
      ...answers,
      [currentQuestion._id]: opt
    };
    setAnswers(nextAnswers);
    syncProgress(sessionId, nextAnswers, currentIdx);
  };

  const handleReset = () => {
    autoSubmittedRef.current = false;
    setSessionId('');
    setActiveQuizNumber(null);
    setQuestions([]);
    setCurrentIdx(0);
    setAnswers({});
    setResults(null);
    setQuizActive(false);
    setExpiresAt(null);
    setTimer(600);
    setError('');
  };

  if (restoring) {
    return (
      <div className="p-8 max-w-7xl mx-auto flex items-center justify-center min-h-[50vh] text-slate-400 text-xs">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-indigo-500 mr-3"></div>
        Checking active quiz session...
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-400 bg-clip-text text-transparent">
          Technical Quiz Module
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Test your domain depth. Each quiz contains 10 unique MCQs with a ticking 10-minute limit.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        {error && (
          <div className="mb-6 p-3 bg-red-950/40 border border-red-500/30 rounded-xl text-red-400 text-xs font-medium">
            {error}
          </div>
        )}

        {/* Start Setup Screen */}
        {!quizActive && !results && (
          <div className="rounded-2xl glass p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">Configure Technical Challenge</h3>
                <p className="text-xs text-slate-500">Pick a subject area below to generate 10 unique quiz MCQs.</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">Select Assessment Subject</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    disabled={loading}
                    onClick={() => {
                      setTopic(t);
                      setError('');
                    }}
                    className={`p-3 rounded-xl border text-xs font-semibold transition-all text-center ${
                      topic === t
                        ? 'bg-indigo-500/10 border-indigo-500 text-indigo-300 shadow shadow-indigo-500/10'
                        : 'bg-slate-950 border-slate-900 text-slate-400 hover:text-slate-200 hover:border-slate-800'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Select Quiz (10 Unique Quizzes × 10 Questions)
                </label>
                <span className="text-[11px] text-slate-400 font-mono">
                  {topic} · Quiz {selectedQuizNumber} of 10
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {quizSets.map((setItem) => {
                  const isSelected = selectedQuizNumber === setItem.quizNumber;
                  return (
                    <button
                      key={setItem.quizNumber}
                      type="button"
                      disabled={loading}
                      onClick={() => {
                        setSelectedQuizNumber(setItem.quizNumber);
                        setError('');
                      }}
                      className={`p-2.5 rounded-xl border text-xs font-semibold transition-all flex flex-col items-center justify-center gap-0.5 ${
                        isSelected
                          ? 'bg-indigo-500/15 border-indigo-500 text-indigo-300 shadow shadow-indigo-500/10'
                          : setItem.completed
                            ? 'bg-emerald-950/25 border-emerald-500/30 text-emerald-300 hover:border-emerald-400/60'
                            : 'bg-slate-950 border-slate-900 text-slate-400 hover:text-slate-200 hover:border-slate-800'
                      }`}
                    >
                      <span>{setItem.label}</span>
                      <span className="text-[10px] font-normal text-slate-500">
                        {setItem.completed ? `Done (${setItem.bestScore}%)` : '10 MCQs'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={handleStartQuiz}
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-xl py-3 text-xs font-semibold shadow-lg shadow-indigo-500/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? 'Compiling 10 Unique MCQs...' : `Start ${topic} · Quiz ${selectedQuizNumber}`}
              <Play className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Active Quiz Question Screen */}
        {quizActive && questions.length === REQUIRED_QUESTION_COUNT && questions[currentIdx] && (
          <div className="rounded-2xl glass p-8 space-y-6">
            {/* Timer & Progress headers */}
            <div className="flex justify-between items-center pb-4 border-b border-slate-800">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider font-mono">
                {topic}{activeQuizNumber ? ` · Quiz ${activeQuizNumber}` : ''} · Question {currentIdx + 1} of {questions.length}
              </span>
              <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono font-semibold ${
                timer < 60 ? 'bg-red-500/15 border-red-500 text-red-400 animate-pulse' : 'bg-slate-950 border-slate-900 text-slate-300'
              }`}>
                <Clock className="w-3.5 h-3.5" />
                {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')} Left
              </div>
            </div>

            {/* Question title */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white leading-relaxed">
                <span className="text-indigo-400 font-mono mr-2">
                  {questions[currentIdx].questionNumber || currentIdx + 1}.
                </span>
                {questions[currentIdx].question}
              </h3>

              {/* Options list */}
              <div className="space-y-2.5">
                {questions[currentIdx].options.map((opt, idx) => {
                  const currentAnswer = answers[questions[currentIdx]._id] || '';
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(opt)}
                      className={`w-full text-left p-4 rounded-xl border text-xs transition-all flex items-center justify-between group ${
                        currentAnswer === opt
                          ? 'bg-indigo-500/10 border-indigo-500 text-indigo-300 font-semibold'
                          : 'bg-slate-950 border-slate-900 text-slate-400 hover:text-slate-200 hover:border-slate-800/80'
                      }`}
                    >
                      <span>{opt}</span>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        currentAnswer === opt ? 'border-indigo-400 bg-indigo-500/20' : 'border-slate-800 group-hover:border-slate-600'
                      }`}>
                        {currentAnswer === opt && <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-4 pt-2">
              <button
                type="button"
                onClick={handlePrevQuestion}
                disabled={currentIdx === 0 || loading}
                className="w-full bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl py-3 text-xs font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              {currentIdx === questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => handleSubmitQuiz(false)}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-xl py-3 text-xs font-semibold shadow-lg shadow-emerald-500/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? 'Grading...' : 'Grade Assessment'}
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-xl py-3 text-xs font-semibold shadow-lg shadow-indigo-500/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  Next Question
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Results Screen */}
        {results && (
          <div className="space-y-6">
            {/* Scorecard Summary */}
            <div className="rounded-2xl glass p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="text-[10px] text-indigo-400 font-mono uppercase tracking-wider">Assessment Complete</span>
                <h3 className="text-xl font-extrabold text-white mt-1">Topic: {results.topic}</h3>
                <p className="text-xs text-slate-400 mt-2">
                  Answered <span className="text-emerald-400 font-semibold">{results.correctCount}</span> correctly out of <span className="text-slate-300 font-semibold">{results.totalQuestions}</span> questions ({results.correctCount}/{results.totalQuestions}).
                </p>
              </div>

              <div className="relative w-20 h-20 flex items-center justify-center">
                <svg className="w-20 h-20 -rotate-90">
                  <circle cx="40" cy="40" r="34" className="stroke-slate-800" strokeWidth="6" fill="transparent" />
                  <circle
                    cx="40"
                    cy="40"
                    r="34"
                    className="stroke-indigo-500"
                    strokeWidth="6"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 34}
                    strokeDashoffset={2 * Math.PI * 34 * (1 - (results.score || 0) / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute text-lg font-black text-white font-mono">{results.score}%</span>
              </div>
            </div>

            {/* Answer Explanations */}
            <div className="space-y-4">
              <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                Solution Explanations
              </h4>

              <div className="space-y-4">
                {results.details?.map((detail, idx) => (
                  <div key={detail.questionId || idx} className="p-5 rounded-2xl glass space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <h5 className="text-xs font-semibold text-white leading-relaxed">
                        Q{detail.questionNumber || idx + 1}: {detail.question}
                      </h5>
                      {detail.isCorrect ? (
                        <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 whitespace-nowrap flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Correct
                        </span>
                      ) : (
                        <span className="text-[9px] font-bold text-red-400 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20 whitespace-nowrap flex items-center gap-1">
                          <XCircle className="w-3 h-3" /> Incorrect
                        </span>
                      )}
                    </div>

                    <div className="text-[10px] space-y-1 pt-1.5 border-t border-slate-900">
                      <p className="text-slate-400">
                        Your choice: <span className={detail.isCorrect ? 'text-emerald-400 font-semibold' : 'text-red-400'}>{detail.selectedAnswer || '(No answer)'}</span>
                      </p>
                      {!detail.isCorrect && (
                        <p className="text-slate-400">
                          Correct choice: <span className="text-emerald-400 font-semibold">{detail.correctAnswer}</span>
                        </p>
                      )}
                    </div>

                    <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl text-[10px] text-slate-400 leading-relaxed">
                      <span className="font-semibold text-indigo-300 block mb-0.5">Explanation</span>
                      {detail.explanation || 'No explanation provided.'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reset/Restart */}
            <button
              onClick={handleReset}
              className="w-full flex items-center justify-center gap-2 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white rounded-xl py-3 text-xs font-semibold transition-all active:scale-[0.98]"
            >
              <RotateCcw className="w-4 h-4" />
              Retake Another Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
