import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RankingStrategy, RetrievedChunk } from '../types/compression';
import { MOCK_CHUNKS, PRIMARY_DEMO_QUERY } from '../services/mockData';
import { formatTokenCount } from '../services/tokenEstimator';
import { ArrowRight, Check, Copy, Play, RotateCcw, Sparkles, Zap } from 'lucide-react';

export const PlaygroundPage: React.FC = () => {
  const { executeCompression, isProcessing, loadDemoData } = useApp();

  const sampleContextText = MOCK_CHUNKS.map(c => c.fullText).join('\n\n');

  const [query, setQuery] = useState(PRIMARY_DEMO_QUERY);
  const [contextText, setContextText] = useState(sampleContextText);
  const [targetRatio, setTargetRatio] = useState(70);
  const [threshold, setThreshold] = useState(0.62);
  const [strategy, setStrategy] = useState<RankingStrategy>('Cross-Encoder');

  const [result, setResult] = useState<{
    originalTokens: number;
    compressedTokens: number;
    tokensSaved: number;
    ratio: number;
    compressedText: string;
  } | null>(null);

  const handleLiveCompress = async () => {
    const tempChunk: RetrievedChunk = {
      id: 'custom_chunk_01',
      documentName: 'custom_input.md',
      similarityScore: 0.88,
      tokenCount: 1500,
      rank: 1,
      compressionStatus: 'Processing',
      fullText: contextText,
      sentences: [],
    };

    const run = await executeCompression(query, [tempChunk], {
      query,
      retrievedChunksCount: 1,
      compressionTarget: targetRatio,
      relevanceThreshold: threshold,
      rankingStrategy: strategy,
      rankingModel: 'Local Playground Reranker',
    });

    setResult({
      originalTokens: run.metrics.originalTokens,
      compressedTokens: run.metrics.compressedTokens,
      tokensSaved: run.metrics.tokensSaved,
      ratio: run.metrics.compressionRatio,
      compressedText: run.compressedText,
    });
  };

  const handleReset = () => {
    setQuery(PRIMARY_DEMO_QUERY);
    setContextText(sampleContextText);
    setResult(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1F2937] pb-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Compression Playground</h1>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Experiment with custom queries, retrieved documents, and threshold controls in real time.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D111C] border border-[#1F2937] hover:border-slate-600 text-slate-300 font-mono text-xs transition-colors self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
          <span>Reset Playground</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: Playground Controls & Text Inputs */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] space-y-4">
            <h3 className="text-xs font-bold text-white uppercase font-mono tracking-wider">Input Playground Configuration</h3>

            {/* Query */}
            <div className="space-y-1 font-mono text-xs">
              <label className="text-slate-300 font-semibold block">Query Prompt</label>
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#070A12] border border-[#1F2937] text-white focus:outline-none focus:border-violet-500 font-sans"
              />
            </div>

            {/* Raw Context Textarea */}
            <div className="space-y-1 font-mono text-xs">
              <div className="flex justify-between text-slate-300">
                <label className="font-semibold">Raw Retrieved Context Text</label>
                <span className="text-slate-500 text-[10px]">~{contextText.length} chars</span>
              </div>
              <textarea
                value={contextText}
                onChange={e => setContextText(e.target.value)}
                rows={10}
                className="w-full p-3 rounded-lg bg-[#070A12] border border-[#1F2937] text-slate-200 focus:outline-none focus:border-violet-500 font-sans text-xs"
                placeholder="Paste retrieved text context here..."
              />
            </div>

            {/* Strategy & Thresholds */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
              <div>
                <label className="text-slate-400 block text-[11px]">Strategy</label>
                <select
                  value={strategy}
                  onChange={e => setStrategy(e.target.value as RankingStrategy)}
                  className="w-full mt-1 px-2 py-1.5 rounded bg-[#070A12] border border-[#1F2937] text-white"
                >
                  <option value="Cross-Encoder">Cross-Encoder</option>
                  <option value="Semantic Similarity">Semantic Sim</option>
                  <option value="BM25">BM25</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>

              <div>
                <label className="text-slate-400 block text-[11px]">Target %</label>
                <input
                  type="number"
                  value={targetRatio}
                  onChange={e => setTargetRatio(Number(e.target.value))}
                  className="w-full mt-1 px-2 py-1.5 rounded bg-[#070A12] border border-[#1F2937] text-white"
                />
              </div>

              <div>
                <label className="text-slate-400 block text-[11px]">Threshold</label>
                <input
                  type="number"
                  step="0.05"
                  value={threshold}
                  onChange={e => setThreshold(Number(e.target.value))}
                  className="w-full mt-1 px-2 py-1.5 rounded bg-[#070A12] border border-[#1F2937] text-white"
                />
              </div>
            </div>

            <button
              onClick={handleLiveCompress}
              disabled={isProcessing}
              className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-mono font-bold text-xs shadow-md flex items-center justify-center gap-2 transition-all active:scale-98"
            >
              <Zap className="w-4 h-4 text-cyan-300 fill-cyan-300" />
              <span>Run Live Compression Test</span>
            </button>
          </div>
        </div>

        {/* RIGHT: Live Compressed Result */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-xl bg-[#111827] border border-violet-500/30 space-y-4 h-full flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#1F2937] pb-3">
                <span className="text-xs font-bold text-emerald-400 uppercase font-mono tracking-wider">
                  Compressed Output Result
                </span>
                {result && (
                  <span className="px-2.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40 font-mono text-xs font-bold">
                    {(result.ratio * 100).toFixed(1)}% Ratio
                  </span>
                )}
              </div>

              {result ? (
                <div className="space-y-4">
                  {/* Stats Ribbon */}
                  <div className="grid grid-cols-3 gap-2 font-mono text-xs text-center">
                    <div className="p-2 rounded bg-[#070A12] border border-[#1F2937]">
                      <span className="text-[10px] text-slate-500 block">Original</span>
                      <span className="font-bold text-slate-300">{result.originalTokens} tokens</span>
                    </div>
                    <div className="p-2 rounded bg-[#070A12] border border-[#1F2937]">
                      <span className="text-[10px] text-slate-500 block">Compressed</span>
                      <span className="font-bold text-emerald-400">{result.compressedTokens} tokens</span>
                    </div>
                    <div className="p-2 rounded bg-[#070A12] border border-violet-500/30 bg-violet-950/20">
                      <span className="text-[10px] text-violet-300 block">Saved</span>
                      <span className="font-bold text-violet-400">{result.tokensSaved} tokens</span>
                    </div>
                  </div>

                  {/* Output Text Container */}
                  <div className="p-4 rounded-xl bg-[#070A12] border border-emerald-500/30 font-sans text-xs text-slate-100 leading-relaxed max-h-80 overflow-y-auto">
                    {result.compressedText}
                  </div>
                </div>
              ) : (
                <div className="p-12 text-center text-slate-500 font-mono text-xs space-y-2">
                  <Sparkles className="w-8 h-8 mx-auto text-violet-500/50" />
                  <p>Click "Run Live Compression Test" to simulate instant post-retrieval optimization.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
