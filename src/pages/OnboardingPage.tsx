import React from 'react';
import { OnboardingWizard } from '@/components/onboarding/OnboardingWizard';
import { RTLProvider } from '@/components/layout/RTLProvider';
export function OnboardingPage() {
  return (
    <RTLProvider>
      <div className="min-h-screen bg-muted/30 flex items-center justify-center">
        <div className="w-full">
          <OnboardingWizard />
        </div>
      </div>
    </RTLProvider>
  );
}