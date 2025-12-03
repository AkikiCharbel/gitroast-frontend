import type { ReactElement } from 'react';
import { motion } from 'framer-motion';

import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { CATEGORY_LABELS, SCORE_COLORS } from '@/lib/constants';
import type { CategoryScores as CategoryScoresType } from '@/types/analysis';
import { getScoreColorVariant } from '@/types/analysis';

interface CategoryScoresProps {
  scores: CategoryScoresType;
  expanded?: boolean;
  animated?: boolean;
  className?: string;
}

interface CategoryBarProps {
  label: string;
  score: number;
  index: number;
  animated: boolean;
}

/**
 * Individual category score bar
 */
function CategoryBar({ label, score, index, animated }: CategoryBarProps): ReactElement {
  const colorVariant = getScoreColorVariant(score);
  const color = SCORE_COLORS[colorVariant];

  return (
    <motion.div
      className="flex flex-col gap-1.5"
      initial={animated ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <div className="flex items-center justify-between text-sm">
        <span className="text-text-muted">{label}</span>
        <span className="font-medium" style={{ color }}>
          {score}
        </span>
      </div>
      <div className="relative h-2 overflow-hidden rounded-full bg-surface">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ backgroundColor: color }}
          initial={animated ? { width: 0 } : { width: `${score}%` }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}

/**
 * Category scores breakdown component
 * Shows 5 horizontal progress bars for each analysis category
 */
export function CategoryScores({
  scores,
  expanded = false,
  animated = true,
  className,
}: CategoryScoresProps): ReactElement {
  const categories: Array<{ key: keyof CategoryScoresType; label: string }> = [
    { key: 'profile', label: CATEGORY_LABELS.profile },
    { key: 'projects', label: CATEGORY_LABELS.projects },
    { key: 'consistency', label: CATEGORY_LABELS.consistency },
    { key: 'technical', label: CATEGORY_LABELS.technical },
    { key: 'community', label: CATEGORY_LABELS.community },
  ];

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {categories.map(({ key, label }, index) => (
        <CategoryBar
          key={key}
          label={label}
          score={scores[key]}
          index={index}
          animated={animated}
        />
      ))}
    </div>
  );
}
