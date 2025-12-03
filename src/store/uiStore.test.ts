import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { useUIStore } from './uiStore';

describe('uiStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    useUIStore.setState({
      toasts: [],
      activeModal: null,
      isGlobalLoading: false,
    });

    // Mock timers
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('toasts', () => {
    it('should add a toast', () => {
      const { showToast, toasts } = useUIStore.getState();
      showToast('Test message', 'info');

      const updatedToasts = useUIStore.getState().toasts;
      expect(updatedToasts).toHaveLength(1);
      expect(updatedToasts[0]?.message).toBe('Test message');
      expect(updatedToasts[0]?.type).toBe('info');
    });

    it('should add toast with title', () => {
      const { showToast } = useUIStore.getState();
      showToast('Test message', 'success', 'Test Title');

      const toast = useUIStore.getState().toasts[0];
      expect(toast?.title).toBe('Test Title');
    });

    it('should remove a toast', () => {
      const { showToast, removeToast } = useUIStore.getState();
      showToast('Test message', 'info');

      const toastId = useUIStore.getState().toasts[0]?.id;
      expect(toastId).toBeDefined();

      if (toastId !== undefined) {
        removeToast(toastId);
        expect(useUIStore.getState().toasts).toHaveLength(0);
      }
    });

    it('should auto-remove toast after duration', () => {
      const { showToast } = useUIStore.getState();
      showToast('Test message', 'info', undefined, 1000);

      expect(useUIStore.getState().toasts).toHaveLength(1);

      vi.advanceTimersByTime(1000);

      expect(useUIStore.getState().toasts).toHaveLength(0);
    });

    it('should limit toasts to max count', () => {
      const { showToast } = useUIStore.getState();

      // Add 6 toasts (max is 5)
      for (let i = 0; i < 6; i++) {
        showToast(`Toast ${i}`, 'info');
      }

      expect(useUIStore.getState().toasts).toHaveLength(5);
    });

    it('should clear all toasts', () => {
      const { showToast, clearAllToasts } = useUIStore.getState();
      showToast('Toast 1', 'info');
      showToast('Toast 2', 'info');
      showToast('Toast 3', 'info');

      clearAllToasts();

      expect(useUIStore.getState().toasts).toHaveLength(0);
    });
  });

  describe('modal', () => {
    it('should open modal', () => {
      const { openModal } = useUIStore.getState();
      openModal('test-modal');

      expect(useUIStore.getState().activeModal).toBe('test-modal');
    });

    it('should close modal', () => {
      const { openModal, closeModal } = useUIStore.getState();
      openModal('test-modal');
      closeModal();

      expect(useUIStore.getState().activeModal).toBeNull();
    });
  });

  describe('global loading', () => {
    it('should set global loading state', () => {
      const { setGlobalLoading } = useUIStore.getState();

      setGlobalLoading(true);
      expect(useUIStore.getState().isGlobalLoading).toBe(true);

      setGlobalLoading(false);
      expect(useUIStore.getState().isGlobalLoading).toBe(false);
    });
  });
});
