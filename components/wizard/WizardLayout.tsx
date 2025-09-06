'use client';

import Image from 'next/image';
import { ReactNode } from 'react';

interface WizardLayoutProps {
  children: ReactNode;
  currentStep: number;
  totalSteps: number;
  stepTitle: string;
  footerSignature?: string;
}

export function WizardLayout({ 
  children, 
  currentStep, 
  totalSteps, 
  stepTitle,
  footerSignature = "Prepared by Training Team"
}: WizardLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Training Document Template</h1>
            <p className="text-sm text-gray-600">Step {currentStep} of {totalSteps}: {stepTitle}</p>
          </div>
          <div className="flex items-center">
            <Image 
              src="/guvi.png" 
              alt="GUVI Logo" 
              width={120} 
              height={40}
              className="object-contain"
            />
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center space-x-4">
            {Array.from({ length: totalSteps }, (_, i) => (
              <div key={i} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  i + 1 < currentStep 
                    ? 'bg-green-500 text-white' 
                    : i + 1 === currentStep 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {i + 1 < currentStep ? '✓' : i + 1}
                </div>
                {i < totalSteps - 1 && (
                  <div className={`w-12 h-0.5 ${
                    i + 1 < currentStep ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto p-6 space-y-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-6 py-4 text-center text-sm text-gray-600">
          {footerSignature}
        </div>
      </footer>
    </div>
  );
}