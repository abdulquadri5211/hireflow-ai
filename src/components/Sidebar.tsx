import { Link, useLocation } from 'react-router-dom';
import { User, signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { LayoutDashboard, FileText, Briefcase, Settings, LogOut, Menu, X, Sun, Moon, Sparkles, Zap } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Sidebar({ user, toggleTheme, isDark }: { user: User, toggleTheme?: () => void, isDark?: boolean }) {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/resumes', icon: FileText, label: 'Resumes' },
    { path: '/resume-lab', icon: Sparkles, label: 'Resume Lab' },
    { path: '/jobs', icon: Briefcase, label: 'Job Board' },
    { path: '/applications', icon: Briefcase, label: 'Pipeline' },
    { path: '/interview-prep', icon: Zap, label: 'Interview Prep' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  const NavContent = () => (
    <div className="flex flex-col h-full p-6 bg-bg-primary">
      <div className="mb-12 flex items-center justify-between">
        <h1 className="text-2xl font-serif italic text-text-primary font-medium px-4">HireFlow</h1>
        {toggleTheme && (
          <button 
            onClick={toggleTheme}
            className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => setIsOpen(false)}
            className={cn(
              "flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300",
              location.pathname === item.path
                ? "bg-bg-secondary text-text-primary shadow-sm font-semibold border border-border-accent"
                : "text-text-secondary hover:bg-bg-secondary/50"
            )}
          >
            <item.icon size={20} className={cn(location.pathname === item.path ? "text-text-secondary" : "text-text-secondary opacity-60")} />
            <span className="text-sm uppercase tracking-widest font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-8 border-t border-border-accent">
        <div className="flex items-center gap-3 px-4 mb-6">
          {user.photoURL ? (
            <img src={user.photoURL} alt={user.displayName || ''} className="w-10 h-10 rounded-full border-2 border-bg-secondary shadow-sm" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-border-accent flex items-center justify-center text-text-secondary font-bold">
              {user.displayName?.charAt(0)}
            </div>
          )}
          <div className="flex flex-col">
            <span className="text-sm font-semibold truncate max-w-[120px]">{user.displayName}</span>
            <span className="text-[10px] text-text-secondary uppercase tracking-wider">Premium User</span>
          </div>
        </div>
        <button
          onClick={() => signOut(auth)}
          className="flex items-center gap-4 px-4 py-3 w-full text-text-secondary hover:text-text-primary transition-colors rounded-2xl hover:bg-bg-secondary/50"
        >
          <LogOut size={20} className="opacity-60" />
          <span className="text-sm uppercase tracking-widest font-medium">Log Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 bg-bg-secondary rounded-xl shadow-sm border border-border-accent"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-72 h-screen sticky top-0 border-r border-border-accent shrink-0">
        <NavContent />
      </aside>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-bg-primary/80 backdrop-blur-sm z-[40] md:hidden"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-bg-primary z-[45] md:hidden border-r border-border-accent"
            >
              <NavContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
