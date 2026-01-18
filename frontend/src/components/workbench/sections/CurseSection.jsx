import React from 'react';
import { useStory } from '@/context/StoryContext';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Skull, Target, Zap, TrendingUp } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CURSE_TARGETS, CURSE_FORMS, CURSE_TRIGGERS, CURSE_ESCALATIONS } from '@/lib/storyData';

export default function CurseSection() {
  const { state, updateCurse } = useStory();

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-lg bg-category-curse/10 border border-category-curse/20">
        <div className="flex items-center gap-2 text-category-curse mb-2">
          <Skull className="w-4 h-4" />
          <span className="text-sm font-medium">The Curse (Structured)</span>
        </div>
        <p className="text-sm text-muted-foreground">
          A well-designed curse has a target, form, trigger, and escalation path. This creates causal stakes.
        </p>
      </div>

      {/* Curse Target */}
      <div className="space-y-3">
        <Label className="text-sm font-medium flex items-center gap-2">
          <Target className="w-4 h-4" />
          Curse Target
        </Label>
        <p className="text-xs text-muted-foreground">Who or what bears the curse?</p>
        <div className="grid grid-cols-2 gap-2">
          {CURSE_TARGETS.map((target) => (
            <div
              key={target.id}
              className={`p-2 rounded-lg border cursor-pointer transition-colors ${
                state.curse.target === target.id
                  ? 'border-category-curse/50 bg-category-curse/5'
                  : 'border-border/50 hover:border-border'
              }`}
              onClick={() => updateCurse({ target: target.id })}
            >
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full border-2 ${
                  state.curse.target === target.id ? 'border-category-curse bg-category-curse' : 'border-muted-foreground'
                }`} />
                <span className="text-sm font-medium">{target.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Curse Form */}
      <div className="space-y-3">
        <Label className="text-sm font-medium flex items-center gap-2">
          <Skull className="w-4 h-4" />
          Curse Form
        </Label>
        <p className="text-xs text-muted-foreground">How does the curse manifest?</p>
        <Select
          value={state.curse.form}
          onValueChange={(value) => updateCurse({ form: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select curse form" />
          </SelectTrigger>
          <SelectContent>
            {CURSE_FORMS.map(f => (
              <SelectItem key={f.id} value={f.id}>{f.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Curse Trigger */}
      <div className="space-y-3">
        <Label className="text-sm font-medium flex items-center gap-2">
          <Zap className="w-4 h-4" />
          Curse Trigger (Cause)
        </Label>
        <p className="text-xs text-muted-foreground">What action or event caused the curse?</p>
        <Select
          value={state.curse.trigger}
          onValueChange={(value) => updateCurse({ trigger: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select trigger" />
          </SelectTrigger>
          <SelectContent>
            {CURSE_TRIGGERS.map(t => (
              <SelectItem key={t.id} value={t.id}>{t.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Curse Escalation */}
      <div className="space-y-3">
        <Label className="text-sm font-medium flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          Curse Escalation
        </Label>
        <p className="text-xs text-muted-foreground">How does the curse worsen over time?</p>
        <Select
          value={state.curse.escalation}
          onValueChange={(value) => updateCurse({ escalation: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select escalation" />
          </SelectTrigger>
          <SelectContent>
            {CURSE_ESCALATIONS.map(e => (
              <SelectItem key={e.id} value={e.id}>{e.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Additional Description */}
      <div className="space-y-2">
        <Label className="text-xs text-muted-foreground">Additional Details (optional)</Label>
        <Textarea
          placeholder="Any specific details about this curse that don't fit the categories above..."
          value={state.curse.description}
          onChange={(e) => updateCurse({ description: e.target.value })}
          className="min-h-[80px]"
        />
      </div>

      {/* Curse Summary */}
      {(state.curse.target || state.curse.form || state.curse.trigger) && (
        <div className="p-4 rounded-lg bg-category-curse/10 border border-category-curse/20 space-y-2">
          <p className="text-xs font-medium text-category-curse">Curse Configuration</p>
          <div className="text-sm space-y-1">
            {state.curse.target && (
              <p><span className="text-muted-foreground">Target:</span> {CURSE_TARGETS.find(t => t.id === state.curse.target)?.label}</p>
            )}
            {state.curse.form && (
              <p><span className="text-muted-foreground">Form:</span> {CURSE_FORMS.find(f => f.id === state.curse.form)?.label}</p>
            )}
            {state.curse.trigger && (
              <p><span className="text-muted-foreground">Trigger:</span> {CURSE_TRIGGERS.find(t => t.id === state.curse.trigger)?.label}</p>
            )}
            {state.curse.escalation && (
              <p><span className="text-muted-foreground">Escalation:</span> {CURSE_ESCALATIONS.find(e => e.id === state.curse.escalation)?.label}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
