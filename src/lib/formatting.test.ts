import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  formatScore,
  formatPrice,
  formatNumber,
  getPriorityClass,
  formatDate,
  formatDateTime,
  formatRelativeTime,
  formatTimeEstimate,
} from './formatting';

describe('formatting', () => {
  describe('formatDate', () => {
    it('should format ISO date string to readable format', () => {
      expect(formatDate('2024-01-15T10:30:00Z')).toBe('Jan 15, 2024');
    });

    it('should handle different months', () => {
      expect(formatDate('2024-06-01T00:00:00Z')).toBe('Jun 1, 2024');
      expect(formatDate('2024-12-25T00:00:00Z')).toBe('Dec 25, 2024');
    });
  });

  describe('formatDateTime', () => {
    it('should format ISO date string with time', () => {
      const result = formatDateTime('2024-01-15T10:30:00Z');
      expect(result).toContain('Jan 15, 2024');
    });

    it('should include time in result', () => {
      const result = formatDateTime('2024-01-15T14:30:00Z');
      expect(result).toMatch(/\d{1,2}:\d{2}/);
    });
  });

  describe('formatRelativeTime', () => {
    beforeEach(() => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date('2024-01-15T12:00:00Z'));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('should format recent dates as relative time', () => {
      const result = formatRelativeTime('2024-01-15T11:00:00Z');
      expect(result).toContain('hour');
    });

    it('should add suffix', () => {
      const result = formatRelativeTime('2024-01-14T12:00:00Z');
      expect(result).toContain('ago');
    });
  });

  describe('formatTimeEstimate', () => {
    it('should convert to lowercase', () => {
      expect(formatTimeEstimate('30 Minutes')).toBe('30 minutes');
      expect(formatTimeEstimate('1 HOUR')).toBe('1 hour');
    });

    it('should handle already lowercase', () => {
      expect(formatTimeEstimate('2 hours')).toBe('2 hours');
    });
  });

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
