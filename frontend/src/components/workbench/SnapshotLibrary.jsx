import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useStory } from '@/context/StoryContext';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Save, FolderOpen, Trash2, Clock, GitCompare } from 'lucide-react';
import { toast } from 'sonner';

export default function SnapshotLibrary() {
  const { state, saveSnapshot, loadSnapshot, deleteSnapshot } = useStory();
  const [newSnapshotName, setNewSnapshotName] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSaveSnapshot = () => {
    if (!newSnapshotName.trim()) return;
    saveSnapshot(newSnapshotName);
    setNewSnapshotName('');
    setIsDialogOpen(false);
    toast.success('Snapshot saved', { description: newSnapshotName });
  };

  const handleLoadSnapshot = (snapshotId) => {
    loadSnapshot(snapshotId);
    toast.success('Snapshot loaded');
  };

  const handleDeleteSnapshot = (snapshotId, e) => {
    e.stopPropagation();
    deleteSnapshot(snapshotId);
    toast.success('Snapshot deleted');
  };

  return (
    <div className="space-y-4">
      {/* Save New Snapshot */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm" className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Save Snapshot
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-heading">Save Story Snapshot</DialogTitle>
            <DialogDescription>
              Save the current state of your story. You can return to this version later.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Snapshot Name</Label>
              <Input
                placeholder="e.g., Version 1 — simple outline"
                value={newSnapshotName}
                onChange={(e) => setNewSnapshotName(e.target.value)}
              />
            </div>
            <div className="p-3 rounded-lg bg-muted/30 text-xs text-muted-foreground">
              <p>This will save:</p>
              <ul className="list-disc list-inside mt-1 space-y-0.5">
                <li>All characters and settings</li>
                <li>Conflict, theme, curse, and victory configuration</li>
                <li>Generated beats and scenes</li>
                <li>Style controls</li>
              </ul>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveSnapshot} disabled={!newSnapshotName.trim()}>
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Snapshot List */}
      {state.snapshots.length > 0 && (
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2">
            <FolderOpen className="w-4 h-4" />
            Saved Snapshots ({state.snapshots.length})
          </Label>
          <ScrollArea className="h-[200px]">
            <div className="space-y-2 pr-4">
              {state.snapshots.map((snapshot) => (
                <div
                  key={snapshot.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors hover:bg-muted/30 ${
                    state.activeSnapshotId === snapshot.id ? 'border-primary bg-primary/5' : 'border-border/50'
                  }`}
                  onClick={() => handleLoadSnapshot(snapshot.id)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{snapshot.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                          {new Date(snapshot.timestamp).toLocaleDateString()}
                        </span>
                        {snapshot.data.iterationCount > 0 && (
                          <Badge variant="outline" className="text-xs">
                            Iter {snapshot.data.iterationCount}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={(e) => handleDeleteSnapshot(snapshot.id, e)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      )}

      {state.snapshots.length === 0 && (
        <div className="p-4 rounded-lg bg-muted/20 border border-border/50 text-center">
          <p className="text-sm text-muted-foreground">No snapshots saved yet.</p>
          <p className="text-xs text-muted-foreground mt-1">Save your progress to create restore points.</p>
        </div>
      )}
    </div>
  );
}
