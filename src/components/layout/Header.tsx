import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Github } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { APP_NAME } from '@/lib/constants';

/**
 * Application header with navigation
 */
export function Header(): ReactElement {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container-wide">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-red-500">
              <Flame className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-text">{APP_NAME}</span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-text-muted transition-colors hover:text-text"
            >
              How it Works
            </a>
            <Button variant="outline" size="sm" asChild>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Github className="h-4 w-4" />
                <span className="hidden sm:inline">View on GitHub</span>
              </a>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
