import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  Feather, 
  BookOpen, 
  Layers, 
  RefreshCw, 
  Sparkles,
  ChevronRight,
  Quote
} from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function LandingPage() {
  const navigate = useNavigate();

  const phases = [
    {
      icon: Layers,
      title: 'Structural Assembly',
      description: 'Build your narrative foundation with intentional choices across settings, characters, and forces.'
    },
    {
      icon: BookOpen,
      title: 'Generated Skeleton',
      description: 'Receive a structured outline with clear cause-effect links and marked narrative gaps.'
    },
    {
      icon: Sparkles,
      title: 'Deepening Pass',
      description: 'Expand motivations, add constraints, rewrite assumptions, and introduce twists.'
    },
    {
      icon: RefreshCw,
      title: 'Regeneration',
      description: 'System regenerates without losing prior detail, incorporating your refinements.'
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background texture */}
      <div className="fixed inset-0 texture-grain pointer-events-none" />
      
      {/* Subtle gradient orbs */}
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px] translate-y-1/2 -translate-x-1/2" />

      {/* Header */}
      <header className="relative z-10 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
              <Feather className="w-5 h-5 text-primary" />
            </div>
            <span className="font-heading text-xl font-semibold text-foreground">Mythwright</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors underline-animated">How It Works</a>
            <a href="#philosophy" className="text-sm text-muted-foreground hover:text-foreground transition-colors underline-animated">Philosophy</a>
          </nav>
          <Button 
            onClick={() => navigate('/workbench')}
            variant="outline"
            className="hidden sm:flex"
          >
            Enter Workbench
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div 
            className="text-center space-y-8"
            initial="initial"
            animate="animate"
            variants={stagger}
          >
            <motion.div variants={fadeIn} className="space-y-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <Feather className="w-4 h-4" />
                Narrative Construction Tool
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-tight text-balance">
                Build Stories with
                <span className="block text-primary">Structural Intention</span>
              </h1>
            </motion.div>
            
            <motion.p 
              variants={fadeIn}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance"
            >
              A guided narrative construction tool for writers who understand that great stories are built, not generated. 
              Expose structure. Force choices. Preserve agency.
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="xl"
                variant="premium"
                onClick={() => navigate('/workbench')}
                className="min-w-[200px]"
              >
                Begin Constructing
                <ChevronRight className="w-5 h-5" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                asChild
              >
                <a href="#how-it-works">See How It Works</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div 
          className="max-w-6xl mx-auto px-6 mt-16"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="relative rounded-xl overflow-hidden border border-border/50 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1600181982553-ce7d36051c01?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwxfHxvbGQlMjBib29rc3xlbnwwfHx8fDE3Njg3MzE4NTh8MA&ixlib=rb-4.1.0&q=85"
              alt="Ancient books and manuscripts"
              className="w-full h-[300px] md:h-[400px] object-cover opacity-60"
            />
            <div className="absolute bottom-6 left-6 right-6 z-20">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Quote className="w-4 h-4 text-primary" />
                <span className="font-heading italic">"This is not a toy. This is a workbench."</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="relative z-10 py-24 border-t border-border/50">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div 
            className="grid md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6">
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground">
                For Writers Who Build,
                <span className="text-primary"> Not Browse</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  This is not a one-click story generator. It is a guided narrative construction tool that forces intentional choices, 
                  exposes story structure, and supports iterative deepening.
                </p>
                <p>
                  Every choice you make influences later steps. Every gap is marked for your attention. 
                  Every regeneration preserves your prior work.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
                  <div className="text-2xl font-heading font-semibold text-primary">11</div>
                  <div className="text-sm text-muted-foreground">Structural Components</div>
                </div>
                <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
                  <div className="text-2xl font-heading font-semibold text-primary">∞</div>
                  <div className="text-sm text-muted-foreground">Iteration Depth</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-xl overflow-hidden border border-border/50">
                <img 
                  src="https://images.unsplash.com/photo-1670073952001-1aafed4bfc02?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwxfHxkYXJrJTIwbXlzdGljYWwlMjBmb3Jlc3R8ZW58MHx8fHwxNzY4NzMxODE5fDA&ixlib=rb-4.1.0&q=85"
                  alt="Mystical forest setting"
                  className="w-full h-[350px] object-cover opacity-70"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 p-4 bg-card rounded-lg border border-border shadow-lg max-w-[200px]">
                <Quote className="w-5 h-5 text-primary mb-2" />
                <p className="text-sm font-heading italic text-foreground">"Make average writers uncomfortable and serious writers productive."</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative z-10 py-24 border-t border-border/50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
              The Four Phases of Construction
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A cyclical workflow that deepens with each pass, preserving your decisions while exposing new possibilities.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.title}
                className="group relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="workbench-card p-6 h-full flex flex-col hover:border-primary/30 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 transition-colors">
                      <phase.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-xs font-mono text-muted-foreground">Phase {index + 1}</span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{phase.title}</h3>
                  <p className="text-sm text-muted-foreground flex-1">{phase.description}</p>
                  {index < phases.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-border" />
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Cycle indicator */}
          <motion.div 
            className="flex justify-center mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/30 border border-border/50">
              <RefreshCw className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">This cycle can repeat indefinitely</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story Components Preview */}
      <section className="relative z-10 py-24 border-t border-border/50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Eleven Structural Components
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Each component can be combined, refined, and expanded. Every choice influences later steps.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {[
              { name: 'Settings / World', color: 'bg-category-setting' },
              { name: 'Human Characters', color: 'bg-category-character' },
              { name: 'Supernatural Beings', color: 'bg-category-supernatural' },
              { name: 'Other Beings', color: 'bg-category-creature' },
              { name: 'Inciting Agent', color: 'bg-primary' },
              { name: 'The Curse', color: 'bg-category-curse' },
              { name: 'Rescue Condition', color: 'bg-category-hero' },
              { name: 'Evil Force', color: 'bg-category-villain' },
              { name: 'Defeater of Evil', color: 'bg-category-hero' },
              { name: 'The Wedding', color: 'bg-category-resolution' },
              { name: 'Resolution', color: 'bg-category-resolution' },
            ].map((component, index) => (
              <div 
                key={component.name}
                className="p-4 rounded-lg bg-muted/20 border border-border/50 hover:bg-muted/40 transition-colors cursor-default"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${component.color}`} />
                  <span className="text-sm text-foreground">{component.name}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24 border-t border-border/50">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-4">
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground">
                Ready to Build Your Narrative?
              </h2>
              <p className="text-muted-foreground">
                No randomness without explanation. No generic boilerplate. Just structured, intentional storytelling.
              </p>
            </div>
            <Button 
              size="xl"
              variant="premium"
              onClick={() => navigate('/workbench')}
              className="min-w-[250px] animate-pulse-glow"
            >
              Enter the Workbench
              <Feather className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                <Feather className="w-4 h-4 text-primary" />
              </div>
              <span className="font-heading text-lg text-foreground">Mythwright</span>
            </div>
            <p className="text-sm text-muted-foreground">
              A narrative workbench for serious writers.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
