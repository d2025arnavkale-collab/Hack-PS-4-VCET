import React from 'react';
import { Clock, Zap } from 'lucide-react';

interface LatencyBarProps {
  estimatedLatencyBefore: number; // e.g. 1820 ms
  estimatedLatencyAfter: number;  // e.g. 1390 ms
}

export const LatencyBar: React.FC<LatencyBarProps> = ({
  estimatedLatencyBefore = 1820,
  estimatedLatencyAfter = 1390,
}) => {
  const latencySaved = Math.max(0, estimatedLatencyBefore - estimatedLatencyAfter);
  const beforeSec = (estimatedLatencyBefore / 1000).toFixed(2);
  const afterSec = (estimatedLatencyAfter / 1000).toFixed(2);

  const pctAfter = Math.min(100, Math.max(20, (estimatedLatencyAfter / estimatedLatencyBefore) * 100));

  return (
    <div className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white tracking-tight">Latency Impact (TTFT)</h3>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-semibold">
          <Zap className="w-3 h-3 text-emerald-400 fill-emerald-400" />
          <span>Estimated -{latencySaved} ms Reduction</span>
        </div>
      </div>

      <div className="space-y-3 font-mono text-xs">
        {/* Without Token-Diet */}
        <div className="space-y-1">
          <div className="flex justify-between text-slate-400">
            <span>Traditional RAG (Uncompressed)</span>
            <span className="text-slate-200 font-semibold">{beforeSec} s</span>
          </div>
          <div className="h-4 w-full bg-[#0D111C] rounded-lg overflow-hidden border border-[#1F2937]">
            <div
              className="h-full bg-slate-600 rounded-lg flex items-center justify-end px-2 text-[10px] text-slate-200 font-bold"
              style={{ width: '100%' }}
            >
              1.82s
            </div>
          </div>
        </div>

        {/* With Token-Diet */}
        <div className="space-y-1">
          <div className="flex justify-between text-violet-300">
            <span className="font-semibold flex items-center gap-1">
              <span>Token-Diet Optimized</span>
              <span className="text-[10px] text-cyan-400 font-mono bg-cyan-950/60 px-1 rounded border border-cyan-800">
                ⚡ 23.6% Faster
              </span>
            </span>
            <span className="text-emerald-400 font-bold">{afterSec} s</span>
          </div>
          <div className="h-4 w-full bg-[#0D111C] rounded-lg overflow-hidden border border-[#1F2937]">
            <div
              className="h-full bg-gradient-to-r from-violet-600 to-emerald-500 rounded-lg flex items-center justify-end px-2 text-[10px] text-white font-bold shadow-md shadow-violet-900/40"
              style={{ width: `${pctAfter}%` }}
            >
              {afterSec}s
            </div>
          </div>
        </div>
      </div>

      <p className="text-[11px] text-slate-400 font-mono italic">
        * Estimates based on KV cache prefill duration + token generation rates across standard LLM hosting providers.
      </p>
    </div>
  );
};
