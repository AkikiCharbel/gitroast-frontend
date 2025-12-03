import { describe, it, expect } from 'vitest';
import {
  API_BASE_URL,
  API_TIMEOUT,
  APP_NAME,
  APP_URL,
  APP_DESCRIPTION,
  SCORE_THRESHOLDS,
  SCORE_COLORS,
  SCORE_LABELS,
  CATEGORY_LABELS,
  POLLING_INTERVAL,
  MAX_POLLING_TIME,
  GITHUB_USERNAME_REGEX,
  GITHUB_USERNAME_MAX_LENGTH,
  FULL_REPORT_PRICE,
  CURRENCY,
  SHARE_HASHTAGS,
  ROUTES,
} from './constants';

describe('constants', () => {
  describe('API Configuration', () => {
    it('should have valid API_BASE_URL', () => {
      expect(typeof API_BASE_URL).toBe('string');
      expect(API_BASE_URL.length).toBeGreaterThan(0);
    });

    it('should have reasonable API_TIMEOUT', () => {
      expect(API_TIMEOUT).toBe(30000);
      expect(API_TIMEOUT).toBeGreaterThan(0);
    });
  });

  describe('Application Metadata', () => {
    it('should have APP_NAME defined', () => {
      expect(typeof APP_NAME).toBe('string');
      expect(APP_NAME.length).toBeGreaterThan(0);
    });

    it('should have APP_URL defined', () => {
      expect(typeof APP_URL).toBe('string');
    });

    it('should have APP_DESCRIPTION defined', () => {
      expect(APP_DESCRIPTION).toBe('AI-powered GitHub Profile Analyzer for Developers');
    });
  });

  describe('Score Thresholds', () => {
    it('should have all score thresholds defined', () => {
      expect(SCORE_THRESHOLDS.EXCELLENT).toBe(80);
      expect(SCORE_THRESHOLDS.GOOD).toBe(70);
      expect(SCORE_THRESHOLDS.AVERAGE).toBe(60);
      expect(SCORE_THRESHOLDS.BELOW_AVERAGE).toBe(50);
    });

    it('should have thresholds in descending order', () => {
      expect(SCORE_THRESHOLDS.EXCELLENT).toBeGreaterThan(SCORE_THRESHOLDS.GOOD);
      expect(SCORE_THRESHOLDS.GOOD).toBeGreaterThan(SCORE_THRESHOLDS.AVERAGE);
      expect(SCORE_THRESHOLDS.AVERAGE).toBeGreaterThan(SCORE_THRESHOLDS.BELOW_AVERAGE);
    });
  });

  describe('Score Colors', () => {
    it('should have all score colors defined', () => {
      expect(SCORE_COLORS.excellent).toBeDefined();
      expect(SCORE_COLORS.good).toBeDefined();
      expect(SCORE_COLORS.average).toBeDefined();
      expect(SCORE_COLORS.below).toBeDefined();
      expect(SCORE_COLORS.poor).toBeDefined();
    });

    it('should have valid hex color format', () => {
      const hexColorRegex = /^#[0-9a-fA-F]{6}$/;
      expect(SCORE_COLORS.excellent).toMatch(hexColorRegex);
      expect(SCORE_COLORS.good).toMatch(hexColorRegex);
      expect(SCORE_COLORS.average).toMatch(hexColorRegex);
      expect(SCORE_COLORS.below).toMatch(hexColorRegex);
      expect(SCORE_COLORS.poor).toMatch(hexColorRegex);
    });
  });

  describe('Score Labels', () => {
    it('should have all score labels defined', () => {
      expect(SCORE_LABELS.excellent).toBe('Excellent');
      expect(SCORE_LABELS.good).toBe('Good');
      expect(SCORE_LABELS.average).toBe('Average');
      expect(SCORE_LABELS.below).toBe('Below Average');
      expect(SCORE_LABELS.poor).toBe('Needs Improvement');
    });
  });

  describe('Category Labels', () => {
    it('should have all category labels defined', () => {
      expect(CATEGORY_LABELS.profile).toBe('Profile Completeness');
      expect(CATEGORY_LABELS.projects).toBe('Project Quality');
      expect(CATEGORY_LABELS.consistency).toBe('Contribution Consistency');
      expect(CATEGORY_LABELS.technical).toBe('Technical Depth');
      expect(CATEGORY_LABELS.community).toBe('Community Engagement');
    });

    it('should have exactly 5 categories', () => {
      expect(Object.keys(CATEGORY_LABELS)).toHaveLength(5);
    });
  });

  describe('Polling Configuration', () => {
    it('should have reasonable polling interval', () => {
      expect(POLLING_INTERVAL).toBe(2000);
    });

    it('should have reasonable max polling time', () => {
      expect(MAX_POLLING_TIME).toBe(120000);
      expect(MAX_POLLING_TIME).toBeGreaterThan(POLLING_INTERVAL);
    });
  });

  describe('GitHub Username Validation', () => {
    it('should have valid username regex', () => {
      expect(GITHUB_USERNAME_REGEX).toBeInstanceOf(RegExp);
    });

    it('should match valid GitHub usernames', () => {
      expect(GITHUB_USERNAME_REGEX.test('octocat')).toBe(true);
      expect(GITHUB_USERNAME_REGEX.test('test-user')).toBe(true);
      expect(GITHUB_USERNAME_REGEX.test('user123')).toBe(true);
      expect(GITHUB_USERNAME_REGEX.test('a')).toBe(true);
    });

    it('should reject invalid GitHub usernames', () => {
      expect(GITHUB_USERNAME_REGEX.test('-invalid')).toBe(false);
      expect(GITHUB_USERNAME_REGEX.test('invalid--user')).toBe(false);
      expect(GITHUB_USERNAME_REGEX.test('invalid-')).toBe(false);
      expect(GITHUB_USERNAME_REGEX.test('')).toBe(false);
    });

    it('should have correct max length', () => {
      expect(GITHUB_USERNAME_MAX_LENGTH).toBe(39);
    });
  });

  describe('Pricing', () => {
    it('should have FULL_REPORT_PRICE defined', () => {
      expect(FULL_REPORT_PRICE).toBe(9);
      expect(FULL_REPORT_PRICE).toBeGreaterThan(0);
    });

    it('should have CURRENCY defined', () => {
      expect(CURRENCY).toBe('USD');
    });
  });

  describe('Social Sharing', () => {
    it('should have SHARE_HASHTAGS defined', () => {
      expect(Array.isArray(SHARE_HASHTAGS)).toBe(true);
      expect(SHARE_HASHTAGS).toContain('GitRoast');
      expect(SHARE_HASHTAGS).toContain('GitHub');
    });
  });

  describe('Routes', () => {
    it('should have all routes defined', () => {
      expect(ROUTES.HOME).toBe('/');
      expect(ROUTES.ANALYZE).toBe('/analyze/:uuid');
      expect(ROUTES.ANALYZE_FULL).toBe('/analyze/:uuid/full');
      expect(ROUTES.SUCCESS).toBe('/success');
    });

    it('should have route patterns with leading slash', () => {
      Object.values(ROUTES).forEach((route) => {
        expect(route.startsWith('/')).toBe(true);
      });
    });
  });
});
