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
import { Plus, X, PawPrint } from 'lucide-react';

const BEING_TYPES = ['Talking Animal', 'Cursed Object', 'Magical Familiar', 'Monster', 'Shapeshifter', 'Enchanted Plant', 'Living Statue', 'Animated Tool'];
const ROLES_IN_STORY = ['helper', 'witness', 'moral mirror', 'obstacle', 'messenger', 'guardian', 'trickster'];

export default function OtherBeingsSection() {
  const { state, updateOtherBeings } = useStory();
  const [newBeing, setNewBeing] = useState({ name: '', type: '', roleInStory: '' });

  const handleAddBeing = () => {
    if (!newBeing.type) return;
    updateOtherBeings([...state.otherBeings, { ...newBeing, id: Date.now() }]);
    setNewBeing({ name: '', type: '', roleInStory: '' });
  };

  const handleRemoveBeing = (id) => {
    updateOtherBeings(state.otherBeings.filter(b => b.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-muted-foreground">
          Non-human narrative tools: animals, objects, and creatures that serve 
          as helpers, witnesses, or moral mirrors.
        </p>
      </div>

      {/* Current Beings */}
      {state.otherBeings.length > 0 && (
        <div className="space-y-3">
          <Label className="text-sm font-medium">Added Beings</Label>
          <div className="space-y-2">
            {state.otherBeings.map((being) => (
              <div 
                key={being.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-category-creature/20 flex items-center justify-center">
                    <PawPrint className="w-4 h-4 text-category-creature" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {being.name || being.type}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize">
                      {being.type} {being.roleInStory && `• ${being.roleInStory}`}
                    </p>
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
        <Label className="text-sm font-medium">Add Non-Human Being</Label>
        
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Name (optional)</Label>
            <Input
              placeholder="e.g., Silver the Fox"
              value={newBeing.name}
              onChange={(e) => setNewBeing(prev => ({ ...prev, name: e.target.value }))}
            />
          </div>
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
            <Label className="text-xs text-muted-foreground">Role in Story</Label>
            <Select
              value={newBeing.roleInStory}
              onValueChange={(value) => setNewBeing(prev => ({ ...prev, roleInStory: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                {ROLES_IN_STORY.map(role => (
                  <SelectItem key={role} value={role}>{role}</SelectItem>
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
          Add Being
        </Button>
      </div>
    </div>
  );
}
