import React from 'react';
import { clsx } from 'clsx';
import { LucideIcon } from 'lucide-react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
  iconRight?: LucideIcon;
  loading?: boolean;
  children?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: [
    'bg-indigo-600 text-white hover:bg-indigo-700',
    'dark:bg-indigo-500 dark:hover:bg-indigo-600',
    'border border-indigo-600 dark:border-indigo-500',
    'shadow-sm',
  ].join(' '),
  secondary: [
    'bg-white text-gray-700 hover:bg-gray-50',
    'dark:bg-dark-card dark:text-slate-200 dark:hover:bg-dark-hover',
    'border border-gray-200 dark:border-dark-border',
    'shadow-sm',
  ].join(' '),
  outline: [
    'bg-transparent text-gray-700 hover:bg-gray-50',
    'dark:text-slate-200 dark:hover:bg-dark-hover',
    'border border-gray-200 dark:border-dark-border',
  ].join(' '),
  ghost: [
    'bg-transparent text-gray-600 hover:bg-gray-100',
    'dark:text-slate-300 dark:hover:bg-dark-hover',
    'border border-transparent',
  ].join(' '),
  danger: [
    'bg-red-600 text-white hover:bg-red-700',
    'dark:bg-red-700 dark:hover:bg-red-600',
    'border border-red-600 dark:border-red-700',
    'shadow-sm',
  ].join(' '),
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs gap-1.5 rounded-md',
  md: 'px-4 py-2 text-sm gap-2 rounded-md',
  lg: 'px-5 py-2.5 text-sm gap-2 rounded-md',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  loading = false,
  children,
  className,
  disabled,
  ...props
}) => {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center font-medium transition-all duration-150',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
        'dark:focus-visible:ring-offset-slate-900',
        'active:scale-[0.98]',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <svg
          className="w-4 h-4 animate-spin"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
      ) : Icon ? (
        <Icon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
      ) : null}
      {children}
      {!loading && IconRight && <IconRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />}
    </button>
  );
};
