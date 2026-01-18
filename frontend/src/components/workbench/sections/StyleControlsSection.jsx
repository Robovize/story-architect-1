import React from 'react';
import { useStory } from '@/context/StoryContext';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { SlidersHorizontal, Moon, Layers, Sparkles, Heart, Sword, Laugh } from 'lucide-react';

const SLIDERS = [
  { id: 'darkness', label: 'Darkness', icon: Moon, leftLabel: 'Light', rightLabel: 'Grim', color: 'from-amber-400 to-slate-800' },
  { id: 'complexity', label: 'Complexity', icon: Layers, leftLabel: 'Simple', rightLabel: 'Layered', color: 'from-emerald-400 to-violet-600' },
  { id: 'magicIntensity', label: 'Magic Intensity', icon: Sparkles, leftLabel: 'Low', rightLabel: 'Mythic', color: 'from-blue-300 to-purple-600' },
  { id: 'romanceFocus', label: 'Romance Focus', icon: Heart, leftLabel: 'None', rightLabel: 'Central', color: 'from-gray-400 to-rose-500' },
  { id: 'violenceLevel', label: 'Violence Level', icon: Sword, leftLabel: 'Off-screen', rightLabel: 'Explicit', color: 'from-gray-400 to-red-600' },
  { id: 'comedy', label: 'Comedy', icon: Laugh, leftLabel: 'Dry', rightLabel: 'Whimsical', color: 'from-slate-400 to-yellow-500' },
];

export default function StyleControlsSection() {
  const { state, updateStyleControls } = useStory();

  const handleSliderChange = (sliderId, value) => {
    updateStyleControls({ [sliderId]: value[0] });
  };

  const getSliderLevel = (value) => {
    if (value < 25) return 'Low';
    if (value < 50) return 'Moderate';
    if (value < 75) return 'High';
    return 'Maximum';
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
        <div className="flex items-center gap-2 text-foreground mb-2">
          <SlidersHorizontal className="w-4 h-4" />
          <span className="text-sm font-medium">Style Controls</span>
        </div>
        <p className="text-sm text-muted-foreground">
          These sliders influence the tone, intensity, and focus of the generated narrative.
        </p>
      </div>

      <div className="space-y-6">
        {SLIDERS.map((slider) => {
          const Icon = slider.icon;
          const value = state.styleControls[slider.id] || 50;
          
          return (
            <div key={slider.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-muted-foreground" />
                  <Label className="text-sm font-medium">{slider.label}</Label>
                </div>
                <span className="text-xs text-muted-foreground">{value}%</span>
              </div>
              
              <div className="space-y-2">
                <Slider
                  value={[value]}
                  onValueChange={(val) => handleSliderChange(slider.id, val)}
                  max={100}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between">
                  <span className="text-xs text-muted-foreground">{slider.leftLabel}</span>
                  <span className="text-xs text-muted-foreground">{slider.rightLabel}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Style Summary */}
      <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 space-y-3">
        <p className="text-xs font-medium text-primary">Style Profile</p>
        <div className="flex flex-wrap gap-2">
          {SLIDERS.map((slider) => {
            const value = state.styleControls[slider.id] || 50;
            const level = getSliderLevel(value);
            return (
              <div 
                key={slider.id}
                className={`px-2 py-1 rounded text-xs ${
                  value > 60 ? 'bg-primary/20 text-primary' : 'bg-muted/50 text-muted-foreground'
                }`}
              >
                {slider.label}: {level}
              </div>
            );
          })}
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          {state.styleControls.darkness > 60 && state.styleControls.violenceLevel > 50 ? 'Dark, visceral tone expected. ' : ''}
          {state.styleControls.comedy > 60 ? 'Whimsical elements will be emphasized. ' : ''}
          {state.styleControls.romanceFocus > 60 ? 'Romance will be a central thread. ' : ''}
          {state.styleControls.complexity > 70 ? 'Expect layered subplots and nuanced characters. ' : ''}
          {state.styleControls.magicIntensity > 70 ? 'Magic will be prominent and spectacular. ' : ''}
        </p>
      </div>
    </div>
  );
}
