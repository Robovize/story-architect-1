import React from 'react';
import { motion } from 'framer-motion';
import { Layers, BookOpen, Sparkles, RefreshCw, Check } from 'lucide-react';

const phases = [
  { id: 1, name: 'Assembly', icon: Layers },
  { id: 2, name: 'Skeleton', icon: BookOpen },
  { id: 3, name: 'Deepening', icon: Sparkles },
  { id: 4, name: 'Regenerate', icon: RefreshCw },
];

export default function PhaseIndicator({ currentPhase }) {
  return (
    <div className="flex items-center justify-center">
      <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/20 border border-border/50">
        {phases.map((phase, index) => {
          const isActive = phase.id === currentPhase;
          const isCompleted = phase.id < currentPhase;
          const Icon = phase.icon;

          return (
            <React.Fragment key={phase.id}>
              <motion.div
                className={`
                  flex items-center gap-2 px-3 py-1.5 rounded-md transition-all duration-200
                  ${isActive ? 'bg-primary/20 text-primary' : ''}
                  ${isCompleted ? 'text-success' : ''}
                  ${!isActive && !isCompleted ? 'text-muted-foreground' : ''}
                `}
                animate={isActive ? { scale: [1, 1.02, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                <div className={`
                  w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium
                  ${isActive ? 'bg-primary text-primary-foreground' : ''}
                  ${isCompleted ? 'bg-success/20 text-success' : ''}
                  ${!isActive && !isCompleted ? 'bg-muted text-muted-foreground' : ''}
                `}>
                  {isCompleted ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Icon className="w-3.5 h-3.5" />
                  )}
                </div>
                <span className="hidden sm:block text-sm font-medium">{phase.name}</span>
              </motion.div>
              {index < phases.length - 1 && (
                <div className={`
                  w-8 h-px transition-colors
                  ${index < currentPhase - 1 ? 'bg-success' : 'bg-border'}
                `} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
