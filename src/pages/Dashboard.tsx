import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { User } from 'firebase/auth';
import { TrendingUp, FileCheck, Send, Clock, ArrowRight, Briefcase, Sparkles, Zap, Target } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Dashboard({ user }: { user: User }) {
  const stats = [
    { label: 'Total Resumes', value: '3', icon: FileCheck, color: 'text-blue-600' },
    { label: 'Apps Sent', value: '12', icon: Send, color: 'text-green-600' },
    { label: 'Avg Match', value: '85%', icon: TrendingUp, color: 'text-orange-600' },
    { label: 'Interviews', value: '2', icon: Clock, color: 'text-purple-600' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <header>
        <h1 className="text-3xl font-serif italic text-text-primary mb-2">Welcome back, {user.displayName?.split(' ')[0] || 'Guest'}</h1>
        <p className="text-text-secondary opacity-70">Here's how your career flow is looking today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-bg-secondary p-6 rounded-3xl border border-border-accent shadow-sm"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={stat.color}>
                <stat.icon size={24} />
              </div>
              <span className="text-2xl font-mono font-bold tracking-tight text-text-primary">{stat.value}</span>
            </div>
            <p className="text-xs uppercase tracking-widest font-semibold text-text-secondary opacity-60">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Smart Insights */}
          <div className="bg-text-primary text-bg-primary rounded-[2.5rem] p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <Sparkles size={120} />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-8">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">
                  <Zap size={12} className="text-yellow-400" /> AI Career Insight
                </div>
                <h2 className="text-2xl font-serif italic">"Your profile matches 4 new Senior Frontend roles at Top-Tier fintech companies."</h2>
                <p className="text-sm opacity-70 leading-relaxed max-w-xl">
                  Based on your latest resume update, we recommend targeting companies like Revolut or Monzo. Your React performance optimization skills are in high demand this week.
                </p>
              </div>
              <button className="bg-bg-primary text-text-primary px-8 py-4 rounded-2xl text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity shrink-0">
                View Recommendations
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-serif italic font-medium text-text-primary">Recent Activity</h2>
              <button className="text-sm font-medium text-text-secondary hover:text-text-primary flex items-center gap-2 group">
                View All <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { company: 'Google', role: 'Senior Developer', status: 'Applied', date: '2 hours ago' },
                { company: 'Stripe', role: 'Frontend Engineer', status: 'Optimizing', date: '5 hours ago' },
                { company: 'Airbnb', role: 'Product Coder', status: 'Draft', date: '1 day ago' },
              ].map((app, i) => (
                <div key={i} className="bg-bg-secondary p-6 rounded-2xl border border-border-accent flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-text-primary">{app.role}</h3>
                    <p className="text-sm text-text-secondary underline underline-offset-4 decoration-border-accent">{app.company}</p>
                  </div>
                  <div className="text-right">
                    <span className="block text-xs font-mono uppercase text-text-secondary opacity-60 mb-1">{app.date}</span>
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                      app.status === 'Applied' ? 'bg-green-100/10 text-green-600' : 
                      app.status === 'Optimizing' ? 'bg-orange-100/10 text-orange-600' : 'bg-bg-primary text-text-secondary'
                    )}>
                      {app.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-serif italic font-medium text-text-primary">Quick Actions</h2>
          <div className="space-y-3">
            <Link to="/resume-lab" className="block w-full text-left bg-text-primary text-bg-primary p-6 rounded-3xl hover:opacity-90 transition-opacity group">
              <Sparkles className="mb-4 opacity-40 group-hover:opacity-100 transition-opacity" />
              <h3 className="font-semibold mb-1">AI Resume Lab</h3>
              <p className="text-sm opacity-70">Surgically optimize your profile with Gemini.</p>
            </Link>
            <Link to="/interview-prep" className="block w-full text-left bg-bg-secondary border border-border-accent p-6 rounded-3xl hover:bg-bg-primary transition-colors group">
              <Zap className="mb-4 text-text-secondary group-hover:text-text-primary transition-colors" />
              <h3 className="font-semibold mb-1 text-text-primary">Interview Prep</h3>
              <p className="text-sm text-text-secondary opacity-70">Master your next round with mock sessions.</p>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
