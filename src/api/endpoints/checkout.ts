import apiClient from '../client';
import type { CheckoutResponse, CreateCheckoutRequest, CreateCheckoutResponse } from '@/types/api';

/**
 * Checkout API endpoints
 */
export const checkoutApi = {
  /**
   * Create a new checkout session
   */
  create: async (data: CreateCheckoutRequest): Promise<CreateCheckoutResponse> => {
    const response = await apiClient.post<CheckoutResponse>('/checkout/create', data);
    return response.data.data;
  },
};
