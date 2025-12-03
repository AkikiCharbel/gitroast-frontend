import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CategoryScores } from './CategoryScores';
import type { CategoryScores as CategoryScoresType } from '@/types/analysis';
import { CATEGORY_LABELS } from '@/lib/constants';

const mockScores: CategoryScoresType = {
  profile: 85,
  projects: 72,
  consistency: 68,
  technical: 78,
  community: 65,
};

describe('CategoryScores', () => {
  it('should render all category labels', () => {
    render(<CategoryScores scores={mockScores} />);

    expect(screen.getByText(CATEGORY_LABELS.profile)).toBeInTheDocument();
    expect(screen.getByText(CATEGORY_LABELS.projects)).toBeInTheDocument();
    expect(screen.getByText(CATEGORY_LABELS.consistency)).toBeInTheDocument();
    expect(screen.getByText(CATEGORY_LABELS.technical)).toBeInTheDocument();
    expect(screen.getByText(CATEGORY_LABELS.community)).toBeInTheDocument();
  });

  it('should render all score values', () => {
    render(<CategoryScores scores={mockScores} />);

    expect(screen.getByText('85')).toBeInTheDocument();
    expect(screen.getByText('72')).toBeInTheDocument();
    expect(screen.getByText('68')).toBeInTheDocument();
    expect(screen.getByText('78')).toBeInTheDocument();
    expect(screen.getByText('65')).toBeInTheDocument();
  });

  it('should render without animation when animated is false', () => {
    const { container } = render(<CategoryScores scores={mockScores} animated={false} />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('should merge custom className', () => {
    const { container } = render(<CategoryScores scores={mockScores} className="custom-class" />);
    expect(container.querySelector('.custom-class')).toBeInTheDocument();
  });

  it('should render 5 category bars', () => {
    render(<CategoryScores scores={mockScores} />);
    const categoryLabels = Object.values(CATEGORY_LABELS);
    categoryLabels.forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });

  it('should handle perfect scores', () => {
    const perfectScores: CategoryScoresType = {
      profile: 100,
      projects: 100,
      consistency: 100,
      technical: 100,
      community: 100,
    };

    render(<CategoryScores scores={perfectScores} />);

    const scoreElements = screen.getAllByText('100');
    expect(scoreElements).toHaveLength(5);
  });

  it('should handle zero scores', () => {
    const zeroScores: CategoryScoresType = {
      profile: 0,
      projects: 0,
      consistency: 0,
      technical: 0,
      community: 0,
    };

    render(<CategoryScores scores={zeroScores} />);

    const scoreElements = screen.getAllByText('0');
    expect(scoreElements).toHaveLength(5);
  });

  it('should handle mixed score ranges', () => {
    const mixedScores: CategoryScoresType = {
      profile: 95, // excellent
      projects: 75, // good
      consistency: 62, // average
      technical: 52, // below
      community: 35, // poor
    };

    render(<CategoryScores scores={mixedScores} />);

    expect(screen.getByText('95')).toBeInTheDocument();
    expect(screen.getByText('75')).toBeInTheDocument();
    expect(screen.getByText('62')).toBeInTheDocument();
    expect(screen.getByText('52')).toBeInTheDocument();
    expect(screen.getByText('35')).toBeInTheDocument();
  });

  it('should render correctly in expanded mode', () => {
    const { container } = render(<CategoryScores scores={mockScores} expanded />);
    expect(container.firstChild).toBeInTheDocument();
  });
});
