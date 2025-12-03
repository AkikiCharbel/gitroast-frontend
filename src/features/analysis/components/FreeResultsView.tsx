import type { ReactElement } from 'react';
import { motion } from 'framer-motion';

import { CategoryScores } from '@/components/analysis/CategoryScores';
import { DealBreakerCard } from '@/components/analysis/DealBreakerCard';
import { ScoreCircle } from '@/components/analysis/ScoreCircle';
import { ShareButton } from '@/components/analysis/ShareButton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Analysis } from '@/types/analysis';
import { UnlockReportCard } from './UnlockReportCard';

interface FreeResultsViewProps {
  analysis: Analysis;
}

/**
 * Free tier results view
 * Shows overall score, category breakdown, and top 3 deal breakers
 */
export function FreeResultsView({ analysis }: FreeResultsViewProps): ReactElement {
  const { username, overall_score, first_impression, category_scores, deal_breakers, id } =
    analysis;

  // Show only top 3 deal breakers in free tier
  const topDealBreakers = deal_breakers.slice(0, 3);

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
          <h1 className="mb-2 text-2xl font-bold text-text">
            Results for <span className="text-primary">@{username}</span>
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

        {/* Category scores */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-lg">Score Breakdown</CardTitle>
              <CardDescription>How you performed in each category</CardDescription>
            </CardHeader>
            <CardContent>
              <CategoryScores scores={category_scores} />
            </CardContent>
          </Card>
        </motion.div>

        {/* Deal breakers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-text">
              Top Deal Breakers
              {deal_breakers.length > 3 ? (
                <span className="ml-2 text-sm font-normal text-text-muted">
                  ({deal_breakers.length} total - unlock full report to see all)
                </span>
              ) : null}
            </h2>
            <div className="flex flex-col gap-4">
              {topDealBreakers.map((dealBreaker, index) => (
                <DealBreakerCard key={index} dealBreaker={dealBreaker} index={index} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Unlock full report CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <UnlockReportCard analysisId={id} totalIssues={deal_breakers.length} />
        </motion.div>
      </div>
    </div>
  );
}
