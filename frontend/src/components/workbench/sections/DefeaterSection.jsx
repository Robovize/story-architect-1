import React from 'react';
import { useStory } from '@/context/StoryContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Sword } from 'lucide-react';

const DEFEATER_OPTIONS = [
  { value: 'Prince', description: 'Expected hero, fulfilling destiny' },
  { value: 'Princess', description: 'Subverts expectation, claims agency' },
  { value: 'Village Girl', description: 'Nobody becomes somebody' },
  { value: 'Village Boy', description: 'Common origin, uncommon courage' },
  { value: 'The Cursed One', description: 'Victim becomes victor' },
  { value: 'The Villain', description: 'Redemption or self-destruction' },
  { value: 'Collective', description: 'No single hero—community action' },
  { value: 'Sacrifice', description: 'Victory requires someone\'s death' },
  { value: 'Other', description: 'Someone unexpected' },
];

export default function DefeaterSection() {
  const { state, updateDefeater } = useStory();

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-lg bg-category-hero/10 border border-category-hero/20">
        <div className="flex items-center gap-2 text-category-hero mb-2">
          <Sword className="w-4 h-4" />
          <span className="text-sm font-medium">The Defeater of Evil</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Who resolves the conflict? This affects empowerment, genre subversion, and audience expectation.
        </p>
      </div>

      <RadioGroup
        value={state.defeater.type}
        onValueChange={(value) => updateDefeater({ type: value, customName: value === 'Other' ? state.defeater.customName : '' })}
        className="space-y-2"
      >
        {DEFEATER_OPTIONS.map((option) => (
          <div key={option.value} className="flex items-start space-x-3">
            <RadioGroupItem value={option.value} id={`defeater-${option.value}`} className="mt-1" />
            <Label htmlFor={`defeater-${option.value}`} className="flex-1 cursor-pointer">
              <div className="font-medium text-foreground">{option.value}</div>
              <div className="text-xs text-muted-foreground">{option.description}</div>
            </Label>
          </div>
        ))}
      </RadioGroup>

      {state.defeater.type === 'Other' && (
        <div className="space-y-2 ml-7">
          <Label className="text-xs text-muted-foreground">Specify who defeats evil</Label>
          <Input
            placeholder="e.g., The youngest brother, The talking fox..."
            value={state.defeater.customName}
            onChange={(e) => updateDefeater({ customName: e.target.value })}
          />
        </div>
      )}
    </div>
  );
}
