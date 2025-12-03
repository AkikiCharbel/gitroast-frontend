import type { ReactElement } from 'react';
import { motion } from 'framer-motion';
import { Activity, Code2, FolderGit2, MessageSquare, UserCircle } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CATEGORY_LABELS } from '@/lib/constants';

interface Category {
  key: string;
  icon: ReactElement;
  title: string;
  description: string;
  examples: string[];
}

const categories: Category[] = [
  {
    key: 'profile',
    icon: <UserCircle className="h-5 w-5" />,
    title: CATEGORY_LABELS.profile,
    description: 'How complete and professional your GitHub profile appears',
    examples: ['Profile README', 'Bio & website', 'Profile picture', 'Location & status'],
  },
  {
    key: 'projects',
    icon: <FolderGit2 className="h-5 w-5" />,
    title: CATEGORY_LABELS.projects,
    description: 'The quality and presentation of your pinned repositories',
    examples: ['README quality', 'Descriptions', 'Topics & tags', 'Documentation'],
  },
  {
    key: 'consistency',
    icon: <Activity className="h-5 w-5" />,
    title: CATEGORY_LABELS.consistency,
    description: 'Your contribution patterns and activity over time',
    examples: ['Commit frequency', 'Contribution gaps', 'Activity trends', 'Streak patterns'],
  },
  {
    key: 'technical',
    icon: <Code2 className="h-5 w-5" />,
    title: CATEGORY_LABELS.technical,
    description: 'The technical depth demonstrated in your work',
    examples: ['Language diversity', 'Code complexity', 'Testing presence', 'CI/CD usage'],
  },
  {
    key: 'community',
    icon: <MessageSquare className="h-5 w-5" />,
    title: CATEGORY_LABELS.community,
    description: 'Your involvement in the open source community',
    examples: ['Pull requests', 'Issues filed', 'Discussions', 'Followers ratio'],
  },
];

/**
 * What we analyze section
 */
export function WhatWeAnalyze(): ReactElement {
  return (
    <section className="bg-surface/50 py-20">
      <div className="container-wide">
        {/* Section header */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-4 text-3xl font-bold text-text">What We Analyze</h2>
          <p className="mx-auto max-w-2xl text-text-muted">
            We evaluate your GitHub profile across five key dimensions that recruiters care about
          </p>
        </motion.div>

        {/* Categories grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary">
                    {category.icon}
                  </div>
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-sm text-text-muted">
                    {category.examples.map((example) => (
                      <li key={example} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-primary" />
                        {example}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
