import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EmptyState } from '../components/common/EmptyState';
import { CompressionRun } from '../types/compression';
import { History, Search, Trash2, Zap } from 'lucide-react';
import { formatTokenCount } from '../services/tokenEstimator';

interface RunsPageProps {
  onNavigate: (path: string) => void;
}

export const RunsPage: React.FC<RunsPageProps> = ({ onNavigate }) => {
  const { runsHistory, setSelectedRunDetail, deleteRun, clearHistory } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRuns = runsHistory.filter(r =>
    r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.query.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.rankingMethod.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1F2937] pb-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Compression Runs History</h1>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Audit logs for all post-retrieval context compression runs.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search run ID or query..."
              className="pl-8 pr-3 py-1.5 rounded-lg bg-[#111827] border border-[#1F2937] text-xs font-mono text-white focus:outline-none focus:border-violet-500 w-60"
            />
          </div>

          {runsHistory.length > 0 && (
            <button
              onClick={clearHistory}
              className="px-3 py-1.5 rounded-lg bg-rose-950/40 text-rose-400 hover:bg-rose-900/60 border border-rose-500/30 text-xs font-mono transition-colors"
            >
              Clear Logs
            </button>
          )}
        </div>
      </div>

      {filteredRuns.length === 0 ? (
        <EmptyState
          title="No compression runs found"
          description="Execute your first context compression run to populate the history telemetry log."
          icon={History}
          actionText="Create Compression Run"
          onAction={() => onNavigate('/compressor')}
        />
      ) : (
        <div className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] space-y-3 font-mono">
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[#1F2937] text-slate-400 text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-3">Run ID</th>
                  <th className="py-3 px-3">Query</th>
                  <th className="py-3 px-3">Retrieved</th>
                  <th className="py-3 px-3">Compressed</th>
                  <th className="py-3 px-3">Ratio</th>
                  <th className="py-3 px-3">Latency Saved</th>
                  <th className="py-3 px-3">Method</th>
                  <th className="py-3 px-3">Timestamp</th>
                  <th className="py-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F2937]/60">
                {filteredRuns.map(run => (
                  <tr
                    key={run.id}
                    onClick={() => setSelectedRunDetail(run)}
                    className="hover:bg-[#182032] cursor-pointer transition-colors group"
                  >
                    <td className="py-3 px-3 font-bold text-violet-400">{run.id}</td>
                    <td className="py-3 px-3 font-sans text-slate-200 truncate max-w-xs">{run.query}</td>
                    <td className="py-3 px-3 text-slate-400">{formatTokenCount(run.metrics.originalTokens, '')}</td>
                    <td className="py-3 px-3 text-emerald-400 font-bold">
                      {formatTokenCount(run.metrics.compressedTokens, '')}
                    </td>
                    <td className="py-3 px-3 text-cyan-400 font-bold">
                      {(run.metrics.compressionRatio * 100).toFixed(1)}%
                    </td>
                    <td className="py-3 px-3 text-slate-300">-{run.metrics.estimatedLatencyReduction} ms</td>
                    <td className="py-3 px-3 text-slate-400">{run.rankingMethod}</td>
                    <td className="py-3 px-3 text-slate-500 text-[11px]">{run.timestamp}</td>
                    <td className="py-3 px-3 text-right" onClick={e => e.stopPropagation()}>
                      <button
                        onClick={() => deleteRun(run.id)}
                        className="p-1 rounded text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete run entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
