import type { ReactElement } from 'react';
import { motion } from 'framer-motion';

import { ScoreCircle } from '@/components/analysis/ScoreCircle';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface SampleProfile {
  username: string;
  score: number;
  description: string;
  avatar: string;
}

const sampleProfiles: SampleProfile[] = [
  {
    username: 'torvalds',
    score: 92,
    description: 'Linux creator with exceptional consistency and community impact',
    avatar: 'https://avatars.githubusercontent.com/u/1024025',
  },
  {
    username: 'gaearon',
    score: 88,
    description: 'React core team member with excellent project documentation',
    avatar: 'https://avatars.githubusercontent.com/u/810438',
  },
  {
    username: 'sindresorhus',
    score: 95,
    description: 'Open source powerhouse with unmatched contribution consistency',
    avatar: 'https://avatars.githubusercontent.com/u/170270',
  },
];

/**
 * Sample scores section showing example profiles
 */
export function SampleScores(): ReactElement {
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
          <h2 className="mb-4 text-3xl font-bold text-text">See How Top Developers Score</h2>
          <p className="mx-auto max-w-2xl text-text-muted">
            Even well-known developers have room for improvement. See how some famous GitHub
            profiles perform.
          </p>
        </motion.div>

        {/* Sample profiles */}
        <div className="grid gap-6 md:grid-cols-3">
          {sampleProfiles.map((profile, index) => (
            <motion.div
              key={profile.username}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto mb-4">
                    <ScoreCircle score={profile.score} size="sm" animated={false} />
                  </div>
                  <CardTitle className="text-lg">@{profile.username}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{profile.description}</CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
