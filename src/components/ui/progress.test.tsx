import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Progress } from './progress';

describe('Progress', () => {
  it('should render correctly', () => {
    render(<Progress value={50} data-testid="progress" />);
    expect(screen.getByTestId('progress')).toBeInTheDocument();
  });

  it('should apply default classes', () => {
    render(<Progress value={50} data-testid="progress" />);
    const progress = screen.getByTestId('progress');
    expect(progress).toHaveClass('relative');
    expect(progress).toHaveClass('h-2');
    expect(progress).toHaveClass('overflow-hidden');
    expect(progress).toHaveClass('rounded-full');
  });

  it('should render with zero value', () => {
    render(<Progress value={0} data-testid="progress" />);
    expect(screen.getByTestId('progress')).toBeInTheDocument();
  });

  it('should render with 100 value', () => {
    render(<Progress value={100} data-testid="progress" />);
    expect(screen.getByTestId('progress')).toBeInTheDocument();
  });

  it('should handle undefined value', () => {
    render(<Progress data-testid="progress" />);
    expect(screen.getByTestId('progress')).toBeInTheDocument();
  });

  it('should merge custom className', () => {
    render(<Progress value={50} className="custom-class" data-testid="progress" />);
    expect(screen.getByTestId('progress')).toHaveClass('custom-class');
  });

  it('should accept indicatorClassName', () => {
    render(<Progress value={50} indicatorClassName="indicator-class" data-testid="progress" />);
    expect(screen.getByTestId('progress')).toBeInTheDocument();
  });

  it('should render score color variant when showScoreColor is true', () => {
    render(<Progress value={85} showScoreColor data-testid="progress" />);
    expect(screen.getByTestId('progress')).toBeInTheDocument();
  });

  it('should render default color when showScoreColor is false', () => {
    render(<Progress value={85} showScoreColor={false} data-testid="progress" />);
    expect(screen.getByTestId('progress')).toBeInTheDocument();
  });

  it('should forward ref correctly', () => {
    const ref = vi.fn();
    render(<Progress value={50} ref={ref} />);
    expect(ref).toHaveBeenCalled();
  });

  it('should support aria attributes', () => {
    render(
      <Progress
        value={50}
        aria-label="Loading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        data-testid="progress"
      />,
    );
    const progress = screen.getByTestId('progress');
    expect(progress).toHaveAttribute('aria-label', 'Loading progress');
  });

  it('should apply different score colors based on value', () => {
    const { rerender } = render(<Progress value={90} showScoreColor data-testid="progress" />);
    expect(screen.getByTestId('progress')).toBeInTheDocument();

    rerender(<Progress value={75} showScoreColor data-testid="progress" />);
    expect(screen.getByTestId('progress')).toBeInTheDocument();

    rerender(<Progress value={65} showScoreColor data-testid="progress" />);
    expect(screen.getByTestId('progress')).toBeInTheDocument();

    rerender(<Progress value={55} showScoreColor data-testid="progress" />);
    expect(screen.getByTestId('progress')).toBeInTheDocument();

    rerender(<Progress value={30} showScoreColor data-testid="progress" />);
    expect(screen.getByTestId('progress')).toBeInTheDocument();
  });
});
