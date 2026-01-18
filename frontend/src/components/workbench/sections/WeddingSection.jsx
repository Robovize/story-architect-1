import React from 'react';
import { useStory } from '@/context/StoryContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Heart, HeartCrack } from 'lucide-react';

const RELATIONSHIP_TYPES = [
  { value: 'romantic', label: 'Romantic', description: 'Love as reward and resolution' },
  { value: 'political', label: 'Political', description: 'Alliance, treaty, or arrangement' },
  { value: 'symbolic', label: 'Symbolic', description: 'Union of forces, ideas, or factions' },
  { value: 'rejected', label: 'Rejected (Anti-ending)', description: 'The expected union is refused' },
  { value: 'tragic', label: 'Tragic', description: 'Union achieved but at terrible cost' },
];

export default function WeddingSection() {
  const { state, updateWedding } = useStory();

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground">
        The wedding or union is optional but structurally significant. It can be reward, trap, or ironic ending.
      </p>

      {/* Enable Toggle */}
      <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border/50">
        <div>
          <Label className="text-sm font-medium">Include a wedding/union?</Label>
          <p className="text-xs text-muted-foreground">
            Traditional fairy tales often end in marriage. You can subvert or embrace this.
          </p>
        </div>
        <Switch
          checked={state.wedding.enabled}
          onCheckedChange={(checked) => updateWedding({ enabled: checked })}
        />
      </div>

      {state.wedding.enabled && (
        <>
          <div className="p-4 rounded-lg bg-category-resolution/10 border border-category-resolution/20">
            <div className="flex items-center gap-2 text-category-resolution mb-2">
              {state.wedding.relationshipType === 'rejected' || state.wedding.relationshipType === 'tragic' ? (
                <HeartCrack className="w-4 h-4" />
              ) : (
                <Heart className="w-4 h-4" />
              )}
              <span className="text-sm font-medium">The Wedding / Union</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Consider what this union symbolizes. Is it earned? Expected? Subverted?
            </p>
          </div>

          {/* Partners */}
          <div className="grid gap-4 grid-cols-2">
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Partner A</Label>
              <Input
                placeholder="e.g., The Prince, The village girl..."
                value={state.wedding.partnerA}
                onChange={(e) => updateWedding({ partnerA: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Partner B</Label>
              <Input
                placeholder="e.g., The rescued princess..."
                value={state.wedding.partnerB}
                onChange={(e) => updateWedding({ partnerB: e.target.value })}
              />
            </div>
          </div>

          {/* Relationship Type */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Relationship type</Label>
            <RadioGroup
              value={state.wedding.relationshipType}
              onValueChange={(value) => updateWedding({ relationshipType: value })}
              className="space-y-2"
            >
              {RELATIONSHIP_TYPES.map((type) => (
                <div key={type.value} className="flex items-start space-x-3">
                  <RadioGroupItem value={type.value} id={`wedding-${type.value}`} className="mt-1" />
                  <Label htmlFor={`wedding-${type.value}`} className="flex-1 cursor-pointer">
                    <div className="font-medium text-foreground">{type.label}</div>
                    <div className="text-xs text-muted-foreground">{type.description}</div>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </>
      )}
    </div>
  );
}
