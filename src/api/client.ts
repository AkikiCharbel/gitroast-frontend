import type { AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import axios from 'axios';

import { API_BASE_URL, API_TIMEOUT } from '@/lib/constants';
import type { ApiError } from '@/types/api';

/**
 * Configured Axios instance for API communication
 */
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

/**
 * Request interceptor for logging and modification
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Add timestamp to prevent caching issues
    if (config.method === 'get') {
      config.params = {
        ...config.params,
        _t: Date.now(),
      };
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  },
);

/**
 * Response interceptor for error handling
 */
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError<ApiError>) => {
    // Extract error message from response
    const errorMessage = error.response?.data?.message ?? error.message ?? 'An error occurred';

    // Log error for debugging (in development)
    if (import.meta.env.DEV) {
      console.error('[API Error]', {
        url: error.config?.url,
        status: error.response?.status,
        message: errorMessage,
        errors: error.response?.data?.errors,
      });
    }

    // Create enhanced error with API details
    const enhancedError = new Error(errorMessage) as Error & {
      status?: number;
      errors?: Record<string, string[]>;
    };
    enhancedError.status = error.response?.status;
    enhancedError.errors = error.response?.data?.errors;

    return Promise.reject(enhancedError);
  },
);

export default apiClient;
