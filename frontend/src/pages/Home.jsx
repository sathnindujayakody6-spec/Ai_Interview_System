import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useInView, animate } from 'framer-motion';
import {
  BrainCircuit,
  FileText,
  Sparkles,
  Trophy,
  ArrowRight,
  Menu,
  X,
  Check,
  Zap,
  Lock,
  Smartphone,
  LineChart,
  Globe,
  ChevronDown,
  Users,
  Play,
  Quote,
  Award,
  Terminal,
  Code2,
  Database,
  Shield,
  Cpu,
  Layers,
  MessageSquare,
  BarChart3,
  BookOpen,
  ArrowUpRight,
  Star,
  Activity,
  UploadCloud
} from 'lucide-react';
import heroIllustration from '../assets/landing_hero.png';

// Count-up counter with Framer Motion and useInView
function Counter({ from = 0, to, duration = 1.5, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (isInView) {
      const controls = animate(from, to, {
        duration: duration,
        ease: "easeOut",
        onUpdate: (value) => setCount(Math.floor(value)),
      });
      return () => controls.stop();
    }
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// Glowing organic floating gradient background blobs
function GlowBlob({ className, delay = 0 }) {
  return (
    <motion.div
      initial={{ x: 0, y: 0, scale: 1 }}
      animate={{
        x: [0, 40, -30, 20, 0],
        y: [0, -50, 30, -20, 0],
        scale: [1, 1.15, 0.9, 1.05, 1],
      }}
      transition={{
        duration: 18,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
        delay: delay,
      }}
      className={`absolute rounded-full filter blur-[100px] opacity-20 pointer-events-none -z-10 ${className}`}
    />
  );
}

// FAQ Accordion Item Component
function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="border border-slate-900 bg-slate-950/40 rounded-2xl overflow-hidden transition-all duration-300 hover:border-slate-800/80">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left p-6 font-semibold text-slate-100 hover:text-white transition-colors group"
      >
        <span className="text-base md:text-lg">{question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-slate-400 group-hover:text-white shrink-0 p-1.5 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-slate-700 transition-all"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <div className="px-6 pb-6 pt-1 text-slate-400 text-sm md:text-base leading-relaxed border-t border-slate-900/60">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Home({ user, onLogout }) {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [openFAQ, setOpenFAQ] = useState(null);

  // Handle header blur on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    navigate('/', { replace: true });
  };

  const navigateToAuth = (mode) => {
    navigate(mode === 'signup' ? '/register' : '/login', { state: { mode } });
    setMobileMenuOpen(false);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const stepsData = [
    {
      title: "1. Sync Profile & Resume",
      short: "CV Optimization",
      description: "Upload your existing resume and enter your target job description. AuraPrep's parser immediately analyses keyword density, technical phrasing, and ATS filters.",
    },
    {
      title: "2. Live Mock Session",
      short: "AI Speech Interview",
      description: "Engage in voice and text loops with our AI Coach. Receive technical questions tailored to your CV projects and system engineering standards.",
    },
    {
      title: "3. Diagnostic Scoring",
      short: "Performance Analytics",
      description: "Get graded instantly with a comprehensive score index assessing coding accuracy, communication pacing, linguistic filler frequency, and logical architecture patterns.",
    },
    {
      title: "4. Target Weaknesses",
      short: "Adaptive Bridging",
      description: "The platform generates custom, adaptive quizzes automatically focusing on computer science foundations and system design domains flagged during mock interviews.",
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans relative overflow-hidden bg-grid-pattern selection:bg-indigo-500 selection:text-white font-outfit">
      {/* Decorative gradient glow blobs */}
      <GlowBlob className="top-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/10" delay={0} />
      <GlowBlob className="top-[30%] right-[-10%] w-[700px] h-[700px] bg-violet-600/10" delay={2} />
      <GlowBlob className="bottom-[10%] left-[10%] w-[600px] h-[600px] bg-cyan-600/5" delay={4} />

      {/* Navigation Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-900/60 py-4 shadow-lg shadow-black/20'
        : 'bg-transparent py-6'
        }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <div onClick={() => scrollToSection('home')} className="flex items-center gap-3 cursor-pointer group">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20"
            >
              <BrainCircuit className="w-6 h-6 text-white" />
            </motion.div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-400 bg-clip-text text-transparent font-outfit">
              AuraPrep
            </span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            {['Home', 'Features', 'How It Works', 'Domains', 'FAQ'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section.toLowerCase().replace(/\s+/g, '-'))}
                className="hover:text-white transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-indigo-500 after:scale-x-0 hover:after:scale-x-100 after:origin-right hover:after:origin-left after:transition-transform after:duration-300"
              >
                {section}
              </button>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="px-4.5 py-2 text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 border border-slate-800 rounded-xl transition-all"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4.5 py-2 text-sm font-semibold bg-red-950/20 border border-red-900/30 hover:border-red-500/40 text-red-400 hover:text-red-300 rounded-xl transition-all"
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigateToAuth('login')}
                  className="px-4.5 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
                >
                  Login
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigateToAuth('signup')}
                  className="px-5 py-2.5 text-sm font-semibold bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-xl shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/25 transition-all duration-200"
                >
                  Register
                </motion.button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white transition-colors focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="md:hidden absolute top-full left-0 right-0 bg-slate-950/95 border-b border-slate-900 backdrop-blur-lg px-6 py-8 flex flex-col gap-6 shadow-2xl"
            >
              <nav className="flex flex-col gap-4 text-base font-semibold text-slate-300 font-outfit">
                {['Home', 'Features', 'How It Works', 'Domains', 'FAQ'].map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section.toLowerCase().replace(/\s+/g, '-'))}
                    className="text-left py-2 hover:text-white transition-colors"
                  >
                    {section}
                  </button>
                ))}
              </nav>
              <div className="h-[1px] bg-slate-900"></div>
              <div className="flex flex-col gap-3">
                {user ? (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full text-center py-3 font-semibold bg-slate-900 border border-slate-800 rounded-xl text-slate-100"
                    >
                      Go to Dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-center py-3 font-semibold bg-red-950/30 border border-red-900/40 rounded-xl text-red-400"
                    >
                      Log Out
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => navigateToAuth('login')}
                      className="w-full text-center py-3 font-semibold bg-slate-900 border border-slate-800 rounded-xl text-slate-300"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => navigateToAuth('signup')}
                      className="w-full text-center py-3 font-semibold bg-gradient-to-r from-indigo-500 to-violet-600 rounded-xl text-white shadow-lg shadow-indigo-600/10"
                    >
                      Register
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 md:pt-44 md:pb-32 px-6 md:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-500/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

        {/* Hero Left: Title and CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 space-y-8 text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-950/40 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            AI Coach Active &middot; AuraPrep V2
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white font-outfit">
            Ace your next tech interview.{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent font-outfit">
              Before it even happens.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 font-medium leading-relaxed max-w-2xl">
            Supercharge your tech and HR preparation with real-time AI-powered speech mock interviews, ATS resume diagnostics, and adaptive skills development.
          </p>

          <div className="text-slate-400 text-sm leading-relaxed max-w-xl space-y-3 border-l-2 border-indigo-500/30 pl-4 py-1 font-outfit">
            <p>
              AuraPrep is an advanced simulation pipeline that matches you with hyper-realistic interviews based on your stack, analyzing speech fluency, tech precision, and pacing.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            {user ? (
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                <Link
                  to="/dashboard"
                  className="w-full sm:w-auto px-8 py-4 text-center font-bold bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-xl shadow-xl shadow-indigo-500/10 hover:shadow-indigo-500/25 transition-all duration-200 flex items-center justify-center gap-2 group font-outfit"
                >
                  Go to Dashboard
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ) : (
              <>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigateToAuth('signup')}
                  className="w-full sm:w-auto px-8 py-4 font-bold bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-xl shadow-xl shadow-indigo-500/10 hover:shadow-indigo-500/25 transition-all duration-200 flex items-center justify-center gap-2 group font-outfit"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection('features')}
                  className="w-full sm:w-auto px-8 py-4 font-bold text-slate-300 hover:text-white hover:bg-slate-900/60 border border-slate-800 rounded-xl transition-all duration-200 font-outfit"
                >
                  Explore Features
                </motion.button>
              </>
            )}
          </div>
        </motion.div>

        {/* Hero Right: Modern SaaS illustration mockup */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 w-full relative"
        >
          <div className="relative w-full max-w-xl mx-auto">
            {/* Ambient background glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-violet-500 rounded-2xl opacity-15 blur-2xl -z-10 scale-95"></div>

            {/* Main Mockup Image */}
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-2.5 backdrop-blur-sm shadow-2xl overflow-hidden group">
              <img
                src={heroIllustration}
                alt="AuraPrep AI Dashboard Mockup"
                className="w-full h-auto rounded-xl object-cover border border-slate-950/80 shadow-inner group-hover:scale-[1.01] transition-transform duration-500"
              />
            </div>

            {/* Overlapping Glassmorphic Micro Cards */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute top-[10%] left-[-8%] glass rounded-2xl p-4 shadow-xl max-w-[200px] border border-white/10 hidden sm:block animate-float hover:scale-105 transition-transform duration-300"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-300 leading-none">ATS Profile</h4>
                  <span className="text-[10px] text-emerald-400 font-mono">Matched</span>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 leading-tight">Your CV meets 87% of job profile requirements.</p>
            </motion.div>

            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute bottom-[8%] right-[-5%] glass rounded-2xl p-4 shadow-xl max-w-[210px] border border-white/10 hidden sm:block animate-float hover:scale-105 transition-transform duration-300"
              style={{ animationDelay: '1.5s' }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-300 leading-none font-outfit">AI Coach</h4>
                  <span className="text-[10px] font-semibold text-indigo-400 uppercase font-mono leading-none">Pacing Check</span>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 leading-tight">Excellent articulation rate. Keep your technical responses structured!</p>
            </motion.div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute top-[85%] left-[8%] glass rounded-xl px-4 py-2.5 shadow-lg border border-white/10 hidden md:flex items-center gap-2.5"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-bold text-slate-300 font-mono">Simulating Mock Loop: Backend Architect</span>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Feature Cards Bento Grid */}
      <section id="features" className="py-24 border-t border-slate-900/60 relative">
        <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-indigo-600/5 blur-3xl -z-10 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 font-outfit">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-20">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono"
            >
              Core Capabilities
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-4xl font-extrabold text-white"
            >
              Designed for End-to-End Prep Success
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-slate-400 text-sm md:text-base leading-relaxed"
            >
              Every tool in our suite is interconnected. Your resume highlights generate custom interview questions, and mock interview mistakes feed directly into adaptive study quizzes.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1: AI Mock Interview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="p-8 rounded-2xl border-glow bg-slate-900/30 border border-slate-900 backdrop-blur-sm group relative overflow-hidden flex flex-col justify-between min-h-[300px]"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all duration-300"></div>
              <div>
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <BrainCircuit className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">AI Speech Mock Interview</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Practice with real-time text and speech evaluation. Receive granular score indices assessing technical accuracy, communication pacing, and logical structure patterns.
                </p>
              </div>
              <div className="pt-6 flex items-center gap-2 text-indigo-400 font-semibold text-sm group-hover:text-indigo-300 transition-colors">
                Practice now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>

            {/* Card 2: Resume ATS Analyzer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="p-8 rounded-2xl border-glow bg-slate-900/30 border border-slate-900 backdrop-blur-sm group relative overflow-hidden flex flex-col justify-between min-h-[300px]"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 rounded-full blur-2xl group-hover:bg-violet-500/10 transition-all duration-300"></div>
              <div>
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <FileText className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">Resume ATS Profiler</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Check how metrics representation and formatting impact applicant tracking filters. Get immediate feedback to optimize content against specific target listings.
                </p>
              </div>
              <div className="pt-6 flex items-center gap-2 text-violet-400 font-semibold text-sm group-hover:text-violet-300 transition-colors">
                Analyze CV <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>

            {/* Card 3: Adaptive Quizzes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="p-8 rounded-2xl border-glow bg-slate-900/30 border border-slate-900 backdrop-blur-sm group relative overflow-hidden flex flex-col justify-between min-h-[300px]"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-2xl group-hover:bg-pink-500/10 transition-all duration-300"></div>
              <div>
                <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Trophy className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">Adaptive Skill Quizzes</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Solidify theoretical fundamentals in database indexing, system architecture, caching, and algorithms. Quizzes adapt in real time to bridge detected mock session gaps.
                </p>
              </div>
              <div className="pt-6 flex items-center gap-2 text-pink-400 font-semibold text-sm group-hover:text-pink-300 transition-colors">
                Start quiz <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive "How It Works" Section */}
      <section id="how-it-works" className="py-24 border-t border-slate-900/60 bg-slate-950/40 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-8 font-outfit">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono">The Workflow</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">How AuraPrep Operates</h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              We focus on a modern diagnostic loop: identify weaknesses, simulate pressure, score logical content, and bridge theoretical knowledge holes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Step Selection List (Left Column) */}
            <div className="lg:col-span-5 space-y-4">
              {stepsData.map((step, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`p-6 rounded-2xl border text-left cursor-pointer transition-all duration-300 flex items-start gap-4 ${activeStep === idx
                    ? 'bg-slate-900 border-indigo-500/40 shadow-lg shadow-indigo-500/5'
                    : 'bg-transparent border-slate-900/60 hover:border-slate-800'
                    }`}
                >
                  <span className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center font-bold text-sm ${activeStep === idx
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-900 text-slate-400 border border-slate-800'
                    }`}>
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className={`font-bold text-base md:text-lg transition-colors ${activeStep === idx ? 'text-white' : 'text-slate-300'
                      }`}>
                      {step.short}
                    </h3>
                    <p className="text-slate-400 text-xs md:text-sm mt-1.5 leading-relaxed font-sans">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Preview Panel (Right Column) */}
            <div className="lg:col-span-7 w-full">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-md p-6 relative overflow-hidden shadow-2xl min-h-[380px] flex flex-col justify-between">
                {/* Header Window Bar */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-900 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/60" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <span className="w-3 h-3 rounded-full bg-green-500/60" />
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono tracking-tight bg-slate-950 px-3 py-1 rounded-md border border-slate-900">
                    {activeStep === 0 && "Resume_ATS_Scanner.app"}
                    {activeStep === 1 && "Live_Mock_Interview.app"}
                    {activeStep === 2 && "Diagnostic_Scorecard.app"}
                    {activeStep === 3 && "CS_Fundamentals_Quiz.app"}
                  </span>
                </div>

                {/* Switchable Interactive Panels */}
                <div className="flex-1 flex flex-col justify-center font-sans">
                  <AnimatePresence mode="wait">
                    {activeStep === 0 && (
                      <motion.div
                        key="step0"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                              <UploadCloud className="w-5 h-5" />
                            </div>
                            <div className="text-left">
                              <h4 className="text-sm font-bold text-slate-200 leading-tight">cv_senior_architect.pdf</h4>
                              <span className="text-[10px] text-slate-500 font-mono">1.2 MB &bull; Upload Complete</span>
                            </div>
                          </div>
                          <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded-md">87% Match</span>
                        </div>
                        <div className="space-y-2 text-left">
                          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Optimizations Flagged:</h5>
                          <ul className="space-y-1.5 text-xs text-slate-400 font-mono">
                            <li className="flex items-center gap-2 text-amber-400"><span className="w-1.5 h-1.5 rounded-full bg-amber-400" /> Missing keywords: Redis, Cache Invalidation</li>
                            <li className="flex items-center gap-2 text-indigo-400"><span className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Recommendation: Quantify scaled metric stats</li>
                          </ul>
                        </div>
                      </motion.div>
                    )}

                    {activeStep === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4 text-left"
                      >
                        <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/15">
                          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2 font-mono">
                            <Activity className="w-3.5 h-3.5 animate-pulse" />
                            AI Interviewer (Speech)
                          </div>
                          <p className="text-xs md:text-sm text-slate-200 italic leading-relaxed font-outfit">
                            "Explain how you'd scale a global web socket notification microservice to support 5 million active connections."
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-950 border border-slate-900">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] text-slate-500 font-mono uppercase font-bold">Speech-to-Text Input</span>
                            <div className="wave-container">
                              <span className="wave-bar" />
                              <span className="wave-bar" style={{ animationDelay: '0.15s' }} />
                              <span className="wave-bar" style={{ animationDelay: '0.3s' }} />
                              <span className="wave-bar" style={{ animationDelay: '0.45s' }} />
                              <span className="wave-bar" style={{ animationDelay: '0.2s' }} />
                            </div>
                          </div>
                          <p className="text-xs md:text-sm text-slate-400">
                            "So, we would implement horizontal scaling using a pub/sub cluster like Redis or NATS. To persist connection states, we'd distribute client nodes..."
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {activeStep === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left"
                      >
                        <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex flex-col justify-center items-center text-center">
                          <span className="text-xs text-slate-500 font-mono uppercase mb-2">Overall Mock Score</span>
                          <span className="text-4xl font-extrabold text-indigo-400 font-outfit">84 <span className="text-sm font-normal text-slate-500">/ 100</span></span>
                          <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full mt-3">Proficient</span>
                        </div>
                        <div className="space-y-2">
                          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-900/60 flex justify-between items-center text-xs">
                            <span className="text-slate-400">Technical Logic:</span>
                            <span className="font-bold text-white">88%</span>
                          </div>
                          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-900/60 flex justify-between items-center text-xs">
                            <span className="text-slate-400">Linguistic Clarity:</span>
                            <span className="font-bold text-white">82%</span>
                          </div>
                          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-900/60 flex justify-between items-center text-xs">
                            <span className="text-slate-400">Pacing (wpm):</span>
                            <span className="font-bold text-emerald-400">118 (Optimal)</span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeStep === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4 text-left"
                      >
                        <div className="p-4 rounded-xl bg-slate-950 border border-slate-900">
                          <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider font-mono">Quiz Question</span>
                          <h4 className="text-xs md:text-sm font-bold text-slate-200 mt-1 font-outfit">
                            "What technique prevents client connection stampede (thundering herd) on a scaled websocket gateway?"
                          </h4>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="p-3 rounded-lg bg-slate-950 border border-slate-900 text-slate-400">A) Dynamic Sharding</div>
                          <div className="p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-bold flex items-center justify-between">
                            <span>B) Jitter Backoff</span>
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <div className="p-3 rounded-lg bg-slate-950 border border-slate-900 text-slate-400">C) Heartbeat Decay</div>
                          <div className="p-3 rounded-lg bg-slate-950 border border-slate-900 text-slate-400">D) Token Buckets</div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Footer Controls */}
                <div className="flex justify-between items-center pt-4 border-t border-slate-900 mt-6 text-xs text-slate-500 font-mono">
                  <span>Interactive Preview</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setActiveStep(prev => (prev === 0 ? 3 : prev - 1))}
                      className="px-2 py-1 bg-slate-950 border border-slate-900 rounded hover:border-slate-800 transition-colors"
                    >
                      Prev
                    </button>
                    <button
                      onClick={() => setActiveStep(prev => (prev === 3 ? 0 : prev + 1))}
                      className="px-2 py-1 bg-slate-950 border border-slate-900 rounded hover:border-slate-800 transition-colors"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Assessment Domains Section */}
      <section id="domains" className="py-24 border-t border-slate-900/60 relative">
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] rounded-full bg-violet-600/5 blur-3xl -z-10 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 font-outfit">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono">Curriculum Focus</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Interview Assessment Domains</h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed font-sans">
              We cover both deep computer science theory and standard logical architectural challenges, prepping you for realistic corporate requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Domain 1: System Design */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-2xl border border-slate-900 bg-slate-900/20 flex flex-col justify-between h-[450px] relative overflow-hidden group border-glow"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl -z-10 group-hover:bg-indigo-500/10 transition-colors"></div>
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                    <Layers className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/10">Architecture</span>
                </div>
                <h3 className="text-2xl font-extrabold text-white">System Design & Scaling</h3>
                <p className="text-slate-400 text-sm mt-3 leading-relaxed font-sans">
                  Design complex microservices, replication pipelines, cache topologies, load balancers, and CDN integration schemes. Focus heavily on CAP Theorem, database partitioning, and scaling models.
                </p>
              </div>

              {/* Vector architectural visualization preview */}
              <div className="h-44 rounded-xl bg-slate-950/60 border border-slate-900/60 p-4 flex flex-col justify-center overflow-hidden relative">
                {/* Visualizing simple system components */}
                <div className="flex justify-around items-center relative z-10">
                  <div className="flex flex-col items-center gap-1">
                    <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300">Client</span>
                    <span className="w-0.5 h-8 border-l border-dashed border-indigo-500/30" />
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <span className="px-2.5 py-1 rounded-md bg-indigo-950/60 border border-indigo-500/20 text-[10px] font-mono text-indigo-400 font-bold">API Gateway</span>
                    <div className="flex gap-4">
                      <span className="w-0.5 h-6 border-l border-dashed border-indigo-500/30" />
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300">Microservice</span>
                    <span className="w-0.5 h-8 border-l border-dashed border-indigo-500/30" />
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                  <div className="w-[80%] h-[80%] rounded-full border border-dashed border-indigo-500" />
                </div>
              </div>
            </motion.div>

            {/* Domain 2: Algorithms */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="p-8 rounded-2xl border border-slate-900 bg-slate-900/20 flex flex-col justify-between h-[450px] relative overflow-hidden group border-glow"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl -z-10 group-hover:bg-purple-500/10 transition-colors"></div>
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/10">Algorithms</span>
                </div>
                <h3 className="text-2xl font-extrabold text-white">Algorithms & Coding</h3>
                <p className="text-slate-400 text-sm mt-3 leading-relaxed font-sans">
                  Practice complex data structures, trees, graph traversals, dynamic programming, and complexity assessments. The coach critiques space-time trade-offs and code structure quality.
                </p>
              </div>

              {/* Code editor editor snippet representation */}
              <div className="h-44 rounded-xl bg-slate-950/60 border border-slate-900/60 p-4 font-mono text-[10px] text-slate-400 flex flex-col justify-center select-none overflow-hidden relative">
                <div className="text-left space-y-1">
                  <p className="text-indigo-400">function <span className="text-violet-400">findMinPath</span>(matrix) &#123;</p>
                  <p className="pl-4 text-slate-500">// Dynamic programming base array</p>
                  <p className="pl-4">const dp = Array(n).fill(Infinity);</p>
                  <p className="pl-4 text-pink-400">for <span className="text-slate-300">(let i = 0; i &lt; n; i++) &#123;</span></p>
                  <p className="pl-8">dp[i] = matrix[0][i] + Math.min(dp[i-1], dp[i]);</p>
                  <p className="pl-4">&#125;</p>
                  <p className="text-indigo-400">&#125;</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
              </div>
            </motion.div>

            {/* Domain 3: Behavioral */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-2xl border border-slate-900 bg-slate-900/20 flex flex-col justify-between h-[450px] relative overflow-hidden group border-glow"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-pink-500/5 rounded-full blur-3xl -z-10 group-hover:bg-pink-500/10 transition-colors"></div>
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-pink-400 bg-pink-500/10 px-2.5 py-1 rounded-full border border-pink-500/10">Leadership</span>
                </div>
                <h3 className="text-2xl font-extrabold text-white">Behavioral & HR Logic</h3>
                <p className="text-slate-400 text-sm mt-3 leading-relaxed font-sans">
                  Master the STAR (Situation, Task, Action, Result) method. AuraPrep critiques emotional intelligence, conflict management, scope prioritizing, and alignment with corporate leadership principles.
                </p>
              </div>

              {/* Conversational timeline visual preview */}
              <div className="h-44 rounded-xl bg-slate-950/60 border border-slate-900/60 p-4 flex flex-col justify-center gap-3 overflow-hidden relative">
                <div className="flex gap-3 justify-start">
                  <span className="w-6 h-6 rounded-full bg-pink-500/20 border border-pink-500/20 flex items-center justify-center text-[10px] font-bold text-pink-400">STAR</span>
                  <div className="max-w-[80%] rounded-xl bg-slate-900/80 border border-slate-800/80 px-3 py-2 text-left text-[10px] text-slate-300">
                    S: Cloud database crashed during peak Black Friday sales.
                  </div>
                </div>
                <div className="flex gap-3 justify-end font-sans">
                  <div className="max-w-[80%] rounded-xl bg-indigo-950/40 border border-indigo-500/20 px-3 py-2 text-left text-[10px] text-indigo-300">
                    A: Multi-threaded snapshot failover deployed, traffic rerouted to replicas.
                  </div>
                  <span className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500/20 flex items-center justify-center text-[10px] font-bold text-indigo-400">YOU</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
              </div>
            </motion.div>

            {/* Domain 4: CS Core */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="p-8 rounded-2xl border border-slate-900 bg-slate-900/20 flex flex-col justify-between h-[450px] relative overflow-hidden group border-glow"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/5 rounded-full blur-3xl -z-10 group-hover:bg-emerald-500/10 transition-colors"></div>
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <Database className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/10">Theory</span>
                </div>
                <h3 className="text-2xl font-extrabold text-white">CS Core & Databases</h3>
                <p className="text-slate-400 text-sm mt-3 leading-relaxed font-sans">
                  Bridge theoretical gaps in relational engine locks, transaction levels, thread concurrency, memory models, network packets, and security filters. Quizzes adapt dynamically.
                </p>
              </div>

              {/* Database relational visualization preview */}
              <div className="h-44 rounded-xl bg-slate-950/60 border border-slate-900/60 p-4 flex items-center justify-around gap-2 select-none overflow-hidden relative">
                <div className="rounded-lg bg-slate-900 border border-slate-800 p-2 text-left font-mono text-[9px] w-28 text-slate-400">
                  <div className="border-b border-slate-800 pb-1 text-emerald-400 text-[10px] font-bold">USERS_TABLE</div>
                  <div>id : INTEGER [PK]</div>
                  <div>email : VARCHAR</div>
                  <div>updated_at : TS</div>
                </div>
                <span className="text-slate-600 font-mono text-xs">&larr; JOIN &rarr;</span>
                <div className="rounded-lg bg-slate-900 border border-slate-800 p-2 text-left font-mono text-[9px] w-28 text-slate-400">
                  <div className="border-b border-slate-800 pb-1 text-indigo-400 text-[10px] font-bold">MOCKS_TABLE</div>
                  <div>id : INTEGER [PK]</div>
                  <div>user_id : INT [FK]</div>
                  <div>grade : INTEGER</div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 border-t border-slate-900/60 bg-slate-950/30 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-8 font-outfit">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left text column */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono">Platform Benefits</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Why Builders Choose AuraPrep
              </h2>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed font-sans">
                Traditional platforms offer static booklets or raw questionnaires. AuraPrep replicates authentic high-pressure interview loops with instantaneous logical feedback.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => navigateToAuth('signup')}
                  className="px-6 py-3 font-semibold bg-indigo-950/40 hover:bg-indigo-900/40 text-indigo-300 hover:text-white border border-indigo-500/20 rounded-xl transition-all flex items-center gap-2"
                >
                  Create Free Account
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right grid benefits column */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: <Zap className="w-5 h-5" />,
                  title: "Instant Scoring & Diagnostics",
                  desc: "Recieve comprehensive logical review logs, filler frequency analytics, and scoreboards seconds after responding."
                },
                {
                  icon: <Lock className="w-5 h-5" />,
                  title: "Strict Privacy Policies",
                  desc: "Your records, transcripts, CV metadata, and scoring indices are fully encrypted and never shared."
                },
                {
                  icon: <Smartphone className="w-5 h-5" />,
                  title: "Responsive Mobile Support",
                  desc: "Practice interview quizzes, optimize resumes, or check stats on the fly from tablet or mobile screens."
                },
                {
                  icon: <LineChart className="w-5 h-5" />,
                  title: "Historical Progress Tracking",
                  desc: "Monitor how logic parameters improve over successive mock runs, highlighting recurring weakness vectors."
                },
                {
                  icon: <Award className="w-5 h-5" />,
                  title: "Handcrafted Coding Evaluator",
                  desc: "Evaluations grade algorithmic trade-offs, edge-case vulnerability handling, and runtime execution loops."
                },
                {
                  icon: <Activity className="w-5 h-5" />,
                  title: "Speech Articulation Coaching",
                  desc: "Receive coaching on pacing, pronunciation pauses, and filler word filtering to build confident communication."
                }
              ].map((benefit, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-slate-900/30 border border-slate-900 flex gap-4 items-start hover:border-slate-800 transition-colors duration-250">
                  <div className="p-2 shrink-0 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/10">
                    {benefit.icon}
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-white text-sm">{benefit.title}</h4>
                    <p className="text-slate-400 text-xs mt-1.5 leading-relaxed font-sans">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistics / Counter Section */}
      <section className="py-20 border-t border-slate-900/60 bg-gradient-to-b from-slate-950 to-slate-900/40 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-8 font-outfit">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: 120000, suffix: "+", label: "Mock Sessions Completed" },
              { value: 94, suffix: "%", label: "Placement Rate at Top Tech" },
              { value: 3, suffix: "x", label: "Faster Preparation Cycle" },
              { value: 180, suffix: "+", label: "CS Adaptive Quiz Domains" }
            ].map((stat, idx) => (
              <div key={idx} className="text-center space-y-2">
                <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-slate-400 text-xs md:text-sm font-medium font-sans">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 border-t border-slate-900/60 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-8 font-outfit">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono">Success Stories</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Loved by Ambitious Engineers</h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed font-sans">
              Find out how candidates transitioned into senior engineer roles at elite tech and SaaS businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 font-sans">
            {[
              {
                quote: "AuraPrep changed how I prepared. The system design mock was hyper-focused on caching and replica syncing, which literally came up in my actual Stripe loop. Landing my dream job would have taken twice as long without the real-time pacing feedback.",
                author: "Sarah Jenkins",
                role: "Senior Staff Engineer at Stripe",
                color: "from-indigo-500/10 to-indigo-600/5",
                avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              },
              {
                quote: "The Resume ATS Analyzer is pure gold. It flagged formatting gaps in my CV that would have gotten me rejected automatically. Combined with the adaptive React quizzes, I felt 100% prepared.",
                author: "David Chen",
                role: "Frontend Dev at Vercel",
                color: "from-violet-500/10 to-violet-600/5",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              },
              {
                quote: "Most AI prep sites feel generic. AuraPrep is handcrafted for developers. The voice-based AI coach grills you like a real engineering manager, checking both your technical accuracy and STAR communication style.",
                author: "Elena Rostova",
                role: "Tech Lead at Linear",
                color: "from-pink-500/10 to-pink-600/5",
                avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              }
            ].map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`p-8 rounded-2xl border border-slate-900 bg-gradient-to-br ${t.color} flex flex-col justify-between relative overflow-hidden`}
              >
                <Quote className="absolute top-6 right-6 w-8 h-8 text-white/5 pointer-events-none" />
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed text-left font-outfit">
                    "{t.quote}"
                  </p>
                </div>

                <div className="flex items-center gap-4 pt-6 border-t border-slate-900/60 mt-6">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="w-10 h-10 rounded-full border border-slate-800 object-cover"
                  />
                  <div className="text-left">
                    <h4 className="text-sm font-bold text-white leading-none font-outfit">{t.author}</h4>
                    <span className="text-[10px] text-slate-400 mt-1.5 block font-mono">{t.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 border-t border-slate-900/60 bg-slate-950/40 relative">
        <div className="max-w-4xl mx-auto px-6 font-outfit">
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono">Common Questions</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Frequently Asked Questions</h2>
            <p className="text-slate-400 text-sm md:text-base font-sans">
              Got queries about mock setups or privacy policies? We have answers.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "How realistic are the mock interviews?",
                a: "AuraPrep simulates authentic audio and text-based interview loops modeled after the hiring standards of top-tier firms. It adjusts dynamically based on your responses, grilling you on edge cases."
              },
              {
                q: "How does the ATS Resume Profiler work?",
                a: "It parses your CV's text structure and extracts keywords, project phrasing, and core metrics, checking them against automated scanner filters. You get detailed, line-by-line optimization suggestions."
              },
              {
                q: "Is my mock interview data secure?",
                a: "Absolutely. AuraPrep takes privacy seriously. Your transcripts, audio records, resume files, and scores are fully encrypted in transit and at rest, and are never shared with third parties."
              },
              {
                q: "Who is AuraPrep designed for?",
                a: "It is designed for computer science students, frontend/backend engineers, system architects, and tech leaders aiming to land roles at premium SaaS, FAANG, or high-growth startup platforms."
              },
              {
                q: "Can I customize my target job profile?",
                a: "Yes! You can choose standard presets (e.g. Senior Frontend Engineer, DevOps Lead) or enter a custom job description. The AI Coach will tailor the mock questions and ATS profile score specifically to your target."
              }
            ].map((faq, idx) => (
              <FAQItem
                key={idx}
                question={faq.q}
                answer={faq.a}
                isOpen={openFAQ === idx}
                onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 border-t border-slate-900/60 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px] -z-10 pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 font-outfit">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-12 md:p-16 rounded-3xl bg-slate-900/30 border border-slate-900 backdrop-blur-md text-center space-y-8 border-glow relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-indigo-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-950/40 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider font-mono">
              Ready to Accelerate?
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-none max-w-3xl mx-auto">
              Land your next senior engineering role.
            </h2>
            <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed font-sans">
              Create your account, upload your CV, and start mock loops with our AI speech coach today. No credit card required.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigateToAuth('signup')}
                className="w-full sm:w-auto px-8 py-4 font-bold bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-xl shadow-xl shadow-indigo-500/10 hover:shadow-indigo-500/25 transition-all duration-200 flex items-center justify-center gap-2"
              >
                Sign Up & Start Free
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <button
                onClick={() => scrollToSection('faq')}
                className="w-full sm:w-auto px-8 py-4 font-bold text-slate-300 hover:text-white hover:bg-slate-900 border border-slate-800 rounded-xl transition-all duration-200"
              >
                Contact Partnerships
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="border-t border-slate-900/60 bg-slate-950 py-16 px-6 md:px-8 relative overflow-hidden font-sans">
        <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-6 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <BrainCircuit className="w-6 h-6 text-white" />
              </div>
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-400 bg-clip-text text-transparent font-outfit">
                AuraPrep
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              The premium, AI-powered preparation simulator for mock speech loops, resume optimizations, and software engineering metrics diagnostics.
            </p>
            {/* Systems Status Indicator */}
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider font-semibold">All Systems Operational</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 text-left space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">Navigation</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><button onClick={() => scrollToSection('home')} className="hover:text-indigo-400 transition-colors">Home</button></li>
              <li><button onClick={() => scrollToSection('features')} className="hover:text-indigo-400 transition-colors">Features</button></li>
              <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-indigo-400 transition-colors">How It Works</button></li>
              <li><button onClick={() => scrollToSection('domains')} className="hover:text-indigo-400 transition-colors">Assessment Domains</button></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-3 text-left space-y-4 font-outfit">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">Contact Details</h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-sans">
              <li className="text-slate-200 font-semibold text-sm">J.A.K.S.S.Jayakody</li>
              <li>Phone: <a href="tel:0777104701" className="text-indigo-400 hover:underline">0777104701</a></li>
              <li>General Support: <a href="mailto:support@auraprep.ai" className="text-indigo-400 hover:underline">support@auraprep.ai</a></li>
              <li className="pt-1 text-[10px] text-slate-500 font-mono">Address: 100 Pine Street &bull; San Francisco, CA 94111</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-3 text-left space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">Newsletter Subscription</h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              Get weekly updates on engineering system design and common coding prompts.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                placeholder="name@domain.com"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                required
              />
              <button
                type="submit"
                className="px-3.5 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500">
          <span>&copy; {new Date().getFullYear()} AuraPrep Inc. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Security Disclosures</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
