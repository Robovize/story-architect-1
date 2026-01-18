import React, { useState } from 'react';
import { useStory } from '@/context/StoryContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, X, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { 
  SUPERNATURAL_TYPES, 
  SUPERNATURAL_ALIGNMENTS, 
  SUPERNATURAL_RULES,
  SUPERNATURAL_PRICES,
  SUPERNATURAL_WEAKNESSES,
  SUPERNATURAL_GIFTS
} from '@/lib/storyData';

export default function SupernaturalSection() {
  const { state, updateSupernaturalBeings } = useStory();
  const [expandedCard, setExpandedCard] = useState(null);
  const [newBeing, setNewBeing] = useState({
    type: '',
    quantity: 1,
    alignment: 'neutral',
    rule: '',
    price: '',
    weakness: '',
    gift: '',
  });

  const handleAddBeing = () => {
    if (!newBeing.type) return;
    updateSupernaturalBeings([...state.supernaturalBeings, { ...newBeing, id: Date.now() }]);
    setNewBeing({
      type: '',
      quantity: 1,
      alignment: 'neutral',
      rule: '',
      price: '',
      weakness: '',
      gift: '',
    });
  };

  const handleRemoveBeing = (id) => {
    updateSupernaturalBeings(state.supernaturalBeings.filter(b => b.id !== id));
  };

  const getAlignmentColor = (alignment) => {
    switch(alignment) {
      case 'helper': return 'bg-success/20 text-success border-success/30';
      case 'adversary': return 'bg-destructive/20 text-destructive border-destructive/30';
      case 'trickster': return 'bg-warning/20 text-warning border-warning/30';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground">
        Supernatural beings operate by rules and demand prices. Define their nature, what they offer, and what they cost.
      </p>

      {/* Current Beings */}
      {state.supernaturalBeings.length > 0 && (
        <div className="space-y-3">
          <Label className="text-sm font-medium">Supernatural Beings ({state.supernaturalBeings.length})</Label>
          <div className="space-y-2">
            {state.supernaturalBeings.map((being) => (
              <div 
                key={being.id}
                className="rounded-lg bg-muted/30 border border-border/50 overflow-hidden"
              >
                <div 
                  className="flex items-center justify-between p-3 cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => setExpandedCard(expandedCard === being.id ? null : being.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-category-supernatural/20 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-category-supernatural" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {being.quantity > 1 ? `${being.quantity}x ` : ''}
                        {SUPERNATURAL_TYPES.find(t => t.id === being.type)?.label || being.type}
                      </p>
                      <Badge variant="outline" className={`text-xs ${getAlignmentColor(being.alignment)}`}>
                        {being.alignment}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={(e) => { e.stopPropagation(); handleRemoveBeing(being.id); }}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                    {expandedCard === being.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>

                {expandedCard === being.id && (
                  <div className="px-3 pb-3 pt-0 grid grid-cols-2 gap-2 border-t border-border/30">
                    {being.rule && (
                      <div className="p-2 rounded bg-info/10 border border-info/20 mt-3">
                        <p className="text-xs text-info font-medium">Rule</p>
                        <p className="text-sm">{SUPERNATURAL_RULES.find(r => r.id === being.rule)?.label}</p>
                      </div>
                    )}
                    {being.price && (
                      <div className="p-2 rounded bg-destructive/10 border border-destructive/20 mt-3">
                        <p className="text-xs text-destructive font-medium">Price Demanded</p>
                        <p className="text-sm">{SUPERNATURAL_PRICES.find(p => p.id === being.price)?.label}</p>
                      </div>
                    )}
                    {being.weakness && (
                      <div className="p-2 rounded bg-warning/10 border border-warning/20">
                        <p className="text-xs text-warning font-medium">Weakness</p>
                        <p className="text-sm">{SUPERNATURAL_WEAKNESSES.find(w => w.id === being.weakness)?.label}</p>
                      </div>
                    )}
                    {being.gift && (
                      <div className="p-2 rounded bg-success/10 border border-success/20">
                        <p className="text-xs text-success font-medium">Gift Offered</p>
                        <p className="text-sm">{SUPERNATURAL_GIFTS.find(g => g.id === being.gift)?.label}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add New Being */}
      <div className="space-y-4 p-4 rounded-lg border border-dashed border-border">
        <Label className="text-sm font-medium">Add Supernatural Being</Label>
        
        <div className="grid gap-4 grid-cols-3">
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Type *</Label>
            <Select
              value={newBeing.type}
              onValueChange={(value) => setNewBeing(prev => ({ ...prev, type: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {SUPERNATURAL_TYPES.map(t => (
                  <SelectItem key={t.id} value={t.id}>{t.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Count</Label>
            <Input
              type="number"
              min="1"
              max="99"
              value={newBeing.quantity}
              onChange={(e) => setNewBeing(prev => ({ ...prev, quantity: parseInt(e.target.value) || 1 }))}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Alignment</Label>
            <Select
              value={newBeing.alignment}
              onValueChange={(value) => setNewBeing(prev => ({ ...prev, alignment: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SUPERNATURAL_ALIGNMENTS.map(a => (
                  <SelectItem key={a.id} value={a.id}>{a.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-4 grid-cols-2">
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Rule They Follow</Label>
            <Select
              value={newBeing.rule}
              onValueChange={(value) => setNewBeing(prev => ({ ...prev, rule: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select rule" />
              </SelectTrigger>
              <SelectContent>
                {SUPERNATURAL_RULES.map(r => (
                  <SelectItem key={r.id} value={r.id}>{r.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Price They Demand</Label>
            <Select
              value={newBeing.price}
              onValueChange={(value) => setNewBeing(prev => ({ ...prev, price: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select price" />
              </SelectTrigger>
              <SelectContent>
                {SUPERNATURAL_PRICES.map(p => (
                  <SelectItem key={p.id} value={p.id}>{p.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-4 grid-cols-2">
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Weakness</Label>
            <Select
              value={newBeing.weakness}
              onValueChange={(value) => setNewBeing(prev => ({ ...prev, weakness: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select weakness" />
              </SelectTrigger>
              <SelectContent>
                {SUPERNATURAL_WEAKNESSES.map(w => (
                  <SelectItem key={w.id} value={w.id}>{w.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Gift They Can Offer</Label>
            <Select
              value={newBeing.gift}
              onValueChange={(value) => setNewBeing(prev => ({ ...prev, gift: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select gift" />
              </SelectTrigger>
              <SelectContent>
                {SUPERNATURAL_GIFTS.map(g => (
                  <SelectItem key={g.id} value={g.id}>{g.label}</SelectItem>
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
          Add Supernatural Being
        </Button>
      </div>
    </div>
  );
}
