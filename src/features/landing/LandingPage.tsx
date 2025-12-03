import type { ReactElement } from 'react';

import { SEOHead } from '@/components/common/SEOHead';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { SampleScores } from './components/SampleScores';
import { WhatWeAnalyze } from './components/WhatWeAnalyze';

/**
 * Landing page component
 * Main entry point for new users
 */
export function LandingPage(): ReactElement {
  return (
    <>
      <SEOHead title="AI-Powered GitHub Profile Analyzer" />
      <Hero />
      <HowItWorks />
      <WhatWeAnalyze />
      <SampleScores />
    </>
  );
}
