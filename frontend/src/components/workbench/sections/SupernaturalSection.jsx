import React, { useState } from 'react';
import { useStory } from '@/context/StoryContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, X, Sparkles } from 'lucide-react';

const BEING_TYPES = ['Fairy', 'Fairies', 'Water Nymph', 'Ghost', 'Ghosts', 'Old Gods', 'Spirit', 'Witch', 'Demon', 'Angel', 'Dragon', 'Phoenix'];
const DISPOSITIONS = ['hostile', 'neutral', 'bound by rules', 'trickster', 'benevolent', 'mysterious', 'vengeful'];

export default function SupernaturalSection() {
  const { state, updateSupernaturalBeings } = useStory();
  const [newBeing, setNewBeing] = useState({ type: '', quantity: 1, disposition: '' });

  const handleAddBeing = () => {
    if (!newBeing.type) return;
    updateSupernaturalBeings([...state.supernaturalBeings, { ...newBeing, id: Date.now() }]);
    setNewBeing({ type: '', quantity: 1, disposition: '' });
  };

  const handleRemoveBeing = (id) => {
    updateSupernaturalBeings(state.supernaturalBeings.filter(b => b.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-muted-foreground">
          Introduce mythic forces that operate beyond mortal understanding. 
          These beings shape the narrative through their nature and disposition.
        </p>
      </div>

      {/* Current Beings */}
      {state.supernaturalBeings.length > 0 && (
        <div className="space-y-3">
          <Label className="text-sm font-medium">Added Supernatural Beings</Label>
          <div className="space-y-2">
            {state.supernaturalBeings.map((being) => (
              <div 
                key={being.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-category-supernatural/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-category-supernatural" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {being.quantity > 1 ? `${being.quantity}x ` : ''}{being.type}
                    </p>
                    {being.disposition && (
                      <p className="text-xs text-muted-foreground capitalize">{being.disposition}</p>
                    )}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => handleRemoveBeing(being.id)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add New Being */}
      <div className="space-y-4 p-4 rounded-lg border border-dashed border-border">
        <Label className="text-sm font-medium">Add Supernatural Being</Label>
        
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Type *</Label>
            <Select
              value={newBeing.type}
              onValueChange={(value) => setNewBeing(prev => ({ ...prev, type: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {BEING_TYPES.map(type => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Quantity</Label>
            <Input
              type="number"
              min="1"
              max="99"
              value={newBeing.quantity}
              onChange={(e) => setNewBeing(prev => ({ ...prev, quantity: parseInt(e.target.value) || 1 }))}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Disposition (optional)</Label>
            <Select
              value={newBeing.disposition}
              onValueChange={(value) => setNewBeing(prev => ({ ...prev, disposition: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {DISPOSITIONS.map(d => (
                  <SelectItem key={d} value={d}>{d}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          variant="secondary"
          onClick={handleAddBeing}
          disabled={!newBeing.type}
          className="w-full"
        >
          <Plus className="w-4 h-4" />
          Add Supernatural Being
        </Button>
      </div>
    </div>
  );
}
