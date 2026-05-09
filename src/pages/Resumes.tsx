import { motion } from 'motion/react';
import { User } from 'firebase/auth';
import { Plus, FileText, Download, Edit3, Trash2, Wand2 } from 'lucide-react';
import { useState } from 'react';

export default function Resumes({ user }: { user: User }) {
  const [resumes] = useState([
    { id: '1', name: 'Software Engineer Principal', date: 'May 8, 2026', score: 92 },
    { id: '2', name: 'Generic Tech Resume', date: 'April 20, 2026', score: 74 },
  ]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8 max-w-5xl mx-auto"
    >
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif italic text-text-primary mb-2 font-medium">Your Resumes</h1>
          <p className="text-text-secondary opacity-70">Manage and optimize your professional profiles.</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-text-primary text-bg-primary px-6 py-3 rounded-2xl hover:opacity-90 transition-all font-medium whitespace-nowrap">
          <Plus size={18} />
          <span>New Resume</span>
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resumes.map((resume, i) => (
          <motion.div
            key={resume.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-bg-secondary rounded-3xl border border-border-accent p-8 shadow-sm group hover:border-text-primary transition-colors relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 flex gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
              <button className="p-2 bg-bg-primary rounded-xl hover:bg-border-accent transition-colors text-text-secondary">
                <Edit3 size={16} />
              </button>
              <button className="p-2 bg-bg-primary rounded-xl hover:bg-red-50 hover:text-red-600 transition-colors text-text-secondary">
                <Trash2 size={16} />
              </button>
            </div>

            <div className="w-12 h-12 bg-bg-primary rounded-2xl flex items-center justify-center mb-6">
              <FileText size={24} className="text-text-secondary" />
            </div>

            <h3 className="text-xl font-semibold text-text-primary mb-1">{resume.name}</h3>
            <p className="text-sm font-mono text-text-secondary opacity-60 mb-8 lowercase tracking-tighter">Updated: {resume.date}</p>

            <div className="flex items-center justify-between pt-6 border-t border-border-accent">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest font-bold text-text-secondary opacity-40">ATS Score</span>
                <div className="flex items-center gap-2">
                  <div className="text-2xl font-mono font-bold text-text-primary">{resume.score}</div>
                  <div className="h-1.5 w-24 bg-border-accent rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${resume.score}%` }}
                      className="h-full bg-text-primary"
                    />
                  </div>
                </div>
              </div>
              <button className="flex items-center gap-2 bg-bg-primary text-text-primary px-4 py-2 rounded-xl text-sm font-semibold hover:bg-border-accent transition-colors">
                <Download size={14} />
                <span>PDF</span>
              </button>
            </div>

            <button className="mt-6 w-full flex items-center justify-center gap-2 border border-text-primary text-text-primary p-4 rounded-2xl hover:bg-text-primary hover:text-bg-primary transition-all font-semibold uppercase tracking-widest text-xs">
              <Wand2 size={16} />
              <span>Optimize for Job</span>
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
