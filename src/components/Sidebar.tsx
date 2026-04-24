import React from 'react';
import { motion } from 'motion/react';
import { SOPStep, DocumentSize } from '../types';
import { CheckCircle2, Circle, RotateCcw, Info } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

interface SidebarProps {
  steps: SOPStep[];
  currentStepId: string;
  onStepSelect: (id: string) => void;
  onSizeChange: (size: DocumentSize) => void;
  completionData: { [stepId: string]: boolean };
  totalProgress: number;
  selectedSize: DocumentSize;
  onReset: () => void;
}

const AboutBubble: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  React.useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -10 }}
      className="absolute top-[13.5rem] left-10 right-10 bg-white border border-gray-100 shadow-2xl p-6 rounded-2xl z-[60] overflow-hidden"
    >
      <div className="absolute top-0 left-6 -translate-y-1/2 w-4 h-4 bg-white border-t border-l border-gray-100 rotate-45" />
      <p className="text-sm font-semibold text-gray-800 leading-relaxed mb-4 relative z-10">
        This SOP outlines how to set up, work in, and export neat and professional print files that will serve our clients well.
      </p>
      <div className="absolute bottom-0 left-0 h-1 bg-accent/20 w-full" />
      <motion.div 
        className="absolute bottom-0 left-0 h-1 bg-accent w-full origin-left"
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 5, ease: "linear" }}
      />
    </motion.div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ 
  steps, 
  currentStepId, 
  onStepSelect, 
  onSizeChange,
  completionData,
  totalProgress,
  selectedSize,
  onReset
}) => {
  const [showAbout, setShowAbout] = React.useState(false);
  const sizes: { id: DocumentSize; label: string; pages: string }[] = [
    { id: 'small', label: 'small', pages: '(≈1-2 pages)' },
    { id: 'medium', label: 'medium', pages: '(≈3-19 pages)' },
    { id: 'large', label: 'large', pages: '(≈20+ pages)' }
  ];

  return (
    <motion.div 
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed left-8 top-8 bottom-8 w-[29rem] liquid-glass rounded-[2.5rem] flex flex-col overflow-hidden z-40 border border-white"
    >
      <div className="p-10 pb-12">
        <h1 className="text-[2.65rem] font-semibold tracking-tight text-black mb-8 leading-[1.2] font-serif">
          How to Make Killer Print Pieces at Cassel Bear
        </h1>

        <button 
          onClick={() => setShowAbout(true)}
          className="flex items-center gap-2 text-sm font-bold tracking-[0.2em] uppercase text-gray-400 font-sans hover:text-accent transition-colors duration-300 mb-8 outline-none group"
        >
          <Info className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
          About this SOP
        </button>

        <div className="h-[1px] w-full bg-gray-200 mb-10" />

        <AnimatePresence>
          {showAbout && <AboutBubble onClose={() => setShowAbout(false)} />}
        </AnimatePresence>
        
        <div className="mb-10 space-y-4">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500 font-sans">
            Document Size
          </div>
          <div className="grid grid-cols-3 gap-3">
            {sizes.map((size) => (
              <button
                key={size.id}
                onClick={() => onSizeChange(size.id)}
                className="flex flex-col items-center group outline-none"
              >
                <div className={`
                  w-full py-3 rounded-xl text-sm font-bold uppercase tracking-[0.2em] transition-all duration-300
                  ${selectedSize === size.id 
                    ? 'bg-accent text-white shadow-lg shadow-accent/30 rounded-full' 
                    : 'bg-white/40 text-gray-500 hover:text-accent border border-white/50'}
                `}>
                  {size.label}
                </div>
                <span className={`text-[11px] mt-2 font-bold font-sans uppercase tracking-[0.2em] transition-all duration-300 ${selectedSize === size.id ? 'text-accent opacity-100' : 'text-gray-400 opacity-0 group-hover:opacity-100'}`}>
                  {size.pages}
                </span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="mt-8">
          <div className="h-[1px] w-full bg-gray-200" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
        {steps.map((step, idx) => {
          const isActive = currentStepId === step.id;
          const isComplete = completionData[step.id];
          
          return (
            <button
              key={step.id}
              onClick={() => onStepSelect(step.id)}
              className={`
                w-full text-left px-5 py-4 rounded-2xl transition-all duration-300 group flex items-start gap-4 outline-none
                ${isActive 
                  ? 'bg-accent text-white shadow-xl shadow-accent/20 scale-[1.02]' 
                  : 'hover:bg-white/40 text-gray-500 hover:text-accent'}
              `}
            >
              <div className="mt-1">
                {isComplete ? (
                  <CheckCircle2 className={`w-5 h-5 ${isActive ? 'text-white' : 'text-accent'}`} />
                ) : (
                  <Circle className={`w-5 h-5 ${isActive ? 'text-white/40' : 'text-gray-200'}`} />
                )}
              </div>
              <div className="flex-1">
                <div className={`text-sm font-bold uppercase tracking-[0.2em] mb-1 font-sans ${isActive ? 'text-white/70' : 'text-gray-400'}`}>
                  Step {idx + 1}
                </div>
                <div className={`text-base font-bold leading-tight ${isActive ? 'text-white' : 'text-gray-600'}`}>
                  {step.title}
                </div>
              </div>
            </button>
          );
        })}
      </div>
      
      <div className="p-8 pt-4">
         <div className="h-[1px] w-full bg-gray-100 mb-8" />
         <button 
           onClick={onReset}
           className="w-full flex items-center justify-center gap-3 text-sm font-bold tracking-[0.2em] uppercase text-gray-400 font-sans hover:text-accent transition-colors duration-300 group outline-none"
         >
           <RotateCcw className="w-4 h-4 transition-transform duration-500 group-hover:-rotate-180" />
           Start Over
         </button>
      </div>
    </motion.div>
  );
};

export default Sidebar;
