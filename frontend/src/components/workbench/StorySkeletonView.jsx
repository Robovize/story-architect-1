import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  AlertTriangle, 
  Info, 
  ChevronRight,
  BookOpen
} from 'lucide-react';

const sectionLabels = {
  setup: 'Setup',
  incitingIncident: 'Inciting Incident',
  escalation: 'Escalation',
  crisis: 'Crisis',
  resolution: 'Resolution',
};

const sectionColors = {
  setup: 'bg-category-setting',
  incitingIncident: 'bg-primary',
  escalation: 'bg-category-villain',
  crisis: 'bg-category-curse',
  resolution: 'bg-category-resolution',
};

export default function StorySkeletonView({ skeleton, flags, onSectionClick, activeSection }) {
  if (!skeleton) return null;

  const getSectionFlags = (sectionId) => {
    return flags.filter(f => f.section === sectionId);
  };

  return (
    <div className="workbench-card">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-heading text-2xl font-semibold text-foreground">Story Skeleton</h2>
            <p className="text-sm text-muted-foreground">Click any section to expand and refine</p>
          </div>
        </div>

        {/* Assumption Flags Summary */}
        {flags.length > 0 && (
          <div className="mt-4 p-3 rounded-lg bg-warning/10 border border-warning/20">
            <div className="flex items-center gap-2 text-warning mb-2">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-sm font-medium">{flags.length} Assumption Flag{flags.length > 1 ? 's' : ''}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Areas that may need attention are highlighted below.
            </p>
          </div>
        )}
      </div>

      <ScrollArea className="h-[500px]">
        <div className="p-6 space-y-6">
          {Object.entries(skeleton).map(([sectionId, bullets]) => {
            const sectionFlags = getSectionFlags(sectionId);
            const isActive = activeSection === sectionId;

            return (
              <motion.div
                key={sectionId}
                className={`
                  p-4 rounded-lg border transition-all duration-200 cursor-pointer
                  ${isActive ? 'border-primary bg-primary/5' : 'border-border/50 hover:border-primary/30 hover:bg-muted/20'}
                `}
                onClick={() => onSectionClick(sectionId)}
                whileHover={{ x: 4 }}
              >
                {/* Section Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full ${sectionColors[sectionId]}`} />
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {sectionLabels[sectionId]}
                    </h3>
                    {sectionFlags.length > 0 && (
                      <Badge variant="outline" className="text-warning border-warning/50">
                        {sectionFlags.length} flag{sectionFlags.length > 1 ? 's' : ''}
                      </Badge>
                    )}
                  </div>
                  <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${isActive ? 'rotate-90' : ''}`} />
                </div>

                {/* Bullets */}
                <ul className="space-y-2 ml-5">
                  {bullets.map((bullet, index) => (
                    <li key={index} className="narrative-list-item text-sm text-muted-foreground">
                      {bullet}
                    </li>
                  ))}
                </ul>

                {/* Inline Flags */}
                {sectionFlags.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {sectionFlags.map((flag, index) => (
                      <div 
                        key={index}
                        className={`
                          flex items-start gap-2 p-2 rounded text-xs
                          ${flag.severity === 'warning' ? 'bg-warning/10 text-warning' : 'bg-info/10 text-info'}
                        `}
                      >
                        {flag.severity === 'warning' ? (
                          <AlertTriangle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                        ) : (
                          <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                        )}
                        <span>{flag.message}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
