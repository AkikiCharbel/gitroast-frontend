import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import { analysisApi } from '@/api/endpoints/analysis';
import type { Analysis, FullAnalysis } from '@/types/analysis';
import type { CreateAnalysisRequest } from '@/types/api';

/**
 * Query key factory for analysis queries
 */
export const analysisKeys = {
  all: ['analysis'] as const,
  details: () => [...analysisKeys.all, 'detail'] as const,
  detail: (id: string) => [...analysisKeys.details(), id] as const,
  full: (id: string) => [...analysisKeys.detail(id), 'full'] as const,
  status: (id: string) => [...analysisKeys.detail(id), 'status'] as const,
};

/**
 * Hook for fetching analysis results (free tier)
 */
export function useAnalysis(uuid: string | undefined): ReturnType<typeof useQuery<Analysis, Error>> {
  return useQuery({
    queryKey: analysisKeys.detail(uuid ?? ''),
    queryFn: () => analysisApi.get(uuid!),
    enabled: uuid !== undefined && uuid.length > 0,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
}

/**
 * Hook for fetching full analysis results (paid tier)
 */
export function useFullAnalysis(uuid: string | undefined): ReturnType<typeof useQuery<FullAnalysis, Error>> {
  return useQuery({
    queryKey: analysisKeys.full(uuid ?? ''),
    queryFn: () => analysisApi.getFull(uuid!),
    enabled: uuid !== undefined && uuid.length > 0,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
}

/**
 * Hook for creating a new analysis
 */
export function useCreateAnalysis(): ReturnType<typeof useMutation<{ id: string }, Error, CreateAnalysisRequest>> {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: analysisApi.create,
    onSuccess: (data) => {
      // Invalidate analysis queries to refetch fresh data
      void queryClient.invalidateQueries({ queryKey: analysisKeys.all });
    },
  });
}
