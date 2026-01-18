import React from 'react';
import { useStory } from '@/context/StoryContext';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Skull } from 'lucide-react';

export default function CurseSection() {
  const { state, updateCurse } = useStory();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-muted-foreground">
          The central disruption that creates irreversible tension, forces action, 
          and limits easy solutions.
        </p>
      </div>

      <div className="p-4 rounded-lg bg-category-curse/10 border border-category-curse/20">
        <div className="flex items-center gap-2 text-category-curse mb-2">
          <Skull className="w-4 h-4" />
          <span className="text-sm font-medium">The Curse / Problem</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Not all curses are magical. A broken promise, an exile, a death—anything that cannot be undone.
        </p>
      </div>

      {/* Main Description */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Describe the curse or central problem</Label>
        <Textarea
          placeholder="What is the curse? What has gone wrong that cannot be easily fixed? Be specific about the nature of the disruption..."
          value={state.curse.description}
          onChange={(e) => updateCurse({ description: e.target.value })}
          className="min-h-[120px]"
        />
      </div>

      {/* Guiding Questions */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <Label className="text-sm font-medium">Who is affected?</Label>
          <Textarea
            placeholder="The princess? The entire kingdom? A single village?"
            value={state.curse.affectedParty}
            onChange={(e) => updateCurse({ affectedParty: e.target.value })}
            className="min-h-[80px]"
          />
        </div>

        <div className="space-y-4">
          <div className="space-y-3">
            <Label className="text-sm font-medium">Is this intentional?</Label>
            <RadioGroup
              value={state.curse.isIntentional === null ? '' : state.curse.isIntentional ? 'yes' : 'no'}
              onValueChange={(value) => updateCurse({ isIntentional: value === 'yes' })}
              className="flex gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="yes" id="intentional-yes" />
                <Label htmlFor="intentional-yes" className="text-sm cursor-pointer">Yes</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="no" id="intentional-no" />
                <Label htmlFor="intentional-no" className="text-sm cursor-pointer">No / Accidental</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium">Is the curse fair or unjust?</Label>
            <RadioGroup
              value={state.curse.isFair === null ? '' : state.curse.isFair ? 'fair' : 'unjust'}
              onValueChange={(value) => updateCurse({ isFair: value === 'fair' })}
              className="flex gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="fair" id="fair" />
                <Label htmlFor="fair" className="text-sm cursor-pointer">Fair / Earned</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="unjust" id="unjust" />
                <Label htmlFor="unjust" className="text-sm cursor-pointer">Unjust / Arbitrary</Label>
              </div>
            </RadioGroup>
          </div>
        </div>
      </div>
    </div>
  );
}
