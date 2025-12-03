import apiClient from '../client';
import type { HealthResponse } from '@/types/api';

/**
 * Health check API endpoints
 */
export const healthApi = {
  /**
   * Check API health status
   */
  check: async (): Promise<HealthResponse> => {
    const response = await apiClient.get<HealthResponse>('/health');
    return response.data;
  },
};
