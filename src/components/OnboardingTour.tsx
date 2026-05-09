import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';

interface TourStep {
  title: string;
  description: string;
  target: string;
  position: 'bottom' | 'top' | 'left' | 'right';
}

const steps: TourStep[] = [
  {
    title: "Welcome to HireFlow",
    description: "Your AI-powered career co-pilot. Let's take a quick look at how to land your next role faster.",
    target: "header",
    position: 'bottom'
  },
  {
    title: "AI Resume Engine",
    description: "Upload your resume here. Our Gemini engine will optimize it for every specific job you target.",
    target: "[href='/resumes']",
    position: 'right'
  },
  {
    title: "Smart Job Board",
    description: "Browse curated roles and use 'Auto-Apply' to submit tailored applications in seconds.",
    target: "[href='/jobs']",
    position: 'right'
  },
  {
    title: "Automation Secrets",
    description: "Securely manage your credentials and job preferences to fuel the automation engine.",
    target: "[href='/settings']",
    position: 'right'
  }
];

export default function OnboardingTour({ onComplete }: { onComplete: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    const updatePosition = () => {
      const element = document.querySelector(steps[currentStep].target);
      if (element) {
        setTargetRect(element.getBoundingClientRect());
      }
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, [currentStep]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  if (!targetRect) return null;

  return (
    <div className="fixed inset-0 z-[200] pointer-events-none">
      {/* Dimmed Background Overlay */}
      <div className="absolute inset-0 bg-[#141414]/40 backdrop-blur-[2px] transition-opacity duration-500" />

      {/* Spotlight Effect */}
      <motion.div
        animate={{
          x: targetRect.left - 8,
          y: targetRect.top - 8,
          width: targetRect.width + 16,
          height: targetRect.height + 16,
        }}
        className="absolute bg-white/10 border-2 border-white rounded-2xl shadow-[0_0_0_9999px_rgba(20,20,20,0.4)] pointer-events-auto"
      />

      {/* Tour Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
            left: targetRect.left + (steps[currentStep].position === 'right' ? targetRect.width + 24 : 0),
            top: targetRect.top + (steps[currentStep].position === 'bottom' ? targetRect.height + 24 : 0),
          }}
          exit={{ opacity: 0, scale: 0.9, y: 10 }}
          className="absolute bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 max-w-sm pointer-events-auto z-[210]"
          style={{
            transform: steps[currentStep].position === 'right' ? 'translateY(-50%)' : 'translateX(-50%)',
            top: steps[currentStep].position === 'right' ? targetRect.top + targetRect.height / 2 : undefined,
            left: steps[currentStep].position === 'bottom' ? targetRect.left + targetRect.width / 2 : undefined,
          }}
        >
          <button
            onClick={onComplete}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={18} />
          </button>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-[#5A5A40] opacity-50">
              <span className="bg-[#F5F5F0] px-2 py-0.5 rounded">Step {currentStep + 1} of {steps.length}</span>
            </div>
            <h3 className="text-xl font-serif italic font-medium text-[#141414]">
              {steps[currentStep].title}
            </h3>
            <p className="text-sm text-[#5A5A40] leading-relaxed">
              {steps[currentStep].description}
            </p>

            <div className="flex items-center justify-between pt-6">
              <div className="flex gap-1">
                {steps.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      i === currentStep ? 'w-4 bg-[#141414]' : 'w-1 bg-gray-200'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                {currentStep > 0 && (
                  <button
                    onClick={handlePrev}
                    className="p-2 text-[#5A5A40] hover:bg-gray-50 rounded-xl transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                )}
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 bg-[#141414] text-white px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest"
                >
                  {currentStep === steps.length - 1 ? (
                    <>
                      <span>Finish</span>
                      <CheckCircle2 size={14} />
                    </>
                  ) : (
                    <>
                      <span>Next</span>
                      <ChevronRight size={14} />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Connect Arrow Placeholder */}
          <div className={`absolute w-4 h-4 bg-white rotate-45 border-l border-t border-gray-100 ${
            steps[currentStep].position === 'right' ? '-left-2 top-1/2 -translate-y-1/2' : '-top-2 left-1/2 -translate-x-1/2'
          }`} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
