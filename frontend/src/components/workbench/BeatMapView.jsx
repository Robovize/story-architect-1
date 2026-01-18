import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useStory } from '@/context/StoryContext';
import { 
  BookOpen, 
  AlertTriangle, 
  ChevronRight,
  Lock,
  LockOpen,
  Expand
} from 'lucide-react';
import { BEAT_STRUCTURE } from '@/lib/storyData';

export default function BeatMapView({ onBeatClick, activeBeat, onExpandScene }) {
  const { state, toggleBeatLock } = useStory();
  const { beatMap, lockedBeats, consistencyWarnings } = state;

  if (!beatMap) return null;

  const getBeatWarnings = (beatId) => {
    return consistencyWarnings.filter(w => w.beatId === beatId);
  };

  const beatColors = [
    'bg-category-setting',
    'bg-primary',
    'bg-destructive',
    'bg-warning',
    'bg-category-character',
    'bg-category-supernatural',
    'bg-category-villain',
    'bg-category-curse',
    'bg-category-hero',
    'bg-success',
    'bg-category-resolution',
    'bg-info',
  ];

  return (
    <div className="workbench-card">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-heading text-xl font-semibold text-foreground">12-Beat Story Map</h2>
            <p className="text-sm text-muted-foreground">Click any beat to deepen • Lock to preserve on regeneration</p>
          </div>
        </div>

        {/* Consistency Warnings */}
        {consistencyWarnings.length > 0 && (
          <div className="mt-3 p-3 rounded-lg bg-warning/10 border border-warning/20">
            <div className="flex items-center gap-2 text-warning">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-sm font-medium">{consistencyWarnings.length} Consistency Warning{consistencyWarnings.length > 1 ? 's' : ''}</span>
            </div>
          </div>
        )}
      </div>

      <ScrollArea className="h-[550px]">
        <div className="p-4 space-y-3">
          {BEAT_STRUCTURE.map((beatDef, index) => {
            const beat = beatMap[beatDef.id];
            if (!beat) return null;
            
            const isActive = activeBeat === beatDef.id;
            const isLocked = lockedBeats.includes(beatDef.id);
            const warnings = getBeatWarnings(beatDef.id);

            return (
              <motion.div
                key={beatDef.id}
                className={`
                  rounded-lg border transition-all duration-200
                  ${isActive ? 'border-primary bg-primary/5' : 'border-border/50 hover:border-primary/30'}
                  ${isLocked ? 'ring-2 ring-primary/30' : ''}
                `}
                whileHover={{ x: 2 }}
              >
                {/* Beat Header */}
                <div 
                  className="p-3 cursor-pointer"
                  onClick={() => onBeatClick(beatDef.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full ${beatColors[index]} flex items-center justify-center text-xs font-bold text-white`}>
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-heading text-sm font-semibold text-foreground">{beatDef.name}</h3>
                        <p className="text-xs text-muted-foreground">{beatDef.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {warnings.length > 0 && (
                        <Badge variant="outline" className="text-warning border-warning/50 text-xs">
                          {warnings.length}
                        </Badge>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={(e) => { e.stopPropagation(); toggleBeatLock(beatDef.id); }}
                      >
                        {isLocked ? <Lock className="w-3 h-3 text-primary" /> : <LockOpen className="w-3 h-3" />}
                      </Button>
                      <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${isActive ? 'rotate-90' : ''}`} />
                    </div>
                  </div>

                  {/* Beat Content Preview */}
                  <div className="ml-8 space-y-1">
                    <p className="text-sm text-foreground">
                      <span className="text-muted-foreground">Action:</span> {beat.action}
                    </p>
                    {beat.why && (
                      <p className="text-xs text-muted-foreground">
                        <span className="text-info">Why:</span> {beat.why}
                      </p>
                    )}
                    {beat.cost && (
                      <p className="text-xs text-muted-foreground">
                        <span className="text-warning">Cost:</span> {beat.cost}
                      </p>
                    )}
                    {beat.consequence && (
                      <p className="text-xs text-muted-foreground">
                        <span className="text-destructive">Consequence:</span> {beat.consequence}
                      </p>
                    )}
                  </div>

                  {/* Warnings */}
                  {warnings.length > 0 && (
                    <div className="ml-8 mt-2 space-y-1">
                      {warnings.map((warning, i) => (
                        <div key={i} className="flex items-start gap-1 text-xs text-warning bg-warning/10 p-1.5 rounded">
                          <AlertTriangle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                          <span>{warning.message}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Expand to Scene */}
                {isActive && (
                  <div className="px-3 pb-3 border-t border-border/30 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => onExpandScene(beatDef.id)}
                    >
                      <Expand className="w-3 h-3 mr-1" />
                      Expand to Scene
                    </Button>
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
