import type { ReactElement } from 'react';
import { CheckCircle, CreditCard, Loader2, Lock, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FULL_REPORT_PRICE } from '@/lib/constants';
import { formatPrice } from '@/lib/formatting';
import { useCheckout } from '@/features/checkout/hooks/useCheckout';

interface UnlockReportCardProps {
  analysisId: string;
  totalIssues: number;
}

const benefits = [
  'Complete issue breakdown with fixes',
  'Project-by-project analysis',
  'Prioritized improvement checklist',
  'Detailed recruiter perspective',
  'All category deep-dives',
  'Lifetime access to your report',
];

/**
 * Unlock full report CTA card
 */
export function UnlockReportCard({ analysisId, totalIssues }: UnlockReportCardProps): ReactElement {
  const checkout = useCheckout();

  const handleUnlock = (): void => {
    checkout.mutate({ analysis_id: analysisId });
  };

  return (
    <Card className="border-primary/30 bg-gradient-to-br from-primary/10 to-transparent">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
          <Sparkles className="h-6 w-6 text-primary" />
        </div>
        <CardTitle className="text-xl">Unlock Your Full Report</CardTitle>
        <CardDescription>
          {totalIssues > 3
            ? `You have ${totalIssues} issues to address. See them all with detailed fixes.`
            : 'Get the complete breakdown with actionable improvements.'}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        {/* Benefits list */}
        <ul className="grid gap-2 text-sm sm:grid-cols-2">
          {benefits.map((benefit) => (
            <li key={benefit} className="flex items-center gap-2 text-text-muted">
              <CheckCircle className="h-4 w-4 shrink-0 text-success" />
              {benefit}
            </li>
          ))}
        </ul>

        {/* Price and CTA */}
        <div className="flex flex-col items-center gap-4">
          <div className="text-center">
            <span className="text-3xl font-bold text-text">{formatPrice(FULL_REPORT_PRICE)}</span>
            <span className="ml-2 text-text-muted">one-time payment</span>
          </div>

          <Button
            size="xl"
            variant="roast"
            onClick={handleUnlock}
            disabled={checkout.isPending}
            className="w-full sm:w-auto"
          >
            {checkout.isPending ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <CreditCard className="h-5 w-5" />
                Unlock Full Report
              </>
            )}
          </Button>

          <p className="flex items-center gap-1 text-xs text-text-subtle">
            <Lock className="h-3 w-3" />
            Secure payment via Stripe
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
