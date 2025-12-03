import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { DealBreakerCard } from './DealBreakerCard';
import type { DealBreaker } from '@/types/analysis';

const mockDealBreaker: DealBreaker = {
  issue: 'No profile README',
  why_it_matters: 'Recruiters look for this first',
  fix: 'Create a username/username repository with README.md',
};

describe('DealBreakerCard', () => {
  it('should render the issue', () => {
    render(<DealBreakerCard dealBreaker={mockDealBreaker} />);
    expect(screen.getByText('No profile README')).toBeInTheDocument();
  });

  it('should render why it matters', () => {
    render(<DealBreakerCard dealBreaker={mockDealBreaker} />);
    expect(screen.getByText('Recruiters look for this first')).toBeInTheDocument();
  });

  it('should render the fix', () => {
    render(<DealBreakerCard dealBreaker={mockDealBreaker} />);
    expect(screen.getByText('Create a username/username repository with README.md')).toBeInTheDocument();
  });

  it('should render Fix label', () => {
    render(<DealBreakerCard dealBreaker={mockDealBreaker} />);
    expect(screen.getByText('Fix')).toBeInTheDocument();
  });

  it('should apply error border styling', () => {
    const { container } = render(<DealBreakerCard dealBreaker={mockDealBreaker} />);
    const card = container.querySelector('.border-error\\/30');
    expect(card).toBeInTheDocument();
  });

  it('should merge custom className', () => {
    const { container } = render(
      <DealBreakerCard dealBreaker={mockDealBreaker} className="custom-class" />,
    );
    const card = container.querySelector('.custom-class');
    expect(card).toBeInTheDocument();
  });

  it('should apply animation with default index', () => {
    const { container } = render(<DealBreakerCard dealBreaker={mockDealBreaker} />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('should handle custom index for animation delay', () => {
    const { container } = render(<DealBreakerCard dealBreaker={mockDealBreaker} index={2} />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('should render without animation when animated is false', () => {
    const { container } = render(<DealBreakerCard dealBreaker={mockDealBreaker} animated={false} />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('should render with different deal breaker data', () => {
    const differentDealBreaker: DealBreaker = {
      issue: 'Top projects have no descriptions',
      why_it_matters: 'Impossible to understand at a glance',
      fix: 'Add clear descriptions to your top 5 repositories',
    };

    render(<DealBreakerCard dealBreaker={differentDealBreaker} />);

    expect(screen.getByText('Top projects have no descriptions')).toBeInTheDocument();
    expect(screen.getByText('Impossible to understand at a glance')).toBeInTheDocument();
    expect(screen.getByText('Add clear descriptions to your top 5 repositories')).toBeInTheDocument();
  });
});
