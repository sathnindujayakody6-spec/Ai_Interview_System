import React, { useState, useEffect, useRef, useCallback } from 'react';
import API from '../utils/api';
import {
  MessageSquare,
  Sparkles,
  Mic,
  MicOff,
  Send,
  HelpCircle,
  CheckCircle,
  Play,
  RotateCcw
} from 'lucide-react';

const REQUIRED_INTERVIEW_QUESTIONS = 10;

const normalizeQuestionText = (text) =>
  typeof text === 'string'
    ? text.trim().replace(/\s+/g, ' ').replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase()
    : '';

const validateTenQuestions = (items) => {
  if (!Array.isArray(items)) return [];
  const seenIds = new Set();
  const seenNorms = new Set();
  const unique = [];

  for (const item of items) {
    if (!item || typeof item.question !== 'string' || !item.question.trim()) continue;
    const qId = item.questionId ? String(item.questionId) : `q-${unique.length + 1}`;
    const norm = normalizeQuestionText(item.question);
    if (!norm || seenIds.has(qId) || seenNorms.has(norm)) continue;

    seenIds.add(qId);
    seenNorms.add(norm);
    unique.push({
      questionNumber: unique.length + 1,
      questionId: qId,
      question: item.question.trim(),
      competency: item.competency || '',
      difficulty: item.difficulty || '',
      answer: item.answer || '',
      evaluation: item.evaluation || null
    });
  }

  return unique;
};

export default function MockInterview() {
  const [topic, setTopic] = useState('Software Engineering');
  const [sessionId, setSessionId] = useState('');
  const [sessionHistory, setSessionHistory] = useState([]); // 10 validated questions
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [answer, setAnswer] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [restoring, setRestoring] = useState(true);
  const [error, setError] = useState('');

  const isGeneratingRef = useRef(false);
  const isEvaluatingRef = useRef(false);
  const abortControllerRef = useRef(null);

  // Speech recognition states
  const [isRecording, setIsRecording] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const isRecordingRef = useRef(false);

  const topics = [
    'Software Engineering',
    'Web Development',
    'Data Science',
    'Networking',
    'Cyber Security',
    'HR'
  ];

  const syncProgress = useCallback((sid, nextIndex) => {
    if (!sid) return;
    API.put(`/interview/session/${sid}/progress`, { currentIndex: nextIndex }).catch(() => {
      // Non-blocking progress sync
    });
  }, []);

  // Restore active mock interview session on mount
  useEffect(() => {
    let mounted = true;
    async function restoreSession() {
      try {
        const res = await API.get('/interview/session/active');
        if (!mounted) return;
        const session = res.data?.session;
        if (session && Array.isArray(session.questions) && session.questions.length === REQUIRED_INTERVIEW_QUESTIONS) {
          const validated = validateTenQuestions(session.questions);
          if (validated.length === REQUIRED_INTERVIEW_QUESTIONS) {
            const idx = Math.min(Math.max(0, session.currentIndex || 0), validated.length - 1);
            setSessionId(session.sessionId);
            setTopic(session.topic || 'Software Engineering');
            setSessionHistory(validated);
            setCurrentIndex(idx);
            setAnswer(validated[idx]?.answer || '');
          }
        }
      } catch {
        // Ignore restore errors and allow fresh session start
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

  // Sync local answer state when navigating through session questions
  useEffect(() => {
    if (currentIndex >= 0 && sessionHistory[currentIndex]) {
      setAnswer(sessionHistory[currentIndex].answer || '');
    }
  }, [currentIndex, sessionHistory]);

  const currentData = currentIndex >= 0 ? sessionHistory[currentIndex] : null;
  const questionCount = currentIndex + 1;

  // Initialize Speech Recognition on mount
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';

      rec.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          setAnswer((prev) => prev + (prev ? ' ' : '') + finalTranscript);
        }
      };

      rec.onerror = (e) => {
        console.error('Speech recognition error:', e.error);
        isRecordingRef.current = false;
        setIsRecording(false);
      };

      rec.onend = () => {
        isRecordingRef.current = false;
        setIsRecording(false);
      };

      setRecognition(rec);
    }
  }, []);

  const stopRecordingIfActive = useCallback(() => {
    if (isRecordingRef.current && recognition) {
      try {
        recognition.stop();
      } catch {
        // Ignore stop errors if already stopped
      }
      isRecordingRef.current = false;
      setIsRecording(false);
    }
  }, [recognition]);

  const toggleRecording = () => {
    if (!recognition) {
      alert('Speech Recognition is not supported by your current browser. Please use Google Chrome or Microsoft Edge.');
      return;
    }

    if (isRecording) {
      stopRecordingIfActive();
    } else {
      setAnswer('');
      try {
        recognition.start();
        isRecordingRef.current = true;
        setIsRecording(true);
      } catch (err) {
        console.error('Speech start error:', err);
      }
    }
  };

  const handleStartSession = async () => {
    if (isGeneratingRef.current) return;
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    isGeneratingRef.current = true;
    stopRecordingIfActive();
    setIsGenerating(true);
    setError('');
    setAnswer('');

    try {
      const response = await API.post(
        '/interview/session/start',
        { topic },
        { signal: controller.signal }
      );

      const data = response.data || {};
      const validated = validateTenQuestions(data.questions);

      if (validated.length !== REQUIRED_INTERVIEW_QUESTIONS) {
        setError(`Expected 10 unique interview questions for ${topic}, but received ${validated.length}. Please try again.`);
        return;
      }

      setSessionId(data.sessionId || '');
      setSessionHistory(validated);
      setCurrentIndex(0);
      setAnswer('');
    } catch (err) {
      if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
      setError(err.response?.data?.message || 'Error initializing mock interview questions. Please try again.');
    } finally {
      setIsGenerating(false);
      isGeneratingRef.current = false;
    }
  };

  const handleSubmitAnswer = async (e) => {
    e.preventDefault();
    if (!currentData || isEvaluatingRef.current) return;
    if (!answer.trim()) {
      setError('Please provide an answer before submitting.');
      return;
    }

    stopRecordingIfActive();
    isEvaluatingRef.current = true;
    setIsEvaluating(true);
    setError('');

    const targetIndex = currentIndex;
    const submittedAnswer = answer;

    try {
      const response = await API.post('/interview/evaluate', {
        sessionId: sessionId || undefined,
        questionId: currentData.questionId,
        topic,
        question: currentData.question,
        answer: submittedAnswer,
        isVoice: !!window.SpeechRecognition || !!window.webkitSpeechRecognition
      });

      const newEval = response.data.evaluation;

      setSessionHistory((prev) => {
        const newHistory = [...prev];
        if (newHistory[targetIndex]) {
          newHistory[targetIndex] = {
            ...newHistory[targetIndex],
            answer: submittedAnswer,
            evaluation: newEval
          };
        }
        return newHistory;
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Error evaluating answer.');
    } finally {
      setIsEvaluating(false);
      isEvaluatingRef.current = false;
    }
  };

  const handlePrev = () => {
    stopRecordingIfActive();
    setError('');
    setCurrentIndex((prev) => {
      const next = Math.max(0, prev - 1);
      if (next !== prev) syncProgress(sessionId, next);
      return next;
    });
  };

  const handleNext = () => {
    stopRecordingIfActive();
    setError('');
    setCurrentIndex((prev) => {
      const next = Math.min(sessionHistory.length - 1, prev + 1);
      if (next !== prev) syncProgress(sessionId, next);
      return next;
    });
  };

  const handleCompleteOrReset = async () => {
    stopRecordingIfActive();
    const activeSid = sessionId;
    setSessionId('');
    setSessionHistory([]);
    setCurrentIndex(-1);
    setAnswer('');
    setError('');

    if (activeSid) {
      API.post(`/interview/session/${activeSid}/complete`).catch(() => {
        // Ignore completion error on reset
      });
    }
  };

  if (restoring) {
    return (
      <div className="p-8 max-w-7xl mx-auto flex items-center justify-center min-h-[50vh] text-slate-400 text-xs">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-indigo-500 mr-3"></div>
        Checking active interview session...
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-400 bg-clip-text text-transparent">
          AI Interview Simulator
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Practice standard Technical & HR interview questions. Each session includes 10 unique questions — type your solution or use Voice Mode.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left Side: Topic & Q/A panel */}
        <div className="lg:col-span-3 space-y-6">
          <div className="rounded-2xl glass p-6 space-y-6">
            {!currentData ? (
              <div className="space-y-4">
                {error && (
                  <div className="p-3 bg-red-950/40 border border-red-500/30 rounded-xl text-red-400 text-xs font-medium">
                    {error}
                  </div>
                )}
                <h3 className="font-semibold text-slate-200">Start a Session</h3>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">Select Assessment Domain</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {topics.map((t) => (
                      <button
                        key={t}
                        type="button"
                        disabled={isGenerating}
                        onClick={() => {
                          setTopic(t);
                          setError('');
                        }}
                        className={`p-3 rounded-xl border text-xs font-semibold transition-all text-center ${
                          topic === t
                            ? 'bg-indigo-500/10 border-indigo-500 text-indigo-300 shadow shadow-indigo-500/10'
                            : 'bg-slate-950 border-slate-900 text-slate-400 hover:text-slate-200 hover:border-slate-800/80'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleStartSession}
                  disabled={isGenerating}
                  className="w-full bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-xl py-3 text-xs font-semibold shadow-lg shadow-indigo-500/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isGenerating ? 'Preparing 10 Unique Questions...' : 'Initiate Interview Question'}
                  <Play className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Active Question Box */}
                <div className="p-4 bg-slate-950/60 border border-slate-900 rounded-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2.5">
                    <HelpCircle className="w-5 h-5 text-indigo-500/30" />
                  </div>
                  <div className="mb-3 pb-3 border-b border-slate-800/60">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-0.5">Active Assessment Domain</span>
                    <h3 className="text-base font-bold text-indigo-400">{topic}</h3>
                  </div>
                  <span className="text-[10px] text-indigo-400 font-mono uppercase tracking-wider font-semibold">
                    Question {questionCount} of {sessionHistory.length}
                  </span>
                  <p className="text-sm font-semibold text-white mt-1.5 leading-relaxed">
                    <span className="text-indigo-400 font-mono mr-2">{currentData.questionNumber || questionCount}.</span>
                    {currentData.question}
                  </p>
                </div>

                {error && (
                  <div className="p-3 bg-red-950/40 border border-red-500/30 rounded-xl text-red-400 text-xs font-medium">
                    {error}
                  </div>
                )}

                {/* Input box */}
                <form onSubmit={handleSubmitAnswer} className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">Your Answer</label>

                      {/* Speech Indicator/Mic Button */}
                      <button
                        type="button"
                        onClick={toggleRecording}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border text-[10px] font-semibold transition-all ${
                          isRecording
                            ? 'bg-red-500/10 border-red-500 text-red-400 animate-pulse'
                            : 'bg-slate-950 border-slate-900 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {isRecording ? (
                          <>
                            <MicOff className="w-3.5 h-3.5" />
                            Stop Recording
                          </>
                        ) : (
                          <>
                            <Mic className="w-3.5 h-3.5" />
                            Record Answer (Voice)
                          </>
                        )}
                      </button>
                    </div>

                    {isRecording && (
                      <div className="flex items-center gap-2 bg-slate-950 border border-slate-900 rounded-xl p-3">
                        <div className="wave-container">
                          <div className="wave-bar"></div>
                          <div className="wave-bar"></div>
                          <div className="wave-bar"></div>
                          <div className="wave-bar"></div>
                          <div className="wave-bar"></div>
                          <div className="wave-bar"></div>
                          <div className="wave-bar"></div>
                          <div className="wave-bar"></div>
                        </div>
                        <span className="text-[10px] text-red-400 font-mono animate-pulse">Live dictation channel active. Speak clearly...</span>
                      </div>
                    )}

                    <textarea
                      rows={8}
                      required
                      disabled={isRecording}
                      className="w-full bg-slate-950 border border-slate-900 rounded-xl p-4 text-xs text-slate-100 placeholder:text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all leading-relaxed"
                      placeholder={isRecording ? 'Transcription feeds here...' : 'Type your comprehensive answer here...'}
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                    />
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={handleCompleteOrReset}
                      className="flex-1 flex items-center justify-center gap-2 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white rounded-xl py-3 text-xs font-semibold transition-all active:scale-[0.98]"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Reset Prompt
                    </button>
                    <button
                      type="submit"
                      disabled={isEvaluating}
                      className="flex-2 w-full bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-xl py-3 text-xs font-semibold shadow-lg shadow-indigo-500/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isEvaluating ? (
                        <>
                          <div className="animate-spin rounded-full h-4.5 w-4.5 border-t-2 border-white"></div>
                          AI Evaluation Active...
                        </>
                      ) : currentData.evaluation ? (
                        <>Re-submit & Evaluate</>
                      ) : (
                        <>
                          Submit Solution for Review
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Next Question / Complete Session Actions */}
                  <div className="pt-4 border-t border-slate-800 flex gap-4 mt-6">
                    <button
                      type="button"
                      onClick={handlePrev}
                      disabled={currentIndex === 0 || isGenerating}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl py-3 text-xs font-semibold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      Previous
                    </button>

                    {questionCount < sessionHistory.length ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={isGenerating}
                        className="w-full bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-xl py-3 text-xs font-semibold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        Next Question
                        <Play className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleCompleteOrReset}
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl py-3 text-xs font-semibold transition-all flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Complete Session
                      </button>
                    )}
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Evaluation output */}
        <div className="lg:col-span-2">
          {currentData?.evaluation ? (
            <div className="space-y-6">
              {/* Overall Score */}
              <div className="p-6 rounded-2xl glass flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-indigo-400 font-mono uppercase tracking-wider">Evaluation Grades</span>
                  <h4 className="font-extrabold text-lg text-white mt-1">Review Outcomes</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">Scored based on general ATS rules</p>
                </div>
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg className="w-16 h-16 -rotate-90">
                    <circle cx="32" cy="32" r="28" className="stroke-slate-800" strokeWidth="4.5" fill="transparent" />
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      className="stroke-indigo-500"
                      strokeWidth="4.5"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 28}
                      strokeDashoffset={2 * Math.PI * 28 * (1 - (currentData.evaluation.score || 0) / 100)}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-sm font-bold text-white font-mono">{currentData.evaluation.score}%</span>
                </div>
              </div>

              {/* Sub-Criteria Grades */}
              <div className="p-6 rounded-2xl glass space-y-4">
                <h5 className="font-semibold text-slate-200 text-xs uppercase tracking-wider">Parameters Breakdown</h5>

                <div className="space-y-3">
                  {/* Accuracy */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Technical Accuracy</span>
                      <span className="font-semibold text-white">{currentData.evaluation.evaluation.technicalAccuracy}/10</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                      <div
                        className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                        style={{ width: `${currentData.evaluation.evaluation.technicalAccuracy * 10}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Completeness */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Completeness</span>
                      <span className="font-semibold text-white">{currentData.evaluation.evaluation.completeness}/10</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                      <div
                        className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                        style={{ width: `${currentData.evaluation.evaluation.completeness * 10}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Grammar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Grammar & Structure</span>
                      <span className="font-semibold text-white">{currentData.evaluation.evaluation.grammar}/10</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                      <div
                        className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                        style={{ width: `${currentData.evaluation.evaluation.grammar * 10}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Confidence */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Confidence Metric</span>
                      <span className="font-semibold text-white">{currentData.evaluation.evaluation.confidenceScore || 7}/10</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                      <div
                        className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                        style={{ width: `${(currentData.evaluation.evaluation.confidenceScore || 7) * 10}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feedbacks / Comments */}
              <div className="p-6 rounded-2xl glass space-y-3">
                <h5 className="font-semibold text-slate-200 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  AI Coach Observations
                </h5>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-3.5 border border-slate-900 rounded-xl">
                  {currentData.evaluation.evaluation.feedback}
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl glass border border-slate-800/80 p-12 h-full flex flex-col items-center justify-center text-center">
              <MessageSquare className="w-12 h-12 text-slate-700 mb-3 animate-pulse" />
              <h4 className="font-bold text-slate-300 text-lg">Evaluation Panel Standby</h4>
              <p className="text-xs text-slate-500 max-w-xs mt-1 leading-relaxed">
                Initiate an interview session, input your answer (typed or recorded), and submit to initialize dynamic AI grading.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
