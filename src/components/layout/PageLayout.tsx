import type { ReactElement } from 'react';
import { Outlet } from 'react-router-dom';

import { Footer } from './Footer';
import { Header } from './Header';
import { Toaster } from '@/components/common/Toaster';

/**
 * Main page layout wrapper
 * Provides consistent header, footer, and toast notifications
 */
export function PageLayout(): ReactElement {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
