import type { ReactElement } from 'react';
import { AlertCircle, CheckCircle, Info, XCircle } from 'lucide-react';

import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@/components/ui/toast';
import { useUIStore } from '@/store/uiStore';
import type { ToastType } from '@/store/uiStore';

/**
 * Get the appropriate icon for a toast type
 */
function getToastIcon(type: ToastType): ReactElement {
  const iconClass = 'h-5 w-5 shrink-0';

  switch (type) {
    case 'success':
      return <CheckCircle className={iconClass} />;
    case 'error':
      return <XCircle className={iconClass} />;
    case 'warning':
      return <AlertCircle className={iconClass} />;
    case 'info':
    default:
      return <Info className={iconClass} />;
  }
}

/**
 * Map store toast type to UI toast variant
 */
function getToastVariant(type: ToastType): 'success' | 'error' | 'warning' | 'info' {
  return type;
}

/**
 * Global toast notification container
 */
export function Toaster(): ReactElement {
  const { toasts, removeToast } = useUIStore();

  return (
    <ToastProvider>
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          variant={getToastVariant(toast.type)}
          onOpenChange={(open) => {
            if (!open) {
              removeToast(toast.id);
            }
          }}
        >
          <div className="flex items-start gap-3">
            {getToastIcon(toast.type)}
            <div className="flex flex-col gap-1">
              {toast.title ? <ToastTitle>{toast.title}</ToastTitle> : null}
              <ToastDescription>{toast.message}</ToastDescription>
            </div>
          </div>
          <ToastClose />
        </Toast>
      ))}
      <ToastViewport />
    </ToastProvider>
  );
}
