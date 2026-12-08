import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import AuthPages from './pages/AuthPages';
import Dashboard from './pages/Dashboard';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import MockInterview from './pages/MockInterview';
import QuizModule from './pages/QuizModule';
import History from './pages/History';
import AdminPanel from './pages/AdminPanel';
import Home from './pages/Home';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-slate-400 bg-slate-950 font-sans">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-indigo-500 mr-3"></div>
        Authorizing session context...
      </div>
    );
  }

  // Route protection wrapper
  const PrivateRoute = ({ children, requiredRole }) => {
    const token = localStorage.getItem('token');
    if (!token) {
      return <Navigate to="/" replace />;
    }
    if (requiredRole && user?.role !== requiredRole) {
      return <Navigate to="/dashboard" replace />;
    }
    return children;
  };

  return (
    <Router>
      <Routes>
        {/* Auth routes */}
        <Route 
          path="/login" 
          element={
            user ? <Navigate to="/dashboard" replace /> : <AuthPages onLoginSuccess={handleLoginSuccess} />
          } 
        />
        <Route
          path="/register"
          element={
            user ? <Navigate to="/dashboard" replace /> : <AuthPages onLoginSuccess={handleLoginSuccess} />
          }
        />

        {/* Public Landing Page */}
        <Route path="/" element={<Home user={user} onLogout={handleLogout} />} />

        {/* Secured Application Routes */}
        <Route
          path="/*"
          element={
            <PrivateRoute>
              <div className="flex min-h-screen bg-slate-950 text-slate-100 font-sans">
                {/* Sidebar Left Navigation */}
                <Sidebar user={user} onLogout={handleLogout} />

                {/* Main Content Area */}
                <main className="flex-1 ml-64 min-h-screen overflow-x-hidden">
                  <Routes>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/resume" element={<ResumeAnalyzer />} />
                    <Route path="/interview" element={<MockInterview />} />
                    <Route path="/quiz" element={<QuizModule />} />
                    <Route path="/history" element={<History />} />
                    
                    {/* Admin routes */}
                    <Route 
                      path="/admin" 
                      element={
                        <PrivateRoute requiredRole="admin">
                          <AdminPanel />
                        </PrivateRoute>
                      } 
                    />
                    
                    {/* Catch all */}
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                  </Routes>
                </main>
              </div>
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}
