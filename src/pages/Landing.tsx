import { motion } from 'motion/react';
import { ArrowRight, Zap, Target, Shield, Briefcase, ChevronRight } from 'lucide-react';
import { signInWithGoogle } from '../lib/firebase';

export default function Landing({ onExplore }: { onExplore: () => void }) {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-bg-primary/80 backdrop-blur-md border-b border-border-accent">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-serif italic font-medium tracking-tight">HireFlow AI</div>
          <div className="hidden md:flex items-center gap-12 text-sm uppercase tracking-widest font-semibold text-text-secondary">
            <a href="#features" className="hover:text-text-primary transition-colors">Process</a>
            <a href="#security" className="hover:text-text-primary transition-colors">Security</a>
            <button onClick={signInWithGoogle} className="text-text-primary border-b-2 border-text-primary pb-1">Sign In</button>
          </div>
          <button 
            onClick={onExplore}
            className="bg-text-primary text-bg-primary px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all shadow-xl shadow-black/10"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-8"
          >
            <span className="inline-block px-4 py-2 bg-border-accent rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary">
              The Future of Career Growth
            </span>
            <h1 className="text-6xl md:text-8xl font-serif italic leading-[1.1] tracking-tight">
              Automate your <br />
              <span className="text-text-secondary">career velocity.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-text-secondary leading-relaxed opacity-80">
              HireFlow AI combines state-of-the-art LLMs with automated browser workflows to land you interviews while you sleep. Professional, secure, and entirely seamless.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
              <button 
                onClick={onExplore}
                className="w-full sm:w-auto bg-text-primary text-bg-primary px-12 py-5 rounded-full font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 group"
              >
                Launch Platform <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                className="w-full sm:w-auto px-8 py-5 text-text-secondary font-semibold text-sm flex items-center justify-center gap-2"
              >
                Learn the Process <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-32 bg-bg-secondary px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-6">
              <div className="w-16 h-16 bg-bg-primary rounded-3xl flex items-center justify-center">
                <Zap size={32} className="text-text-secondary" />
              </div>
              <h3 className="text-2xl font-serif italic font-medium text-text-primary">ATS Optimization</h3>
              <p className="text-text-secondary leading-relaxed">
                Our Gemini-powered engine rewrites your resume for every application, ensuring a 90%+ match score before the first human ever sees it.
              </p>
            </div>
            <div className="space-y-6">
              <div className="w-16 h-16 bg-bg-primary rounded-3xl flex items-center justify-center">
                <Target size={32} className="text-text-secondary" />
              </div>
              <h3 className="text-2xl font-serif italic font-medium text-text-primary">Auto-Apply Workflows</h3>
              <p className="text-text-secondary leading-relaxed">
                Sit back while our platform handles form filling, cover letter generation, and application submission across major job boards.
              </p>
            </div>
            <div className="space-y-6">
              <div className="w-16 h-16 bg-bg-primary rounded-3xl flex items-center justify-center">
                <Shield size={32} className="text-text-secondary" />
              </div>
              <h3 className="text-2xl font-serif italic font-medium text-text-primary">Enterprise Security</h3>
              <p className="text-text-secondary leading-relaxed">
                Bank-grade encryption for your credentials and a secure session management system that protects your data and privacy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Call to Action */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto bg-text-primary rounded-[3rem] p-12 md:p-24 text-center space-y-12 overflow-hidden relative">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-20 -right-20 opacity-10"
          >
            <Briefcase size={400} className="text-bg-primary" />
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl text-bg-primary font-serif italic leading-[1.2]">
            Join 5,000+ engineers <br className="hidden md:block" /> scaling their careers.
          </h2>
          <button 
            onClick={signInWithGoogle}
            className="bg-bg-primary text-text-primary px-16 py-6 rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:scale-105 transition-transform"
          >
            Start For Free Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border-accent text-center">
        <p className="text-[10px] uppercase tracking-widest font-bold text-text-secondary opacity-40">
          © 2026 HireFlow AI. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
