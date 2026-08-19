import React, { useEffect, useState } from 'react';
import { CheckCircle2, Info, XCircle, X } from 'lucide-react';
import { Toast as ToastType, ToastVariant } from '../../context/AppContext';

interface ToastItemProps {
  toast: ToastType;
  onRemove: (id: string) => void;
}

const icons: Record<ToastVariant, React.ReactNode> = {
  success: <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 flex-shrink-0" />,
  error: <XCircle className="w-4 h-4 text-red-500 dark:text-red-400 flex-shrink-0" />,
  info: <Info className="w-4 h-4 text-indigo-500 dark:text-indigo-400 flex-shrink-0" />,
};

const variantClasses: Record<ToastVariant, string> = {
  success: 'border-l-emerald-500',
  error: 'border-l-red-500',
  info: 'border-l-indigo-500',
};

export const ToastItem: React.FC<ToastItemProps> = ({ toast, onRemove }) => {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    // Enter
    const enterTimer = setTimeout(() => setVisible(true), 10);
    // Exit
    const exitTimer = setTimeout(() => {
      setLeaving(true);
      setTimeout(() => onRemove(toast.id), 300);
    }, (toast.duration ?? 3500));

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(exitTimer);
    };
  }, []);

  const handleClose = () => {
    setLeaving(true);
    setTimeout(() => onRemove(toast.id), 300);
  };

  return (
    <div
      className={`
        flex items-start gap-3 px-4 py-3 rounded-lg border border-gray-200 dark:border-dark-border
        bg-white dark:bg-dark-card shadow-modal border-l-4
        transition-all duration-300 ease-out
        ${variantClasses[toast.variant]}
        ${visible && !leaving ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
      `}
      style={{ minWidth: 280, maxWidth: 380 }}
      role="alert"
      aria-live="polite"
    >
      {icons[toast.variant]}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 dark:text-slate-100">{toast.message}</p>
        {toast.description && (
          <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">{toast.description}</p>
        )}
      </div>
      <button
        onClick={handleClose}
        className="flex-shrink-0 p-0.5 rounded hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-400 hover:text-gray-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors"
        aria-label="Dismiss notification"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

interface ToastContainerProps {
  toasts: ToastType[];
  onRemove: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onRemove }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2"
      aria-label="Notifications"
    >
      {toasts.map(toast => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
};
