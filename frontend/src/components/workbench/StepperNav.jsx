import React from 'react';
import { motion } from 'framer-motion';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Check } from 'lucide-react';

export default function StepperNav({ sections, currentStep, onStepClick }) {
  return (
    <ScrollArea className="w-full">
      <div className="flex gap-1 pb-2">
        {sections.map((section, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          const isClickable = index <= currentStep + 1;

          return (
            <motion.button
              key={section.id}
              onClick={() => isClickable && onStepClick(index)}
              className={`
                relative flex-shrink-0 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200
                ${isActive ? 'bg-primary text-primary-foreground' : ''}
                ${isCompleted ? 'bg-muted/50 text-foreground hover:bg-muted' : ''}
                ${!isActive && !isCompleted ? 'text-muted-foreground' : ''}
                ${isClickable && !isActive ? 'cursor-pointer hover:bg-muted/50' : ''}
                ${!isClickable ? 'opacity-50 cursor-not-allowed' : ''}
              `}
              whileHover={isClickable ? { y: -1 } : {}}
              whileTap={isClickable ? { scale: 0.98 } : {}}
            >
              <span className="flex items-center gap-2">
                <span className={`
                  w-5 h-5 rounded-full flex items-center justify-center text-xs
                  ${isActive ? 'bg-primary-foreground/20 text-primary-foreground' : ''}
                  ${isCompleted ? 'bg-success/20 text-success' : ''}
                  ${!isActive && !isCompleted ? 'bg-muted text-muted-foreground' : ''}
                `}>
                  {isCompleted ? <Check className="w-3 h-3" /> : index + 1}
                </span>
                <span className="hidden md:inline">{section.title}</span>
              </span>
              {isActive && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-foreground/50 rounded-full"
                  layoutId="activeStep"
                />
              )}
            </motion.button>
          );
        })}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
