import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, signInWithGoogle } from './lib/firebase';
import Dashboard from './pages/Dashboard';
import Resumes from './pages/Resumes';
import Jobs from './pages/Jobs';
import Applications from './pages/Applications';
import InterviewPrep from './pages/InterviewPrep';
import ResumeLab from './pages/ResumeLab';
import Settings from './pages/Settings';
import Landing from './pages/Landing';
import Sidebar from './components/Sidebar';
import OnboardingTour from './components/OnboardingTour';
import AIAssistant from './components/AIAssistant';
import { motion, AnimatePresence } from 'motion/react';
import { LogIn, X } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isExploring, setIsExploring] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [showTour, setShowTour] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
             (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
      if (u) setIsExploring(false);
      
      // Check if user should see the tour
      const hasSeenTour = localStorage.getItem('hasSeenTour');
      if (u && !hasSeenTour) {
        setShowTour(true);
      }
    });
    return () => unsubscribe();
  }, []);

  // Show tour for explorers too
  useEffect(() => {
    if (isExploring && !localStorage.getItem('hasSeenTour')) {
      setShowTour(true);
    }
  }, [isExploring]);

  const handleTourComplete = () => {
    setShowTour(false);
    localStorage.setItem('hasSeenTour', 'true');
  };

  // Timer to show login prompt after 60 seconds of exploration
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isExploring && !user) {
      timer = setTimeout(() => {
        setShowLoginPrompt(true);
      }, 45000); // 45 seconds of preview
    }
    return () => clearTimeout(timer);
  }, [isExploring, user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-bg-primary">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-2xl font-serif italic text-text-secondary"
        >
          HireFlow AI
        </motion.div>
      </div>
    );
  }

  if (!user && !isExploring) {
    return <Landing onExplore={() => setIsExploring(true)} />;
  }

  const GUEST_USER = { displayName: 'Guest Explorer', email: 'guest@hireflow.ai', photoURL: null } as any;

  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-bg-primary text-text-primary">
        {/* If user is not logged in but exploring, we provide a placeholder user object for standard views */}
        <Sidebar user={user || GUEST_USER} toggleTheme={toggleTheme} isDark={isDark} />
        
        <main className="flex-1 overflow-auto p-8 pt-12 md:pt-8 relative">
          {!user && (
            <div className="bg-text-primary text-bg-primary p-3 mb-6 rounded-2xl flex items-center justify-between px-6 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-[10px] uppercase tracking-widest font-bold">Preview Mode — Sign in to save your progress</span>
              </div>
              <button 
                onClick={signInWithGoogle}
                className="bg-bg-primary text-text-primary px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider hover:opacity-80 transition-opacity"
              >
                Sign In
              </button>
            </div>
          )}

          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Dashboard user={user || GUEST_USER} />} />
              <Route path="/resumes" element={<Resumes user={user || GUEST_USER} />} />
              <Route path="/resume-lab" element={<ResumeLab user={user || GUEST_USER} />} />
              <Route path="/jobs" element={<Jobs user={user || GUEST_USER} />} />
              <Route path="/applications" element={<Applications user={user || GUEST_USER} />} />
              <Route path="/interview-prep" element={<InterviewPrep user={user || GUEST_USER} />} />
              <Route path="/settings" element={<Settings user={user || GUEST_USER} toggleTheme={toggleTheme} isDark={isDark} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>

          {user && <AIAssistant />}

          {/* Login Modal Prompt */}
          <AnimatePresence>
            {showTour && <OnboardingTour onComplete={handleTourComplete} />}
            {showLoginPrompt && !user && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-text-primary/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ scale: 0.9, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  className="bg-bg-secondary rounded-[2.5rem] p-12 max-w-sm w-full text-center relative"
                >
                  <button 
                    onClick={() => setShowLoginPrompt(false)}
                    className="absolute top-6 right-6 text-text-secondary hover:text-text-primary"
                  >
                    <X size={20} />
                  </button>
                  <h2 className="text-3xl font-serif italic mb-4">Unlock Full Access</h2>
                  <p className="text-text-secondary text-sm mb-8 leading-relaxed">
                    You've seen how HireFlow works. Sign in now to start optimizing your actual resume and automate your career growth.
                  </p>
                  <button
                    onClick={signInWithGoogle}
                    className="w-full flex items-center justify-center gap-3 bg-text-primary text-bg-primary px-8 py-5 rounded-2xl hover:opacity-90 transition-all font-bold uppercase tracking-widest text-xs shadow-xl shadow-black/20"
                  >
                    <LogIn size={20} />
                    <span>Continue with Google</span>
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </BrowserRouter>
  );
}

