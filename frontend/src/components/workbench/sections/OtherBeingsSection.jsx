import React, { useState } from 'react';
import { useStory } from '@/context/StoryContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, X, PawPrint, ChevronDown, ChevronUp } from 'lucide-react';
import { ASSET_TYPES, ASSET_FUNCTIONS } from '@/lib/storyData';

export default function OtherBeingsSection() {
  const { state, updateOtherBeings } = useStory();
  const [expandedCard, setExpandedCard] = useState(null);
  const [newAsset, setNewAsset] = useState({
    name: '',
    type: '',
    function: '',
    bindingRule: '',
    consequence: '',
  });

  const handleAddAsset = () => {
    if (!newAsset.type) return;
    updateOtherBeings([...state.otherBeings, { ...newAsset, id: Date.now() }]);
    setNewAsset({
      name: '',
      type: '',
      function: '',
      bindingRule: '',
      consequence: '',
    });
  };

  const handleRemoveAsset = (id) => {
    updateOtherBeings(state.otherBeings.filter(a => a.id !== id));
  };

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground">
        Nonhuman assets serve narrative functions: helpers, obstacles, messengers, or moral mirrors. Define their rules.
      </p>

      {/* Current Assets */}
      {state.otherBeings.length > 0 && (
        <div className="space-y-3">
          <Label className="text-sm font-medium">Nonhuman Assets ({state.otherBeings.length})</Label>
          <div className="space-y-2">
            {state.otherBeings.map((asset) => (
              <div 
                key={asset.id}
                className="rounded-lg bg-muted/30 border border-border/50 overflow-hidden"
              >
                <div 
                  className="flex items-center justify-between p-3 cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => setExpandedCard(expandedCard === asset.id ? null : asset.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-category-creature/20 flex items-center justify-center">
                      <PawPrint className="w-5 h-5 text-category-creature" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {asset.name || ASSET_TYPES.find(t => t.id === asset.type)?.label}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Badge variant="outline" className="text-xs">
                          {ASSET_TYPES.find(t => t.id === asset.type)?.label}
                        </Badge>
                        {asset.function && (
                          <Badge variant="secondary" className="text-xs">
                            {ASSET_FUNCTIONS.find(f => f.id === asset.function)?.label}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={(e) => { e.stopPropagation(); handleRemoveAsset(asset.id); }}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                    {expandedCard === asset.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>

                {expandedCard === asset.id && (
                  <div className="px-3 pb-3 pt-0 space-y-2 border-t border-border/30">
                    {asset.bindingRule && (
                      <div className="p-2 rounded bg-info/10 border border-info/20 mt-3">
                        <p className="text-xs text-info font-medium">Binding Rule</p>
                        <p className="text-sm">{asset.bindingRule}</p>
                      </div>
                    )}
                    {asset.consequence && (
                      <div className="p-2 rounded bg-destructive/10 border border-destructive/20">
                        <p className="text-xs text-destructive font-medium">Consequence if Abused</p>
                        <p className="text-sm">{asset.consequence}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add New Asset */}
      <div className="space-y-4 p-4 rounded-lg border border-dashed border-border">
        <Label className="text-sm font-medium">Add Nonhuman Asset</Label>
        
        <div className="grid gap-4 grid-cols-2">
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Name (optional)</Label>
            <Input
              placeholder="e.g., Silver the Fox"
              value={newAsset.name}
              onChange={(e) => setNewAsset(prev => ({ ...prev, name: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Type *</Label>
            <Select
              value={newAsset.type}
              onValueChange={(value) => setNewAsset(prev => ({ ...prev, type: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {ASSET_TYPES.map(t => (
                  <SelectItem key={t.id} value={t.id}>{t.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Function in Story</Label>
          <Select
            value={newAsset.function}
            onValueChange={(value) => setNewAsset(prev => ({ ...prev, function: value }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select function" />
            </SelectTrigger>
            <SelectContent>
              {ASSET_FUNCTIONS.map(f => (
                <SelectItem key={f.id} value={f.id}>{f.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Binding Rule (how it can/can't be used)</Label>
          <Textarea
            placeholder="e.g., Only answers in riddles, Cannot be used twice in one day..."
            value={newAsset.bindingRule}
            onChange={(e) => setNewAsset(prev => ({ ...prev, bindingRule: e.target.value }))}
            className="min-h-[60px]"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Consequence if Abused</Label>
          <Textarea
            placeholder="e.g., Steals your reflection, Turns against you, Breaks permanently..."
            value={newAsset.consequence}
            onChange={(e) => setNewAsset(prev => ({ ...prev, consequence: e.target.value }))}
            className="min-h-[60px]"
          />
        </div>

        <Button
          variant="secondary"
          onClick={handleAddAsset}
          disabled={!newAsset.type}
          className="w-full"
        >
          <Plus className="w-4 h-4" />
          Add Nonhuman Asset
        </Button>
      </div>
    </div>
  );
}
