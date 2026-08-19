import React from 'react';
import { useApp } from '../../context/AppContext';
import { Check, Clock, Code, Cpu, Database, DollarSign, Sparkles, X, Zap } from 'lucide-react';
import { formatTokenCount } from '../../services/tokenEstimator';

export const RunDetailDrawer: React.FC = () => {
  const { selectedRunDetail, setSelectedRunDetail } = useApp();

  if (!selectedRunDetail) return null;

  const run = selectedRunDetail;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-3xl bg-[#0D111C] border-l border-[#1F2937] h-full overflow-y-auto flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="p-6 border-b border-[#1F2937] flex items-center justify-between sticky top-0 bg-[#0D111C]/90 backdrop-blur-md z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-lg text-white">{run.id}</span>
              <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-500/30">
                {run.status}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-0.5">{run.timestamp}</p>
          </div>

          <button
            onClick={() => setSelectedRunDetail(null)}
            className="p-2 rounded-lg bg-[#111827] border border-[#1F2937] hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-6 space-y-6 flex-1 font-sans text-xs">
          {/* Query */}
          <div className="p-4 rounded-xl bg-[#111827] border border-[#1F2937] space-y-1">
            <span className="text-[10px] font-mono uppercase font-bold text-slate-400">User Query</span>
            <p className="text-sm font-medium text-white">"{run.query}"</p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
            <div className="p-3 rounded-lg bg-[#111827] border border-[#1F2937]">
              <span className="text-[10px] text-slate-400 uppercase block">Compression</span>
              <span className="text-lg font-bold text-violet-400">
                {(run.metrics.compressionRatio * 100).toFixed(1)}%
              </span>
            </div>

            <div className="p-3 rounded-lg bg-[#111827] border border-[#1F2937]">
              <span className="text-[10px] text-slate-400 uppercase block">Tokens Saved</span>
              <span className="text-lg font-bold text-emerald-400">
                {formatTokenCount(run.metrics.tokensSaved, '')}
              </span>
            </div>

            <div className="p-3 rounded-lg bg-[#111827] border border-[#1F2937]">
              <span className="text-[10px] text-slate-400 uppercase block">Latency Saved</span>
              <span className="text-lg font-bold text-cyan-400">
                -{run.metrics.estimatedLatencyReduction} ms
              </span>
            </div>

            <div className="p-3 rounded-lg bg-[#111827] border border-[#1F2937]">
              <span className="text-[10px] text-slate-400 uppercase block">Info Retention</span>
              <span className="text-lg font-bold text-amber-400">
                {(run.metrics.informationRetention * 100).toFixed(1)}%
              </span>
            </div>
          </div>

          {/* Pipeline Configuration JSON */}
          <div className="p-4 rounded-xl bg-[#111827] border border-[#1F2937] space-y-2">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="font-bold text-slate-300 uppercase flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-violet-400" />
                <span>Pipeline Configuration</span>
              </span>
              <span className="text-violet-400">{run.config.rankingStrategy}</span>
            </div>
            <pre className="p-3 rounded-lg bg-[#070A12] text-emerald-400 font-mono text-[11px] overflow-x-auto border border-[#1F2937]">
              {JSON.stringify(run.config, null, 2)}
            </pre>
          </div>

          {/* Retrieved Chunks Summary */}
          <div className="space-y-2 font-mono">
            <span className="font-bold text-slate-300 uppercase text-xs">
              Retrieved Vector Chunks ({run.chunks.length})
            </span>
            <div className="space-y-2">
              {run.chunks.map(chunk => (
                <div
                  key={chunk.id}
                  className="p-3 rounded-lg bg-[#111827] border border-[#1F2937] flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-violet-400" />
                    <span className="font-semibold text-slate-200">{chunk.id}</span>
                    <span className="text-slate-500">({chunk.documentName})</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-cyan-400">Score: {chunk.similarityScore}</span>
                    <span className="text-slate-400">{chunk.tokenCount} tokens</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-[#1F2937] bg-[#070A12] flex justify-end">
          <button
            onClick={() => setSelectedRunDetail(null)}
            className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-mono text-xs font-semibold"
          >
            Close Detail View
          </button>
        </div>
      </div>
    </div>
  );
};
