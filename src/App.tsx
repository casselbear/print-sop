import { useState, useMemo, useEffect } from 'react';
import { sopData } from './data/sopData';
import { DocumentSize, SOPStep } from './types';
import GridBackground from './components/GridBackground';
import Sidebar from './components/Sidebar';
import ContentArea from './components/ContentArea';
import Casselbot from './components/Casselbot';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [selectedSize, setSelectedSize] = useState<DocumentSize>('medium');
  const [currentStepId, setCurrentStepId] = useState<string>(sopData[0].id);
  const [direction, setDirection] = useState(0);

  const handleStepSelect = (newId: string) => {
    const currentIndex = filteredSteps.findIndex(s => s.id === currentStepId);
    const newIndex = filteredSteps.findIndex(s => s.id === newId);
    
    setDirection(newIndex > currentIndex ? 1 : -1);
    setCurrentStepId(newId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const [checklistStates, setChecklistStates] = useState<{ [checkId: string]: boolean }>({});

  // Filter steps based on selected size
  const filteredSteps = useMemo(() => {
    return sopData.filter(step => step.sizes.includes(selectedSize));
  }, [selectedSize]);

  // Handle size change
  const handleSizeChange = (newSize: DocumentSize) => {
    setSelectedSize(newSize);
    // If the current step isn't in the new size, reset to first available
    const newFiltered = sopData.filter(step => step.sizes.includes(newSize));
    if (!newFiltered.find(s => s.id === currentStepId)) {
      setCurrentStepId(newFiltered[0].id);
    }
  };

  // Current active step object
  const currentStep = useMemo(() => {
    return filteredSteps.find(s => s.id === currentStepId) || filteredSteps[0];
  }, [filteredSteps, currentStepId]);

  // Progress logic
  const stepCompletionData = useMemo(() => {
    const data: { [stepId: string]: boolean } = {};

    const isItemComplete = (item: any): boolean => {
      // If item is not for this size, it's "complete" (doesn't block)
      if (item.sizes && !item.sizes.includes(selectedSize)) return true;
      
      // Check current item
      if (item.required && !checklistStates[item.id]) return false;
      
      // Check sub-items
      if (item.subItems && item.subItems.length > 0) {
        return item.subItems.every((sub: any) => isItemComplete(sub));
      }
      
      return true;
    };

    filteredSteps.forEach(step => {
      const allRequiredChecked = step.subsections
        .filter(sub => !sub.sizes || sub.sizes.includes(selectedSize))
        .every(sub => 
          sub.checklist
            .filter(item => !item.sizes || item.sizes.includes(selectedSize))
            .every(item => isItemComplete(item))
        );
      data[step.id] = allRequiredChecked;
    });
    return data;
  }, [filteredSteps, checklistStates, selectedSize]);

  const totalProgress = useMemo(() => {
    const completedCount = Object.values(stepCompletionData).filter(Boolean).length;
    return (completedCount / filteredSteps.length) * 100;
  }, [stepCompletionData, filteredSteps]);

  // Is "Next" button disabled for current step?
  const isNextDisabled = !stepCompletionData[currentStepId];

  const handleToggleCheck = (checkId: string) => {
    setChecklistStates(prev => ({
      ...prev,
      [checkId]: !prev[checkId]
    }));
  };

  const handleReset = () => {
    setChecklistStates({});
    setCurrentStepId(filteredSteps[0].id);
    setDirection(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    const currentIndex = filteredSteps.findIndex(s => s.id === currentStepId);
    if (currentIndex < filteredSteps.length - 1) {
      setDirection(1);
      setCurrentStepId(filteredSteps[currentIndex + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isLastStep = filteredSteps.findIndex(s => s.id === currentStepId) === filteredSteps.length - 1;

  // Initialize currentStepId if it's invalid for the starting size
  useEffect(() => {
    if (!filteredSteps.find(s => s.id === currentStepId)) {
      setCurrentStepId(filteredSteps[0].id);
    }
  }, [selectedSize]);

  return (
    <div className="min-h-screen text-black flex">
      <GridBackground />
      
      <Sidebar 
        steps={filteredSteps}
        currentStepId={currentStepId}
        onStepSelect={handleStepSelect}
        onSizeChange={handleSizeChange}
        completionData={stepCompletionData}
        totalProgress={totalProgress}
        selectedSize={selectedSize}
        onReset={handleReset}
      />

      <main className="flex-1 ml-[34rem]">
        <ContentArea 
          step={currentStep}
          stepNumber={filteredSteps.findIndex(s => s.id === currentStepId) + 1}
          direction={direction}
          checklistStates={checklistStates}
          onToggleCheck={handleToggleCheck}
          onNext={handleNext}
          isNextDisabled={isNextDisabled}
          isLastStep={isLastStep}
          selectedSize={selectedSize}
        />
      </main>

      <Casselbot />

      {/* Completion Overlay if 100% */}
      <AnimatePresence>
        {totalProgress === 100 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-black/10 flex items-center justify-center pointer-events-none"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white p-12 rounded-[3rem] shadow-[0_0_100px_rgba(0,0,0,0.2)] text-center pointer-events-auto border-4 border-black"
            >
              <div className="text-8xl mb-6">🎯</div>
              <h2 className="text-4xl font-black italic mb-4">You're Print-Ready!</h2>
              <p className="text-gray-500 font-bold uppercase tracking-widest text-sm mb-8">All steps completed for {selectedSize} document.</p>
              <button 
                onClick={() => setChecklistStates({})} 
                className="bg-black text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs"
              >
                Reset Checklist
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
