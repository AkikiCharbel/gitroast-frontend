import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { UnlockReportCard } from './UnlockReportCard';
import { FULL_REPORT_PRICE } from '@/lib/constants';
import { formatPrice } from '@/lib/formatting';

// Create a fresh QueryClient for each test
function createTestQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
}

// Wrapper to provide QueryClient
function renderWithProvider(component: React.ReactElement): ReturnType<typeof render> {
  const queryClient = createTestQueryClient();
  return render(<QueryClientProvider client={queryClient}>{component}</QueryClientProvider>);
}

describe('UnlockReportCard', () => {
  it('should render the card title', () => {
    renderWithProvider(<UnlockReportCard analysisId="test-id" totalIssues={5} />);
    expect(screen.getByText('Unlock Your Full Report')).toBeInTheDocument();
  });

  it('should display the price', () => {
    renderWithProvider(<UnlockReportCard analysisId="test-id" totalIssues={5} />);
    expect(screen.getByText(formatPrice(FULL_REPORT_PRICE))).toBeInTheDocument();
  });

  it('should display one-time payment text', () => {
    renderWithProvider(<UnlockReportCard analysisId="test-id" totalIssues={5} />);
    expect(screen.getByText('one-time payment')).toBeInTheDocument();
  });

  it('should render all benefit items', () => {
    renderWithProvider(<UnlockReportCard analysisId="test-id" totalIssues={5} />);

    expect(screen.getByText('Complete issue breakdown with fixes')).toBeInTheDocument();
    expect(screen.getByText('Project-by-project analysis')).toBeInTheDocument();
    expect(screen.getByText('Prioritized improvement checklist')).toBeInTheDocument();
    expect(screen.getByText('Detailed recruiter perspective')).toBeInTheDocument();
    expect(screen.getByText('All category deep-dives')).toBeInTheDocument();
    expect(screen.getByText('Lifetime access to your report')).toBeInTheDocument();
  });

  it('should render unlock button', () => {
    renderWithProvider(<UnlockReportCard analysisId="test-id" totalIssues={5} />);
    expect(screen.getByRole('button', { name: /unlock full report/i })).toBeInTheDocument();
  });

  it('should display Paddle payment provider', () => {
    renderWithProvider(<UnlockReportCard analysisId="test-id" totalIssues={5} />);
    expect(screen.getByText('Secure payment via Paddle')).toBeInTheDocument();
  });

  it('should show custom message when totalIssues > 3', () => {
    renderWithProvider(<UnlockReportCard analysisId="test-id" totalIssues={5} />);
    expect(screen.getByText(/You have 5 issues to address/i)).toBeInTheDocument();
  });

  it('should show default message when totalIssues <= 3', () => {
    renderWithProvider(<UnlockReportCard analysisId="test-id" totalIssues={2} />);
    expect(
      screen.getByText(/Get the complete breakdown with actionable improvements/i),
    ).toBeInTheDocument();
  });

  it('should render with correct styling', () => {
    const { container } = renderWithProvider(
      <UnlockReportCard analysisId="test-id" totalIssues={5} />,
    );

    // Card should have gradient background
    expect(container.querySelector('.bg-gradient-to-br')).toBeInTheDocument();
  });

  it('should have 6 benefit items', () => {
    renderWithProvider(<UnlockReportCard analysisId="test-id" totalIssues={5} />);

    // Count all checkmark icons (each benefit has one)
    const listItems = screen.getAllByText(/Complete issue|Project-by-project|Prioritized|Detailed recruiter|All category|Lifetime access/);
    expect(listItems).toHaveLength(6);
  });
});
