import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send, Bot, User as UserIcon, Loader2, Minimize2, Maximize2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import Markdown from 'react-markdown';
import { cn } from '../lib/utils';

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: "Hello! I'm your HireFlow Career Co-pilot. How can I help you accelerate your career today?" }
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
      const prompt = `
        You are a world-class career coach and job search expert. 
        Your goal is to help the user land their dream job using specialized AI strategies.
        Keep your advice actionable, precise, and encouraging.
        User context: Using HireFlow AI platform.
        
        Current conversation:
        ${messages.map(m => `${m.role}: ${m.content}`).join('\n')}
        user: ${userMessage}
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      setMessages(prev => [...prev, { role: 'assistant', content: text }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I encountered an error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="w-16 h-16 bg-text-primary text-bg-primary rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group"
          >
            <Bot size={28} className="group-hover:rotate-12 transition-transform" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-bg-primary" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: 20, opacity: 0, scale: 0.9 }}
            animate={{ 
              y: 0, 
              opacity: 1, 
              scale: 1,
              height: isMinimized ? '64px' : '600px'
            }}
            exit={{ y: 20, opacity: 0, scale: 0.9 }}
            className={cn(
              "bg-bg-secondary w-[400px] rounded-[2.5rem] border border-border-accent shadow-[0_20px_50px_rgba(0,0,0,0.2)] flex flex-col overflow-hidden transition-all duration-300",
              isMinimized && "rounded-full"
            )}
          >
            {/* Header */}
            <div className="p-4 px-6 border-b border-border-accent flex items-center justify-between bg-text-primary text-bg-primary">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-bg-primary/20 flex items-center justify-center">
                  <Bot size={18} />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest">Career Co-pilot</h3>
                  {!isMinimized && <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-[8px] font-bold uppercase opacity-60">Systems Active</span>
                  </div>}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1.5 hover:bg-bg-primary/10 rounded-lg transition-colors"
                >
                  {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-bg-primary/10 rounded-lg transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
                  {messages.map((m, i) => (
                    <div key={i} className={cn(
                      "flex gap-4 max-w-[85%]",
                      m.role === 'user' ? "ml-auto flex-row-reverse" : ""
                    )}>
                      <div className={cn(
                        "w-8 h-8 rounded-xl shrink-0 flex items-center justify-center",
                        m.role === 'user' ? "bg-bg-primary" : "bg-text-primary"
                      )}>
                        {m.role === 'user' ? <UserIcon size={16} className="text-text-secondary" /> : <Bot size={16} className="text-bg-primary" />}
                      </div>
                      <div className={cn(
                        "p-4 rounded-[1.5rem] text-sm leading-relaxed",
                        m.role === 'user' 
                          ? "bg-bg-primary text-text-primary rounded-tr-none" 
                          : "bg-bg-secondary border border-border-accent text-text-primary rounded-tl-none shadow-sm"
                      )}>
                        <Markdown className="prose prose-sm dark:prose-invert">
                          {m.content}
                        </Markdown>
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-xl bg-text-primary flex items-center justify-center">
                        <Bot size={16} className="text-bg-primary" />
                      </div>
                      <div className="bg-bg-secondary border border-border-accent p-4 rounded-[1.5rem] rounded-tl-none flex items-center gap-2">
                        <Loader2 size={16} className="animate-spin text-text-secondary" />
                        <span className="text-xs font-mono uppercase tracking-widest text-text-secondary">Thinking...</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input */}
                <div className="p-4 px-6 border-t border-border-accent bg-bg-primary/30">
                  <form 
                    onSubmit={(e) => { e.preventDefault(); sendMessage(); }}
                    className="relative flex items-center"
                  >
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Ask your co-pilot anything..."
                      className="w-full bg-bg-secondary border border-border-accent rounded-2xl py-4 pl-6 pr-14 focus:outline-none focus:border-text-primary transition-colors text-sm shadow-inner"
                    />
                    <button 
                      type="submit"
                      disabled={!input.trim() || loading}
                      className="absolute right-2 p-2 bg-text-primary text-bg-primary rounded-xl hover:opacity-90 disabled:opacity-30 transition-all"
                    >
                      <Send size={16} />
                    </button>
                  </form>
                  <p className="mt-3 text-[8px] text-center uppercase tracking-widest font-bold text-text-secondary opacity-40">
                    Powered by Gemini 3.0 Flash Pro Lab
                  </p>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
