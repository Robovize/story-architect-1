import React from 'react';
import { useStory } from '@/context/StoryContext';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Skull, Target } from 'lucide-react';

const ARCHETYPES = [
  { value: 'Evil King', description: 'Tyrant, absolute power corrupted' },
  { value: 'Witch', description: 'Outsider, feared for her power' },
  { value: 'Sorcerer', description: 'Seeker of forbidden knowledge' },
  { value: 'Stepmother', description: 'Usurper of domestic power' },
  { value: 'Minister', description: 'Corrupt advisor, whispers poison' },
  { value: 'Demon', description: 'Malevolent force, temptation incarnate' },
  { value: 'Jealous Sibling', description: 'Family betrayer, inheritance seeker' },
  { value: 'Other', description: 'Someone else entirely' },
];

export default function EvilForceSection() {
  const { state, updateEvilForce } = useStory();

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-lg bg-category-villain/10 border border-category-villain/20">
        <div className="flex items-center gap-2 text-category-villain mb-2">
          <Skull className="w-4 h-4" />
          <span className="text-sm font-medium">The Evil Force</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Evil is most compelling when it believes itself justified. Consider the antagonist's perspective.
        </p>
      </div>

      {/* Archetype Selection */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Select archetype</Label>
        <RadioGroup
          value={state.evilForce.archetype}
          onValueChange={(value) => updateEvilForce({ archetype: value, customName: value === 'Other' ? state.evilForce.customName : '' })}
          className="space-y-2"
        >
          {ARCHETYPES.map((archetype) => (
            <div key={archetype.value} className="flex items-start space-x-3">
              <RadioGroupItem value={archetype.value} id={`evil-${archetype.value}`} className="mt-1" />
              <Label htmlFor={`evil-${archetype.value}`} className="flex-1 cursor-pointer">
                <div className="font-medium text-foreground">{archetype.value}</div>
                <div className="text-xs text-muted-foreground">{archetype.description}</div>
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {state.evilForce.archetype === 'Other' && (
        <div className="space-y-2 ml-7">
          <Label className="text-xs text-muted-foreground">Specify the evil force</Label>
          <Input
            placeholder="e.g., The forgotten god, The jealous sibling..."
            value={state.evilForce.customName}
            onChange={(e) => updateEvilForce({ customName: e.target.value })}
          />
        </div>
      )}

      {/* Antagonist Goal */}
      <div className="space-y-2">
        <Label className="text-sm font-medium flex items-center gap-2">
          <Target className="w-4 h-4" />
          Antagonist's Goal
        </Label>
        <Textarea
          placeholder="What does the antagonist want? What do they believe they're achieving?"
          value={state.evilForce.goal || ''}
          onChange={(e) => updateEvilForce({ goal: e.target.value })}
          className="min-h-[80px]"
        />
      </div>

      {/* Weakness */}
      <div className="space-y-2">
        <Label className="text-xs text-muted-foreground">Weakness (optional)</Label>
        <Input
          placeholder="What is their fatal flaw or vulnerability?"
          value={state.evilForce.weakness || ''}
          onChange={(e) => updateEvilForce({ weakness: e.target.value })}
        />
      </div>

      {/* Misunderstood Toggle */}
      <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border/50">
        <div>
          <Label className="text-sm font-medium">Is this evil misunderstood?</Label>
          <p className="text-xs text-muted-foreground">
            Does the antagonist have a valid perspective or justifiable grievance?
          </p>
        </div>
        <Switch
          checked={state.evilForce.isMisunderstood}
          onCheckedChange={(checked) => updateEvilForce({ isMisunderstood: checked })}
        />
      </div>
    </div>
  );
}
