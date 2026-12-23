import { useEffect, useState } from 'react';
import { subscribeToasts, type ToastMessage } from '../lib/toast';

const KIND_CLASS: Record<ToastMessage['kind'], string> = {
  success: 'alert-success',
  error: 'alert-error',
  info: 'alert-info',
};

export function ToastHost() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  useEffect(() => subscribeToasts(setToasts), []);
  if (toasts.length === 0) return null;
  return (
    <div className="toast toast-end z-50 mb-[calc(5.5rem+env(safe-area-inset-bottom))] md:mb-4">
      {toasts.map((toast) => (
        <div key={toast.id} className={`alert ${KIND_CLASS[toast.kind]} shadow-lg`} role="status">
          <span>{toast.text}</span>
        </div>
      ))}
    </div>
  );
}
