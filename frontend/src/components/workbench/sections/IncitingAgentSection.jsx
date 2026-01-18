import React from 'react';
import { useStory } from '@/context/StoryContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Zap } from 'lucide-react';

const AGENT_OPTIONS = [
  { value: 'King', description: 'Wields absolute power, actions have kingdom-wide consequences' },
  { value: 'Queen', description: 'Power through influence, often operating within constraints' },
  { value: 'Prince', description: 'Heir to power, actions shaped by expectation' },
  { value: 'Princess', description: 'Often used as political currency, agency contested' },
  { value: 'Advisor', description: 'Whispers that move thrones, responsibility hidden' },
  { value: 'Protagonist', description: 'The hero themselves set events in motion' },
  { value: 'Antagonist', description: 'The villain initiates the conflict directly' },
  { value: 'Fate', description: 'No individual is responsible—cosmic inevitability' },
  { value: 'Other', description: 'Someone outside the typical power structure' },
];

export default function IncitingAgentSection() {
  const { state, updateIncitingAgent } = useStory();

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
        <div className="flex items-center gap-2 text-primary mb-2">
          <Zap className="w-4 h-4" />
          <span className="text-sm font-medium">The Inventor</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Who sets events in motion? This determines moral responsibility, power imbalance, and narrative blame.
        </p>
      </div>

      <RadioGroup
        value={state.incitingAgent.type}
        onValueChange={(value) => updateIncitingAgent({ type: value, customName: value === 'Other' ? state.incitingAgent.customName : '' })}
        className="space-y-2"
      >
        {AGENT_OPTIONS.map((option) => (
          <div key={option.value} className="flex items-start space-x-3">
            <RadioGroupItem value={option.value} id={option.value} className="mt-1" />
            <Label htmlFor={option.value} className="flex-1 cursor-pointer">
              <div className="font-medium text-foreground">{option.value}</div>
              <div className="text-xs text-muted-foreground">{option.description}</div>
            </Label>
          </div>
        ))}
      </RadioGroup>

      {state.incitingAgent.type === 'Other' && (
        <div className="space-y-2 ml-7">
          <Label className="text-xs text-muted-foreground">Specify who</Label>
          <Input
            placeholder="e.g., The village blacksmith, A traveling merchant..."
            value={state.incitingAgent.customName}
            onChange={(e) => updateIncitingAgent({ customName: e.target.value })}
          />
        </div>
      )}
    </div>
  );
}
