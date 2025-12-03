import { describe, it, expect } from 'vitest';
import { formatScore, formatPrice, formatNumber, getPriorityClass } from './formatting';

describe('formatting', () => {
  describe('formatScore', () => {
    it('should format score as fraction', () => {
      expect(formatScore(75)).toBe('75 / 100');
    });

    it('should round decimal scores', () => {
      expect(formatScore(75.6)).toBe('76 / 100');
    });

    it('should handle zero', () => {
      expect(formatScore(0)).toBe('0 / 100');
    });

    it('should handle 100', () => {
      expect(formatScore(100)).toBe('100 / 100');
    });
  });

  describe('formatPrice', () => {
    it('should format price in USD', () => {
      expect(formatPrice(9)).toBe('$9');
    });

    it('should format larger prices', () => {
      expect(formatPrice(1000)).toBe('$1,000');
    });

    it('should handle zero', () => {
      expect(formatPrice(0)).toBe('$0');
    });
  });

  describe('formatNumber', () => {
    it('should format numbers with commas', () => {
      expect(formatNumber(1000)).toBe('1,000');
      expect(formatNumber(1000000)).toBe('1,000,000');
    });

    it('should handle small numbers', () => {
      expect(formatNumber(100)).toBe('100');
    });

    it('should handle zero', () => {
      expect(formatNumber(0)).toBe('0');
    });
  });

  describe('getPriorityClass', () => {
    it('should return correct class for high priority', () => {
      expect(getPriorityClass('high')).toContain('red');
    });

    it('should return correct class for medium priority', () => {
      expect(getPriorityClass('medium')).toContain('yellow');
    });

    it('should return correct class for low priority', () => {
      expect(getPriorityClass('low')).toContain('green');
    });

    it('should handle case insensitivity', () => {
      expect(getPriorityClass('HIGH')).toContain('red');
      expect(getPriorityClass('Medium')).toContain('yellow');
    });

    it('should return default for unknown priority', () => {
      expect(getPriorityClass('unknown')).toContain('gray');
    });
  });
});
