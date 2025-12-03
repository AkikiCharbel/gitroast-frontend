import { useQuery } from '@tanstack/react-query';

import { analysisApi } from '@/api/endpoints/analysis';
import { POLLING_INTERVAL, MAX_POLLING_TIME } from '@/lib/constants';
import type { AnalysisStatusResponse } from '@/types/analysis';
import { analysisKeys } from './useAnalysis';

/**
 * Hook for polling analysis status
 * Automatically stops polling when analysis is completed or failed
 */
export function useAnalysisStatus(
  uuid: string | undefined,
): ReturnType<typeof useQuery<AnalysisStatusResponse, Error>> {
  return useQuery({
    queryKey: analysisKeys.status(uuid ?? ''),
    queryFn: () => analysisApi.getStatus(uuid!),
    enabled: uuid !== undefined && uuid.length > 0,
    refetchInterval: (query) => {
      const data = query.state.data;
      // Stop polling when completed or failed
      if (data?.status === 'completed' || data?.status === 'failed') {
        return false;
      }
      return POLLING_INTERVAL;
    },
    // Stop polling after max time
    staleTime: MAX_POLLING_TIME,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
  });
}
