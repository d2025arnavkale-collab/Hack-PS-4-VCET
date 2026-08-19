import React from 'react';
import { clsx } from 'clsx';

interface SkeletonProps {
  className?: string;
  variant?: 'line' | 'circle' | 'card';
  width?: string;
  height?: string;
  lines?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className,
  variant = 'line',
  width,
  height,
  lines = 1,
}) => {
  const base = 'skeleton rounded';

  if (variant === 'circle') {
    return (
      <div
        className={clsx(base, 'rounded-full', className)}
        style={{ width: width ?? '2rem', height: height ?? '2rem' }}
        aria-hidden="true"
      />
    );
  }

  if (variant === 'card') {
    return (
      <div
        className={clsx('skeleton rounded-lg', className)}
        style={{ width: width ?? '100%', height: height ?? '80px' }}
        aria-hidden="true"
      />
    );
  }

  if (lines > 1) {
    return (
      <div className={clsx('space-y-2', className)} aria-hidden="true">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={clsx(base)}
            style={{
              width: i === lines - 1 ? '60%' : '100%',
              height: height ?? '0.875rem',
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={clsx(base, className)}
      style={{ width: width ?? '100%', height: height ?? '0.875rem' }}
      aria-hidden="true"
    />
  );
};

// Skeleton KPI card for dashboard loading
export const KPICardSkeleton: React.FC = () => (
  <div className="p-5 rounded-lg bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border shadow-card">
    <div className="flex items-center justify-between mb-3">
      <Skeleton width="6rem" height="0.75rem" />
      <Skeleton variant="circle" width="2rem" height="2rem" />
    </div>
    <Skeleton width="8rem" height="2rem" className="mb-2" />
    <Skeleton width="5rem" height="0.75rem" />
  </div>
);
