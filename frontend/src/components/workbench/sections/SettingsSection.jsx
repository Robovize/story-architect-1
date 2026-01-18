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
import { Plus, X, MapPin } from 'lucide-react';

const SETTING_TAGS = ['dangerous', 'sacred', 'forbidden', 'decaying', 'hidden', 'prosperous', 'cursed', 'ancient'];
const SUGGESTED_SETTINGS = [
  'Dark Forest',
  'Crystal Kingdom',
  'Forgotten Village',
  'Underwater Realm',
  'Floating Islands',
  'Buried Catacombs',
  'Mirror Palace',
  'Thornwood Maze'
];

export default function SettingsSection() {
  const { state, updateSettings } = useStory();
  const [newSetting, setNewSetting] = useState({ name: '', type: 'location', tags: [] });

  const handleAddSetting = () => {
    if (!newSetting.name.trim()) return;
    updateSettings([...state.settings, { ...newSetting, id: Date.now() }]);
    setNewSetting({ name: '', type: 'location', tags: [] });
  };

  const handleRemoveSetting = (id) => {
    updateSettings(state.settings.filter(s => s.id !== id));
  };

  const handleTagToggle = (tag) => {
    setNewSetting(prev => ({
      ...prev,
      tags: prev.tags.includes(tag) 
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  const handleSuggestionClick = (suggestion) => {
    setNewSetting(prev => ({ ...prev, name: suggestion }));
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-muted-foreground">
          Establish the narrative context and constraints. Settings affect available beings, 
          tone defaults, and plausible conflicts.
        </p>
      </div>

      {/* Current Settings */}
      {state.settings.length > 0 && (
        <div className="space-y-3">
          <Label className="text-sm font-medium">Added Settings</Label>
          <div className="space-y-2">
            {state.settings.map((setting) => (
              <div 
                key={setting.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-category-setting/20 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-category-setting" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{setting.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">{setting.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {setting.tags.map(tag => (
                    <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                  ))}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => handleRemoveSetting(setting.id)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add New Setting */}
      <div className="space-y-4 p-4 rounded-lg border border-dashed border-border">
        <Label className="text-sm font-medium">Add New Setting</Label>
        
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Name</Label>
            <Input
              placeholder="e.g., The Whispering Woods"
              value={newSetting.name}
              onChange={(e) => setNewSetting(prev => ({ ...prev, name: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Type</Label>
            <Select
              value={newSetting.type}
              onValueChange={(value) => setNewSetting(prev => ({ ...prev, type: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="location">Location</SelectItem>
                <SelectItem value="realm">Realm</SelectItem>
                <SelectItem value="symbolic">Symbolic Space</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Tags */}
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Tags (optional)</Label>
          <div className="flex flex-wrap gap-2">
            {SETTING_TAGS.map(tag => (
              <Badge
                key={tag}
                variant={newSetting.tags.includes(tag) ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => handleTagToggle(tag)}
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Suggestions */}
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Suggestions</Label>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_SETTINGS.map(suggestion => (
              <button
                key={suggestion}
                onClick={() => handleSuggestionClick(suggestion)}
                className="text-xs px-2 py-1 rounded bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        <Button
          variant="secondary"
          onClick={handleAddSetting}
          disabled={!newSetting.name.trim()}
          className="w-full"
        >
          <Plus className="w-4 h-4" />
          Add Setting
        </Button>
      </div>
    </div>
  );
}
