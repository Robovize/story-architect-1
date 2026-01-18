import React, { useState } from 'react';
import { useStory } from '@/context/StoryContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, X, User, Edit2, ChevronDown, ChevronUp, Link2 } from 'lucide-react';
import { CHARACTER_ROLES, CHARACTER_DESIRES, CHARACTER_FEARS, CHARACTER_LIES } from '@/lib/storyData';

const SOCIAL_POWERS = [
  { id: 'low', label: 'Low', description: 'Peasant, servant, outcast' },
  { id: 'mid', label: 'Mid', description: 'Merchant, knight, skilled worker' },
  { id: 'high', label: 'High', description: 'Noble, ruler, powerful figure' },
];

export default function HumanCharactersSection() {
  const { state, updateHumanCharacters } = useStory();
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [expandedCard, setExpandedCard] = useState(null);
  const [newCharacter, setNewCharacter] = useState({
    name: '',
    roleCategory: '',
    role: '',
    socialPower: 'mid',
    desire: '',
    customDesire: '',
    fear: '',
    customFear: '',
    lie: '',
    customLie: '',
    secret: '',
    relationships: [],
  });

  const resetForm = () => {
    setNewCharacter({
      name: '',
      roleCategory: '',
      role: '',
      socialPower: 'mid',
      desire: '',
      customDesire: '',
      fear: '',
      customFear: '',
      lie: '',
      customLie: '',
      secret: '',
      relationships: [],
    });
    setIsCreating(false);
    setEditingId(null);
  };

  const handleSaveCharacter = () => {
    if (!newCharacter.role) return;
    
    const character = {
      ...newCharacter,
      id: editingId || Date.now(),
      desire: newCharacter.customDesire || newCharacter.desire,
      fear: newCharacter.customFear || newCharacter.fear,
      lie: newCharacter.customLie || newCharacter.lie,
    };

    if (editingId) {
      updateHumanCharacters(state.humanCharacters.map(c => c.id === editingId ? character : c));
    } else {
      updateHumanCharacters([...state.humanCharacters, character]);
    }
    resetForm();
  };

  const handleEditCharacter = (character) => {
    setNewCharacter(character);
    setEditingId(character.id);
    setIsCreating(true);
  };

  const handleRemoveCharacter = (id) => {
    updateHumanCharacters(state.humanCharacters.filter(c => c.id !== id));
  };

  const getRoleOptions = () => {
    if (!newCharacter.roleCategory) return [];
    return CHARACTER_ROLES[newCharacter.roleCategory] || [];
  };

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground">
        Build detailed character cards with desires, fears, lies, and secrets. These drive causal conflict.
      </p>

      {/* Character Cards List */}
      {state.humanCharacters.length > 0 && (
        <div className="space-y-3">
          <Label className="text-sm font-medium">Characters ({state.humanCharacters.length})</Label>
          <div className="space-y-2">
            {state.humanCharacters.map((character) => (
              <div 
                key={character.id}
                className="rounded-lg bg-muted/30 border border-border/50 overflow-hidden"
              >
                {/* Card Header */}
                <div 
                  className="flex items-center justify-between p-3 cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => setExpandedCard(expandedCard === character.id ? null : character.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-category-character/20 flex items-center justify-center">
                      <User className="w-5 h-5 text-category-character" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {character.name || 'Unnamed'} 
                        <span className="text-muted-foreground ml-1">({character.role})</span>
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Badge variant="outline" className="text-xs capitalize">{character.socialPower} power</Badge>
                        {character.desire && <Badge variant="secondary" className="text-xs">Has desire</Badge>}
                        {character.secret && <Badge variant="secondary" className="text-xs">Has secret</Badge>}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={(e) => { e.stopPropagation(); handleEditCharacter(character); }}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={(e) => { e.stopPropagation(); handleRemoveCharacter(character.id); }}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                    {expandedCard === character.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedCard === character.id && (
                  <div className="px-3 pb-3 pt-0 space-y-3 border-t border-border/30">
                    <div className="grid grid-cols-2 gap-3 pt-3">
                      {character.desire && (
                        <div className="p-2 rounded bg-success/10 border border-success/20">
                          <p className="text-xs text-success font-medium">Desire</p>
                          <p className="text-sm">{character.desire}</p>
                        </div>
                      )}
                      {character.fear && (
                        <div className="p-2 rounded bg-destructive/10 border border-destructive/20">
                          <p className="text-xs text-destructive font-medium">Fear</p>
                          <p className="text-sm">{character.fear}</p>
                        </div>
                      )}
                    </div>
                    {character.lie && (
                      <div className="p-2 rounded bg-warning/10 border border-warning/20">
                        <p className="text-xs text-warning font-medium">Lie They Believe</p>
                        <p className="text-sm">{character.lie}</p>
                      </div>
                    )}
                    {character.secret && (
                      <div className="p-2 rounded bg-accent/30 border border-accent/30">
                        <p className="text-xs text-accent-foreground font-medium">Secret</p>
                        <p className="text-sm">{character.secret}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Create/Edit Character Form */}
      {isCreating ? (
        <div className="space-y-4 p-4 rounded-lg border border-primary/30 bg-primary/5">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">
              {editingId ? 'Edit Character' : 'Create Character Card'}
            </Label>
            <Button variant="ghost" size="sm" onClick={resetForm}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Basic Info */}
          <div className="grid gap-4 grid-cols-2">
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Name (optional)</Label>
              <Input
                placeholder="e.g., Princess Elena"
                value={newCharacter.name}
                onChange={(e) => setNewCharacter(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Social Power</Label>
              <Select
                value={newCharacter.socialPower}
                onValueChange={(value) => setNewCharacter(prev => ({ ...prev, socialPower: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SOCIAL_POWERS.map(p => (
                    <SelectItem key={p.id} value={p.id}>
                      <span>{p.label}</span>
                      <span className="text-xs text-muted-foreground ml-2">{p.description}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Role Selection */}
          <div className="grid gap-4 grid-cols-2">
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Role Category</Label>
              <Select
                value={newCharacter.roleCategory}
                onValueChange={(value) => setNewCharacter(prev => ({ ...prev, roleCategory: value, role: '' }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="noble">Noble</SelectItem>
                  <SelectItem value="common">Common</SelectItem>
                  <SelectItem value="outcast">Outcast</SelectItem>
                  <SelectItem value="special">Special</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Role *</Label>
              <Select
                value={newCharacter.role}
                onValueChange={(value) => setNewCharacter(prev => ({ ...prev, role: value }))}
                disabled={!newCharacter.roleCategory}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  {getRoleOptions().map(r => (
                    <SelectItem key={r.id} value={r.label}>{r.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          {/* Psychological Profile */}
          <div className="space-y-4">
            <p className="text-xs font-medium text-muted-foreground">Psychological Profile</p>
            
            {/* Desire */}
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Desire (what they want)</Label>
              <Select
                value={newCharacter.desire}
                onValueChange={(value) => setNewCharacter(prev => ({ ...prev, desire: value, customDesire: '' }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select or write custom" />
                </SelectTrigger>
                <SelectContent>
                  {CHARACTER_DESIRES.map(d => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
                  ))}
                  <SelectItem value="custom">Custom...</SelectItem>
                </SelectContent>
              </Select>
              {newCharacter.desire === 'custom' && (
                <Input
                  placeholder="Their deepest want..."
                  value={newCharacter.customDesire}
                  onChange={(e) => setNewCharacter(prev => ({ ...prev, customDesire: e.target.value }))}
                />
              )}
            </div>

            {/* Fear */}
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Fear (what they avoid)</Label>
              <Select
                value={newCharacter.fear}
                onValueChange={(value) => setNewCharacter(prev => ({ ...prev, fear: value, customFear: '' }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select or write custom" />
                </SelectTrigger>
                <SelectContent>
                  {CHARACTER_FEARS.map(f => (
                    <SelectItem key={f} value={f}>{f}</SelectItem>
                  ))}
                  <SelectItem value="custom">Custom...</SelectItem>
                </SelectContent>
              </Select>
              {newCharacter.fear === 'custom' && (
                <Input
                  placeholder="Their deepest fear..."
                  value={newCharacter.customFear}
                  onChange={(e) => setNewCharacter(prev => ({ ...prev, customFear: e.target.value }))}
                />
              )}
            </div>

            {/* Lie */}
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Lie They Believe (internal flaw)</Label>
              <Select
                value={newCharacter.lie}
                onValueChange={(value) => setNewCharacter(prev => ({ ...prev, lie: value, customLie: '' }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select or write custom" />
                </SelectTrigger>
                <SelectContent>
                  {CHARACTER_LIES.map(l => (
                    <SelectItem key={l} value={l}>{l}</SelectItem>
                  ))}
                  <SelectItem value="custom">Custom...</SelectItem>
                </SelectContent>
              </Select>
              {newCharacter.lie === 'custom' && (
                <Input
                  placeholder="The false belief that limits them..."
                  value={newCharacter.customLie}
                  onChange={(e) => setNewCharacter(prev => ({ ...prev, customLie: e.target.value }))}
                />
              )}
            </div>

            {/* Secret */}
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Secret (hidden truth)</Label>
              <Textarea
                placeholder="What do they hide? What would change everything if revealed?"
                value={newCharacter.secret}
                onChange={(e) => setNewCharacter(prev => ({ ...prev, secret: e.target.value }))}
                className="min-h-[60px]"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={resetForm} className="flex-1">
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={handleSaveCharacter}
              disabled={!newCharacter.role}
              className="flex-1"
            >
              {editingId ? 'Update' : 'Add'} Character
            </Button>
          </div>
        </div>
      ) : (
        <Button
          variant="outline"
          onClick={() => setIsCreating(true)}
          className="w-full border-dashed"
        >
          <Plus className="w-4 h-4" />
          Create Character Card
        </Button>
      )}
    </div>
  );
}
