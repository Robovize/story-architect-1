import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useStory } from '@/context/StoryContext';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X, Film, Save, User, Target, Swords, AlertCircle, ArrowRight, Lightbulb } from 'lucide-react';
import { BEAT_STRUCTURE } from '@/lib/storyData';

export default function SceneExpansionPanel({ beatId, onClose }) {
  const { state, updateScene } = useStory();
  const beatDef = BEAT_STRUCTURE.find(b => b.id === beatId);
  const existingScene = state.scenes[beatId] || {};
  
  const [scene, setScene] = useState({
    povCharacter: existingScene.povCharacter || '',
    sceneGoal: existingScene.sceneGoal || '',
    conflict: existingScene.conflict || '',
    stakes: existingScene.stakes || '',
    obstacle: existingScene.obstacle || '',
    choice: existingScene.choice || '',
    outcome: existingScene.outcome || '',
    reveal: existingScene.reveal || '',
  });

  const handleSave = () => {
    updateScene(beatId, scene);
  };

  const characterOptions = state.humanCharacters.map(c => ({
    id: c.id,
    label: c.name || c.role
  }));

  const outcomeOptions = [
    { id: 'win', label: 'Win - Goal achieved' },
    { id: 'lose', label: 'Lose - Goal failed' },
    { id: 'complicate', label: 'Complicate - Mixed result' },
  ];

  return (
    <div className="workbench-card h-full flex flex-col">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-primary" />
            <div>
              <h3 className="font-heading text-lg font-semibold text-foreground">Scene Expansion</h3>
              <p className="text-xs text-muted-foreground">{beatDef?.name}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {/* POV Character */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground flex items-center gap-1">
              <User className="w-3 h-3" /> POV Character
            </Label>
            <Select
              value={scene.povCharacter}
              onValueChange={(value) => setScene(prev => ({ ...prev, povCharacter: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Whose perspective?" />
              </SelectTrigger>
              <SelectContent>
                {characterOptions.map(c => (
                  <SelectItem key={c.id} value={c.label}>{c.label}</SelectItem>
                ))}
                <SelectItem value="custom">Other...</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Scene Goal */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground flex items-center gap-1">
              <Target className="w-3 h-3" /> Scene Goal
            </Label>
            <Input
              placeholder="What is the POV character trying to accomplish?"
              value={scene.sceneGoal}
              onChange={(e) => setScene(prev => ({ ...prev, sceneGoal: e.target.value }))}
            />
          </div>

          {/* Conflict */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground flex items-center gap-1">
              <Swords className="w-3 h-3" /> Conflict in the Moment
            </Label>
            <Textarea
              placeholder="What opposes them? What creates tension?"
              value={scene.conflict}
              onChange={(e) => setScene(prev => ({ ...prev, conflict: e.target.value }))}
              className="min-h-[60px]"
            />
          </div>

          {/* Stakes */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> Stakes in the Moment
            </Label>
            <Textarea
              placeholder="What happens if they fail? What's at risk right now?"
              value={scene.stakes}
              onChange={(e) => setScene(prev => ({ ...prev, stakes: e.target.value }))}
              className="min-h-[60px]"
            />
          </div>

          {/* Obstacle */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Obstacle</Label>
            <Input
              placeholder="What specific thing blocks progress?"
              value={scene.obstacle}
              onChange={(e) => setScene(prev => ({ ...prev, obstacle: e.target.value }))}
            />
          </div>

          {/* Choice */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground flex items-center gap-1">
              <ArrowRight className="w-3 h-3" /> Choice Made
            </Label>
            <Textarea
              placeholder="What decision does the character make?"
              value={scene.choice}
              onChange={(e) => setScene(prev => ({ ...prev, choice: e.target.value }))}
              className="min-h-[60px]"
            />
          </div>

          {/* Outcome */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Outcome</Label>
            <Select
              value={scene.outcome}
              onValueChange={(value) => setScene(prev => ({ ...prev, outcome: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="How does the scene resolve?" />
              </SelectTrigger>
              <SelectContent>
                {outcomeOptions.map(o => (
                  <SelectItem key={o.id} value={o.id}>{o.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* New Information Revealed */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground flex items-center gap-1">
              <Lightbulb className="w-3 h-3" /> New Information Revealed
            </Label>
            <Textarea
              placeholder="What does the reader/character learn? What changes?"
              value={scene.reveal}
              onChange={(e) => setScene(prev => ({ ...prev, reveal: e.target.value }))}
              className="min-h-[60px]"
            />
          </div>
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-border/50">
        <Button
          variant="premium"
          className="w-full"
          onClick={handleSave}
        >
          <Save className="w-4 h-4" />
          Save Scene
        </Button>
      </div>
    </div>
  );
}
