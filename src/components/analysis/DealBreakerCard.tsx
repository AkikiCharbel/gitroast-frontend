import type { ReactElement } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Lightbulb } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { DealBreaker } from '@/types/analysis';

interface DealBreakerCardProps {
  dealBreaker: DealBreaker;
  index?: number;
  animated?: boolean;
  className?: string;
}

/**
 * Deal breaker card component
 * Shows a critical issue with explanation and fix suggestion
 */
export function DealBreakerCard({
  dealBreaker,
  index = 0,
  animated = true,
  className,
}: DealBreakerCardProps): ReactElement {
  const { issue, why_it_matters, fix } = dealBreaker;

  return (
    <motion.div
      initial={animated ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.15 }}
    >
      <Card className={cn('border-error/30 bg-error/5', className)}>
        <CardContent className="flex flex-col gap-4 p-4">
          {/* Issue header */}
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-error/20">
              <AlertCircle className="h-4 w-4 text-error" />
            </div>
            <div>
              <h4 className="font-semibold text-text">{issue}</h4>
            </div>
          </div>

          {/* Why it matters */}
          <div className="flex items-start gap-3 pl-11">
            <Lightbulb className="h-4 w-4 shrink-0 text-warning" />
            <p className="text-sm text-text-muted">{why_it_matters}</p>
          </div>

          {/* How to fix */}
          <div className="flex items-start gap-3 rounded-lg bg-success/10 p-3">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
            <div>
              <span className="text-xs font-medium uppercase text-success">Fix</span>
              <p className="text-sm text-text">{fix}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
