import React from 'react';
import { useStory } from '@/context/StoryContext';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Lock, LockOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { THEME_SEEDS } from '@/lib/storyData';

export default function ThemeSection() {
  const { state, updateTheme, toggleThemeLock } = useStory();

  const handleSeedSelect = (seedId) => {
    const seed = THEME_SEEDS.find(s => s.id === seedId);
    if (seed) {
      updateTheme({ 
        seed: seedId, 
        statement: seed.statement,
        customStatement: '' 
      });
    }
  };

  const handleCustomStatement = (value) => {
    updateTheme({ customStatement: value, seed: '', statement: '' });
  };

  const currentStatement = state.theme.customStatement || state.theme.statement;

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
        <div className="flex items-center gap-2 text-primary mb-2">
          <Lightbulb className="w-4 h-4" />
          <span className="text-sm font-medium">Theme Builder</span>
        </div>
        <p className="text-sm text-muted-foreground">
          "This story argues that ___ because ___." A clear theme gives your narrative purpose and unity.
        </p>
      </div>

      {/* Theme Seeds */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium">Theme Seeds (select one)</Label>
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleThemeLock}
            className="text-xs"
          >
            {state.lockedTheme ? (
              <><Lock className="w-3 h-3 mr-1" /> Locked</>
            ) : (
              <><LockOpen className="w-3 h-3 mr-1" /> Lock Theme</>
            )}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {THEME_SEEDS.map((seed) => (
            <div
              key={seed.id}
              className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                state.theme.seed === seed.id
                  ? 'border-primary/50 bg-primary/5'
                  : 'border-border/50 hover:border-border'
              } ${state.lockedTheme ? 'opacity-50 cursor-not-allowed' : ''}`}
              onClick={() => !state.lockedTheme && handleSeedSelect(seed.id)}
            >
              <p className="text-sm font-medium">{seed.statement}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Theme */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Or Write Your Own Theme</Label>
        <div className="p-3 rounded-lg bg-muted/20 border border-border/50">
          <p className="text-xs text-muted-foreground mb-2">Complete this statement:</p>
          <div className="flex items-start gap-2">
            <span className="text-sm text-muted-foreground pt-2">"This story argues that</span>
            <Textarea
              placeholder="truth demands a price"
              value={state.theme.customStatement}
              onChange={(e) => !state.lockedTheme && handleCustomStatement(e.target.value)}
              className="min-h-[60px] flex-1"
              disabled={state.lockedTheme}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">because..."</p>
        </div>
      </div>

      {/* Theme Preview */}
      {currentStatement && (
        <div className="p-4 rounded-lg bg-primary/10 border border-primary/30">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-primary">Active Theme</p>
            {state.lockedTheme && <Lock className="w-3 h-3 text-primary" />}
          </div>
          <p className="text-sm font-heading italic text-foreground">
            "This story argues that {currentStatement}."
          </p>
        </div>
      )}

      {/* Theme Guidance */}
      <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
        <p className="text-xs text-muted-foreground">
          <strong>Why theme matters:</strong> Theme provides the "why" behind character choices. 
          When characters face dilemmas, the theme guides which option feels thematically resonant 
          and which creates ironic tension.
        </p>
      </div>
    </div>
  );
}
