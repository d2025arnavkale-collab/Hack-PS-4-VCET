import React from 'react';
import { useApp } from '../../context/AppContext';
import { Database, FileText, X } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

export const ChunkDetailModal: React.FC = () => {
  const { selectedChunk, setSelectedChunk } = useApp();

  if (!selectedChunk) return null;

  const chunk = selectedChunk;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-[#0D111C] border border-[#1F2937] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 border-b border-[#1F2937] flex items-center justify-between bg-[#111827]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-violet-950/80 text-violet-400 border border-violet-500/30">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-white text-base">{chunk.id}</span>
                <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                  Similarity {chunk.similarityScore}
                </span>
                <span className="text-xs font-mono text-slate-400">Rank #{chunk.rank}</span>
              </div>
              <p className="text-xs text-slate-400 font-mono">{chunk.documentName}</p>
            </div>
          </div>

          <button
            onClick={() => setSelectedChunk(null)}
            className="p-1.5 rounded-lg bg-[#070A12] border border-[#1F2937] hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 overflow-y-auto font-sans text-xs">
          {/* Metadata Grid */}
          {chunk.metadata && (
            <div className="grid grid-cols-3 gap-3 font-mono">
              <div className="p-2.5 rounded-lg bg-[#111827] border border-[#1F2937]">
                <span className="text-[10px] text-slate-500 block uppercase">Section</span>
                <span className="text-slate-200 font-medium">{chunk.metadata.section || 'General'}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#111827] border border-[#1F2937]">
                <span className="text-[10px] text-slate-500 block uppercase">Author</span>
                <span className="text-slate-200 font-medium">{chunk.metadata.author || 'System'}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#111827] border border-[#1F2937]">
                <span className="text-[10px] text-slate-500 block uppercase">Tokens</span>
                <span className="text-slate-200 font-medium">{chunk.tokenCount} tokens</span>
              </div>
            </div>
          )}

          {/* Full Text View */}
          <div className="space-y-1.5">
            <span className="font-mono font-bold text-slate-300 text-xs uppercase flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-violet-400" />
              <span>Full Chunk Text</span>
            </span>
            <div className="p-4 rounded-xl bg-[#070A12] border border-[#1F2937] text-slate-200 text-xs leading-relaxed font-sans max-h-48 overflow-y-auto">
              {chunk.fullText}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#1F2937] bg-[#111827] flex justify-end">
          <button
            onClick={() => setSelectedChunk(null)}
            className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-mono text-xs font-semibold"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
