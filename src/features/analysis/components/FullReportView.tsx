import type { ReactElement } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, Target } from 'lucide-react';

import { CategoryScores } from '@/components/analysis/CategoryScores';
import { DealBreakerCard } from '@/components/analysis/DealBreakerCard';
import { ScoreCircle } from '@/components/analysis/ScoreCircle';
import { ShareButton } from '@/components/analysis/ShareButton';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatTimeEstimate, getPriorityClass } from '@/lib/formatting';
import type { FullAnalysis } from '@/types/analysis';

interface FullReportViewProps {
  analysis: FullAnalysis;
}

/**
 * Full paid report view
 * Shows complete analysis with all details
 */
export function FullReportView({ analysis }: FullReportViewProps): ReactElement {
  const {
    username,
    overall_score,
    summary,
    first_impression,
    category_scores,
    deal_breakers,
    improvement_checklist,
    strengths,
    recruiter_perspective,
    id,
  } = analysis;

  return (
    <div className="py-8">
      <div className="container-narrow">
        {/* Header with score */}
        <motion.div
          className="mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="success" className="mb-4">
            Full Report Unlocked
          </Badge>
          <h1 className="mb-2 text-2xl font-bold text-text">
            Complete Analysis for <span className="text-primary">@{username}</span>
          </h1>
          <div className="flex items-center justify-center gap-2">
            <ShareButton score={overall_score} username={username} analysisId={id} />
          </div>
        </motion.div>

        {/* Score circle */}
        <motion.div
          className="mb-8 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <ScoreCircle score={overall_score} size="lg" />
        </motion.div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-lg">Executive Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-text-muted">{summary}</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* First impression */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-lg">First Impression</CardTitle>
              <CardDescription>What a recruiter would think at first glance</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-text-muted">{first_impression}</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Strengths */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          <Card className="mb-8 border-success/30 bg-success/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <CheckCircle className="h-5 w-5 text-success" />
                Your Strengths
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-2 text-text-muted">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    {strength}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Category scores */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-lg">Score Breakdown</CardTitle>
              <CardDescription>Detailed performance in each category</CardDescription>
            </CardHeader>
            <CardContent>
              <CategoryScores scores={category_scores} expanded />
            </CardContent>
          </Card>
        </motion.div>

        {/* All deal breakers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-text">
              All Issues Found ({deal_breakers.length})
            </h2>
            <div className="flex flex-col gap-4">
              {deal_breakers.map((dealBreaker, index) => (
                <DealBreakerCard
                  key={index}
                  dealBreaker={dealBreaker}
                  index={index}
                  animated={false}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Improvement checklist */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Target className="h-5 w-5 text-primary" />
                Improvement Checklist
              </CardTitle>
              <CardDescription>Prioritized tasks to boost your profile</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {improvement_checklist.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 rounded-lg bg-surface p-3">
                    <Badge className={getPriorityClass(item.priority)}>{item.priority}</Badge>
                    <div className="flex-1">
                      <p className="font-medium text-text">{item.task}</p>
                      <p className="mt-1 text-sm text-text-muted">{item.impact}</p>
                      <div className="mt-2 flex items-center gap-1 text-xs text-text-subtle">
                        <Clock className="h-3 w-3" />
                        {formatTimeEstimate(item.time_estimate)}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recruiter perspective */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Card className="mb-8 border-primary/30 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-lg">Recruiter Perspective</CardTitle>
              <CardDescription>
                What a technical recruiter would say about your profile
              </CardDescription>
            </CardHeader>
            <CardContent>
              <blockquote className="border-l-4 border-primary pl-4 italic text-text-muted">
                &ldquo;{recruiter_perspective}&rdquo;
              </blockquote>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
