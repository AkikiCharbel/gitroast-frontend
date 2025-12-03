/**
 * Application constants
 */

/**
 * API configuration
 */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api';
export const API_TIMEOUT = 30000; // 30 seconds

/**
 * Application metadata
 */
export const APP_NAME = import.meta.env.VITE_APP_NAME ?? 'GitRoast';
export const APP_URL = import.meta.env.VITE_APP_URL ?? 'http://localhost:3000';
export const APP_DESCRIPTION = 'AI-powered GitHub Profile Analyzer for Developers';

/**
 * Score thresholds and colors
 */
export const SCORE_THRESHOLDS = {
  EXCELLENT: 80,
  GOOD: 70,
  AVERAGE: 60,
  BELOW_AVERAGE: 50,
} as const;

export const SCORE_COLORS = {
  excellent: '#22c55e',
  good: '#84cc16',
  average: '#eab308',
  below: '#f97316',
  poor: '#ef4444',
} as const;

export const SCORE_LABELS = {
  excellent: 'Excellent',
  good: 'Good',
  average: 'Average',
  below: 'Below Average',
  poor: 'Needs Improvement',
} as const;

/**
 * Category labels for display
 */
export const CATEGORY_LABELS = {
  profile: 'Profile Completeness',
  projects: 'Project Quality',
  consistency: 'Contribution Consistency',
  technical: 'Technical Depth',
  community: 'Community Engagement',
} as const;

/**
 * Polling configuration
 */
export const POLLING_INTERVAL = 2000; // 2 seconds
export const MAX_POLLING_TIME = 120000; // 2 minutes

/**
 * GitHub username validation
 */
export const GITHUB_USERNAME_REGEX = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;
export const GITHUB_USERNAME_MAX_LENGTH = 39;

/**
 * Pricing
 */
export const FULL_REPORT_PRICE = 9;
export const CURRENCY = 'USD';

/**
 * Social sharing
 */
export const SHARE_HASHTAGS = ['GitRoast', 'GitHub', 'Developer'];

/**
 * Route paths
 */
export const ROUTES = {
  HOME: '/',
  ANALYZE: '/analyze/:uuid',
  ANALYZE_FULL: '/analyze/:uuid/full',
  SUCCESS: '/success',
} as const;
