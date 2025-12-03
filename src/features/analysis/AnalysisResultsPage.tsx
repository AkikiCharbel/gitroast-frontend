import type { ReactElement } from 'react';
import { useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { AnalysisStatusPoll } from '@/components/analysis/AnalysisStatusPoll';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { PageLoader } from '@/components/common/LoadingSpinner';
import { SEOHead } from '@/components/common/SEOHead';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, Home } from 'lucide-react';

import { useAnalysis, useFullAnalysis } from './hooks/useAnalysis';
import { useAnalysisStatus } from './hooks/useAnalysisStatus';
import { FreeResultsView } from './components/FreeResultsView';
import { FullReportView } from './components/FullReportView';

/**
 * Analysis results page
 * Handles the complete flow: pending -> processing -> completed
 */
export function AnalysisResultsPage(): ReactElement {
  const { uuid } = useParams<{ uuid: string }>();
  const navigate = useNavigate();

  // Fetch status to determine what to show
  const { data: status, isLoading: isStatusLoading } = useAnalysisStatus(uuid);

  // Fetch analysis data (enabled only when completed)
  const isCompleted = status?.status === 'completed';
  const { data: analysis, isLoading: isAnalysisLoading, isError, error } = useAnalysis(
    isCompleted ? uuid : undefined,
  );

  // Fetch full analysis if paid
  const { data: fullAnalysis } = useFullAnalysis(
    isCompleted && analysis?.is_paid ? uuid : undefined,
  );

  // Handle completion of polling
  const handleComplete = useCallback(() => {
    // Status will automatically trigger analysis fetch
  }, []);

  // Handle polling error
  const handleError = useCallback(
    (_error: Error) => {
      // Error will be shown in UI
    },
    [],
  );

  // Loading state
  if (isStatusLoading) {
    return <PageLoader />;
  }

  // Show polling UI if not completed
  if (status?.status === 'pending' || status?.status === 'processing') {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        {uuid ? (
          <AnalysisStatusPoll
            analysisId={uuid}
            onComplete={handleComplete}
            onError={handleError}
          />
        ) : null}
      </div>
    );
  }

  // Show error state
  if (status?.status === 'failed' || isError) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <Card className="max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-error/20">
              <AlertCircle className="h-6 w-6 text-error" />
            </div>
            <CardTitle>Analysis Failed</CardTitle>
            <CardDescription>
              {error?.message ?? 'Something went wrong during the analysis. Please try again.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button onClick={() => navigate('/')}>
              <Home className="mr-2 h-4 w-4" />
              Try Another Profile
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Loading analysis data
  if (isAnalysisLoading || analysis === undefined) {
    return <PageLoader />;
  }

  // Show full report if paid
  if (analysis.is_paid && fullAnalysis !== undefined) {
    return (
      <ErrorBoundary>
        <SEOHead analysis={fullAnalysis} />
        <FullReportView analysis={fullAnalysis} />
      </ErrorBoundary>
    );
  }

  // Show free results
  return (
    <ErrorBoundary>
      <SEOHead analysis={analysis} />
      <FreeResultsView analysis={analysis} />
    </ErrorBoundary>
  );
}
