import type { ReactElement } from 'react';
import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, PartyPopper } from 'lucide-react';

import { SEOHead } from '@/components/common/SEOHead';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { analysisKeys } from '@/features/analysis/hooks/useAnalysis';

/**
 * Checkout success page
 * Shown after successful Stripe payment
 */
export function CheckoutSuccessPage(): ReactElement {
  const [searchParams] = useSearchParams();
  const queryClient = useQueryClient();

  const analysisId = searchParams.get('analysis_id');

  // Invalidate the analysis query to refetch with paid status
  useEffect(() => {
    if (analysisId !== null) {
      void queryClient.invalidateQueries({
        queryKey: analysisKeys.detail(analysisId),
      });
    }
  }, [analysisId, queryClient]);

  return (
    <>
      <SEOHead title="Payment Successful" />
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="max-w-md text-center">
            <CardHeader>
              <motion.div
                className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/20"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
              >
                <CheckCircle className="h-8 w-8 text-success" />
              </motion.div>
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <PartyPopper className="h-6 w-6 text-warning" />
                Payment Successful!
              </CardTitle>
              <CardDescription>
                Thank you for your purchase. Your full report is now unlocked.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="rounded-lg bg-surface p-4 text-sm text-text-muted">
                <p>
                  Your complete analysis is ready with all the insights, recommendations, and
                  improvement tasks to boost your GitHub profile.
                </p>
              </div>

              {analysisId !== null ? (
                <Button asChild size="lg" variant="roast">
                  <Link to={`/analyze/${analysisId}`}>
                    View Full Report
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              ) : (
                <Button asChild size="lg">
                  <Link to="/">
                    Back to Home
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </>
  );
}
