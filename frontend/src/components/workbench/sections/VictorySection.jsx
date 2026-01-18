import React from 'react';
import { useStory } from '@/context/StoryContext';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Trophy, Route, Coins } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { VICTORY_PATHS, VICTORY_COSTS } from '@/lib/storyData';

export default function VictorySection() {
  const { state, updateVictory } = useStory();

  const handlePathSelect = (pathId) => {
    updateVictory({ pathType: pathId });
  };

  const handleCostToggle = (costId) => {
    const currentCosts = state.victory.requiredCosts || [];
    const newCosts = currentCosts.includes(costId)
      ? currentCosts.filter(c => c !== costId)
      : currentCosts.length < 2 ? [...currentCosts, costId] : currentCosts;
    updateVictory({ requiredCosts: newCosts });
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-lg bg-category-hero/10 border border-category-hero/20">
        <div className="flex items-center gap-2 text-category-hero mb-2">
          <Trophy className="w-4 h-4" />
          <span className="text-sm font-medium">Victory Mechanism</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Victory must be earned. Define the path to salvation and its required cost.
        </p>
      </div>

      {/* Victory Path */}
      <div className="space-y-3">
        <Label className="text-sm font-medium flex items-center gap-2">
          <Route className="w-4 h-4" />
          Victory Path Type
        </Label>
        <p className="text-xs text-muted-foreground">How is the curse/conflict resolved?</p>
        <ScrollArea className="h-[220px] pr-4">
          <div className="space-y-2">
            {VICTORY_PATHS.map((path) => (
              <div
                key={path.id}
                className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                  state.victory.pathType === path.id
                    ? 'border-category-hero/50 bg-category-hero/5'
                    : 'border-border/50 hover:border-border'
                }`}
                onClick={() => handlePathSelect(path.id)}
              >
                <div className={`w-4 h-4 rounded-full border-2 mt-0.5 flex items-center justify-center ${
                  state.victory.pathType === path.id ? 'border-category-hero' : 'border-muted-foreground'
                }`}>
                  {state.victory.pathType === path.id && (
                    <div className="w-2 h-2 rounded-full bg-category-hero" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-sm">{path.label}</p>
                  <p className="text-xs text-muted-foreground">{path.description}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Victory Cost */}
      <div className="space-y-3">
        <Label className="text-sm font-medium flex items-center gap-2">
          <Coins className="w-4 h-4" />
          Required Cost (select 1-2)
        </Label>
        <p className="text-xs text-muted-foreground">Victory is never free. What must be sacrificed?</p>
        <div className="grid grid-cols-3 gap-2">
          {VICTORY_COSTS.map((cost) => {
            const isSelected = (state.victory.requiredCosts || []).includes(cost.id);
            const canSelect = isSelected || (state.victory.requiredCosts || []).length < 2;
            return (
              <div
                key={cost.id}
                className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-colors ${
                  isSelected
                    ? 'border-warning/50 bg-warning/5'
                    : canSelect
                    ? 'border-border/50 hover:border-border'
                    : 'border-border/30 opacity-50 cursor-not-allowed'
                }`}
                onClick={() => canSelect && handleCostToggle(cost.id)}
              >
                <Checkbox
                  checked={isSelected}
                  disabled={!canSelect}
                  onCheckedChange={() => canSelect && handleCostToggle(cost.id)}
                />
                <span className="text-xs font-medium">{cost.label}</span>
              </div>
            );
          })}
        </div>
        {(state.victory.requiredCosts || []).length > 0 && (
          <div className="flex flex-wrap gap-1">
            {(state.victory.requiredCosts || []).map(c => (
              <Badge key={c} variant="default" className="text-xs bg-warning/20 text-warning border-warning/30">
                {VICTORY_COSTS.find(x => x.id === c)?.label}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Additional Description */}
      <div className="space-y-2">
        <Label className="text-xs text-muted-foreground">Victory Details (optional)</Label>
        <Textarea
          placeholder="Specific conditions or details about how victory is achieved..."
          value={state.victory.description}
          onChange={(e) => updateVictory({ description: e.target.value })}
          className="min-h-[80px]"
        />
      </div>

      {/* Victory Summary */}
      {(state.victory.pathType || (state.victory.requiredCosts || []).length > 0) && (
        <div className="p-4 rounded-lg bg-category-hero/10 border border-category-hero/20 space-y-2">
          <p className="text-xs font-medium text-category-hero">Victory Configuration</p>
          <div className="text-sm space-y-1">
            {state.victory.pathType && (
              <p><span className="text-muted-foreground">Path:</span> {VICTORY_PATHS.find(p => p.id === state.victory.pathType)?.label}</p>
            )}
            {(state.victory.requiredCosts || []).length > 0 && (
              <p><span className="text-muted-foreground">Cost:</span> {(state.victory.requiredCosts || []).map(c => VICTORY_COSTS.find(x => x.id === c)?.label).join(' + ')}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
