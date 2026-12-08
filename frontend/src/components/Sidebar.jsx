import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  BookOpen, 
  History, 
  ShieldAlert, 
  LogOut, 
  User,
  BrainCircuit
} from 'lucide-react';

export default function Sidebar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/', { replace: true });
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, role: 'student' },
    { name: 'Resume Analyzer', path: '/resume', icon: FileText, role: 'student' },
    { name: 'Mock Interview', path: '/interview', icon: MessageSquare, role: 'student' },
    { name: 'Quiz Module', path: '/quiz', icon: BookOpen, role: 'student' },
    { name: 'History', path: '/history', icon: History, role: 'student' },
    { name: 'Admin Panel', path: '/admin', icon: ShieldAlert, role: 'admin' },
  ];

  const filteredItems = navItems.filter(item => {
    if (item.role === 'admin') {
      return user && user.role === 'admin';
    }
    return true;
  });

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-screen fixed left-0 top-0 z-20">
      {/* Brand logo */}
      <div className="p-5 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <BrainCircuit className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="font-extrabold text-sm leading-tight tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-400 bg-clip-text text-transparent">
            AI-Powered<br />Interview Simulator
          </h1>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {filteredItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-600/10' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`
            }
          >
            <item.icon className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
            <span className="font-medium text-sm">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* User profile / Logout */}
      <div className="p-4 border-t border-slate-800 bg-slate-900/50">
        <div className="flex items-center gap-3 px-2 py-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
            <User className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="overflow-hidden">
            <h4 className="font-semibold text-sm text-white truncate">{user?.name || 'Guest User'}</h4>
            <p className="text-[10px] text-indigo-400 font-mono uppercase tracking-wider">
              {user?.role === 'admin' ? 'Administrator' : 'Student'}
            </p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-800 hover:border-red-950/30 hover:bg-red-950/20 text-slate-400 hover:text-red-400 transition-all duration-200 text-sm font-medium"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}
