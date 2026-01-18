import React, { useState } from 'react';
import { useStory } from '@/context/StoryContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, X, User } from 'lucide-react';

const ROLES = ['King', 'Queen', 'Prince', 'Princess', 'Knight', 'Peasant', 'Orphan', 'Merchant', 'Sage', 'Thief', 'Priest', 'Healer'];
const TRAITS = ['ambitious', 'naive', 'bitter', 'loyal', 'cunning', 'brave', 'fearful', 'wise', 'foolish', 'kind', 'cruel', 'proud'];

export default function HumanCharactersSection() {
  const { state, updateHumanCharacters } = useStory();
  const [newCharacter, setNewCharacter] = useState({ name: '', role: '', trait: '' });

  const handleAddCharacter = () => {
    if (!newCharacter.role) return;
    updateHumanCharacters([...state.humanCharacters, { ...newCharacter, id: Date.now() }]);
    setNewCharacter({ name: '', role: '', trait: '' });
  };

  const handleRemoveCharacter = (id) => {
    updateHumanCharacters(state.humanCharacters.filter(c => c.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-muted-foreground">
          Ground your story in social roles. Human roles constrain access to power, 
          social risks, and moral stakes.
        </p>
      </div>

      {/* Current Characters */}
      {state.humanCharacters.length > 0 && (
        <div className="space-y-3">
          <Label className="text-sm font-medium">Added Characters</Label>
          <div className="space-y-2">
            {state.humanCharacters.map((character) => (
              <div 
                key={character.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-category-character/20 flex items-center justify-center">
                    <User className="w-4 h-4 text-category-character" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {character.name || 'Unnamed'} <span className="text-muted-foreground">({character.role})</span>
                    </p>
                    {character.trait && (
                      <p className="text-xs text-muted-foreground capitalize">Trait: {character.trait}</p>
                    )}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => handleRemoveCharacter(character.id)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add New Character */}
      <div className="space-y-4 p-4 rounded-lg border border-dashed border-border">
        <Label className="text-sm font-medium">Add New Character</Label>
        
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Name (optional)</Label>
            <Input
              placeholder="e.g., Elena"
              value={newCharacter.name}
              onChange={(e) => setNewCharacter(prev => ({ ...prev, name: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Role *</Label>
            <Select
              value={newCharacter.role}
              onValueChange={(value) => setNewCharacter(prev => ({ ...prev, role: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                {ROLES.map(role => (
                  <SelectItem key={role} value={role}>{role}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Trait (optional)</Label>
            <Select
              value={newCharacter.trait}
              onValueChange={(value) => setNewCharacter(prev => ({ ...prev, trait: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select trait" />
              </SelectTrigger>
              <SelectContent>
                {TRAITS.map(trait => (
                  <SelectItem key={trait} value={trait}>{trait}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          variant="secondary"
          onClick={handleAddCharacter}
          disabled={!newCharacter.role}
          className="w-full"
        >
          <Plus className="w-4 h-4" />
          Add Character
        </Button>
      </div>
    </div>
  );
}
