import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStory } from '@/context/StoryContext';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import WorkbenchHeader from '@/components/workbench/WorkbenchHeader';
import PhaseIndicator from '@/components/workbench/PhaseIndicator';
import StepperNav from '@/components/workbench/StepperNav';
import SnapshotLibrary from '@/components/workbench/SnapshotLibrary';

// Section Components
import SettingsSection from '@/components/workbench/sections/SettingsSection';
import HumanCharactersSection from '@/components/workbench/sections/HumanCharactersSection';
import SupernaturalSection from '@/components/workbench/sections/SupernaturalSection';
import OtherBeingsSection from '@/components/workbench/sections/OtherBeingsSection';
import ConflictSection from '@/components/workbench/sections/ConflictSection';
import ThemeSection from '@/components/workbench/sections/ThemeSection';
import CurseSection from '@/components/workbench/sections/CurseSection';
import VictorySection from '@/components/workbench/sections/VictorySection';
import IncitingAgentSection from '@/components/workbench/sections/IncitingAgentSection';
import EvilForceSection from '@/components/workbench/sections/EvilForceSection';
import DefeaterSection from '@/components/workbench/sections/DefeaterSection';
import WeddingSection from '@/components/workbench/sections/WeddingSection';
import ResolutionSection from '@/components/workbench/sections/ResolutionSection';
import StyleControlsSection from '@/components/workbench/sections/StyleControlsSection';

// Output Components
import BeatMapView from '@/components/workbench/BeatMapView';
import SceneExpansionPanel from '@/components/workbench/SceneExpansionPanel';
import DeepeningPanel from '@/components/workbench/DeepeningPanel';

import { 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  Save,
  FolderOpen
} from 'lucide-react';
import { toast } from 'sonner';

import { 
  BEAT_STRUCTURE, 
  CONFLICT_TYPES, 
  CURSE_TARGETS, 
  CURSE_FORMS, 
  CURSE_TRIGGERS,
  VICTORY_PATHS,
  VICTORY_COSTS,
  TIME_PRESSURES,
  WORLD_RULES
} from '@/lib/storyData';

// Section components in order (expanded from 11 to 14)
const SECTIONS = [
  { id: 'settings', title: 'World Building', component: SettingsSection },
  { id: 'humans', title: 'Characters', component: HumanCharactersSection },
  { id: 'supernatural', title: 'Supernatural', component: SupernaturalSection },
  { id: 'others', title: 'Assets', component: OtherBeingsSection },
  { id: 'conflict', title: 'Conflict', component: ConflictSection },
  { id: 'theme', title: 'Theme', component: ThemeSection },
  { id: 'curse', title: 'Curse', component: CurseSection },
  { id: 'victory', title: 'Victory', component: VictorySection },
  { id: 'inciting', title: 'Inciting', component: IncitingAgentSection },
  { id: 'evil', title: 'Evil Force', component: EvilForceSection },
  { id: 'defeater', title: 'Defeater', component: DefeaterSection },
  { id: 'wedding', title: 'Union', component: WeddingSection },
  { id: 'resolution', title: 'Resolution', component: ResolutionSection },
  { id: 'style', title: 'Style', component: StyleControlsSection },
];

export default function WorkbenchPage() {
  const navigate = useNavigate();
  const { 
    state, 
    setPhase, 
    setStep, 
    setBeatMap, 
    setConsistencyWarnings, 
    setGenerating, 
    incrementIteration 
  } = useStory();
  
  const [activeBeat, setActiveBeat] = useState(null);
  const [expandingScene, setExpandingScene] = useState(null);
  const [showSnapshots, setShowSnapshots] = useState(false);

  const currentSection = SECTIONS[state.currentStep];
  const CurrentComponent = currentSection?.component;

  const handleNext = () => {
    if (state.currentStep < SECTIONS.length - 1) {
      setStep(state.currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (state.currentStep > 0) {
      setStep(state.currentStep - 1);
    }
  };

  // Generate 12-beat story map with rich causal structure
  const generateBeatMap = () => {
    const { 
      settings, humanCharacters, supernaturalBeings, otherBeings,
      conflict, theme, curse, victory, incitingAgent, evilForce, 
      defeater, wedding, resolution, worldRules, styleControls
    } = state;

    const protagonist = humanCharacters[0];
    const antagonist = evilForce.archetype || 'The Dark Force';
    const mainSetting = settings[0]?.name || 'the realm';
    const conflictType = CONFLICT_TYPES.find(c => c.id === conflict.type)?.label || 'the central conflict';
    const curseForm = CURSE_FORMS.find(f => f.id === curse.form)?.label || 'the curse';
    const curseTrigger = CURSE_TRIGGERS.find(t => t.id === curse.trigger)?.label || 'past events';
    const victoryPath = VICTORY_PATHS.find(p => p.id === victory.pathType)?.label || 'the path to victory';
    const timePressure = TIME_PRESSURES.find(t => t.id === conflict.timePressure)?.label || '';
    const themeStatement = state.theme.customStatement || state.theme.statement || 'consequences follow choices';
    const darkness = styleControls.darkness > 60 ? 'grim' : 'hopeful';
    const complexity = styleControls.complexity > 60 ? 'layered' : 'clear';

    // Build causally-linked 12-beat map
    const beatMap = {
      'ordinary-world': {
        action: protagonist 
          ? `${protagonist.name || protagonist.role} lives in ${mainSetting}, constrained by their role${protagonist.desire ? ` and driven by the desire to ${protagonist.desire.toLowerCase()}` : ''}.`
          : `Life continues in ${mainSetting}, following ancient patterns and unspoken rules.`,
        why: worldRules.length > 0 
          ? `This world operates under specific rules: ${worldRules.slice(0, 2).map(r => WORLD_RULES.find(x => x.id === r)?.label).join(', ')}.`
          : 'The status quo, however flawed, is maintained.',
        cost: protagonist?.fear ? `The cost of this life: ${protagonist.fear.toLowerCase()}.` : 'Comfort breeds complacency.',
        consequence: 'Seeds of disruption already exist, waiting to be triggered.',
      },
      'hook': {
        action: supernaturalBeings[0] 
          ? `A ${supernaturalBeings[0].type} appears at the boundary, signaling that the old balance is shifting.`
          : `Strange signs emerge in ${mainSetting}—the world feels wrong.`,
        why: curse.trigger ? `${CURSE_TRIGGERS.find(t => t.id === curse.trigger)?.label} has set forces in motion.` : 'The past is never truly past.',
        cost: 'Attention is drawn; ignorance is no longer possible.',
        consequence: 'The protagonist cannot unsee what has been revealed.',
      },
      'inciting': {
        action: `${incitingAgent.type || 'An act of fate'} triggers ${conflictType.toLowerCase()}${curseForm ? `, manifesting as ${curseForm.toLowerCase()}` : ''}.`,
        why: curse.trigger ? `Root cause: ${CURSE_TRIGGERS.find(t => t.id === curse.trigger)?.label.toLowerCase()}.` : 'Every curse has an origin in choice.',
        cost: curse.target ? `${CURSE_TARGETS.find(t => t.id === curse.target)?.label} bears the burden.` : 'The innocent suffer.',
        consequence: timePressure ? `The clock starts: ${timePressure.toLowerCase()}.` : 'There is no going back.',
      },
      'refusal': {
        action: protagonist?.lie 
          ? `${protagonist.name || 'The protagonist'} hesitates, believing "${protagonist.lie.toLowerCase()}"`
          : 'Initial resistance—the challenge seems impossible, the cost too high.',
        why: protagonist?.fear ? `Fear drives this: ${protagonist.fear.toLowerCase()}.` : 'Change is terrifying.',
        cost: 'Delay allows the situation to worsen.',
        consequence: curse.escalation ? `The curse escalates: ${curse.escalation}.` : 'The problem compounds.',
      },
      'threshold': {
        action: otherBeings[0] 
          ? `With the help of ${otherBeings[0].name || 'a mysterious ally'}, the protagonist commits to action.`
          : 'A point of no return is crossed—commitment is made.',
        why: conflict.stakes?.length > 0 
          ? `The stakes are clear: ${conflict.stakes.map(s => s).join(', ')}.`
          : 'The alternative is unacceptable.',
        cost: 'Leaving the ordinary world behind.',
        consequence: 'The journey truly begins.',
      },
      'midpoint': {
        action: supernaturalBeings[0]?.rule 
          ? `Critical revelation: the rules of magic complicate the solution. ${supernaturalBeings[0].type} cannot simply fix this—${supernaturalBeings[0].price ? `they demand ${supernaturalBeings[0].price}` : 'there are limitations'}.`
          : `The apparent solution fails. What seemed possible becomes complicated.`,
        why: worldRules.includes('equivalent-exchange') 
          ? 'Magic obeys equivalent exchange—there are no free victories.'
          : 'The universe demands balance.',
        cost: victory.requiredCosts?.length > 0 
          ? `The true cost becomes clear: ${victory.requiredCosts.map(c => VICTORY_COSTS.find(x => x.id === c)?.label).join(' and ')}.`
          : 'The easy path is closed.',
        consequence: 'Strategy must change. Assumptions must die.',
      },
      'escalation': {
        action: `${antagonist} ${evilForce.isMisunderstood ? '(whose perspective has some validity)' : ''} tightens control. The situation worsens dramatically.`,
        why: evilForce.goal ? `The antagonist pursues: ${evilForce.goal}.` : 'Opposition serves its own logic.',
        cost: curse.escalation ? `${curse.escalation}.` : 'Things get worse before they can get better.',
        consequence: 'Allies are tested. Some may break.',
      },
      'all-is-lost': {
        action: darkness === 'grim' 
          ? 'Total defeat seems certain. The protagonist loses something irreplaceable.'
          : 'Hope dims to its lowest point. Everything seems lost.',
        why: protagonist?.lie ? `The protagonist's false belief ("${protagonist.lie}") has led to this moment.` : 'The old approach has failed completely.',
        cost: 'A sacrifice is made, willing or not.',
        consequence: 'From the ashes, something must change.',
      },
      'revelation': {
        action: protagonist?.secret 
          ? `A hidden truth is exposed: ${protagonist.secret}`
          : `The key insight arrives—${themeStatement.toLowerCase()}.`,
        why: 'The lie dies. Truth, however painful, enables action.',
        cost: 'Accepting the truth requires abandoning comfortable illusions.',
        consequence: 'The real path forward becomes visible.',
      },
      'confrontation': {
        action: `${defeater.type || 'The protagonist'} faces ${antagonist} directly. The ${victoryPath.toLowerCase()} is attempted.`,
        why: `This story argues that ${themeStatement.toLowerCase()}.`,
        cost: victory.requiredCosts?.length > 0 
          ? `The cost is paid: ${victory.requiredCosts.map(c => VICTORY_COSTS.find(x => x.id === c)?.label.toLowerCase()).join(' and ')}.`
          : 'Everything is risked.',
        consequence: evilForce.weakness ? `The antagonist's weakness (${evilForce.weakness}) is exploited.` : 'The conflict reaches its climax.',
      },
      'resolution': {
        action: resolution.description || `The conflict resolves through ${victoryPath.toLowerCase()}.`,
        why: `The theme is fulfilled: ${themeStatement.toLowerCase()}.`,
        cost: resolution.powerLost || 'Victory came at a price that cannot be undone.',
        consequence: wedding.enabled && wedding.relationshipType !== 'rejected' 
          ? `${wedding.partnerA || 'Two souls'} and ${wedding.partnerB || 'their partner'} forge a ${wedding.relationshipType || 'new'} bond.`
          : 'Relationships are transformed by what has passed.',
      },
      'new-normal': {
        action: resolution.worldState || `${mainSetting} is forever changed. The old order cannot return.`,
        why: resolution.powerGained ? `New power resides with: ${resolution.powerGained}.` : 'Power has shifted.',
        cost: 'The world is different—not necessarily better, but different.',
        consequence: complexity === 'layered' 
          ? 'Seeds of future stories remain planted.'
          : 'A new stability emerges.',
      },
    };

    return beatMap;
  };

  // Generate consistency warnings
  const generateWarnings = () => {
    const warnings = [];
    const { conflict, curse, victory, humanCharacters, evilForce, theme, worldRules, supernaturalBeings } = state;

    // Weak motivation check
    const protagonist = humanCharacters[0];
    if (protagonist && !protagonist.desire) {
      warnings.push({
        beatId: 'ordinary-world',
        severity: 'warning',
        message: 'Protagonist has no defined desire—motivation may feel weak.',
      });
    }

    // Missing cost check
    if (victory.pathType && (!victory.requiredCosts || victory.requiredCosts.length === 0)) {
      warnings.push({
        beatId: 'confrontation',
        severity: 'warning',
        message: 'Victory has no defined cost—resolution may feel unearned.',
      });
    }

    // Too-easy victory
    if (victory.pathType === 'weakness' && evilForce.weakness) {
      warnings.push({
        beatId: 'confrontation',
        severity: 'info',
        message: 'Exploiting weakness is valid but ensure the discovery of that weakness is earned.',
      });
    }

    // World rule violations
    if (worldRules.includes('no-create-life') && curse.form === 'transformation') {
      warnings.push({
        beatId: 'resolution',
        severity: 'warning',
        message: 'World rule says magic cannot create life—ensure transformation reversal doesn\'t violate this.',
      });
    }

    // Theme/character mismatch
    if (theme.seed === 'truth-price' && protagonist && !protagonist.lie) {
      warnings.push({
        beatId: 'revelation',
        severity: 'info',
        message: 'Theme emphasizes truth but protagonist has no lie to overcome—consider adding one.',
      });
    }

    // Curse/rescue path mismatch
    if (curse.trigger === 'broken-vow' && victory.pathType !== 'confession') {
      warnings.push({
        beatId: 'midpoint',
        severity: 'info',
        message: 'Curse caused by broken vow might resonate better with a confession victory path.',
      });
    }

    // Supernatural being constraints
    if (supernaturalBeings.length > 0 && supernaturalBeings.some(b => b.alignment === 'helper' && !b.price)) {
      warnings.push({
        beatId: 'threshold',
        severity: 'warning',
        message: 'Helper supernatural being has no price defined—assistance may feel too convenient.',
      });
    }

    return warnings;
  };

  const handleGenerateStory = async () => {
    setGenerating(true);
    
    // Simulate generation delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    const beatMap = generateBeatMap();
    const warnings = generateWarnings();
    
    setBeatMap(beatMap);
    setConsistencyWarnings(warnings);
    setGenerating(false);
    setPhase(2);
    incrementIteration();
    
    toast.success('12-Beat Story Map Generated', {
      description: `Iteration ${state.iterationCount + 1} complete. ${warnings.length} consistency notes.`
    });
  };

  const handleRegenerate = async () => {
    setGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const beatMap = generateBeatMap();
    const warnings = generateWarnings();
    
    setBeatMap(beatMap);
    setConsistencyWarnings(warnings);
    incrementIteration();
    setGenerating(false);
    
    toast.success('Story regenerated', {
      description: `Iteration ${state.iterationCount + 1} — locked items preserved.`
    });
  };

  const handleBackToAssembly = () => {
    setPhase(1);
    setActiveBeat(null);
    setExpandingScene(null);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Background texture */}
      <div className="fixed inset-0 texture-grain pointer-events-none" />
      
      <WorkbenchHeader onBackHome={() => navigate('/')} />
      
      <main className="flex-1 relative z-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
          <PhaseIndicator currentPhase={state.currentPhase} />
          
          <AnimatePresence mode="wait">
            {state.currentPhase === 1 && (
              <motion.div
                key="phase-1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="mt-8"
              >
                <div className="flex gap-6">
                  {/* Main Content */}
                  <div className="flex-1">
                    {/* Stepper Navigation */}
                    <StepperNav 
                      sections={SECTIONS} 
                      currentStep={state.currentStep} 
                      onStepClick={setStep}
                    />
                    
                    {/* Current Section Content */}
                    <div className="mt-6">
                      <div className="workbench-card p-6">
                        <div className="mb-4">
                          <h2 className="font-heading text-2xl font-semibold text-foreground">
                            {currentSection?.title}
                          </h2>
                          <p className="text-muted-foreground text-sm mt-1">
                            Step {state.currentStep + 1} of {SECTIONS.length}
                          </p>
                        </div>
                        
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={state.currentStep}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                          >
                            {CurrentComponent && <CurrentComponent />}
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="mt-6 flex items-center justify-between">
                      <Button
                        variant="outline"
                        onClick={handlePrev}
                        disabled={state.currentStep === 0}
                        className="min-w-[100px]"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Previous
                      </Button>
                      
                      {state.currentStep === SECTIONS.length - 1 ? (
                        <Button
                          variant="premium"
                          onClick={handleGenerateStory}
                          disabled={state.isGenerating}
                          className="min-w-[180px]"
                        >
                          {state.isGenerating ? (
                            <span className="animate-pulse">Generating...</span>
                          ) : (
                            <>
                              Generate Beat Map
                              <Sparkles className="w-4 h-4" />
                            </>
                          )}
                        </Button>
                      ) : (
                        <Button
                          variant="default"
                          onClick={handleNext}
                          className="min-w-[100px]"
                        >
                          Next
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Sidebar - Snapshots */}
                  <div className="hidden lg:block w-[280px]">
                    <div className="workbench-card p-4 sticky top-24">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-heading text-sm font-semibold flex items-center gap-2">
                          <FolderOpen className="w-4 h-4" />
                          Story Library
                        </h3>
                      </div>
                      <SnapshotLibrary />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {state.currentPhase >= 2 && (
              <motion.div
                key="phase-2-plus"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="mt-8"
              >
                <div className="flex gap-6">
                  {/* Main Beat Map View */}
                  <div className="flex-1">
                    <BeatMapView 
                      onBeatClick={setActiveBeat}
                      activeBeat={activeBeat}
                      onExpandScene={(beatId) => {
                        setExpandingScene(beatId);
                        setActiveBeat(null);
                      }}
                    />
                  </div>
                  
                  {/* Scene Expansion Panel */}
                  <AnimatePresence>
                    {expandingScene && (
                      <motion.div
                        initial={{ opacity: 0, x: 20, width: 0 }}
                        animate={{ opacity: 1, x: 0, width: 400 }}
                        exit={{ opacity: 0, x: 20, width: 0 }}
                        className="w-[400px]"
                      >
                        <SceneExpansionPanel 
                          beatId={expandingScene}
                          onClose={() => setExpandingScene(null)}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Snapshots sidebar */}
                  {!expandingScene && (
                    <div className="hidden lg:block w-[280px]">
                      <div className="workbench-card p-4 sticky top-24">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-heading text-sm font-semibold flex items-center gap-2">
                            <FolderOpen className="w-4 h-4" />
                            Story Library
                          </h3>
                        </div>
                        <SnapshotLibrary />
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Button
                    variant="outline"
                    onClick={handleBackToAssembly}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Back to Assembly
                  </Button>
                  <Button
                    variant="premium"
                    onClick={handleRegenerate}
                    disabled={state.isGenerating}
                  >
                    {state.isGenerating ? (
                      <span className="animate-pulse">Regenerating...</span>
                    ) : (
                      <>
                        Regenerate Story
                        <Sparkles className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                  <span className="text-sm text-muted-foreground ml-auto">
                    Iteration: {state.iterationCount} • {state.lockedBeats.length} beats locked
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
