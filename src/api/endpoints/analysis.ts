import apiClient from '../client';
import type {
  AnalysisResponse,
  CreateAnalysisRequest,
  CreateAnalysisResponse,
  FullAnalysisResponse,
  StatusResponse,
} from '@/types/api';
import type { Analysis, AnalysisStatusResponse, FullAnalysis } from '@/types/analysis';

/**
 * Analysis API endpoints
 */
export const analysisApi = {
  /**
   * Create a new analysis for a GitHub username
   */
  create: async (data: CreateAnalysisRequest): Promise<CreateAnalysisResponse> => {
    const response = await apiClient.post<{ data: CreateAnalysisResponse }>('/analyze', data);
    return response.data.data;
  },

  /**
   * Get analysis results (free tier)
   */
  get: async (uuid: string): Promise<Analysis> => {
    const response = await apiClient.get<AnalysisResponse>(`/analysis/${uuid}`);
    return response.data.data;
  },

  /**
   * Get full analysis results (paid tier)
   */
  getFull: async (uuid: string): Promise<FullAnalysis> => {
    const response = await apiClient.get<FullAnalysisResponse>(`/analysis/${uuid}/full`);
    return response.data.data;
  },

  /**
   * Get analysis status for polling
   */
  getStatus: async (uuid: string): Promise<AnalysisStatusResponse> => {
    const response = await apiClient.get<StatusResponse>(`/analysis/${uuid}/status`);
    return response.data.data;
  },
};
