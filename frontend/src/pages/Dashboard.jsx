import React, { useEffect, useState } from 'react';
import API from '../utils/api';
import { 
  Trophy, 
  BookOpen, 
  MessageSquare, 
  FileText, 
  Sparkles, 
  CheckCircle, 
  TrendingUp, 
  ArrowRight,
  Briefcase
} from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    interviewsCompleted: 0,
    averageInterviewScore: 0,
    quizzesCompleted: 0,
    averageQuizScore: 0,
    resumesAnalyzed: 0,
    latestResumeScore: 0
  });
  const [career, setCareer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [skillsData, setSkillsData] = useState([]);
  const [weeklyProgress, setWeeklyProgress] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [interviewsRes, quizzesRes, resumesRes, careerRes] = await Promise.all([
          API.get('/interview/history'),
          API.get('/quiz/history'),
          API.get('/resume/history'),
          API.get('/career/recommendation')
        ]);

        const interviews = interviewsRes.data;
        const quizzes = quizzesRes.data;
        const resumes = resumesRes.data;

        // Process stats
        const avgInterview = interviews.length > 0 
          ? Math.round(interviews.reduce((acc, curr) => acc + (curr.score || 0), 0) / interviews.length)
          : 0;

        const avgQuiz = quizzes.length > 0
          ? Math.round(quizzes.reduce((acc, curr) => acc + (curr.score || 0), 0) / quizzes.length)
          : 0;

        setStats({
          interviewsCompleted: interviews.length,
          averageInterviewScore: avgInterview,
          quizzesCompleted: quizzes.length,
          averageQuizScore: avgQuiz,
          resumesAnalyzed: resumes.length,
          latestResumeScore: resumes.length > 0 ? resumes[0].score : 0
        });

        if (careerRes.data) {
          setCareer(careerRes.data);
        }

        // Generate skills improvement mock/real chart data
        // Group by topic
        const skillScores = {};
        const topics = ['HTML', 'CSS', 'JavaScript', 'React', 'Java', 'Database', 'Networking', 'Software Engineering', 'Cyber Security'];
        
        topics.forEach(t => {
          skillScores[t] = { sum: 0, count: 0 };
        });

        quizzes.forEach(q => {
          if (skillScores[q.topic]) {
            skillScores[q.topic].sum += q.score;
            skillScores[q.topic].count++;
          }
        });

        interviews.forEach(i => {
          if (skillScores[i.topic]) {
            skillScores[i.topic].sum += i.score;
            skillScores[i.topic].count++;
          }
        });

        const skillList = topics.map(t => {
          const avg = skillScores[t].count > 0 ? Math.round(skillScores[t].sum / skillScores[t].count) : 0;
          return { topic: t, score: avg || 40 }; // Base of 40 for UI
        });
        setSkillsData(skillList);

        // Process weekly progress data (past 5 attempts)
        const allAttempts = [
          ...interviews.map(i => ({ type: 'Interview', score: i.score, date: new Date(i.createdAt) })),
          ...quizzes.map(q => ({ type: 'Quiz', score: q.score, date: new Date(q.createdAt) }))
        ];
        // Sort chronologically
        allAttempts.sort((a, b) => a.date - b.date);
        
        // Take the latest 5 and convert to progress points
        const latestPoints = allAttempts.slice(-5).map((item, idx) => ({
          label: `Attempt ${idx + 1}`,
          score: item.score
        }));

        if (latestPoints.length === 0) {
          setWeeklyProgress([
            { label: 'Start', score: 0 },
            { label: 'Week 1', score: 45 },
            { label: 'Week 2', score: 60 },
            { label: 'Week 3', score: 75 },
            { label: 'Week 4', score: 85 }
          ]);
        } else {
          setWeeklyProgress(latestPoints);
        }

      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-slate-400">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-indigo-500 mr-3"></div>
        Processing profile statistics...
      </div>
    );
  }

  // Find strong and weak areas
  const gradedSkills = [...skillsData].filter(s => s.score > 40);
  gradedSkills.sort((a, b) => b.score - a.score);
  
  const strongAreas = gradedSkills.slice(0, 2).map(s => s.topic);
  const weakAreas = [...skillsData].filter(s => s.score <= 65).slice(0, 2).map(s => s.topic);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Welcome header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-400 bg-clip-text text-transparent">
            Interview Prep Dashboard
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Track your performance, practice mock interview scenarios, and view recommendations.
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-indigo-950/30 border border-indigo-500/20 rounded-xl">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">AI Coach Active</span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl glass flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Interviews Done</span>
            <h3 className="text-3xl font-extrabold text-white mt-1">{stats.interviewsCompleted}</h3>
            <p className="text-[10px] text-emerald-400 font-medium mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> Average Score: {stats.averageInterviewScore}%
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <MessageSquare className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-2xl glass flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Quizzes Completed</span>
            <h3 className="text-3xl font-extrabold text-white mt-1">{stats.quizzesCompleted}</h3>
            <p className="text-[10px] text-emerald-400 font-medium mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> Average Grade: {stats.averageQuizScore}%
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-2xl glass flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Resume ATS Checks</span>
            <h3 className="text-3xl font-extrabold text-white mt-1">{stats.resumesAnalyzed}</h3>
            <p className="text-[10px] text-indigo-400 font-medium mt-1">
              Latest Score: {stats.latestResumeScore || 'No upload'}%
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-2xl glass flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Goal Progress</span>
            <h3 className="text-3xl font-extrabold text-white mt-1">
              {Math.min(100, Math.round((stats.interviewsCompleted * 10 + stats.quizzesCompleted * 5 + (stats.resumesAnalyzed ? 20 : 0))))}%
            </h3>
            <p className="text-[10px] text-slate-400 mt-1">Based on target curriculum</p>
          </div>
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
            <Trophy className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Visual Analytics Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly score progress (Line style SVG chart) */}
        <div className="p-6 rounded-2xl glass flex flex-col justify-between min-h-[300px]">
          <div>
            <h4 className="font-semibold text-slate-200">Weekly Progress</h4>
            <p className="text-xs text-slate-500">Your average score over successive mock interview & quiz attempts</p>
          </div>
          
          <div className="relative h-44 mt-6 flex items-end justify-between px-4 border-b border-l border-slate-800">
            {/* Grid Lines */}
            <div className="absolute left-0 right-0 border-t border-slate-900 top-1/4"></div>
            <div className="absolute left-0 right-0 border-t border-slate-900 top-2/4"></div>
            <div className="absolute left-0 right-0 border-t border-slate-900 top-3/4"></div>

            {/* Render line chart path */}
            <svg className="absolute inset-0 w-full h-full" overflow="visible">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {weeklyProgress.length > 1 && (
                <>
                  {/* Fill area */}
                  <path
                    d={`
                      M 0 ${176 - (weeklyProgress[0].score / 100) * 176} 
                      ${weeklyProgress.map((p, idx) => `L ${(idx / (weeklyProgress.length - 1)) * 360} ${176 - (p.score / 100) * 176}`).join(' ')}
                      L 360 176 L 0 176 Z
                    `}
                    fill="url(#chartGrad)"
                    className="transition-all duration-500"
                  />
                  {/* Stroke Line */}
                  <path
                    d={`
                      M 0 ${176 - (weeklyProgress[0].score / 100) * 176} 
                      ${weeklyProgress.map((p, idx) => `L ${(idx / (weeklyProgress.length - 1)) * 360} ${176 - (p.score / 100) * 176}`).join(' ')}
                    `}
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="transition-all duration-500"
                  />
                </>
              )}
            </svg>

            {weeklyProgress.map((p, idx) => (
              <div 
                key={idx} 
                className="z-10 flex flex-col items-center group relative" 
                style={{ left: `${(idx / (weeklyProgress.length - 1)) * 85}%` }}
              >
                {/* Tooltip */}
                <span className="absolute bottom-16 bg-slate-900 border border-slate-800 text-[10px] text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                  {p.score}%
                </span>
                <div className="w-3.5 h-3.5 rounded-full bg-slate-950 border-2 border-indigo-400 group-hover:scale-125 transition-transform"></div>
                <span className="text-[10px] text-slate-500 mt-2 font-mono">{p.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Improvement Chart (Bar style SVG chart) */}
        <div className="p-6 rounded-2xl glass flex flex-col justify-between min-h-[300px]">
          <div>
            <h4 className="font-semibold text-slate-200">Skill Competency Matrix</h4>
            <p className="text-xs text-slate-500">Aggregated scores categorized by core assessment topics</p>
          </div>

          <div className="space-y-3.5 mt-6">
            {skillsData.slice(0, 5).map((skill, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-medium text-slate-300">{skill.topic}</span>
                  <span className="text-indigo-400 font-mono font-semibold">{skill.score}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800/80">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Analysis Breakdowns & Career Recommendation Block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Strong / Weak areas summary */}
        <div className="lg:col-span-1 p-6 rounded-2xl glass flex flex-col justify-between space-y-6">
          <div>
            <h4 className="font-semibold text-slate-200 mb-3">Skill Highlights</h4>
            <div className="space-y-4">
              <div>
                <span className="text-[10px] text-emerald-400 uppercase font-mono tracking-wider">Strong Pillars</span>
                <div className="mt-2 space-y-1.5">
                  {strongAreas.length > 0 ? strongAreas.map((area, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      {area}
                    </div>
                  )) : (
                    <p className="text-slate-500 text-xs italic">Complete quizzes & interviews to analyze strengths.</p>
                  )}
                </div>
              </div>

              <div>
                <span className="text-[10px] text-amber-500 uppercase font-mono tracking-wider">Focus Objectives</span>
                <div className="mt-2 space-y-1.5">
                  {weakAreas.length > 0 ? weakAreas.map((area, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                      {area}
                    </div>
                  )) : (
                    <p className="text-slate-500 text-xs italic">No weak domains detected.</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-indigo-950/20 border border-indigo-900/30 rounded-xl">
            <h5 className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Next Steps Recommendation
            </h5>
            <p className="text-[10px] text-indigo-400/80 mt-1 leading-relaxed">
              Based on your statistics, taking a Networking Quiz or scheduling a Web Dev mock interview will balance your dashboard indices.
            </p>
          </div>
        </div>

        {/* AI Career Recommendations & Job Recommendations */}
        <div className="lg:col-span-2 p-6 rounded-2xl glass flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-slate-200 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                AI Career Recommendation
              </h4>
              <span className="text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded-full font-mono uppercase">
                Dynamic
              </span>
            </div>

            {career ? (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white bg-gradient-to-r from-indigo-300 to-violet-300 bg-clip-text text-transparent">
                    {career.recommendedCareer}
                  </h3>
                  <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                    {career.explanation}
                  </p>
                </div>

                <div className="border-t border-slate-800 pt-4">
                  <h5 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-3">
                    <Briefcase className="w-4 h-4 text-violet-400" />
                    Recommended Internships & Graduate Positions
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {career.jobs?.map((job, idx) => (
                      <div key={idx} className="p-3 bg-slate-900 border border-slate-800/80 rounded-xl hover:border-indigo-500/20 transition-colors duration-200">
                        <div className="flex justify-between items-start gap-2">
                          <h6 className="text-xs font-bold text-white truncate">{job.title}</h6>
                          <span className="text-[9px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700 font-mono whitespace-nowrap">
                            {job.type}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1">{job.company}</p>
                        <p className="text-[9px] text-slate-500 mt-0.5">{job.location}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Sparkles className="w-8 h-8 text-slate-600 mb-2 animate-bounce" />
                <p className="text-xs text-slate-500 max-w-sm">
                  Complete mock interviews and answer quiz assignments to unlock detailed career mappings and custom job recommendations.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
