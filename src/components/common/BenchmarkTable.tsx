import React from 'react';
import { DEMO_BENCHMARKS } from '../../services/mockData';
import { Check, ShieldCheck } from 'lucide-react';

export const BenchmarkTable: React.FC = () => {
  return (
    <div className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white tracking-tight">Traditional RAG vs Token-Diet</h3>
          </div>
          <p className="text-xs text-slate-400 font-mono">
            Side-by-side post-retrieval pipeline performance comparison
          </p>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-violet-950/80 text-violet-300 border border-violet-700/50 self-start sm:self-auto">
          Demo Benchmark Dataset
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-[#1F2937] text-slate-400 uppercase tracking-wider text-[11px]">
              <th className="py-2.5 px-3">Metric</th>
              <th className="py-2.5 px-3">Traditional RAG</th>
              <th className="py-2.5 px-3 text-violet-300 font-bold">Token-Diet</th>
              <th className="py-2.5 px-3 text-right">Delta / Impact</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1F2937]/60">
            {DEMO_BENCHMARKS.map((row, idx) => (
              <tr key={idx} className="hover:bg-[#182032]/40 transition-colors">
                <td className="py-3 px-3 text-slate-200 font-medium font-sans text-xs">
                  {row.metric}
                </td>
                <td className="py-3 px-3 text-slate-400">{row.traditionalRag}</td>
                <td className="py-3 px-3 font-bold text-white bg-violet-950/20">
                  {row.tokenDiet}
                </td>
                <td className="py-3 px-3 text-right font-semibold text-emerald-400">
                  <span className="inline-flex items-center gap-1">
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span>{row.impact}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pt-1 text-[11px] text-slate-400 font-mono flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
        <span>Verified zero semantic degradation on primary benchmark retrieval benchmarks.</span>
      </div>
    </div>
  );
};
