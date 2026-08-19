import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { KPICard } from '../components/common/KPICard';
import { RunStatusBadge } from '../components/common/StatusBadge';
import { Activity, ArrowRight, Clock, History, ShieldCheck, Zap } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatTokenCount } from '../services/tokenEstimator';

interface DashboardPageProps {
  onNavigate: (path: string) => void;
}

const CHART_METRICS = [
  { key: 'original', label: 'Original', color: '#94A3B8' },
  { key: 'compressed', label: 'Compressed', color: '#6366F1' },
  { key: 'saved', label: 'Saved', color: '#16A34A' },
] as const;

type ChartMetric = typeof CHART_METRICS[number]['key'];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

// Custom Recharts tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-lg px-3 py-2 shadow-modal text-xs">
      <p className="font-medium text-gray-600 dark:text-slate-400 mb-1">{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-gray-700 dark:text-slate-300">{p.name}:</span>
          <span className="font-semibold text-gray-900 dark:text-slate-100">{p.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const { runsHistory, setSelectedRunDetail } = useApp();
  const [chartMetric, setChartMetric] = useState<ChartMetric>('saved');

  // Aggregated metrics
  const totalRuns = runsHistory.length;
  const totalTokensSaved = runsHistory.reduce((acc, r) => acc + (r.metrics.tokensSaved || 0), 0);
  const avgCompressionRatio = totalRuns > 0
    ? (runsHistory.reduce((acc, r) => acc + (r.metrics.compressionRatio || 0), 0) / totalRuns) * 100
    : 70.3;
  const avgLatency = totalRuns > 0
    ? Math.round(runsHistory.reduce((acc, r) => acc + (r.metrics.estimatedLatencyAfter || 0), 0) / totalRuns)
    : 1390;
  const avgRetention = totalRuns > 0
    ? (runsHistory.reduce((acc, r) => acc + (r.metrics.informationRetention || 0), 0) / totalRuns) * 100
    : 97.8;

  // Chart data
  const chartData = runsHistory.slice().reverse().map(run => ({
    time: run.rawTimestamp
      ? new Date(run.rawTimestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : run.timestamp,
    original: run.metrics.originalTokens || 0,
    compressed: run.metrics.compressedTokens || 0,
    saved: run.metrics.tokensSaved || 0,
  }));

  // Sparklines
  const savedSparkline = runsHistory.slice(0, 7).map(r => r.metrics.tokensSaved || 0).reverse();
  const ratioSparkline = runsHistory.slice(0, 7).map(r => (r.metrics.compressionRatio || 0) * 100).reverse();
  const latencySparkline = runsHistory.slice(0, 7).map(r => r.metrics.estimatedLatencyAfter || 0).reverse();
  const retentionSparkline = runsHistory.slice(0, 7).map(r => (r.metrics.informationRetention || 0) * 100).reverse();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-slate-100">
            {getGreeting()}
          </h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">
            Your context optimization overview
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('/compressor')}
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white text-sm font-medium shadow-sm transition-colors"
          >
            <Zap className="w-4 h-4" aria-hidden="true" />
            Compress Context
          </button>
          <button
            onClick={() => onNavigate('/playground')}
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border text-gray-700 dark:text-slate-200 text-sm font-medium hover:bg-gray-50 dark:hover:bg-dark-hover shadow-sm transition-colors"
          >
            Open Playground
          </button>
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Tokens Saved"
          value={formatTokenCount(totalTokensSaved, '')}
          change="+18.4%"
          isPositive={true}
          subtitle={`Across ${totalRuns} runs`}
          icon={Zap}
          accentColor="indigo"
          sparklineData={savedSparkline.length >= 2 ? savedSparkline : [2500, 2800, 3100, 3390]}
        />
        <KPICard
          title="Avg Compression"
          value={`${avgCompressionRatio.toFixed(1)}%`}
          change="+6.2%"
          isPositive={true}
          subtitle="Mean token reduction"
          icon={Activity}
          accentColor="emerald"
          sparklineData={ratioSparkline.length >= 2 ? ratioSparkline : [65, 68, 70, 72]}
        />
        <KPICard
          title="Avg Latency"
          value={`${avgLatency}ms`}
          change="-23.6%"
          isPositive={true}
          subtitle="Time to first token"
          icon={Clock}
          accentColor="blue"
          sparklineData={latencySparkline.length >= 2 ? latencySparkline : [1800, 1600, 1450, 1390]}
        />
        <KPICard
          title="Info Retention"
          value={`${avgRetention.toFixed(1)}%`}
          subtitle="Semantic signal preserved"
          icon={ShieldCheck}
          accentColor="amber"
          sparklineData={retentionSparkline.length >= 2 ? retentionSparkline : [95, 96, 97, 98]}
        />
      </div>

      {/* ── Primary Chart ── */}
      <div className="rounded-lg bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-slate-100">
              Token Usage & Savings
            </h2>
            <p className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">
              {totalRuns} compression run{totalRuns !== 1 ? 's' : ''} recorded
            </p>
          </div>
          {/* Metric selector */}
          <div className="flex items-center gap-1 p-1 rounded-md bg-gray-50 dark:bg-dark-hover border border-gray-200 dark:border-dark-border text-xs">
            {CHART_METRICS.map(m => (
              <button
                key={m.key}
                onClick={() => setChartMetric(m.key)}
                className={`px-3 py-1 rounded transition-colors font-medium ${
                  chartMetric === m.key
                    ? 'bg-white dark:bg-dark-card text-gray-900 dark:text-slate-100 shadow-sm border border-gray-200 dark:border-dark-border'
                    : 'text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_METRICS.find(m => m.key === chartMetric)?.color} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={CHART_METRICS.find(m => m.key === chartMetric)?.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-gray-100 dark:text-dark-border" vertical={false} />
              <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey={chartMetric}
                name={CHART_METRICS.find(m => m.key === chartMetric)?.label}
                stroke={CHART_METRICS.find(m => m.key === chartMetric)?.color}
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#chartGradient)"
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Recent Runs ── */}
      <div className="rounded-lg bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-dark-border">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-gray-400 dark:text-slate-500" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-gray-900 dark:text-slate-100">Recent Runs</h2>
          </div>
          <button
            onClick={() => onNavigate('/runs')}
            className="flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors"
          >
            View all ({totalRuns})
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm" role="table">
            <thead>
              <tr className="border-b border-gray-50 dark:border-dark-border">
                <th className="text-left px-5 py-3 text-xs font-medium text-gray-400 dark:text-slate-500 uppercase tracking-wide">Run</th>
                <th className="text-left px-3 py-3 text-xs font-medium text-gray-400 dark:text-slate-500 uppercase tracking-wide hidden md:table-cell">Query</th>
                <th className="text-right px-3 py-3 text-xs font-medium text-gray-400 dark:text-slate-500 uppercase tracking-wide">Input</th>
                <th className="text-right px-3 py-3 text-xs font-medium text-gray-400 dark:text-slate-500 uppercase tracking-wide">Output</th>
                <th className="text-right px-3 py-3 text-xs font-medium text-gray-400 dark:text-slate-500 uppercase tracking-wide">Saved</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-400 dark:text-slate-500 uppercase tracking-wide">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-dark-border">
              {runsHistory.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-sm text-gray-400 dark:text-slate-500">
                    No runs yet. <button onClick={() => onNavigate('/compressor')} className="text-indigo-600 dark:text-indigo-400 underline">Run your first compression</button>
                  </td>
                </tr>
              ) : (
                runsHistory.slice(0, 5).map(run => (
                  <tr
                    key={run.id}
                    onClick={() => setSelectedRunDetail(run)}
                    className="hover:bg-gray-50 dark:hover:bg-dark-hover cursor-pointer transition-colors group"
                  >
                    <td className="px-5 py-3">
                      <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                        {run.id}
                      </span>
                    </td>
                    <td className="px-3 py-3 hidden md:table-cell max-w-xs">
                      <p className="text-xs text-gray-600 dark:text-slate-400 truncate">{run.query}</p>
                    </td>
                    <td className="px-3 py-3 text-right">
                      <span className="text-xs text-gray-500 dark:text-slate-400 font-mono">
                        {run.metrics.originalTokens.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right">
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-mono font-medium">
                        {run.metrics.compressedTokens.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right">
                      <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                        {((run.metrics.compressionRatio || 0) * 100).toFixed(0)}%
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <RunStatusBadge status={run.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
