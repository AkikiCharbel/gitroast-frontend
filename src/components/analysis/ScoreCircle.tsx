import type { ReactElement } from 'react';
import { motion } from 'framer-motion';

import { cn } from '@/lib/utils';
import { SCORE_COLORS, SCORE_LABELS } from '@/lib/constants';
import { getScoreColorVariant } from '@/types/analysis';

interface ScoreCircleProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  animated?: boolean;
  className?: string;
}

const sizeConfig = {
  sm: {
    container: 'h-24 w-24',
    fontSize: 'text-2xl',
    strokeWidth: 6,
    radius: 40,
  },
  md: {
    container: 'h-36 w-36',
    fontSize: 'text-4xl',
    strokeWidth: 8,
    radius: 60,
  },
  lg: {
    container: 'h-48 w-48',
    fontSize: 'text-5xl',
    strokeWidth: 10,
    radius: 80,
  },
} as const;

/**
 * Circular score display component with animated progress
 */
export function ScoreCircle({
  score,
  size = 'md',
  showLabel = true,
  animated = true,
  className,
}: ScoreCircleProps): ReactElement {
  const config = sizeConfig[size];
  const colorVariant = getScoreColorVariant(score);
  const strokeColor = SCORE_COLORS[colorVariant];
  const label = SCORE_LABELS[colorVariant];

  // SVG circle calculations
  const circumference = 2 * Math.PI * config.radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  // Center position for SVG
  const center = config.radius + config.strokeWidth;
  const svgSize = center * 2;

  return (
    <div className={cn('relative flex flex-col items-center gap-2', className)}>
      <div className={cn('relative', config.container)}>
        {/* Background circle */}
        <svg
          className="absolute inset-0 -rotate-90"
          width={svgSize}
          height={svgSize}
          viewBox={`0 0 ${svgSize} ${svgSize}`}
        >
          {/* Track */}
          <circle
            cx={center}
            cy={center}
            r={config.radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={config.strokeWidth}
            className="text-surface"
          />
          {/* Progress */}
          <motion.circle
            cx={center}
            cy={center}
            r={config.radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth={config.strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={animated ? { strokeDashoffset: circumference } : { strokeDashoffset }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        </svg>

        {/* Score text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className={cn('font-bold text-text', config.fontSize)}
            initial={animated ? { opacity: 0, scale: 0.5 } : { opacity: 1, scale: 1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {score}
          </motion.span>
          <span className="text-sm text-text-muted">/ 100</span>
        </div>
      </div>

      {/* Label */}
      {showLabel ? (
        <motion.span
          className="text-sm font-medium"
          style={{ color: strokeColor }}
          initial={animated ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 1 }}
        >
          {label}
        </motion.span>
      ) : null}
    </div>
  );
}
