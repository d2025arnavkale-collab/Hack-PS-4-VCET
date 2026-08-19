import React, { useState } from 'react';
import { ArrowDown, ArrowRight, Eye, EyeOff, Sparkles, Zap } from 'lucide-react';
import { Sentence } from '../../types/compression';
import { formatTokenCount } from '../../services/tokenEstimator';

interface BeforeAfterViewProps {
  originalTokens: number;
  compressedTokens: number;
  tokensSaved: number;
  compressionRatio: number; // e.g. 0.703
  sentences: Sentence[];
}

export const BeforeAfterView: React.FC<BeforeAfterViewProps> = ({
  originalTokens = 4820,
  compressedTokens = 1430,
  tokensSaved = 3390,
  compressionRatio = 0.703,
  sentences = [],
}) => {
  const [showRemovedHighlights, setShowRemovedHighlights] = useState(true);

  const keptSentences = sentences.filter(s => s.status === 'keep');
  const pctRatio = (compressionRatio * 100).toFixed(1);

  return (
    <div className="p-6 rounded-2xl bg-gradient-to-b from-[#0D111C] to-[#111827] border border-[#1F2937] space-y-6 shadow-xl relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1F2937] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-violet-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">Context Transformation</h2>
          </div>
          <p className="text-xs text-slate-400 font-mono">
            Side-by-side visual representation of retrieved context before and after Token-Diet compression
          </p>
        </div>

        {/* Removed Sentences Highlight Toggle */}
        <button
          onClick={() => setShowRemovedHighlights(prev => !prev)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#070A12] border border-[#1F2937] hover:border-slate-600 text-slate-300 text-xs font-mono transition-colors self-start sm:self-auto"
        >
          {showRemovedHighlights ? (
            <>
              <EyeOff className="w-3.5 h-3.5 text-rose-400" />
              <span>Hide Removed Highlights</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5 text-emerald-400" />
              <span>Highlight Discarded Text</span>
            </>
          )}
        </button>
      </div>

      {/* Visual Anchor Metrics Badge */}
      <div className="bg-[#070A12]/80 border border-violet-500/30 rounded-xl p-4 flex flex-col md:flex-row items-center justify-around gap-4 text-center glow-purple">
        <div>
          <span className="text-xs font-mono uppercase text-slate-400 block">Compression Ratio</span>
          <span className="text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
            {pctRatio}% REDUCTION
          </span>
        </div>

        <div className="hidden md:block w-px h-10 bg-[#1F2937]"></div>

        <div>
          <span className="text-xs font-mono uppercase text-slate-400 block">Context Tokens Saved</span>
          <span className="text-3xl font-extrabold font-mono text-emerald-400">
            {formatTokenCount(tokensSaved, '')} TOKENS SAVED
          </span>
        </div>
      </div>

      {/* Side-by-Side Context Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* LEFT: BEFORE COMPRESSION */}
        <div className="lg:col-span-5 space-y-2">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="font-bold text-slate-400 uppercase tracking-wider">Before Compression</span>
            <span className="px-2 py-0.5 rounded bg-rose-950/60 text-rose-300 border border-rose-500/30 font-semibold">
              {formatTokenCount(originalTokens, '~')} tokens
            </span>
          </div>

          <div className="p-4 rounded-xl bg-[#070A12] border border-[#1F2937] h-80 overflow-y-auto space-y-2.5 text-xs leading-relaxed font-sans scrollbar-thin">
            {sentences.length === 0 ? (
              <p className="text-slate-500 font-mono italic">No retrieved context loaded.</p>
            ) : (
              sentences.map((sent) => {
                const isKept = sent.status === 'keep';
                const isRemoved = sent.status === 'remove';

                return (
                  <span
                    key={sent.id}
                    className={`inline px-1 py-0.5 rounded transition-colors ${
                      isKept
                        ? 'bg-emerald-950/40 text-slate-100 border-b border-emerald-500/30'
                        : isRemoved && showRemovedHighlights
                        ? 'bg-rose-950/50 text-slate-400 line-through decoration-rose-500/60'
                        : 'text-slate-300'
                    }`}
                    title={`${sent.status.toUpperCase()} — Score: ${(sent.relevanceScore * 100).toFixed(0)}%`}
                  >
                    {sent.text}{' '}
                  </span>
                );
              })
            )}
          </div>
        </div>

        {/* CENTER VISUAL CONNECTOR */}
        <div className="lg:col-span-2 flex flex-col items-center justify-center space-y-2 text-center py-2 lg:py-0">
          <div className="w-10 h-10 rounded-full bg-violet-600/20 border border-violet-500/50 flex items-center justify-center text-violet-300 animate-pulse">
            <Zap className="w-5 h-5 text-cyan-400 fill-cyan-400" />
          </div>
          <span className="text-[11px] font-mono font-bold text-violet-300 bg-violet-950/80 px-2 py-0.5 rounded border border-violet-800">
            {pctRatio}%
          </span>
          <ArrowRight className="w-5 h-5 text-slate-600 hidden lg:block" />
          <ArrowDown className="w-5 h-5 text-slate-600 lg:hidden" />
        </div>

        {/* RIGHT: AFTER COMPRESSION */}
        <div className="lg:col-span-5 space-y-2">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="font-bold text-emerald-400 uppercase tracking-wider">After Token-Diet</span>
            <span className="px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 font-bold">
              {formatTokenCount(compressedTokens, '~')} tokens
            </span>
          </div>

          <div className="p-4 rounded-xl bg-[#070A12] border border-emerald-500/30 h-80 overflow-y-auto space-y-2.5 text-xs leading-relaxed font-sans scrollbar-thin">
            {keptSentences.length === 0 ? (
              <p className="text-slate-500 font-mono italic">No kept sentences available.</p>
            ) : (
              keptSentences.map((sent) => (
                <p key={sent.id} className="text-slate-100 mb-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 mr-2"></span>
                  {sent.text}
                </p>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
