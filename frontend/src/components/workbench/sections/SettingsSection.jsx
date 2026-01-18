import React, { useState } from 'react';
import { useStory } from '@/context/StoryContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, X, MapPin, Sparkles, Clock, ScrollText } from 'lucide-react';
import { WORLD_RULES, WORLD_AESTHETICS, ERA_LEVELS } from '@/lib/storyData';

const SETTING_TAGS = ['dangerous', 'sacred', 'forbidden', 'decaying', 'hidden', 'prosperous', 'cursed', 'ancient'];
const SUGGESTED_SETTINGS = [
  'Dark Forest', 'Crystal Kingdom', 'Forgotten Village', 'Underwater Realm',
  'Floating Islands', 'Buried Catacombs', 'Mirror Palace', 'Thornwood Maze',
  'Ruined Chapel', 'Enchanted Garden', 'Bone Tower', 'Silver Lake'
];

export default function SettingsSection() {
  const { 
    state, 
    updateSettings, 
    updateWorldRules, 
    updateWorldAesthetics, 
    updateEraLevel 
  } = useStory();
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

  const handleWorldRuleToggle = (ruleId) => {
    const newRules = state.worldRules.includes(ruleId)
      ? state.worldRules.filter(r => r !== ruleId)
      : [...state.worldRules, ruleId];
    updateWorldRules(newRules);
  };

  const handleAestheticToggle = (aestheticId) => {
    const newAesthetics = state.worldAesthetics.includes(aestheticId)
      ? state.worldAesthetics.filter(a => a !== aestheticId)
      : [...state.worldAesthetics, aestheticId];
    updateWorldAesthetics(newAesthetics);
  };

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground">
        Establish narrative context and constraints. World rules affect what's possible in your story.
      </p>

      <Tabs defaultValue="locations" className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-4">
          <TabsTrigger value="locations" className="text-xs">
            <MapPin className="w-3 h-3 mr-1" />
            Locations
          </TabsTrigger>
          <TabsTrigger value="rules" className="text-xs">
            <ScrollText className="w-3 h-3 mr-1" />
            World Rules
          </TabsTrigger>
          <TabsTrigger value="aesthetics" className="text-xs">
            <Sparkles className="w-3 h-3 mr-1" />
            Aesthetics
          </TabsTrigger>
          <TabsTrigger value="era" className="text-xs">
            <Clock className="w-3 h-3 mr-1" />
            Era
          </TabsTrigger>
        </TabsList>

        {/* LOCATIONS TAB */}
        <TabsContent value="locations" className="space-y-4">
          {/* Current Settings */}
          {state.settings.length > 0 && (
            <div className="space-y-2">
              <Label className="text-sm font-medium">Added Locations ({state.settings.length})</Label>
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
                      {setting.tags.slice(0, 2).map(tag => (
                        <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                      ))}
                      {setting.tags.length > 2 && (
                        <Badge variant="outline" className="text-xs">+{setting.tags.length - 2}</Badge>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => handleRemoveSetting(setting.id)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Add New Setting */}
          <div className="space-y-4 p-4 rounded-lg border border-dashed border-border">
            <Label className="text-sm font-medium">Add Location</Label>
            
            <div className="grid gap-4 grid-cols-2">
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

            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Tags</Label>
              <div className="flex flex-wrap gap-1.5">
                {SETTING_TAGS.map(tag => (
                  <Badge
                    key={tag}
                    variant={newSetting.tags.includes(tag) ? 'default' : 'outline'}
                    className="cursor-pointer text-xs"
                    onClick={() => handleTagToggle(tag)}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Quick Add</Label>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_SETTINGS.map(suggestion => (
                  <button
                    key={suggestion}
                    onClick={() => setNewSetting(prev => ({ ...prev, name: suggestion }))}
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
              Add Location
            </Button>
          </div>
        </TabsContent>

        {/* WORLD RULES TAB */}
        <TabsContent value="rules" className="space-y-4">
          <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-sm text-muted-foreground">
              World rules constrain story logic. Magic systems, social laws, and cosmic rules that your narrative must obey.
            </p>
          </div>

          <ScrollArea className="h-[350px] pr-4">
            <div className="space-y-2">
              {WORLD_RULES.map((rule) => (
                <div
                  key={rule.id}
                  className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                    state.worldRules.includes(rule.id)
                      ? 'border-primary/50 bg-primary/5'
                      : 'border-border/50 hover:border-border'
                  }`}
                  onClick={() => handleWorldRuleToggle(rule.id)}
                >
                  <Checkbox
                    checked={state.worldRules.includes(rule.id)}
                    onCheckedChange={() => handleWorldRuleToggle(rule.id)}
                    className="mt-0.5"
                  />
                  <div>
                    <p className="font-medium text-sm">{rule.label}</p>
                    <p className="text-xs text-muted-foreground">{rule.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {state.worldRules.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              <span className="text-xs text-muted-foreground">Active rules:</span>
              {state.worldRules.map(ruleId => {
                const rule = WORLD_RULES.find(r => r.id === ruleId);
                return (
                  <Badge key={ruleId} variant="default" className="text-xs">
                    {rule?.label}
                  </Badge>
                );
              })}
            </div>
          )}
        </TabsContent>

        {/* AESTHETICS TAB */}
        <TabsContent value="aesthetics" className="space-y-4">
          <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-sm text-muted-foreground">
              Aesthetic tags influence the tone and visual language of your story.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {WORLD_AESTHETICS.map((aesthetic) => (
              <div
                key={aesthetic.id}
                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                  state.worldAesthetics.includes(aesthetic.id)
                    ? 'border-primary/50 bg-primary/5'
                    : 'border-border/50 hover:border-border'
                }`}
                onClick={() => handleAestheticToggle(aesthetic.id)}
              >
                <Checkbox
                  checked={state.worldAesthetics.includes(aesthetic.id)}
                  onCheckedChange={() => handleAestheticToggle(aesthetic.id)}
                />
                <div className="flex items-center gap-2">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ background: aesthetic.color }}
                  />
                  <span className="text-sm font-medium">{aesthetic.label}</span>
                </div>
              </div>
            ))}
          </div>

          {state.worldAesthetics.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              <span className="text-xs text-muted-foreground">Selected:</span>
              {state.worldAesthetics.map(aId => {
                const a = WORLD_AESTHETICS.find(x => x.id === aId);
                return (
                  <Badge key={aId} variant="default" className="text-xs">
                    {a?.label}
                  </Badge>
                );
              })}
            </div>
          )}
        </TabsContent>

        {/* ERA TAB */}
        <TabsContent value="era" className="space-y-4">
          <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-sm text-muted-foreground">
              The technological and social era affects available conflicts, character roles, and narrative possibilities.
            </p>
          </div>

          <div className="space-y-2">
            {ERA_LEVELS.map((era) => (
              <div
                key={era.id}
                className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                  state.eraLevel === era.id
                    ? 'border-primary/50 bg-primary/5'
                    : 'border-border/50 hover:border-border'
                }`}
                onClick={() => updateEraLevel(era.id)}
              >
                <div className={`w-4 h-4 rounded-full border-2 mt-0.5 ${
                  state.eraLevel === era.id ? 'border-primary bg-primary' : 'border-muted-foreground'
                }`}>
                  {state.eraLevel === era.id && (
                    <div className="w-full h-full rounded-full bg-primary" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-sm">{era.label}</p>
                  <p className="text-xs text-muted-foreground">{era.description}</p>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Summary */}
      {(state.settings.length > 0 || state.worldRules.length > 0 || state.worldAesthetics.length > 0) && (
        <div className="p-4 rounded-lg bg-muted/20 border border-border/50 space-y-2">
          <p className="text-xs font-medium text-muted-foreground">World Summary</p>
          <div className="text-sm text-foreground">
            {state.settings.length > 0 && (
              <p>{state.settings.map(s => s.name).join(' + ')}</p>
            )}
            {state.worldRules.length > 0 && (
              <p className="text-muted-foreground text-xs mt-1">
                Rules: {state.worldRules.map(r => WORLD_RULES.find(x => x.id === r)?.label).join(', ')}
              </p>
            )}
            {state.worldAesthetics.length > 0 && (
              <p className="text-muted-foreground text-xs">
                Aesthetic: {state.worldAesthetics.map(a => WORLD_AESTHETICS.find(x => x.id === a)?.label).join(' + ')}
              </p>
            )}
            <p className="text-muted-foreground text-xs">
              Era: {ERA_LEVELS.find(e => e.id === state.eraLevel)?.label}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
