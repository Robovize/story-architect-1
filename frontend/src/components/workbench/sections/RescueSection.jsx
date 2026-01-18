import React from 'react';
import { useStory } from '@/context/StoryContext';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Heart } from 'lucide-react';

const REQUIREMENTS = [
  { id: 'sacrifice', label: 'Requires Sacrifice', description: 'Something precious must be given up' },
  { id: 'love', label: 'Requires Love', description: 'True love, familial or romantic, is the key' },
  { id: 'deception', label: 'Requires Deception', description: 'The hero must lie or trick someone' },
  { id: 'truth', label: 'Requires Truth', description: 'A hidden truth must be spoken' },
  { id: 'forgiveness', label: 'Requires Forgiveness', description: 'An old wrong must be absolved' },
  { id: 'courage', label: 'Requires Courage', description: 'Fear must be faced directly' },
];

export default function RescueSection() {
  const { state, updateRescue } = useStory();

  const handleRequirementToggle = (id) => {
    const current = state.rescue.requirements || [];
    const updated = current.includes(id)
      ? current.filter(r => r !== id)
      : [...current, id];
    updateRescue({ requirements: updated });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-muted-foreground">
          Define your story's moral logic. What is the path to salvation? 
          This shapes theme, cost of victory, and ethical stance.
        </p>
      </div>

      <div className="p-4 rounded-lg bg-category-hero/10 border border-category-hero/20">
        <div className="flex items-center gap-2 text-category-hero mb-2">
          <Heart className="w-4 h-4" />
          <span className="text-sm font-medium">The Rescue / Condition for Salvation</span>
        </div>
        <p className="text-xs text-muted-foreground">
          What must happen for the curse to be lifted? What rule governs redemption in your world?
        </p>
      </div>

      {/* Main Description */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Describe the condition for rescue or salvation</Label>
        <Textarea
          placeholder="What specifically must happen for the curse to be broken? Be concrete about the price and the process..."
          value={state.rescue.description}
          onChange={(e) => updateRescue({ description: e.target.value })}
          className="min-h-[120px]"
        />
      </div>

      {/* Requirements */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">What does salvation require? (Select all that apply)</Label>
        <div className="grid gap-3 md:grid-cols-2">
          {REQUIREMENTS.map((req) => (
            <div
              key={req.id}
              className={`
                flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors
                ${(state.rescue.requirements || []).includes(req.id) 
                  ? 'border-category-hero/50 bg-category-hero/5' 
                  : 'border-border/50 hover:border-border'}
              `}
              onClick={() => handleRequirementToggle(req.id)}
            >
              <Checkbox
                checked={(state.rescue.requirements || []).includes(req.id)}
                onCheckedChange={() => handleRequirementToggle(req.id)}
                className="mt-0.5"
              />
              <div>
                <Label className="text-sm font-medium cursor-pointer">{req.label}</Label>
                <p className="text-xs text-muted-foreground">{req.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
