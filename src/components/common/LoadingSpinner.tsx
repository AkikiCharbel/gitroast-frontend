import type { ReactElement } from 'react';
import { Loader2 } from 'lucide-react';

import { cn } from '@/lib/utils';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  text?: string;
}

const sizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
  xl: 'h-12 w-12',
} as const;

/**
 * Loading spinner component with optional text
 */
export function LoadingSpinner({
  size = 'md',
  className,
  text,
}: LoadingSpinnerProps): ReactElement {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-3', className)}>
      <Loader2 className={cn('animate-spin text-primary', sizeClasses[size])} />
      {text ? <p className="text-sm text-text-muted">{text}</p> : null}
    </div>
  );
}

/**
 * Full page loading spinner
 */
export function PageLoader(): ReactElement {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <LoadingSpinner size="xl" text="Loading..." />
    </div>
  );
}
