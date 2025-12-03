import type { ReactElement } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, FileSearch, UserCheck } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface Step {
  icon: ReactElement;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    icon: <UserCheck className="h-6 w-6" />,
    title: 'Enter Your Username',
    description: 'Simply enter your GitHub username. No login required, no permissions needed.',
  },
  {
    icon: <FileSearch className="h-6 w-6" />,
    title: 'AI Analyzes Your Profile',
    description:
      'Our AI examines your profile, repos, commits, and activity like a recruiter would.',
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: 'Get Actionable Feedback',
    description:
      'Receive a detailed score breakdown with specific suggestions to improve your profile.',
  },
];

/**
 * How it works section
 */
export function HowItWorks(): ReactElement {
  return (
    <section className="py-20">
      <div className="container-wide">
        {/* Section header */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-4 text-3xl font-bold text-text">How It Works</h2>
          <p className="mx-auto max-w-2xl text-text-muted">
            Get your GitHub profile analyzed in three simple steps
          </p>
        </motion.div>

        {/* Steps */}
        <div className="flex flex-col items-center gap-4 md:flex-row md:items-stretch md:justify-center">
          {steps.map((step, index) => (
            <div key={step.title} className="flex items-center gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="w-full max-w-xs">
                  <CardHeader>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 text-primary">
                      {step.icon}
                    </div>
                    <div className="mb-2 text-xs font-medium uppercase text-text-muted">
                      Step {index + 1}
                    </div>
                    <CardTitle className="text-lg">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{step.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Arrow between steps */}
              {index < steps.length - 1 ? (
                <ArrowRight className="hidden h-6 w-6 shrink-0 text-text-muted md:block" />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
