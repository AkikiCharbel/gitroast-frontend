import type { ReactElement } from 'react';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Sparkles } from 'lucide-react';

import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAnalysisStatus } from '@/features/analysis/hooks/useAnalysisStatus';

interface AnalysisStatusPollProps {
  analysisId: string;
  onComplete: () => void;
  onError?: (error: Error) => void;
}

const statusMessages: Record<string, string> = {
  pending: 'Queuing your analysis...',
  processing: 'Analyzing your GitHub profile...',
  completed: 'Analysis complete!',
  failed: 'Analysis failed. Please try again.',
};

const progressMessages = [
  'Fetching profile data...',
  'Analyzing repositories...',
  'Evaluating contribution patterns...',
  'Calculating scores...',
  'Generating insights...',
];

/**
 * Analysis status polling component
 * Shows progress while analysis is being processed
 */
export function AnalysisStatusPoll({
  analysisId,
  onComplete,
  onError,
}: AnalysisStatusPollProps): ReactElement {
  const { data: status, isError, error } = useAnalysisStatus(analysisId);

  // Handle completion
  useEffect(() => {
    if (status?.status === 'completed') {
      onComplete();
    }
  }, [status, onComplete]);

  // Handle errors
  useEffect(() => {
    if (isError && onError && error instanceof Error) {
      onError(error);
    }
  }, [isError, error, onError]);

  const progress = status?.progress ?? 10;
  const currentStatus = status?.status ?? 'pending';
  const statusMessage = statusMessages[currentStatus];

  // Get progress message based on progress percentage
  const progressIndex = Math.min(Math.floor(progress / 20), progressMessages.length - 1);
  const progressMessage = progressMessages[progressIndex];

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader className="text-center">
        <motion.div
          className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {currentStatus === 'completed' ? (
            <Sparkles className="h-8 w-8 text-primary" />
          ) : (
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          )}
        </motion.div>
        <CardTitle>{statusMessage}</CardTitle>
        <CardDescription>{progressMessage}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {/* Progress bar */}
        <div className="space-y-2">
          <Progress value={progress} className="h-2" />
          <p className="text-center text-sm text-text-muted">{progress}% complete</p>
        </div>

        {/* Status indicator */}
        {currentStatus === 'failed' ? (
          <p className="text-center text-sm text-error">
            Something went wrong. Please try again or contact support.
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
