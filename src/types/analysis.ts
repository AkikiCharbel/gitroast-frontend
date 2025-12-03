/**
 * Analysis domain types for GitRoast
 * These types represent the core business entities
 */

/**
 * Status of an analysis job
 */
export type AnalysisStatus = 'pending' | 'processing' | 'completed' | 'failed';

/**
 * Score level classification based on overall score
 */
export type ScoreLevel = 'exceptional' | 'strong' | 'good' | 'average' | 'below_average' | 'poor';

/**
 * README quality assessment level
 */
export type ReadmeQuality = 'poor' | 'basic' | 'good' | 'excellent';

/**
 * Priority level for improvement tasks
 */
export type Priority = 'high' | 'medium' | 'low';

/**
 * Category scores breakdown
 */
export interface CategoryScores {
  profile: number;
  projects: number;
  consistency: number;
  technical: number;
  community: number;
}

/**
 * Deal breaker issue identified in the analysis
 */
export interface DealBreaker {
  issue: string;
  why_it_matters: string;
  fix: string;
}

/**
 * Detailed analysis for a specific category
 */
export interface CategoryDetail {
  score: number;
  issues: string[];
  recommendations: string[];
  details: string;
}

/**
 * Analysis of a specific repository
 */
export interface ProjectAnalysis {
  repo_name: string;
  score: number;
  strengths: string[];
  weaknesses: string[];
  readme_quality: ReadmeQuality;
  recommendations: string[];
}

/**
 * Improvement task with priority and time estimate
 */
export interface ImprovementItem {
  priority: Priority;
  task: string;
  time_estimate: string;
  impact: string;
}

/**
 * Base analysis result (free tier)
 */
export interface Analysis {
  id: string;
  username: string;
  status: AnalysisStatus;
  overall_score: number;
  score_level: ScoreLevel;
  score_label: string;
  category_scores: CategoryScores;
  first_impression: string;
  deal_breakers: DealBreaker[];
  is_paid: boolean;
  created_at: string;
}

/**
 * Full analysis result (paid tier)
 */
export interface FullAnalysis extends Analysis {
  summary: string;
  categories: Record<keyof CategoryScores, CategoryDetail>;
  top_projects_analysis: ProjectAnalysis[];
  improvement_checklist: ImprovementItem[];
  strengths: string[];
  recruiter_perspective: string;
}

/**
 * Analysis status response for polling
 */
export interface AnalysisStatusResponse {
  id: string;
  status: AnalysisStatus;
  progress: number;
  redirect?: string;
}

/**
 * Utility type for score color mapping
 */
export type ScoreColorVariant = 'excellent' | 'good' | 'average' | 'below' | 'poor';

/**
 * Get the color variant for a given score
 */
export function getScoreColorVariant(score: number): ScoreColorVariant {
  if (score >= 80) {
    return 'excellent';
  }
  if (score >= 70) {
    return 'good';
  }
  if (score >= 60) {
    return 'average';
  }
  if (score >= 50) {
    return 'below';
  }
  return 'poor';
}

/**
 * Get human-readable label for score level
 */
export function getScoreLevelLabel(level: ScoreLevel): string {
  const labels: Record<ScoreLevel, string> = {
    exceptional: 'Exceptional',
    strong: 'Strong',
    good: 'Good',
    average: 'Average',
    below_average: 'Below Average',
    poor: 'Needs Work',
  };
  return labels[level];
}
