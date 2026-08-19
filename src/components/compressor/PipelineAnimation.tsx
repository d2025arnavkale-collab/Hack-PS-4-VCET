import React from 'react';
import { CheckCircle2, Cpu, Loader2, Sparkles, Zap } from 'lucide-react';
import { PipelineStage } from '../../types/compression';

interface PipelineAnimationProps {
  currentStage: number; // 1 to 7
  isProcessing: boolean;
}

export const PipelineAnimation: React.FC<PipelineAnimationProps> = ({
  currentStage,
  isProcessing,
}) => {
  const stages: PipelineStage[] = [
    { id: 1, name: 'Retrieved Chunks', description: 'Parsing 5 retrieved vector context documents', status: 'idle' },
    { id: 2, name: 'Sentence Segmentation', description: 'Splitting full-text into sentence tokens', status: 'idle' },
    { id: 3, name: 'Semantic Scoring', description: 'Running Cross-Encoder query attention scoring', status: 'idle' },
    { id: 4, name: 'Redundancy Detection', description: 'Cross-document overlap deduplication', status: 'idle' },
    { id: 5, name: 'Low-Value Sentence Removal', description: 'Filtering boilerplate & filler sentences', status: 'idle' },
    { id: 6, name: 'Context Reconstruction', description: 'Re-ordering high-density semantic sentences', status: 'idle' },
    { id: 7, name: 'Compression Complete', description: 'Prompt context optimization payload ready', status: 'idle' },
  ];

  return (
    <div className="p-6 rounded-xl bg-[#111827] border border-violet-500/30 glow-purple space-y-5 my-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-violet-400 animate-pulse" />
          <h3 className="text-base font-semibold text-white tracking-tight font-mono">
            Token-Diet Optimization Engine
          </h3>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/80 border border-violet-500/50 text-violet-300 text-xs font-mono font-semibold">
          {isProcessing ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
              <span>Processing Stage {currentStage}/7...</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Compression Complete</span>
            </>
          )}
        </div>
      </div>

      {/* Stage Steps Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-7 gap-2 pt-2">
        {stages.map((stg) => {
          const isDone = stg.id < currentStage || (!isProcessing && currentStage === 0);
          const isCurrent = isProcessing && stg.id === currentStage;

          return (
            <div
              key={stg.id}
              className={`p-3 rounded-lg border flex flex-col justify-between transition-all duration-300 font-mono text-xs ${
                isDone
                  ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                  : isCurrent
                  ? 'bg-violet-950/70 border-violet-500 text-white glow-purple shadow-lg scale-105'
                  : 'bg-[#0D111C]/60 border-[#1F2937] text-slate-500 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold">0{stg.id}</span>
                {isDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : isCurrent ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-slate-700"></span>
                )}
              </div>

              <div>
                <span className="font-semibold block text-[11px] leading-tight mb-0.5">
                  {stg.name}
                </span>
                <span className="text-[9px] text-slate-400 block line-clamp-2">
                  {stg.description}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
