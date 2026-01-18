import React from 'react';
import { useStory } from '@/context/StoryContext';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Swords, Clock, Flame } from 'lucide-react';
import { CONFLICT_TYPES, CONFLICT_STAKES, TIME_PRESSURES } from '@/lib/storyData';

export default function ConflictSection() {
  const { state, updateConflict } = useStory();

  const handleConflictTypeSelect = (typeId) => {
    updateConflict({ type: typeId });
  };

  const handleStakeToggle = (stakeId) => {
    const currentStakes = state.conflict.stakes || [];
    const newStakes = currentStakes.includes(stakeId)
      ? currentStakes.filter(s => s !== stakeId)
      : currentStakes.length < 3 ? [...currentStakes, stakeId] : currentStakes;
    updateConflict({ stakes: newStakes });
  };

  const handleTimePressureSelect = (pressureId) => {
    updateConflict({ timePressure: pressureId });
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/20">
        <div className="flex items-center gap-2 text-destructive mb-2">
          <Swords className="w-4 h-4" />
          <span className="text-sm font-medium">Conflict Engine</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Structured conflict prevents generic output. Define what drives your story's tension.
        </p>
      </div>

      {/* Conflict Type */}
      <div className="space-y-3">
        <Label className="text-sm font-medium flex items-center gap-2">
          <Flame className="w-4 h-4 text-destructive" />
          Central Conflict Type (select one)
        </Label>
        <ScrollArea className="h-[200px] pr-4">
          <div className="space-y-2">
            {CONFLICT_TYPES.map((conflict) => (
              <div
                key={conflict.id}
                className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                  state.conflict.type === conflict.id
                    ? 'border-destructive/50 bg-destructive/5'
                    : 'border-border/50 hover:border-border'
                }`}
                onClick={() => handleConflictTypeSelect(conflict.id)}
              >
                <div className={`w-4 h-4 rounded-full border-2 mt-0.5 flex items-center justify-center ${
                  state.conflict.type === conflict.id ? 'border-destructive' : 'border-muted-foreground'
                }`}>
                  {state.conflict.type === conflict.id && (
                    <div className="w-2 h-2 rounded-full bg-destructive" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-sm">{conflict.label}</p>
                  <p className="text-xs text-muted-foreground">{conflict.description}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Stakes */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">
          Stakes (select 1-3)
        </Label>
        <p className="text-xs text-muted-foreground">What's at risk if the conflict isn't resolved?</p>
        <div className="grid grid-cols-3 gap-2">
          {CONFLICT_STAKES.map((stake) => {
            const isSelected = (state.conflict.stakes || []).includes(stake.id);
            const canSelect = isSelected || (state.conflict.stakes || []).length < 3;
            return (
              <div
                key={stake.id}
                className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-colors ${
                  isSelected
                    ? 'border-primary/50 bg-primary/5'
                    : canSelect
                    ? 'border-border/50 hover:border-border'
                    : 'border-border/30 opacity-50 cursor-not-allowed'
                }`}
                onClick={() => canSelect && handleStakeToggle(stake.id)}
              >
                <Checkbox
                  checked={isSelected}
                  disabled={!canSelect}
                  onCheckedChange={() => canSelect && handleStakeToggle(stake.id)}
                />
                <span className="text-xs font-medium">{stake.label}</span>
              </div>
            );
          })}
        </div>
        {(state.conflict.stakes || []).length > 0 && (
          <div className="flex flex-wrap gap-1">
            {(state.conflict.stakes || []).map(s => (
              <Badge key={s} variant="default" className="text-xs">
                {CONFLICT_STAKES.find(x => x.id === s)?.label}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Time Pressure */}
      <div className="space-y-3">
        <Label className="text-sm font-medium flex items-center gap-2">
          <Clock className="w-4 h-4 text-warning" />
          Time Pressure
        </Label>
        <p className="text-xs text-muted-foreground">What deadline creates urgency?</p>
        <div className="grid grid-cols-2 gap-2">
          {TIME_PRESSURES.map((pressure) => (
            <div
              key={pressure.id}
              className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-colors ${
                state.conflict.timePressure === pressure.id
                  ? 'border-warning/50 bg-warning/5'
                  : 'border-border/50 hover:border-border'
              }`}
              onClick={() => handleTimePressureSelect(pressure.id)}
            >
              <div className={`w-3 h-3 rounded-full border-2 ${
                state.conflict.timePressure === pressure.id ? 'border-warning bg-warning' : 'border-muted-foreground'
              }`} />
              <span className="text-xs font-medium">{pressure.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Conflict Summary */}
      {(state.conflict.type || (state.conflict.stakes || []).length > 0 || state.conflict.timePressure) && (
        <div className="p-4 rounded-lg bg-muted/20 border border-border/50 space-y-2">
          <p className="text-xs font-medium text-muted-foreground">Conflict Summary</p>
          <div className="text-sm">
            {state.conflict.type && (
              <p><span className="text-destructive font-medium">Conflict:</span> {CONFLICT_TYPES.find(c => c.id === state.conflict.type)?.label}</p>
            )}
            {(state.conflict.stakes || []).length > 0 && (
              <p><span className="text-primary font-medium">Stakes:</span> {(state.conflict.stakes || []).map(s => CONFLICT_STAKES.find(x => x.id === s)?.label).join(' + ')}</p>
            )}
            {state.conflict.timePressure && (
              <p><span className="text-warning font-medium">Deadline:</span> {TIME_PRESSURES.find(t => t.id === state.conflict.timePressure)?.label}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
