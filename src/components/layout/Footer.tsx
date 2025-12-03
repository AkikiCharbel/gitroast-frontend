import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Heart } from 'lucide-react';

import { APP_NAME } from '@/lib/constants';

/**
 * Application footer
 */
export function Footer(): ReactElement {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="container-wide py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-orange-500 to-red-500">
              <Flame className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold text-text">{APP_NAME}</span>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6 text-sm text-text-muted">
            <Link to="/" className="transition-colors hover:text-text">
              Home
            </Link>
            <a
              href="mailto:support@gitroast.dev"
              className="transition-colors hover:text-text"
            >
              Contact
            </a>
            <a
              href="/privacy"
              className="transition-colors hover:text-text"
            >
              Privacy
            </a>
            <a
              href="/terms"
              className="transition-colors hover:text-text"
            >
              Terms
            </a>
          </nav>

          {/* Copyright */}
          <div className="flex items-center gap-1 text-sm text-text-muted">
            <span>&copy; {currentYear} {APP_NAME}.</span>
            <span className="flex items-center gap-1">
              Made with <Heart className="h-3 w-3 fill-red-500 text-red-500" /> for developers
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
