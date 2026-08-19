import React from 'react';
import { LucideIcon, TrendingDown, TrendingUp } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  subtitle: string;
  icon: LucideIcon;
  accentColor?: 'indigo' | 'emerald' | 'amber' | 'blue';
  sparklineData?: number[];
}

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  subtitle,
  icon: Icon,
  accentColor = 'indigo',
  sparklineData = [35, 42, 48, 55, 62, 70, 72],
}) => {
  const accentMap = {
    indigo: {
      iconBg: 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400',
      sparkColor: '#6366F1',
      trend: 'text-indigo-600 dark:text-indigo-400',
    },
    emerald: {
      iconBg: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400',
      sparkColor: '#16A34A',
      trend: 'text-emerald-600 dark:text-emerald-400',
    },
    amber: {
      iconBg: 'bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400',
      sparkColor: '#D97706',
      trend: 'text-amber-600 dark:text-amber-400',
    },
    blue: {
      iconBg: 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400',
      sparkColor: '#2563EB',
      trend: 'text-blue-600 dark:text-blue-400',
    },
  };

  const accent = accentMap[accentColor];

  // SVG sparkline
  const min = Math.min(...sparklineData);
  const max = Math.max(...sparklineData);
  const range = max - min || 1;
  const W = 72, H = 24;
  const points = sparklineData
    .map((val, idx) => {
      const x = (idx / (sparklineData.length - 1)) * W;
      const y = H - ((val - min) / range) * (H - 4) - 2;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="p-5 rounded-lg bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border shadow-card hover:shadow-card-hover transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wide">
            {title}
          </p>
          <p className="mt-1.5 text-2xl font-semibold text-gray-900 dark:text-slate-100 tracking-tight">
            {value}
          </p>
        </div>
        <div className={`p-2 rounded-lg ${accent.iconBg}`}>
          <Icon className="w-4 h-4" aria-hidden="true" />
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div>
          {change && (
            <div className={`flex items-center gap-1 text-xs font-medium ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
              {isPositive ? (
                <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{change}</span>
            </div>
          )}
          <p className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">{subtitle}</p>
        </div>

        {/* Sparkline */}
        <svg width={W} height={H} className="overflow-visible opacity-60" aria-hidden="true">
          <polyline
            fill="none"
            stroke={accent.sparkColor}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />
        </svg>
      </div>
    </div>
  );
};
