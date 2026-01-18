import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStory } from '@/context/StoryContext';
import { Button } from '@/components/ui/button';
import WorkbenchHeader from '@/components/workbench/WorkbenchHeader';
import PhaseIndicator from '@/components/workbench/PhaseIndicator';
import StepperNav from '@/components/workbench/StepperNav';
import SettingsSection from '@/components/workbench/sections/SettingsSection';
import HumanCharactersSection from '@/components/workbench/sections/HumanCharactersSection';
import SupernaturalSection from '@/components/workbench/sections/SupernaturalSection';
import OtherBeingsSection from '@/components/workbench/sections/OtherBeingsSection';
import IncitingAgentSection from '@/components/workbench/sections/IncitingAgentSection';
import CurseSection from '@/components/workbench/sections/CurseSection';
import RescueSection from '@/components/workbench/sections/RescueSection';
import EvilForceSection from '@/components/workbench/sections/EvilForceSection';
import DefeaterSection from '@/components/workbench/sections/DefeaterSection';
import WeddingSection from '@/components/workbench/sections/WeddingSection';
import ResolutionSection from '@/components/workbench/sections/ResolutionSection';
import StorySkeletonView from '@/components/workbench/StorySkeletonView';
import DeepeningPanel from '@/components/workbench/DeepeningPanel';
import { 
  ChevronLeft, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { toast } from 'sonner';

// Section components in order
const SECTIONS = [
  { id: 'settings', title: 'Settings / World', component: SettingsSection },
  { id: 'humans', title: 'Human Characters', component: HumanCharactersSection },
  { id: 'supernatural', title: 'Supernatural Beings', component: SupernaturalSection },
  { id: 'others', title: 'Other Beings', component: OtherBeingsSection },
  { id: 'inciting', title: 'Inciting Agent', component: IncitingAgentSection },
  { id: 'curse', title: 'The Curse', component: CurseSection },
  { id: 'rescue', title: 'Rescue Condition', component: RescueSection },
  { id: 'evil', title: 'Evil Force', component: EvilForceSection },
  { id: 'defeater', title: 'Defeater of Evil', component: DefeaterSection },
  { id: 'wedding', title: 'The Wedding', component: WeddingSection },
  { id: 'resolution', title: 'Resolution', component: ResolutionSection },
];

export default function WorkbenchPage() {
  const navigate = useNavigate();
  const { state, setPhase, setStep, setSkeleton, setAssumptionFlags, setGenerating, incrementIteration } = useStory();
  const [deepeningSection, setDeepeningSection] = useState(null);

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

  const handleGenerateStory = async () => {
    setGenerating(true);
    
    // Simulate generation delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock generated skeleton
    const mockSkeleton = {
      setup: [
        'The story opens in a world where ' + (state.settings[0]?.name || 'a dark forest') + ' holds ancient secrets.',
        state.humanCharacters[0] ? `${state.humanCharacters[0].role} ${state.humanCharacters[0].name || ''} lives under the shadow of forgotten promises.` : 'A forgotten kingdom awaits its destiny.',
        state.supernaturalBeings[0] ? `${state.supernaturalBeings[0].type} ${state.supernaturalBeings[0].disposition ? `(${state.supernaturalBeings[0].disposition})` : ''} watches from the boundaries between worlds.` : 'Magic lingers at the edges of perception.',
      ],
      incitingIncident: [
        `${state.incitingAgent.type || 'The King'} sets events in motion with an act that cannot be undone.`,
        state.curse.description || 'A curse falls upon the land, demanding impossible sacrifice.',
        'The old order begins to crumble as consequences ripple outward.',
      ],
      escalation: [
        `${state.evilForce.archetype || 'The Evil Force'} ${state.evilForce.isMisunderstood ? '(whose motivations are more complex than they appear)' : ''} tightens their grip.`,
        'Allies become scarce as the true cost of salvation becomes clear.',
        state.rescue.requirements?.length ? `The path forward requires: ${state.rescue.requirements.join(', ')}.` : 'The path forward demands everything.',
      ],
      crisis: [
        `${state.defeater.type || 'The Hero'} must confront the ultimate choice.`,
        'All previous assumptions are tested in the crucible of decision.',
        'The moment of truth arrives, demanding action.',
      ],
      resolution: [
        state.wedding.enabled ? `${state.wedding.partnerA || 'The union'} and ${state.wedding.partnerB || 'their partner'} ${state.wedding.relationshipType === 'rejected' ? 'reject the expected union' : 'forge a new bond'}.` : 'Bonds are tested and reformed.',
        state.resolution.description || 'The world is forever changed by what has transpired.',
        state.resolution.worldState || 'Whether for better or worse remains to be seen.',
      ],
    };

    const mockFlags = [
      {
        severity: 'warning',
        section: 'incitingIncident',
        message: state.incitingAgent.type ? null : 'The inciting agent is undefined — consider specifying who sets events in motion.',
      },
      {
        severity: 'info',
        section: 'escalation',
        message: state.evilForce.isMisunderstood ? 'Misunderstood antagonist adds moral complexity — ensure this complexity is earned.' : null,
      },
      {
        severity: 'warning',
        section: 'crisis',
        message: state.rescue.requirements?.length === 0 ? 'No rescue conditions specified — the victory may feel unearned.' : null,
      },
      {
        severity: 'info',
        section: 'resolution',
        message: !state.resolution.description ? 'Resolution is vague — consider specifying concrete outcomes.' : null,
      },
    ].filter(f => f.message);

    setSkeleton(mockSkeleton);
    setAssumptionFlags(mockFlags);
    setGenerating(false);
    setPhase(2);
    incrementIteration();
    toast.success('Narrative skeleton generated', {
      description: `Iteration ${state.iterationCount + 1} complete. Review and deepen.`
    });
  };

  const handleRegenerate = async () => {
    setGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    incrementIteration();
    setGenerating(false);
    toast.success('Story regenerated', {
      description: `Iteration ${state.iterationCount + 1} — refinements preserved.`
    });
  };

  const handleBackToAssembly = () => {
    setPhase(1);
    setDeepeningSection(null);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Background texture */}
      <div className="fixed inset-0 texture-grain pointer-events-none" />
      
      <WorkbenchHeader onBackHome={() => navigate('/')} />
      
      <main className="flex-1 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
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
                {/* Stepper Navigation */}
                <StepperNav 
                  sections={SECTIONS} 
                  currentStep={state.currentStep} 
                  onStepClick={setStep}
                />
                
                {/* Current Section Content */}
                <div className="mt-8">
                  <div className="workbench-card p-6 md:p-8">
                    <div className="mb-6">
                      <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground">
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
                    className="min-w-[120px]"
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
                        <>
                          <span className="animate-pulse">Generating...</span>
                        </>
                      ) : (
                        <>
                          Generate Skeleton
                          <Sparkles className="w-4 h-4" />
                        </>
                      )}
                    </Button>
                  ) : (
                    <Button
                      variant="default"
                      onClick={handleNext}
                      className="min-w-[120px]"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  )}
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
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Main Skeleton View */}
                  <div className="flex-1">
                    <StorySkeletonView 
                      skeleton={state.skeleton}
                      flags={state.assumptionFlags}
                      onSectionClick={setDeepeningSection}
                      activeSection={deepeningSection}
                    />
                  </div>
                  
                  {/* Deepening Panel */}
                  <AnimatePresence>
                    {deepeningSection && (
                      <motion.div
                        initial={{ opacity: 0, x: 20, width: 0 }}
                        animate={{ opacity: 1, x: 0, width: 'auto' }}
                        exit={{ opacity: 0, x: 20, width: 0 }}
                        className="lg:w-[400px]"
                      >
                        <DeepeningPanel 
                          section={deepeningSection}
                          onClose={() => setDeepeningSection(null)}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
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
                    Iteration: {state.iterationCount}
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
