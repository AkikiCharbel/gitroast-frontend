import { useMutation } from '@tanstack/react-query';

import { checkoutApi } from '@/api/endpoints/checkout';
import { useToast } from '@/store/uiStore';
import type { CreateCheckoutRequest, CreateCheckoutResponse } from '@/types/api';

/**
 * Hook for creating a checkout session
 * Redirects to Stripe checkout on success
 */
export function useCheckout(): ReturnType<
  typeof useMutation<CreateCheckoutResponse, Error, CreateCheckoutRequest>
> {
  const { showError } = useToast();

  return useMutation({
    mutationFn: checkoutApi.create,
    onSuccess: (data) => {
      // Redirect to Stripe checkout
      window.location.href = data.checkout_url;
    },
    onError: (error) => {
      showError(error.message, 'Checkout Failed');
    },
  });
}
