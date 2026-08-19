import React from 'react';
import { LucideIcon, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface EmptyStateProps {
  title: string;
  description: string;
  icon: LucideIcon;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon: Icon,
  actionText,
  onAction,
}) => {
  const { loadDemoData } = useApp();

  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-8 rounded-lg border border-gray-100 dark:border-dark-border bg-white dark:bg-dark-card">
      <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-900/50 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
      </div>

      <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100 mb-1">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-slate-400 max-w-sm leading-relaxed">{description}</p>

      <div className="mt-6 flex items-center gap-3">
        {actionText && onAction && (
          <button
            onClick={onAction}
            className="px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white text-sm font-medium shadow-sm transition-colors"
          >
            {actionText}
          </button>
        )}

        <button
          onClick={loadDemoData}
          className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-hover text-gray-700 dark:text-slate-300 text-sm font-medium transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
          Load demo data
        </button>
      </div>
    </div>
  );
};
