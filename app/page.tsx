'use client';

import { useState } from 'react';
import { TableConfig } from '@/types/wizard';
import { WizardLayout } from '@/components/wizard/WizardLayout';
import { Step1Branding } from '@/components/wizard/steps/Step1Branding';
import { Step2TableSetup } from '@/components/wizard/steps/Step2TableSetup';
import { Step3ContentEntry } from '@/components/wizard/steps/Step3ContentEntry';
import { Step4Preview } from '@/components/wizard/steps/Step4Preview';
import { Step5Generate } from '@/components/wizard/steps/Step5Generate';

const WIZARD_STEPS = [
  { id: 1, title: 'Branding', description: 'Set up logos and signature' },
  { id: 2, title: 'Table Setup', description: 'Configure headers and mocks' },
  { id: 3, title: 'Content Entry', description: 'Add training day content' },
  { id: 4, title: 'Preview', description: 'Review your document' },
  { id: 5, title: 'Generate', description: 'Create Google Doc' },
];

const INITIAL_CONFIG: TableConfig = {
  title: 'Training Document Template',
  headers: ['Day', 'Topics', 'Detailed Subtopics', 'Duration', 'Practice'],
  days: [],
  mocks: [],
  footerSignature: 'Prepared by Training Team',
  logos: {
    rightFixed: '/guvi.png'
  }
};

export default function Home() {
  const [currentStep, setCurrentStep] = useState(1);
  const [config, setConfig] = useState<TableConfig>(INITIAL_CONFIG);

  const updateConfig = (updates: Partial<TableConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    if (currentStep < WIZARD_STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const restartWizard = () => {
    setCurrentStep(1);
    setConfig(INITIAL_CONFIG);
  };

  const currentStepData = WIZARD_STEPS.find(step => step.id === currentStep);

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1Branding
            config={config}
            updateConfig={updateConfig}
            onNext={nextStep}
          />
        );
      case 2:
        return (
          <Step2TableSetup
            config={config}
            updateConfig={updateConfig}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 3:
        return (
          <Step3ContentEntry
            config={config}
            updateConfig={updateConfig}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 4:
        return (
          <Step4Preview
            config={config}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 5:
        return (
          <Step5Generate
            config={config}
            onBack={prevStep}
            onRestart={restartWizard}
          />
        );
      default:
        return null;
    }
  };

  return (
    <WizardLayout
      currentStep={currentStep}
      totalSteps={WIZARD_STEPS.length}
      stepTitle={currentStepData?.title || ''}
      footerSignature={config.footerSignature}
    >
      {renderCurrentStep()}
    </WizardLayout>
  );
}