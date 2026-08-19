import React from 'react';
import { CheckCircle2, MinusCircle, XCircle } from 'lucide-react';
import { SentenceStatus } from '../../types/compression';

interface StatusBadgeProps {
  status: SentenceStatus;
  score?: number;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, score, size = 'md' }) => {
  const configs = {
    keep: {
      label: 'Keep',
      classes: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
      icon: CheckCircle2,
    },
    remove: {
      label: 'Remove',
      classes: 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800',
      icon: XCircle,
    },
    optional: {
      label: 'Optional',
      classes: 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800',
      icon: MinusCircle,
    },
  };

  const current = configs[status] ?? configs.keep;
  const Icon = current.icon;
  const isSmall = size === 'sm';

  return (
    <span
      className={`inline-flex items-center gap-1 font-medium rounded-full border ${current.classes} ${
        isSmall ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-xs'
      }`}
    >
      <Icon className={isSmall ? 'w-2.5 h-2.5' : 'w-3.5 h-3.5'} aria-hidden="true" />
      {current.label}
      {score !== undefined && (
        <span className="opacity-70 pl-1 border-l border-current/30">
          {(score * 100).toFixed(0)}%
        </span>
      )}
    </span>
  );
};

// Run status badge (for runs table)
interface RunStatusBadgeProps {
  status: 'Completed' | 'Processing' | 'Failed';
}

export const RunStatusBadge: React.FC<RunStatusBadgeProps> = ({ status }) => {
  const map = {
    Completed: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
    Processing: 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800',
    Failed: 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800',
  };
  const dot = {
    Completed: 'bg-emerald-500',
    Processing: 'bg-blue-500',
    Failed: 'bg-red-500',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${map[status]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot[status]}`} aria-hidden="true" />
      {status}
    </span>
  );
};
