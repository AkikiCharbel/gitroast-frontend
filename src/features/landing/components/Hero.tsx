import type { ReactElement } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Flame, Sparkles, Zap } from 'lucide-react';

import { UsernameForm } from './UsernameForm';
import { Badge } from '@/components/ui/badge';

/**
 * Hero section for the landing page
 */
export function Hero(): ReactElement {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="container-narrow relative">
        {/* Badge */}
        <motion.div
          className="mb-6 flex justify-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="secondary" className="gap-2 px-4 py-2">
            <Sparkles className="h-4 w-4 text-primary" />
            AI-Powered GitHub Analysis
          </Badge>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="mb-6 text-center text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="text-text">Get Your GitHub Profile</span>
          <br />
          <span className="text-gradient">Roasted by AI</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="mx-auto mb-8 max-w-2xl text-center text-lg text-text-muted md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Find out how recruiters actually see your GitHub profile. Get actionable feedback to stand
          out and land more interviews.
        </motion.p>

        {/* Form */}
        <motion.div
          className="mx-auto max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <UsernameForm />
        </motion.div>

        {/* Trust badges */}
        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-success" />
            <span>Free instant score</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-warning" />
            <span>30-second analysis</span>
          </div>
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-error" />
            <span>AI-powered insights</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
