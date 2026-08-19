import React, { useState } from 'react';
import { Sentence, SentenceStatus } from '../../types/compression';
import { StatusBadge } from '../common/StatusBadge';
import { useApp } from '../../context/AppContext';
import { Check, Filter, Minus, RotateCcw, X } from 'lucide-react';

interface SentenceInspectorProps {
  sentences: Sentence[];
}

export const SentenceInspector: React.FC<SentenceInspectorProps> = ({ sentences }) => {
  const { handleSentenceToggle } = useApp();
  const [filter, setFilter] = useState<'all' | 'keep' | 'remove' | 'optional'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSentences = sentences.filter(s => {
    const matchesFilter = filter === 'all' || s.status === filter;
    const matchesSearch =
      searchQuery === '' ||
      s.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.reason.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const countKeep = sentences.filter(s => s.status === 'keep').length;
  const countRemove = sentences.filter(s => s.status === 'remove').length;
  const countOptional = sentences.filter(s => s.status === 'optional').length;

  return (
    <div className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] space-y-4">
      {/* Header & Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-white tracking-tight flex items-center gap-2">
            <span>Sentence-Level Semantic Inspector</span>
            <span className="text-xs font-mono font-normal text-slate-400">
              ({sentences.length} sentences analyzed)
            </span>
          </h3>
          <p className="text-xs text-slate-400 font-mono">
            Inspect relevance scores, scoring rationale, and override sentence decisions in real-time
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 font-mono text-xs overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setFilter('all')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              filter === 'all'
                ? 'bg-violet-600 text-white font-semibold shadow-sm'
                : 'bg-[#0D111C] text-slate-400 hover:text-slate-200 border border-[#1F2937]'
            }`}
          >
            All ({sentences.length})
          </button>

          <button
            onClick={() => setFilter('keep')}
            className={`px-2.5 py-1 rounded-md transition-colors flex items-center gap-1 ${
              filter === 'keep'
                ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                : 'bg-emerald-950/30 text-emerald-300 hover:bg-emerald-900/50 border border-emerald-500/30'
            }`}
          >
            Kept ({countKeep})
          </button>

          <button
            onClick={() => setFilter('remove')}
            className={`px-2.5 py-1 rounded-md transition-colors flex items-center gap-1 ${
              filter === 'remove'
                ? 'bg-rose-600 text-white font-semibold shadow-sm'
                : 'bg-rose-950/30 text-rose-300 hover:bg-rose-900/50 border border-rose-500/30'
            }`}
          >
            Removed ({countRemove})
          </button>

          <button
            onClick={() => setFilter('optional')}
            className={`px-2.5 py-1 rounded-md transition-colors flex items-center gap-1 ${
              filter === 'optional'
                ? 'bg-amber-600 text-white font-semibold shadow-sm'
                : 'bg-amber-950/30 text-amber-300 hover:bg-amber-900/50 border border-amber-500/30'
            }`}
          >
            Optional ({countOptional})
          </button>
        </div>
      </div>

      {/* Sentence List Container */}
      <div className="space-y-3 pt-1">
        {filteredSentences.length === 0 ? (
          <div className="p-8 text-center text-slate-500 font-mono text-xs border border-dashed border-[#1F2937] rounded-xl">
            No sentences match the active filter criteria.
          </div>
        ) : (
          filteredSentences.map(sentence => {
            const isKept = sentence.status === 'keep';
            const isRemoved = sentence.status === 'remove';
            const isOptional = sentence.status === 'optional';

            return (
              <div
                key={sentence.id}
                className={`p-4 rounded-xl border transition-all duration-150 space-y-2.5 font-sans ${
                  isKept
                    ? 'bg-[#0D111C]/90 border-emerald-500/35 hover:border-emerald-500/60'
                    : isRemoved
                    ? 'bg-rose-950/15 border-rose-500/25 opacity-80 hover:opacity-100 hover:border-rose-500/45'
                    : 'bg-[#0D111C]/70 border-amber-500/35 hover:border-amber-500/60'
                }`}
              >
                {/* Header Meta & Override Controls */}
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <StatusBadge status={sentence.status} score={sentence.relevanceScore} size="sm" />
                    <span className="text-slate-500 text-[11px] font-semibold">{sentence.sourceChunkId}</span>
                    <span className="text-slate-500 text-[11px]">• {sentence.tokenCount} tokens</span>
                  </div>

                  {/* Manual Override Actions (KEEP / OPTIONAL / REMOVE) */}
                  <div className="flex items-center gap-1 text-[11px]">
                    <span className="text-slate-400 font-semibold mr-1">Override:</span>

                    {/* KEEP Override Button */}
                    <button
                      onClick={() => handleSentenceToggle(sentence.id, 'keep')}
                      disabled={isKept}
                      className={`px-2 py-1 rounded flex items-center gap-1 transition-all ${
                        isKept
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/60 font-bold cursor-default'
                          : 'bg-[#111827] text-slate-400 hover:text-emerald-300 hover:bg-emerald-950/40 border border-[#1F2937]'
                      }`}
                      title="Override status to KEEP"
                    >
                      <Check className="w-3 h-3" />
                      <span>Keep</span>
                    </button>

                    {/* OPTIONAL Override Button */}
                    <button
                      onClick={() => handleSentenceToggle(sentence.id, 'optional')}
                      disabled={isOptional}
                      className={`px-2 py-1 rounded flex items-center gap-1 transition-all ${
                        isOptional
                          ? 'bg-amber-950 text-amber-300 border border-amber-500/60 font-bold cursor-default'
                          : 'bg-[#111827] text-slate-400 hover:text-amber-300 hover:bg-amber-950/40 border border-[#1F2937]'
                      }`}
                      title="Override status to OPTIONAL"
                    >
                      <Minus className="w-3 h-3" />
                      <span>Optional</span>
                    </button>

                    {/* REMOVE Override Button */}
                    <button
                      onClick={() => handleSentenceToggle(sentence.id, 'remove')}
                      disabled={isRemoved}
                      className={`px-2 py-1 rounded flex items-center gap-1 transition-all ${
                        isRemoved
                          ? 'bg-rose-950 text-rose-300 border border-rose-500/60 font-bold cursor-default'
                          : 'bg-[#111827] text-slate-400 hover:text-rose-300 hover:bg-rose-950/40 border border-[#1F2937]'
                      }`}
                      title="Override status to REMOVE"
                    >
                      <X className="w-3 h-3" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>

                {/* Sentence Text */}
                <p
                  className={`text-sm leading-relaxed ${
                    isKept
                      ? 'text-slate-100 font-medium'
                      : isRemoved
                      ? 'text-slate-400 line-through decoration-rose-500/60'
                      : 'text-slate-200'
                  }`}
                >
                  "{sentence.text}"
                </p>

                {/* Explanation Rationale */}
                <div className="text-[11px] font-mono text-slate-400 pt-1.5 flex items-start gap-1.5 border-t border-[#1F2937]/60">
                  <span className="text-violet-400 font-semibold uppercase text-[10px] flex-shrink-0">Rationale:</span>
                  <span className="leading-tight">{sentence.reason}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
