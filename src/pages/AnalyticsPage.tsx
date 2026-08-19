import React, { useState } from 'react';
import { Activity, BarChart3, Clock, DollarSign, Filter, Layers, PieChart, ShieldCheck, Zap } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart as RePieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

export const AnalyticsPage: React.FC = () => {
  const [strategyFilter, setStrategyFilter] = useState('all');

  const ratioOverTimeData = [
    { date: 'Aug 07', ratio: 65.4, tokens: 2890, latency: 390 },
    { date: 'Aug 08', ratio: 68.1, tokens: 3150, latency: 410 },
    { date: 'Aug 09', ratio: 72.3, tokens: 3580, latency: 450 },
    { date: 'Aug 10', ratio: 70.8, tokens: 3320, latency: 425 },
    { date: 'Aug 11', ratio: 74.5, tokens: 3890, latency: 490 },
    { date: 'Aug 12', ratio: 71.9, tokens: 3410, latency: 430 },
    { date: 'Aug 13', ratio: 73.2, tokens: 3620, latency: 460 },
  ];

  const strategyPerfData = [
    { strategy: 'Cross-Encoder', compression: 73.5, retention: 97.8, speed: 430 },
    { strategy: 'Semantic Similarity', compression: 70.2, retention: 96.5, speed: 410 },
    { strategy: 'BM25', compression: 61.4, retention: 94.1, speed: 380 },
    { strategy: 'Hybrid', compression: 69.8, retention: 97.1, speed: 425 },
  ];

  const queryTypePieData = [
    { name: 'Reasoning / Architecture', value: 42, color: '#8B5CF6' },
    { name: 'Vector DB Latency', value: 28, color: '#06B6D4' },
    { name: 'LLM Token Costs', value: 18, color: '#10B981' },
    { name: 'Chunk Overlap Noise', value: 12, color: '#F59E0B' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1F2937] pb-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Context Optimization Analytics</h1>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Observability metrics & historical performance telemetry for Token-Diet.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={strategyFilter}
            onChange={e => setStrategyFilter(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-[#111827] border border-[#1F2937] text-xs font-mono text-slate-300 focus:outline-none focus:border-violet-500"
          >
            <option value="all">All Ranking Strategies</option>
            <option value="Cross-Encoder">Cross-Encoder Only</option>
            <option value="Semantic Similarity">Semantic Similarity</option>
            <option value="BM25">BM25</option>
          </select>
        </div>
      </div>

      {/* Grid of Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Compression Ratio over time */}
        <div className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white tracking-tight font-sans">Compression Ratio Trend (%)</h3>
            <span className="text-[10px] font-mono text-violet-400">Mean: 71.8%</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ratioOverTimeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
                <XAxis dataKey="date" stroke="#6B7280" tick={{ fontSize: 11, fontFamily: 'monospace' }} />
                <YAxis stroke="#6B7280" tick={{ fontSize: 11, fontFamily: 'monospace' }} />
                <Tooltip contentStyle={{ backgroundColor: '#0D111C', borderColor: '#1F2937', color: '#FFF' }} />
                <Area type="monotone" dataKey="ratio" stroke="#8B5CF6" strokeWidth={2} fill="url(#purpleGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Tokens Saved Volume */}
        <div className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white tracking-tight font-sans">Tokens Saved Volume</h3>
            <span className="text-[10px] font-mono text-emerald-400">2.84M Total</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ratioOverTimeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
                <XAxis dataKey="date" stroke="#6B7280" tick={{ fontSize: 11, fontFamily: 'monospace' }} />
                <YAxis stroke="#6B7280" tick={{ fontSize: 11, fontFamily: 'monospace' }} />
                <Tooltip contentStyle={{ backgroundColor: '#0D111C', borderColor: '#1F2937', color: '#FFF' }} />
                <Bar dataKey="tokens" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Performance by Ranking Strategy */}
        <div className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] space-y-3">
          <h3 className="text-sm font-semibold text-white tracking-tight font-sans">
            Compression & Information Retention by Strategy
          </h3>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={strategyPerfData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
                <XAxis dataKey="strategy" stroke="#6B7280" tick={{ fontSize: 10, fontFamily: 'monospace' }} />
                <YAxis stroke="#6B7280" tick={{ fontSize: 11, fontFamily: 'monospace' }} />
                <Tooltip contentStyle={{ backgroundColor: '#0D111C', borderColor: '#1F2937', color: '#FFF' }} />
                <Bar dataKey="compression" name="Compression %" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="retention" name="Info Retention %" fill="#06B6D4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Query Category Distribution */}
        <div className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] space-y-3">
          <h3 className="text-sm font-semibold text-white tracking-tight font-sans">
            Query Topic Distribution
          </h3>

          <div className="h-56 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={queryTypePieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {queryTypePieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0D111C', borderColor: '#1F2937', color: '#FFF' }} />
              </RePieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
