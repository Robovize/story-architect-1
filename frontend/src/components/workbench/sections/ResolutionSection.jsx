import React from 'react';
import { useStory } from '@/context/StoryContext';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Flag } from 'lucide-react';

export default function ResolutionSection() {
  const { state, updateResolution } = useStory();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-muted-foreground">
          The final state of the world. Not just "happily ever after" but 
          the concrete consequences of everything that has transpired.
        </p>
      </div>

      <div className="p-4 rounded-lg bg-category-resolution/10 border border-category-resolution/20">
        <div className="flex items-center gap-2 text-category-resolution mb-2">
          <Flag className="w-4 h-4" />
          <span className="text-sm font-medium">The Resolution</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Every choice has consequences. The ending should feel earned, not assigned.
        </p>
      </div>

      {/* Main Description */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Describe the resolution</Label>
        <Textarea
          placeholder="How does the story end? Be specific about the new state of affairs..."
          value={state.resolution.description}
          onChange={(e) => updateResolution({ description: e.target.value })}
          className="min-h-[100px]"
        />
      </div>

      {/* Guiding Questions */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Who gained power?</Label>
          <Textarea
            placeholder="Who holds power now that didn't before? What kind of power?"
            value={state.resolution.powerGained}
            onChange={(e) => updateResolution({ powerGained: e.target.value })}
            className="min-h-[80px]"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Who lost something?</Label>
          <Textarea
            placeholder="What was sacrificed? Who bears the cost of victory?"
            value={state.resolution.powerLost}
            onChange={(e) => updateResolution({ powerLost: e.target.value })}
            className="min-h-[80px]"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-xs text-muted-foreground">Is the world better—or just different?</Label>
        <Textarea
          placeholder="Has the world improved, or simply changed? Is the new order more just, or just newer?"
          value={state.resolution.worldState}
          onChange={(e) => updateResolution({ worldState: e.target.value })}
          className="min-h-[80px]"
        />
      </div>
    </div>
  );
}
