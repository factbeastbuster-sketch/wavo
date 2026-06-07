'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Check, Palette, Globe, MessageSquare, Layout, Sparkles } from 'lucide-react';

const steps = [
  {
    title: 'What do you build?',
    subtitle: 'Select the type of websites you create most often.',
    icon: Layout,
    options: ['Landing Pages', 'Portfolios', 'Business Sites', 'Blogs', 'SaaS Products', 'E-commerce'],
  },
  {
    title: 'Your design style',
    subtitle: 'Choose your preferred visual aesthetic.',
    icon: Palette,
    options: ['Minimal & Clean', 'Bold & Vibrant', 'Dark & Premium', 'Light & Airy', 'Playful & Creative', 'Corporate & Professional'],
  },
  {
    title: 'Your industry',
    subtitle: 'What industries do you typically work with?',
    icon: Globe,
    options: ['Technology', 'Creative / Design', 'Business / Consulting', 'Health & Wellness', 'Finance', 'Education'],
  },
  {
    title: 'Communication style',
    subtitle: 'How do you like to describe your projects?',
    icon: MessageSquare,
    options: ['Brief & Direct', 'Detailed & Specific', 'Visual / Descriptive', 'Technical / Precise', 'Casual & Friendly'],
  },
  {
    title: 'You\'re all set!',
    subtitle: 'Your design DNA is configured. Forge will use these preferences to generate sites that match your style.',
    icon: Sparkles,
    options: [],
  },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<string[]>([]);
  const router = useRouter();

  const handleSelect = (option: string) => {
    setSelections(prev => {
      const next = [...prev];
      next[currentStep] = option;
      return next;
    });
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleComplete = () => {
    // Save design DNA to localStorage/Clerk metadata
    const dna = {
      websiteType: selections[0],
      style: selections[1],
      industry: selections[2],
      communicationStyle: selections[3],
    };
    localStorage.setItem('forge-design-dna', JSON.stringify(dna));
    router.push('/dashboard');
  };

  const step = steps[currentStep];
  const StepIcon = step.icon;

  return (
    <div className="min-h-screen bg-bg-base flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="flex items-center justify-between mb-10">
          <Logo />
          <div className="flex items-center gap-2">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-150 ${
                  i <= currentStep ? 'bg-text-secondary' : 'bg-border-dim'
                }`}
              />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {currentStep < steps.length - 1 ? (
              <>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-bg-elevated border border-border-base flex items-center justify-center">
                    <StepIcon size={16} className="text-text-secondary" />
                  </div>
                  <Badge>Step {currentStep + 1} of {steps.length - 1}</Badge>
                </div>
                <h1 className="text-xl font-medium text-text-primary mt-4">{step.title}</h1>
                <p className="text-sm text-text-secondary mt-1 mb-6">{step.subtitle}</p>
                <div className="space-y-2">
                  {step.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleSelect(option)}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-md transition-all duration-150 ${
                        selections[currentStep] === option
                          ? 'bg-bg-elevated border-border-bright text-text-primary'
                          : 'bg-bg-surface border-border-base text-text-secondary hover:border-border-strong hover:text-text-primary'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-8">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
                    disabled={currentStep === 0}
                    className="gap-1"
                  >
                    <ArrowLeft size={14} /> Back
                  </Button>
                  <span className="text-sm text-text-muted">{currentStep + 1} / {steps.length - 1}</span>
                </div>
              </>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-green/10 border border-green/20 flex items-center justify-center mb-6">
                  <Check size={32} className="text-green" />
                </div>
                <h1 className="text-2xl font-medium text-text-primary">{step.title}</h1>
                <p className="text-sm text-text-secondary mt-2 mb-8">{step.subtitle}</p>
                <div className="space-y-2 mb-8">
                  {selections.map((s, i) => (
                    <div key={i} className="flex items-center gap-3 px-4 py-2 rounded-lg bg-bg-surface border border-border-base">
                      <span className="text-xs font-mono text-text-muted w-4">{i + 1}</span>
                      <span className="text-sm text-text-secondary">{steps[i].title}</span>
                      <span className="text-sm text-text-primary ml-auto">{s}</span>
                    </div>
                  ))}
                </div>
                <Button variant="primary" size="lg" onClick={handleComplete} className="gap-2">
                  Go to Dashboard <ArrowRight size={14} />
                </Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}