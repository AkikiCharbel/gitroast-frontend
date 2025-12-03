import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ScoreCircle } from './ScoreCircle';

describe('ScoreCircle', () => {
  it('should render the score', () => {
    render(<ScoreCircle score={75} />);
    expect(screen.getByText('75')).toBeInTheDocument();
    expect(screen.getByText('/ 100')).toBeInTheDocument();
  });

  it('should show label by default', () => {
    render(<ScoreCircle score={85} />);
    expect(screen.getByText('Excellent')).toBeInTheDocument();
  });

  it('should hide label when showLabel is false', () => {
    render(<ScoreCircle score={85} showLabel={false} />);
    expect(screen.queryByText('Excellent')).not.toBeInTheDocument();
  });

  it('should apply correct label for different scores', () => {
    const { rerender } = render(<ScoreCircle score={90} />);
    expect(screen.getByText('Excellent')).toBeInTheDocument();

    rerender(<ScoreCircle score={75} />);
    expect(screen.getByText('Good')).toBeInTheDocument();

    rerender(<ScoreCircle score={65} />);
    expect(screen.getByText('Average')).toBeInTheDocument();

    rerender(<ScoreCircle score={55} />);
    expect(screen.getByText('Below Average')).toBeInTheDocument();

    rerender(<ScoreCircle score={30} />);
    expect(screen.getByText('Needs Improvement')).toBeInTheDocument();
  });

  it('should render different sizes', () => {
    const { container, rerender } = render(<ScoreCircle score={75} size="sm" />);
    expect(container.querySelector('.h-24')).toBeInTheDocument();

    rerender(<ScoreCircle score={75} size="md" />);
    expect(container.querySelector('.h-36')).toBeInTheDocument();

    rerender(<ScoreCircle score={75} size="lg" />);
    expect(container.querySelector('.h-48')).toBeInTheDocument();
  });

  it('should handle edge case scores', () => {
    const { rerender } = render(<ScoreCircle score={0} />);
    expect(screen.getByText('0')).toBeInTheDocument();

    rerender(<ScoreCircle score={100} />);
    expect(screen.getByText('100')).toBeInTheDocument();
  });
});
