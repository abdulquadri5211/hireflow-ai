import { motion } from 'motion/react';
import { signInWithGoogle } from '../lib/firebase';
import { LogIn } from 'lucide-react';

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F5F0] p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-3xl p-12 shadow-sm border border-[#E4E3E0]"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif italic text-[#141414] mb-2 font-medium">HireFlow AI</h1>
          <p className="text-[#5A5A40] opacity-70">Elevate your career journey with AI</p>
        </div>

        <button
          onClick={signInWithGoogle}
          className="w-full flex items-center justify-center gap-3 bg-[#5A5A40] text-white px-6 py-4 rounded-2xl hover:bg-[#4A4A30] transition-colors font-medium shadow-lg shadow-[#5A5A40]/20"
        >
          <LogIn size={20} />
          <span>Continue with Google</span>
        </button>

        <div className="mt-12 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#E4E3E0] flex items-center justify-center shrink-0">
              <span className="text-sm font-mono text-[#5A5A40]">01</span>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#141414]">AI Optimization</h3>
              <p className="text-sm text-[#5A5A40] opacity-80">Tailor your resume for every job automatically.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#E4E3E0] flex items-center justify-center shrink-0">
              <span className="text-sm font-mono text-[#5A5A40]">02</span>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#141414]">Smart Tracking</h3>
              <p className="text-sm text-[#5A5A40] opacity-80">Track all your applications in one professional dashboard.</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
