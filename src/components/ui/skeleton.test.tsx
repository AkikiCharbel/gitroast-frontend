import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Skeleton } from './skeleton';

describe('Skeleton', () => {
  it('should render correctly', () => {
    render(<Skeleton data-testid="skeleton" />);
    expect(screen.getByTestId('skeleton')).toBeInTheDocument();
  });

  it('should apply animation class', () => {
    render(<Skeleton data-testid="skeleton" />);
    expect(screen.getByTestId('skeleton')).toHaveClass('animate-pulse');
  });

  it('should apply background class', () => {
    render(<Skeleton data-testid="skeleton" />);
    expect(screen.getByTestId('skeleton')).toHaveClass('bg-surface-hover');
  });

  it('should apply rounded class', () => {
    render(<Skeleton data-testid="skeleton" />);
    expect(screen.getByTestId('skeleton')).toHaveClass('rounded-md');
  });

  it('should merge custom className', () => {
    render(<Skeleton className="h-10 w-full" data-testid="skeleton" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveClass('h-10');
    expect(skeleton).toHaveClass('w-full');
  });

  it('should accept style prop', () => {
    render(<Skeleton style={{ height: '100px' }} data-testid="skeleton" />);
    expect(screen.getByTestId('skeleton')).toHaveStyle({ height: '100px' });
  });

  it('should render multiple skeletons', () => {
    render(
      <div>
        <Skeleton data-testid="skeleton-1" className="h-4" />
        <Skeleton data-testid="skeleton-2" className="h-6" />
        <Skeleton data-testid="skeleton-3" className="h-8" />
      </div>,
    );
    expect(screen.getByTestId('skeleton-1')).toBeInTheDocument();
    expect(screen.getByTestId('skeleton-2')).toBeInTheDocument();
    expect(screen.getByTestId('skeleton-3')).toBeInTheDocument();
  });

  it('should pass additional props', () => {
    render(<Skeleton data-testid="skeleton" aria-label="Loading content" />);
    expect(screen.getByTestId('skeleton')).toHaveAttribute('aria-label', 'Loading content');
  });
});
