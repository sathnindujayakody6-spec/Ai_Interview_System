import React, { useState } from 'react';
import API from '../utils/api';
import { 
  FileText, 
  Upload, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle, 
  Info,
  ChevronRight
} from 'lucide-react';

export default function ResumeAnalyzer() {
  const [inputText, setInputText] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [uploadMode, setUploadMode] = useState('text'); // 'text' | 'file'

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError('');
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setAnalysis(null);

    try {
      let response;
      if (uploadMode === 'file') {
        if (!file) {
          setError('Please select a file to upload.');
          setLoading(false);
          return;
        }
        const formData = new FormData();
        formData.append('resume', file);
        response = await API.post('/resume/analyze', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        if (!inputText.trim()) {
          setError('Please paste your resume content in the text field.');
          setLoading(false);
          return;
        }
        response = await API.post('/resume/analyze', { text: inputText });
      }

      setAnalysis(response.data.analysis);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to analyze resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-400 bg-clip-text text-transparent">
          Resume ATS Analyzer
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Upload or paste your CV. Our AI evaluates missing segments, grammar layout, experience tiering, and suggests enhancements.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left Input form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl glass p-6 space-y-4">
            <h4 className="font-semibold text-slate-200">Import Method</h4>
            
            {/* Tab Selector */}
            <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-900">
              <button
                type="button"
                onClick={() => setUploadMode('text')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                  uploadMode === 'text' 
                    ? 'bg-slate-900 text-indigo-400 border border-slate-800/80 shadow' 
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                Copy & Paste Text
              </button>
              <button
                type="button"
                onClick={() => setUploadMode('file')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                  uploadMode === 'file' 
                    ? 'bg-slate-900 text-indigo-400 border border-slate-800/80 shadow' 
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                Upload CV (PDF, PNG, JPG)
              </button>
            </div>

            {error && (
              <div className="p-3 bg-red-950/40 border border-red-500/30 rounded-xl text-red-400 text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleAnalyze} className="space-y-4">
              {uploadMode === 'text' ? (
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">Paste Resume Contents</label>
                  <textarea
                    rows={12}
                    className="w-full bg-slate-950 border border-slate-900 rounded-xl p-4 text-xs text-slate-100 placeholder:text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono"
                    placeholder="Paste full text of your CV/Resume here..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                  />
                </div>
              ) : (
                <div className="border-2 border-dashed border-slate-800 hover:border-indigo-500/50 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors relative">
                  <input
                    type="file"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    onChange={handleFileChange}
                    accept=".pdf,.png,.jpg,.jpeg"
                  />
                  <Upload className="w-10 h-10 text-indigo-400 mb-2" />
                  <p className="text-xs text-slate-300 font-semibold">
                    {file ? file.name : 'Select or drop file here'}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1">Accepts PDF and Images (.pdf, .png, .jpg)</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-xl py-3 text-xs font-semibold shadow-lg shadow-indigo-500/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4.5 w-4.5 border-t-2 border-white"></div>
                    AI Scanning Profile...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4.5 h-4.5" />
                    Analyze Resume Score
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Output reports */}
        <div className="lg:col-span-3">
          {analysis ? (
            <div className="space-y-6">
              {/* Scorecard */}
              <div className="p-6 rounded-2xl glass flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <span className="text-[10px] text-indigo-400 font-mono uppercase tracking-wider">ATS Scorecard</span>
                  <h3 className="text-xl font-extrabold text-white mt-1">Resume Screening Summary</h3>
                  <div className="flex flex-wrap gap-2.5 mt-3">
                    <span className="text-[10px] bg-slate-950 text-slate-300 border border-slate-900 px-2.5 py-1 rounded-lg font-semibold">
                      Experience: {analysis.experienceLevel}
                    </span>
                    <span className="text-[10px] bg-slate-950 text-slate-300 border border-slate-900 px-2.5 py-1 rounded-lg font-semibold">
                      Skills Count: {analysis.skills?.length || 0}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20 flex items-center justify-center">
                    {/* SVG progress circle */}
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
                        strokeDashoffset={2 * Math.PI * 34 * (1 - (analysis.score || 0) / 100)}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-lg font-black text-white font-mono">{analysis.score}%</span>
                  </div>
                </div>
              </div>

              {/* Dynamic feedback lists */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Missing Sections checklist */}
                <div className="p-6 rounded-2xl glass space-y-4">
                  <h5 className="font-semibold text-slate-200 flex items-center gap-1.5 text-sm">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    Structure Checklist
                  </h5>
                  <div className="space-y-2">
                    {['Projects Section', 'Technical Skills Section', 'Work Experience Section', 'Education Section', 'Professional Summary / Objective'].map((sect, idx) => {
                      const isMissing = analysis.missingSections?.includes(sect);
                      return (
                        <div key={idx} className="flex items-center justify-between p-2.5 bg-slate-950/40 border border-slate-900 rounded-xl">
                          <span className="text-xs text-slate-300">{sect}</span>
                          {isMissing ? (
                            <span className="text-[9px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                              Missing
                            </span>
                          ) : (
                            <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                              Complete
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Suggestions / Grammar issues */}
                <div className="p-6 rounded-2xl glass space-y-4">
                  <h5 className="font-semibold text-slate-200 flex items-center gap-1.5 text-sm">
                    <Info className="w-4 h-4 text-indigo-400" />
                    ATS Optimization & Style
                  </h5>
                  {analysis.grammarIssues?.length > 0 || analysis.feedback?.length > 0 ? (
                    <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                      {analysis.grammarIssues?.map((issue, idx) => (
                        <div key={idx} className="flex gap-2.5 items-start text-xs text-slate-400">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 flex-shrink-0"></div>
                          <p>{issue}</p>
                        </div>
                      ))}
                      {analysis.feedback?.map((tip, idx) => (
                        <div key={idx} className="flex gap-2.5 items-start text-xs text-slate-300">
                          <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <p>{tip}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 italic">No grammar warnings. Perfect formatting detected!</p>
                  )}
                </div>
              </div>

              {/* Skills badges */}
              <div className="p-6 rounded-2xl glass space-y-3">
                <h5 className="font-semibold text-slate-200 text-sm">Identified Keywords & Technologies</h5>
                <div className="flex flex-wrap gap-2">
                  {analysis.skills && analysis.skills.length > 0 ? (
                    analysis.skills.map((skill, idx) => (
                      <span key={idx} className="text-xs bg-slate-900 border border-slate-800 text-indigo-300 px-3 py-1 rounded-xl font-medium shadow-inner">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500 italic">No technical skills detected. Check input file configuration.</span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl glass border border-slate-800/80 p-12 h-full flex flex-col items-center justify-center text-center">
              <FileText className="w-12 h-12 text-slate-700 mb-3 animate-pulse" />
              <h4 className="font-bold text-slate-300 text-lg">Evaluation Pipeline Standby</h4>
              <p className="text-xs text-slate-500 max-w-sm mt-1">
                Provide resume text on the left console to trigger semantic matching and AI-guided formatting scorecard feedback.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
