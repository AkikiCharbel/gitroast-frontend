/**
 * API contract types for GitRoast
 * These types define the shape of API requests and responses
 */

import type { Analysis, AnalysisStatusResponse, FullAnalysis } from './analysis';

/**
 * Standard API response wrapper
 */
export interface ApiResponse<T> {
  data: T;
  meta?: {
    timestamp?: string;
    free_tier?: boolean;
    full_report_available?: boolean;
  };
  links?: {
    self?: string;
    status?: string;
    checkout?: string;
  };
}

/**
 * Standard API error response
 */
export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

/**
 * Request to create a new analysis
 */
export interface CreateAnalysisRequest {
  username: string;
}

/**
 * Response from creating a new analysis
 */
export interface CreateAnalysisResponse {
  id: string;
  username: string;
  status: string;
  created_at: string;
}

/**
 * Request to create a checkout session
 */
export interface CreateCheckoutRequest {
  analysis_id: string;
}

/**
 * Response from creating a Paddle checkout session
 */
export interface CreateCheckoutResponse {
  checkout_url: string;
  transaction_id: string;
}

/**
 * Health check response
 */
export interface HealthResponse {
  status: string;
  timestamp: string;
  services: {
    database: string;
    redis: string;
    github: string;
    ai: string;
  };
}

/**
 * Type aliases for common API responses
 */
export type AnalysisResponse = ApiResponse<Analysis>;
export type FullAnalysisResponse = ApiResponse<FullAnalysis>;
export type StatusResponse = ApiResponse<AnalysisStatusResponse>;
export type CheckoutResponse = ApiResponse<CreateCheckoutResponse>;
