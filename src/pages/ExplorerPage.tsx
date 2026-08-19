import React from 'react';
import { useApp } from '../context/AppContext';
import { Database, Eye, FileText, Layers, Search, Sparkles } from 'lucide-react';
import { MOCK_CHUNKS } from '../services/mockData';

export const ExplorerPage: React.FC = () => {
  const { activeRun, setSelectedChunk } = useApp();

  const chunks = activeRun?.chunks || MOCK_CHUNKS;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1F2937] pb-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Retrieval Explorer</h1>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Inspect retrieved vector chunks before and after sentence-level pruning.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
          <span>Active Context:</span>
          <span className="font-bold text-violet-400 bg-violet-950 px-2 py-0.5 rounded border border-violet-800">
            {chunks.length} Chunks Retrieved
          </span>
        </div>
      </div>

      {/* Grid of Chunk Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {chunks.map((chunk, idx) => {
          const isTopMatch = chunk.similarityScore >= 0.85;

          return (
            <div
              key={chunk.id}
              onClick={() => setSelectedChunk(chunk)}
              className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] hover:border-violet-500/50 transition-all duration-200 cursor-pointer space-y-3 group shadow-md hover:shadow-violet-950/30 flex flex-col justify-between"
            >
              <div className="space-y-2">
                {/* Chunk Header */}
                <div className="flex items-center justify-between font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-violet-400 group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-white text-sm">{chunk.id}</span>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      isTopMatch
                        ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40'
                        : 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/40'
                    }`}
                  >
                    Sim {chunk.similarityScore}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-[#1F2937] pb-2">
                  <span className="truncate max-w-[180px]">{chunk.documentName}</span>
                  <span className="font-semibold text-violet-300">Rank #{chunk.rank}</span>
                </div>

                {/* Text Snippet Preview */}
                <p className="text-xs text-slate-300 font-sans line-clamp-4 leading-relaxed">
                  "{chunk.fullText}"
                </p>
              </div>

              {/* Bottom Meta Bar */}
              <div className="pt-3 border-t border-[#1F2937] flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>{chunk.tokenCount} tokens</span>
                <span className="text-violet-400 group-hover:text-violet-300 font-medium flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Chunk</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
