import { describe, it, expect } from 'vitest';
import { getScoreColorVariant, getScoreLevelLabel } from './analysis';

describe('analysis types', () => {
  describe('getScoreColorVariant', () => {
    it('should return excellent for scores >= 80', () => {
      expect(getScoreColorVariant(80)).toBe('excellent');
      expect(getScoreColorVariant(100)).toBe('excellent');
      expect(getScoreColorVariant(95)).toBe('excellent');
    });

    it('should return good for scores 70-79', () => {
      expect(getScoreColorVariant(70)).toBe('good');
      expect(getScoreColorVariant(79)).toBe('good');
      expect(getScoreColorVariant(75)).toBe('good');
    });

    it('should return average for scores 60-69', () => {
      expect(getScoreColorVariant(60)).toBe('average');
      expect(getScoreColorVariant(69)).toBe('average');
      expect(getScoreColorVariant(65)).toBe('average');
    });

    it('should return below for scores 50-59', () => {
      expect(getScoreColorVariant(50)).toBe('below');
      expect(getScoreColorVariant(59)).toBe('below');
      expect(getScoreColorVariant(55)).toBe('below');
    });

    it('should return poor for scores < 50', () => {
      expect(getScoreColorVariant(49)).toBe('poor');
      expect(getScoreColorVariant(0)).toBe('poor');
      expect(getScoreColorVariant(25)).toBe('poor');
    });
  });

  describe('getScoreLevelLabel', () => {
    it('should return correct labels for each level', () => {
      expect(getScoreLevelLabel('exceptional')).toBe('Exceptional');
      expect(getScoreLevelLabel('strong')).toBe('Strong');
      expect(getScoreLevelLabel('good')).toBe('Good');
      expect(getScoreLevelLabel('average')).toBe('Average');
      expect(getScoreLevelLabel('below_average')).toBe('Below Average');
      expect(getScoreLevelLabel('poor')).toBe('Needs Work');
    });
  });
});
