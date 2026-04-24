import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChecklistItem, SOPStep } from '../types';
import { Check, Info, ArrowRight } from 'lucide-react';

interface ContentAreaProps {
  step: SOPStep;
  stepNumber: number;
  direction: number;
  checklistStates: { [checkId: string]: boolean };
  onToggleCheck: (checkId: string) => void;
  onNext: () => void;
  isNextDisabled: boolean;
  isLastStep: boolean;
  selectedSize: 'small' | 'medium' | 'large';
}

const ChecklistRow: React.FC<{
  item: ChecklistItem;
  checklistStates: { [id: string]: boolean };
  onToggle: (id: string) => void;
  level?: number;
}> = ({ item, checklistStates, onToggle, level = 0 }) => {
  const isCompleted = checklistStates[item.id];
  return (
    <div className="space-y-4">
      <button
        onClick={() => onToggle(item.id)}
        className={`group flex items-start text-left gap-6 transition-all duration-300 outline-none hover:-translate-y-0.5 ${level > 0 ? 'ml-12' : ''}`}
      >
        <div className={`
          relative top-1.5 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 border-2 shrink-0
          ${isCompleted 
            ? 'bg-accent border-accent text-white shadow-lg shadow-accent/30' 
            : 'bg-white border-gray-200 group-hover:border-accent group-hover:shadow-lg'}
        `}>
          {isCompleted && <Check className="w-4 h-4 text-white stroke-[4]" />}
        </div>
        <div className="flex-1">
          <p className={`text-xl font-medium leading-[1.6] transition-colors duration-300 ${isCompleted ? 'text-accent' : 'text-gray-700'}`}>
            {item.text}
          </p>
        </div>
      </button>

      {item.subItems && item.subItems.length > 0 && (
        <div className="grid gap-4 mt-2">
          {item.subItems.map(subItem => (
            <ChecklistRow 
              key={subItem.id} 
              item={subItem} 
              checklistStates={checklistStates}
              onToggle={onToggle}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const ContentArea: React.FC<ContentAreaProps> = ({ 
  step, 
  stepNumber,
  direction,
  checklistStates, 
  onToggleCheck, 
  onNext,
  isNextDisabled,
  isLastStep,
  selectedSize
}) => {
  const filteredSubsections = step.subsections
    .filter(sub => !sub.sizes || sub.sizes.includes(selectedSize))
    .map(sub => ({
      ...sub,
      checklist: sub.checklist.filter(item => !item.sizes || item.sizes.includes(selectedSize))
    }))
    .filter(sub => sub.checklist.length > 0);

  const displayDescription = step.descriptions ? (step.descriptions[selectedSize] ?? step.description) : step.description;
  const displayTips = step.tipsBySize?.[selectedSize] ?? step.tips;

  return (
    <div className="flex-1 flex justify-center items-start min-h-screen pt-48 pb-32 overflow-x-hidden">
      <div className="max-w-4xl w-full px-12 relative">
        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          <motion.div
            key={step.id}
            custom={direction}
            initial={(direction: number) => ({
              y: direction > 0 ? 200 : -200,
              opacity: 0,
              scale: 0.95
            })}
            animate={{ 
              y: 0, 
              opacity: 1,
              scale: 1 
            }}
            exit={(direction: number) => ({
              y: direction > 0 ? -200 : 200,
              opacity: 0,
              scale: 0.95
            })}
            transition={{ 
              duration: 0.6, 
              ease: [0.16, 1, 0.3, 1] 
            }}
            className="flex flex-col items-start text-left w-full"
          >
            <div className="mb-16">
              <div className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400 font-sans mb-8">
                Step {stepNumber}
              </div>
              <h1 className="text-6xl font-semibold tracking-tighter text-black mb-8 leading-tight font-serif">
                {step.title}
              </h1>
              {displayDescription && (
                <p className="text-2xl text-gray-400 font-serif font-semibold leading-relaxed max-w-2xl">
                  {displayDescription}
                </p>
              )}
            </div>

            <div className="w-full space-y-20">
              {filteredSubsections.map((sub) => (
                <div key={sub.id} className="space-y-10">
                  {sub.title && (
                    <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-accent font-sans">
                      {sub.title}
                    </h3>
                  ) }
                  <div className="grid gap-8">
                    {sub.checklist.map((item) => (
                      <ChecklistRow 
                        key={item.id} 
                        item={item} 
                        checklistStates={checklistStates}
                        onToggle={onToggleCheck}
                      />
                    ))}
                  </div>
                </div>
              ))}

              {displayTips && displayTips.length > 0 && (
                <div className="liquid-glass rounded-[2.5rem] p-12 text-left border border-white">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center shadow-lg shadow-accent/20">
                      <Info className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400 font-sans">Pro Tips</span>
                  </div>
                  <ul className="space-y-8">
                    {displayTips.map((tip, idx) => (
                      <li key={idx} className="flex gap-5 items-start text-base font-semibold leading-relaxed text-gray-500">
                        <div className="w-2 h-2 rounded-full bg-accent mt-2.5 shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-24 w-full flex justify-start">
              <button
                disabled={isNextDisabled}
                onClick={onNext}
                className={`
                  px-12 py-4 rounded-full font-bold uppercase tracking-[0.2em] text-sm flex items-center gap-4 transition-all duration-300
                  ${isNextDisabled 
                    ? 'opacity-40 grayscale cursor-not-allowed bg-gray-200 text-gray-400' 
                    : 'bg-black text-white hover:bg-accent shadow-2xl shadow-black/10 hover:shadow-accent/30 hover:scale-105 active:scale-95'}
                `}
              >
                {isLastStep ? 'Finish SOP' : 'Next'}
                {!isLastStep && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ContentArea;
