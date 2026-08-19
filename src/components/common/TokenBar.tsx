import React from 'react';
import { formatTokenCount } from '../../services/tokenEstimator';

interface TokenBarProps {
  originalTokens: number;
  compressedTokens: number;
  contextWindow?: number;
  systemPromptTokens?: number;
  queryTokens?: number;
}

export const TokenBar: React.FC<TokenBarProps> = ({
  originalTokens,
  compressedTokens,
  contextWindow = 8192,
  systemPromptTokens = 240,
  queryTokens = 42,
}) => {
  const remainingBudget = Math.max(
    0,
    contextWindow - (systemPromptTokens + queryTokens + compressedTokens)
  );

  const tokensSaved = Math.max(0, originalTokens - compressedTokens);

  // Percentages relative to total context window (8192)
  const systemPct = (systemPromptTokens / contextWindow) * 100;
  const queryPct = (queryTokens / contextWindow) * 100;
  const compressedPct = (compressedTokens / contextWindow) * 100;
  const savedPct = (tokensSaved / contextWindow) * 100;
  const remainingPct = (remainingBudget / contextWindow) * 100;

  return (
    <div className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-white tracking-tight">Token Budget Allocation</h3>
          <p className="text-xs text-slate-400 font-mono">
            Context Window Limit: {formatTokenCount(contextWindow, '')} tokens
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-slate-400">Remaining Budget:</span>
          <span className="font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
            {formatTokenCount(remainingBudget, '~')} tokens
          </span>
        </div>
      </div>

      {/* Stacked Horizontal Bar */}
      <div className="space-y-1.5">
        <div className="h-6 w-full rounded-lg bg-[#0D111C] border border-[#1F2937] flex overflow-hidden p-0.5 gap-0.5">
          {/* System Prompt */}
          <div
            style={{ width: `${Math.max(2, systemPct)}%` }}
            className="h-full bg-slate-600 rounded-l transition-all duration-300 relative group"
            title={`System Prompt: ${systemPromptTokens} tokens`}
          />

          {/* User Query */}
          <div
            style={{ width: `${Math.max(1.5, queryPct)}%` }}
            className="h-full bg-cyan-500 transition-all duration-300 relative group"
            title={`User Query: ${queryTokens} tokens`}
          />

          {/* Compressed Context (Active Retained) */}
          <div
            style={{ width: `${Math.max(4, compressedPct)}%` }}
            className="h-full bg-gradient-to-r from-violet-600 to-indigo-600 transition-all duration-300 relative group"
            title={`Retained Compressed Context: ${compressedTokens} tokens`}
          />

          {/* Tokens Saved / Removed Context (Stripped capacity) */}
          <div
            style={{ width: `${Math.max(4, savedPct)}%` }}
            className="h-full bg-rose-500/20 border-r border-dashed border-rose-500/40 transition-all duration-300 relative group"
            title={`Token-Diet Stripped Context: ${tokensSaved} tokens saved`}
          />

          {/* Available Budget */}
          <div
            style={{ width: `${Math.max(5, remainingPct)}%` }}
            className="h-full bg-emerald-500/15 border border-dashed border-emerald-500/30 rounded-r transition-all duration-300 relative group"
            title={`Available Free Budget: ${remainingBudget} tokens`}
          />
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-slate-600"></span>
            <span>System Prompt ({systemPromptTokens})</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-cyan-500"></span>
            <span>User Query ({queryTokens})</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-violet-600"></span>
            <span className="text-violet-300 font-semibold">Compressed ({compressedTokens})</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-rose-500/40 border border-rose-500"></span>
            <span className="text-rose-300">Saved ({tokensSaved})</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-emerald-500/30 border border-emerald-500"></span>
            <span className="text-emerald-300 font-semibold">Free Budget ({remainingBudget})</span>
          </div>
        </div>
      </div>
    </div>
  );
};
