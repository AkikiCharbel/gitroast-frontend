import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

import { Button } from '@/components/ui/button';

/**
 * 404 Not Found page
 */
export function NotFoundPage(): ReactElement {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-8">
        <h1 className="mb-2 text-8xl font-bold text-gradient">404</h1>
        <h2 className="mb-4 text-2xl font-semibold text-text">Page Not Found</h2>
        <p className="max-w-md text-text-muted">
          Oops! The page you&apos;re looking for doesn&apos;t exist. It might have been moved or
          deleted.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button asChild variant="default">
          <Link to="/">
            <Home className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/">
            <Search className="mr-2 h-4 w-4" />
            Analyze a Profile
          </Link>
        </Button>
      </div>
    </div>
  );
}
