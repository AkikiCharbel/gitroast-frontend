import type { ReactElement } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { NotFoundPage } from '@/components/common/NotFoundPage';
import { PageLayout } from '@/components/layout/PageLayout';
import { LandingPage } from '@/features/landing/LandingPage';
import { AnalysisResultsPage } from '@/features/analysis/AnalysisResultsPage';
import { CheckoutSuccessPage } from '@/features/checkout/CheckoutSuccessPage';

/**
 * React Query client configuration
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
    mutations: {
      retry: 0,
    },
  },
});

/**
 * Root application component
 */
function App(): ReactElement {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route element={<PageLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/analyze/:uuid" element={<AnalysisResultsPage />} />
              <Route path="/success" element={<CheckoutSuccessPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
        {import.meta.env.DEV ? <ReactQueryDevtools initialIsOpen={false} /> : null}
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
