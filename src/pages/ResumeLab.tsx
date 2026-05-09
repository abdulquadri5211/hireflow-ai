import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User } from 'firebase/auth';
import { 
  Sparkles, 
  Wand2, 
  RotateCcw, 
  Save, 
  FileText, 
  Layout, 
  Type, 
  CheckCircle2, 
  Loader2,
  Undo2,
  Redo2,
  Eye
} from 'lucide-react';
import { optimizeResume } from '../services/gemini';
import Markdown from 'react-markdown';
import { cn } from '../lib/utils';

export default function ResumeLab({ user }: { user: User }) {
  const [content, setContent] = useState('# John Doe\n\nSoftware Engineer with 5 years of experience in React and Node.js...');
  const [jobDescription, setJobDescription] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [history, setHistory] = useState<string[]>([content]);
  const [previewMode, setPreviewMode] = useState(false);

  const handleOptimize = async () => {
    if (!jobDescription.trim()) return;
    setIsOptimizing(true);
    try {
      const optimized = await optimizeResume(content, jobDescription);
      setContent(optimized);
      setHistory(prev => [...prev.slice(-9), optimized]);
    } catch (error) {
      console.error('Optimization error:', error);
    } finally {
      setIsOptimizing(false);
    }
  };

  const undo = () => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1);
      setHistory(newHistory);
      setContent(newHistory[newHistory.length - 1]);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto space-y-8"
    >
      <header className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-text-primary text-bg-primary rounded-xl">
              <Sparkles size={20} />
            </div>
            <h1 className="text-3xl font-serif italic text-text-primary font-medium">Resume AI Lab</h1>
          </div>
          <p className="text-text-secondary opacity-70 italic">Refine your professional narrative with Gemini-powered precision.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setPreviewMode(!previewMode)}
            className="flex items-center gap-2 px-6 py-3 bg-bg-secondary border border-border-accent rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-bg-primary transition-all"
          >
            {previewMode ? <Layout size={16} /> : <Eye size={16} />}
            <span>{previewMode ? 'Edit Mode' : 'Preview PDF'}</span>
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-text-primary text-bg-primary rounded-2xl text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all shadow-xl shadow-black/10">
            <Save size={16} />
            <span>Save Version</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-250px)]">
        {/* Sidebar Panel */}
        <div className="lg:col-span-4 space-y-6 flex flex-col">
          <div className="bg-bg-secondary rounded-[2.5rem] border border-border-accent p-8 space-y-6 flex-1 flex flex-col">
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest font-bold text-text-secondary opacity-50 flex items-center gap-2">
                <Target size={12} /> Target Job Description
              </label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the target role description here..."
                className="w-full bg-bg-primary border border-border-accent rounded-2xl p-6 h-64 focus:outline-none focus:border-text-primary transition-colors text-text-primary resize-none text-sm leading-relaxed"
              />
            </div>

            <div className="space-y-4 pt-4 border-t border-border-accent">
              <h3 className="text-xs font-bold uppercase tracking-widest text-text-primary opacity-60">AI Commands</h3>
              <div className="grid grid-cols-1 gap-2">
                {[
                  'Enhance power verbs',
                  'Focus on achievements',
                  'Quantum technical depth',
                  'Shorten for impact',
                ].map(cmd => (
                  <button 
                    key={cmd}
                    className="w-full text-left p-4 bg-bg-primary border border-border-accent rounded-xl text-[10px] font-bold uppercase tracking-widest hover:border-text-primary transition-all flex items-center justify-between group"
                  >
                    <span>{cmd}</span>
                    <Wand2 size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-6">
              <button
                onClick={handleOptimize}
                disabled={isOptimizing || !jobDescription.trim()}
                className="w-full bg-text-primary text-bg-primary p-6 rounded-3xl hover:opacity-90 transition-all font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 disabled:opacity-30"
              >
                {isOptimizing ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Optimizing...</span>
                  </>
                ) : (
                  <>
                    <Wand2 size={18} />
                    <span>Run Optimization</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Editor Wrapper */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex items-center justify-between px-4">
            <div className="flex gap-2">
              <button 
                onClick={undo}
                disabled={history.length <= 1}
                className="p-3 bg-bg-secondary border border-border-accent rounded-xl text-text-secondary disabled:opacity-20 hover:text-text-primary transition-colors"
              >
                <Undo2 size={18} />
              </button>
              <button className="p-3 bg-bg-secondary border border-border-accent rounded-xl text-text-secondary opacity-20 cursor-not-allowed">
                <Redo2 size={18} />
              </button>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-mono text-text-secondary opacity-40 uppercase tracking-widest">
              <span>Markdown Supported</span>
              <span>•</span>
              <span>Draft Saved 2m ago</span>
            </div>
          </div>

          <div className="flex-1 bg-white rounded-[2.5rem] border border-border-accent shadow-inner relative overflow-hidden flex">
            {previewMode ? (
              <div className="flex-1 overflow-y-auto p-16 prose prose-lg prose-slate dark:prose-invert max-w-none">
                <Markdown>{content}</Markdown>
              </div>
            ) : (
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="flex-1 p-16 focus:outline-none text-slate-800 text-lg font-sans leading-relaxed resize-none bg-transparent"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

import { Target } from 'lucide-react';
