import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

import { generateId } from '@/lib/utils';

/**
 * Toast notification type
 */
export type ToastType = 'success' | 'error' | 'warning' | 'info';

/**
 * Toast notification object
 */
export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  title?: string;
  duration?: number;
}

/**
 * UI Store state interface
 */
interface UIState {
  // Toast notifications
  toasts: Toast[];

  // Modal state
  activeModal: string | null;

  // Loading states
  isGlobalLoading: boolean;

  // Actions
  showToast: (message: string, type?: ToastType, title?: string, duration?: number) => void;
  removeToast: (id: string) => void;
  clearAllToasts: () => void;
  openModal: (modalId: string) => void;
  closeModal: () => void;
  setGlobalLoading: (loading: boolean) => void;
}

/**
 * Default toast duration in milliseconds
 */
const DEFAULT_TOAST_DURATION = 5000;

/**
 * Maximum number of toasts to display at once
 */
const MAX_TOASTS = 5;

/**
 * UI Store for global UI state management
 */
export const useUIStore = create<UIState>()(
  devtools(
    (set, get) => ({
      // Initial state
      toasts: [],
      activeModal: null,
      isGlobalLoading: false,

      // Show a toast notification
      showToast: (
        message: string,
        type: ToastType = 'info',
        title?: string,
        duration: number = DEFAULT_TOAST_DURATION,
      ) => {
        const id = generateId();
        const toast: Toast = { id, message, type, title, duration };

        set((state) => {
          const newToasts = [...state.toasts, toast];
          // Keep only the most recent toasts
          if (newToasts.length > MAX_TOASTS) {
            return { toasts: newToasts.slice(-MAX_TOASTS) };
          }
          return { toasts: newToasts };
        });

        // Auto-remove toast after duration
        if (duration > 0) {
          setTimeout(() => {
            get().removeToast(id);
          }, duration);
        }
      },

      // Remove a specific toast
      removeToast: (id: string) => {
        set((state) => ({
          toasts: state.toasts.filter((toast) => toast.id !== id),
        }));
      },

      // Clear all toasts
      clearAllToasts: () => {
        set({ toasts: [] });
      },

      // Open a modal
      openModal: (modalId: string) => {
        set({ activeModal: modalId });
      },

      // Close the current modal
      closeModal: () => {
        set({ activeModal: null });
      },

      // Set global loading state
      setGlobalLoading: (loading: boolean) => {
        set({ isGlobalLoading: loading });
      },
    }),
    {
      name: 'gitroast-ui-store',
    },
  ),
);

/**
 * Convenience hooks for common toast operations
 */
export const useToast = (): {
  showSuccess: (message: string, title?: string) => void;
  showError: (message: string, title?: string) => void;
  showWarning: (message: string, title?: string) => void;
  showInfo: (message: string, title?: string) => void;
} => {
  const showToast = useUIStore((state) => state.showToast);

  return {
    showSuccess: (message: string, title?: string) => showToast(message, 'success', title),
    showError: (message: string, title?: string) => showToast(message, 'error', title),
    showWarning: (message: string, title?: string) => showToast(message, 'warning', title),
    showInfo: (message: string, title?: string) => showToast(message, 'info', title),
  };
};
