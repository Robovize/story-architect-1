import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useStory } from '@/context/StoryContext';
import { toast } from 'sonner';
import { 
  X, 
  Plus,
  Sparkles,
  Clock,
  Heart,
  Skull,
  Lock,
  Eye
} from 'lucide-react';

const sectionLabels = {
  setup: 'Setup',
  incitingIncident: 'Inciting Incident',
  escalation: 'Escalation',
  crisis: 'Crisis',
  resolution: 'Resolution',
};

const deepeningOptions = [
  { id: 'motivation', label: 'Expand Motivation', icon: Heart, placeholder: 'Why does this character/force act this way? What drives them?' },
  { id: 'secret', label: 'Add Secret', icon: Eye, placeholder: 'What hidden truth exists here that changes everything?' },
  { id: 'timePressure', label: 'Add Time Pressure', icon: Clock, placeholder: 'What deadline or urgency increases tension?' },
  { id: 'moralDilemma', label: 'Add Moral Dilemma', icon: Skull, placeholder: 'What impossible choice must be made?' },
  { id: 'constraint', label: 'Add Constraint', icon: Lock, placeholder: 'What limitation or rule complicates the situation?' },
];

export default function DeepeningPanel({ section, onClose }) {
  const { addDeepeningEdit, state } = useStory();
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [edits, setEdits] = useState({});
  const existingEdits = state.deepeningEdits[section] || {};

  const handleOptionToggle = (optionId) => {
    setSelectedOptions(prev => 
      prev.includes(optionId) 
        ? prev.filter(id => id !== optionId)
        : [...prev, optionId]
    );
  };

  const handleEditChange = (optionId, value) => {
    setEdits(prev => ({ ...prev, [optionId]: value }));
  };

  const handleSave = () => {
    const newEdits = { ...existingEdits, ...edits };
    addDeepeningEdit(section, newEdits);
    toast.success('Refinements saved', {
      description: `${Object.keys(edits).length} edit(s) added to ${sectionLabels[section]}`
    });
    setEdits({});
    setSelectedOptions([]);
  };

  return (
    <div className="workbench-card h-full flex flex-col">
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <div>
          <h3 className="font-heading text-lg font-semibold text-foreground">Deepen Section</h3>
          <p className="text-sm text-muted-foreground">{sectionLabels[section]}</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {/* Existing Edits */}
          {Object.keys(existingEdits).length > 0 && (
            <div className="p-3 rounded-lg bg-success/10 border border-success/20">
              <p className="text-xs text-success font-medium mb-2">Previous Refinements</p>
              <ul className="space-y-1">
                {Object.entries(existingEdits).map(([key, value]) => (
                  <li key={key} className="text-xs text-muted-foreground truncate">
                    <span className="text-foreground">{deepeningOptions.find(o => o.id === key)?.label}:</span> {value.slice(0, 50)}...
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Deepening Options */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Add refinements:</p>
            {deepeningOptions.map((option) => {
              const isSelected = selectedOptions.includes(option.id);
              const Icon = option.icon;

              return (
                <motion.div
                  key={option.id}
                  className={`
                    p-3 rounded-lg border transition-colors
                    ${isSelected ? 'border-primary bg-primary/5' : 'border-border/50 hover:border-primary/30'}
                  `}
                  animate={isSelected ? { scale: [1, 1.01, 1] } : {}}
                >
                  <div 
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={() => handleOptionToggle(option.id)}
                  >
                    <Checkbox 
                      checked={isSelected} 
                      onCheckedChange={() => handleOptionToggle(option.id)}
                    />
                    <div className="w-8 h-8 rounded-md bg-muted/50 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <Label className="cursor-pointer flex-1">{option.label}</Label>
                  </div>

                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3"
                    >
                      <Textarea
                        placeholder={option.placeholder}
                        value={edits[option.id] || ''}
                        onChange={(e) => handleEditChange(option.id, e.target.value)}
                        className="min-h-[80px] text-sm"
                      />
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Custom Note */}
          <div className="pt-4 border-t border-border/50">
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => handleOptionToggle('custom')}
            >
              <Plus className="w-4 h-4" />
              Add Custom Note
            </Button>
            {selectedOptions.includes('custom') && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-3"
              >
                <Textarea
                  placeholder="Any other refinements or notes for this section..."
                  value={edits.custom || ''}
                  onChange={(e) => handleEditChange('custom', e.target.value)}
                  className="min-h-[100px] text-sm"
                />
              </motion.div>
            )}
          </div>
        </div>
      </ScrollArea>

      {/* Save Button */}
      <div className="p-4 border-t border-border/50">
        <Button
          variant="premium"
          className="w-full"
          onClick={handleSave}
          disabled={Object.keys(edits).length === 0}
        >
          <Sparkles className="w-4 h-4" />
          Save Refinements
        </Button>
      </div>
    </div>
  );
}
