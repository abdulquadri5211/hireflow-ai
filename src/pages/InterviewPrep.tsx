import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User } from 'firebase/auth';
import { 
  Mic, 
  MessageSquare, 
  Zap, 
  ChevronRight, 
  Play, 
  RotateCcw, 
  Trophy, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  Sparkles,
  Search,
  Building2
} from 'lucide-react';
import { generateInterviewQuestions, evaluateInterviewAnswer } from '../services/gemini';
import { cn } from '../lib/utils';

interface Question {
  question: string;
  category: string;
}

export default function InterviewPrep({ user }: { user: User }) {
  const [role, setRole] = useState('Frontend Engineer');
  const [company, setCompany] = useState('Google');
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentStep, setCurrentStep] = useState<'setup' | 'practice' | 'results'>('setup');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [evaluations, setEvaluations] = useState<any[]>([]);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const startPractice = async () => {
    setLoading(true);
    try {
      const data = await generateInterviewQuestions(role, company, jobDescription);
      setQuestions(data.questions);
      setCurrentStep('practice');
      setCurrentQuestionIndex(0);
      setAnswers([]);
    } catch (error) {
      console.error('Error starting practice:', error);
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    const newAnswers = [...answers, currentAnswer];
    setAnswers(newAnswers);
    
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setCurrentAnswer('');
    } else {
      // Evaluate all answers
      setIsEvaluating(true);
      setCurrentStep('results');
      try {
        const evals = await Promise.all(
          questions.map((q, idx) => 
            evaluateInterviewAnswer(q.question, newAnswers[idx], role)
          )
        );
        setEvaluations(evals);
      } catch (error) {
        console.error('Error evaluating answers:', error);
      } finally {
        setIsEvaluating(false);
      }
    }
  };

  const totalScore = evaluations.reduce((acc, curr) => acc + (curr.score || 0), 0) / (evaluations.length || 1);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <header>
        <h1 className="text-3xl font-serif italic text-text-primary mb-2">Interview Prep Lab</h1>
        <p className="text-text-secondary opacity-70">Sharpen your skills with AI-powered mock interviews.</p>
      </header>

      <AnimatePresence mode="wait">
        {currentStep === 'setup' && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-bg-secondary rounded-[2.5rem] border border-border-accent p-12 shadow-sm space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest font-bold text-text-secondary opacity-50 flex items-center gap-2">
                  <Search size={12} /> Target Role
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-bg-primary border border-border-accent rounded-2xl p-4 focus:outline-none focus:border-text-primary transition-colors text-text-primary font-medium"
                  placeholder="e.g. Senior Software Engineer"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest font-bold text-text-secondary opacity-50 flex items-center gap-2">
                  <Building2 size={12} /> Company
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full bg-bg-primary border border-border-accent rounded-2xl p-4 focus:outline-none focus:border-text-primary transition-colors text-text-primary font-medium"
                  placeholder="e.g. Stripe"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest font-bold text-text-secondary opacity-50 flex items-center gap-2">
                <MessageSquare size={12} /> Job Description (Optional)
              </label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="w-full bg-bg-primary border border-border-accent rounded-2xl p-6 h-40 focus:outline-none focus:border-text-primary transition-colors text-text-primary resize-none leading-relaxed"
                placeholder="Paste the job description here for hyper-targeted questions..."
              />
            </div>

            <button
              onClick={startPractice}
              disabled={loading}
              className="w-full bg-text-primary text-bg-primary p-6 rounded-3xl hover:opacity-90 transition-all font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 shadow-xl shadow-black/10 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Synthesizing Interview...</span>
                </>
              ) : (
                <>
                  <Play size={18} />
                  <span>Start Mock Interview</span>
                </>
              )}
            </button>
          </motion.div>
        )}

        {currentStep === 'practice' && questions.length > 0 && (
          <motion.div
            key="practice"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="px-4 py-1.5 bg-text-primary text-bg-primary rounded-full text-[10px] font-bold uppercase tracking-widest">
                  Question {currentQuestionIndex + 1} of {questions.length}
                </div>
                <span className="text-xs font-mono text-text-secondary opacity-50 uppercase tracking-tighter">
                  {questions[currentQuestionIndex].category}
                </span>
              </div>
              <div className="flex gap-1">
                {questions.map((_, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "h-1 w-8 rounded-full transition-colors",
                      i <= currentQuestionIndex ? "bg-text-primary" : "bg-border-accent"
                    )}
                  />
                ))}
              </div>
            </div>

            <div className="bg-bg-secondary rounded-[2.5rem] border border-border-accent p-12 shadow-sm space-y-8">
              <h2 className="text-2xl md:text-3xl font-serif italic text-text-primary leading-tight">
                "{questions[currentQuestionIndex].question}"
              </h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-text-secondary opacity-50">
                    Your Response
                  </label>
                  <button className="flex items-center gap-2 text-xs font-bold text-text-primary opacity-60 hover:opacity-100 transition-opacity">
                    <Mic size={14} /> Use Voice
                  </button>
                </div>
                <textarea
                  value={currentAnswer}
                  onChange={(e) => setCurrentAnswer(e.target.value)}
                  className="w-full bg-bg-primary border border-border-accent rounded-[2rem] p-8 h-48 focus:outline-none focus:border-text-primary transition-colors text-text-primary resize-none leading-relaxed text-lg"
                  placeholder="Record or type your answer here..."
                />
              </div>

              <div className="flex gap-4">
                <button
                  onClick={submitAnswer}
                  disabled={!currentAnswer.trim()}
                  className="flex-1 bg-text-primary text-bg-primary p-6 rounded-3xl hover:opacity-90 transition-all font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 disabled:opacity-30"
                >
                  <span>{currentQuestionIndex === questions.length - 1 ? 'Finish Interview' : 'Next Question'}</span>
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {currentStep === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            <div className="bg-text-primary text-bg-primary rounded-[3rem] p-12 text-center space-y-6 relative overflow-hidden">
               <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-0 right-0 p-8 opacity-10"
              >
                <Trophy size={200} />
              </motion.div>

              <div className="relative z-10">
                <Sparkles className="mx-auto mb-4 text-[#F5F5F0]" />
                <h2 className="text-4xl font-serif italic">Interview Completed</h2>
                <div className="mt-8 flex flex-col items-center">
                  {isEvaluating ? (
                    <div className="flex flex-col items-center gap-4">
                      <Loader2 size={48} className="animate-spin opacity-50" />
                      <p className="font-mono text-xs uppercase tracking-widest opacity-80">AI Evaluation in progress...</p>
                    </div>
                  ) : (
                    <>
                      <div className="text-7xl font-mono font-bold mb-2">{Math.round(totalScore)}%</div>
                      <p className="text-sm font-semibold uppercase tracking-widest opacity-70">Overall Readiness Score</p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {!isEvaluating && evaluations.length > 0 && (
              <div className="space-y-6">
                <h3 className="text-xl font-serif italic text-text-primary">Detailed Breakdown</h3>
                <div className="grid grid-cols-1 gap-6">
                  {questions.map((q, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-bg-secondary rounded-[2rem] border border-border-accent p-8 space-y-6"
                    >
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono uppercase text-text-secondary opacity-50">{q.category}</span>
                          <h4 className="font-semibold text-lg text-text-primary">Q: {q.question}</h4>
                        </div>
                        <div className="text-2xl font-mono font-bold text-text-primary">{evaluations[i]?.score}%</div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-border-accent">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-green-600">
                            <CheckCircle2 size={12} /> Key Strengths
                          </div>
                          <p className="text-sm text-text-secondary leading-relaxed">{evaluations[i]?.strengths}</p>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-orange-600">
                            <AlertCircle size={12} /> Areas for Growth
                          </div>
                          <p className="text-sm text-text-secondary leading-relaxed">{evaluations[i]?.improvements}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="flex gap-4 pt-8">
                  <button
                    onClick={() => setCurrentStep('setup')}
                    className="flex-1 bg-bg-secondary border border-border-accent text-text-primary p-6 rounded-3xl hover:bg-bg-primary transition-all font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3"
                  >
                    <RotateCcw size={18} />
                    <span>Try Another Round</span>
                  </button>
                  <button className="flex-1 bg-text-primary text-bg-primary p-6 rounded-3xl hover:opacity-90 transition-all font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3">
                    <Sparkles size={18} />
                    <span>Generate Prep Guide</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
