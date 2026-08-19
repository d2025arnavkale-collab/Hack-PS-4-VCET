import React from 'react';
import { ArrowRight, Bot, Database, Filter, Search, Zap } from 'lucide-react';
import { formatTokenCount } from '../../services/tokenEstimator';

interface PipelineDiagramProps {
  originalTokens?: number;
  compressedTokens?: number;
  tokensSaved?: number;
}

export const PipelineDiagram: React.FC<PipelineDiagramProps> = ({
  originalTokens = 4820,
  compressedTokens = 1430,
  tokensSaved = 3390,
}) => {
  const steps = [
    {
      id: 'query',
      label: 'User Query',
      icon: Search,
      badge: '42 tokens',
      color: 'border-slate-700 bg-[#111827]',
      textColor: 'text-slate-300',
    },
    {
      id: 'vector',
      label: 'Vector Search',
      icon: Database,
      badge: 'Top-5 Chunks',
      color: 'border-slate-700 bg-[#111827]',
      textColor: 'text-slate-300',
    },
    {
      id: 'retrieved',
      label: 'Retrieved Context',
      icon: Database,
      badge: `${formatTokenCount(originalTokens, '~')} tokens`,
      color: 'border-amber-500/30 bg-amber-950/20 text-amber-300',
      textColor: 'text-amber-300',
    },
    {
      id: 'tokendiet',
      label: 'Token-Diet Engine',
      icon: Zap,
      badge: `-${formatTokenCount(tokensSaved, '')} saved`,
      color: 'border-violet-500 bg-gradient-to-br from-violet-900/60 to-indigo-900/60 shadow-lg shadow-violet-900/40 glow-purple',
      textColor: 'text-white font-bold',
      isHero: true,
    },
    {
      id: 'compressed',
      label: 'Compressed Context',
      icon: Filter,
      badge: `${formatTokenCount(compressedTokens, '~')} tokens`,
      color: 'border-emerald-500/40 bg-emerald-950/30 text-emerald-300',
      textColor: 'text-emerald-300',
    },
    {
      id: 'llm',
      label: 'LLM Inference',
      icon: Bot,
      badge: 'Prompt Ready',
      color: 'border-cyan-500/30 bg-cyan-950/20 text-cyan-300',
      textColor: 'text-cyan-300',
    },
  ];

  return (
    <div className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-white tracking-tight">RAG Context Compression Architecture</h3>
          <p className="text-xs text-slate-400 font-mono">
            Post-retrieval optimization pipeline injecting dense context into LLMs
          </p>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-700/50 self-start sm:self-auto">
          Post-Retrieval Layer
        </span>
      </div>

      {/* Horizontal Flow Container */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div key={step.id} className="relative group">
              <div
                className={`p-3.5 rounded-xl border flex flex-col items-center justify-between text-center min-h-[110px] transition-all duration-200 ${step.color}`}
              >
                <div className="p-2 rounded-lg bg-black/40 mb-1">
                  <Icon className={`w-5 h-5 ${step.isHero ? 'text-violet-300 animate-pulse' : 'text-slate-300'}`} />
                </div>

                <div className="space-y-0.5">
                  <span className={`text-xs font-mono font-semibold block ${step.textColor}`}>
                    {step.label}
                  </span>
                  <span className="text-[10px] font-mono bg-black/40 px-1.5 py-0.5 rounded text-slate-300 border border-white/10 block">
                    {step.badge}
                  </span>
                </div>
              </div>

              {/* Arrow Connector */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 text-slate-600">
                  <ArrowRight className="w-4 h-4 text-violet-400" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
