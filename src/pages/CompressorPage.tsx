import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PipelineAnimation } from '../components/compressor/PipelineAnimation';
import { SentenceInspector } from '../components/compressor/SentenceInspector';
import { BeforeAfterView } from '../components/compressor/BeforeAfterView';
import { RankingStrategy } from '../types/compression';
import { MOCK_CHUNKS, PRIMARY_DEMO_QUERY } from '../services/mockData';
import { compressionService } from '../services/compression/compressionService';
import { formatTokenCount } from '../services/tokenEstimator';
import { AlertCircle, Check, Copy, Cpu, FileText, Play, RotateCcw, Sliders, Sparkles, Zap } from 'lucide-react';

export const CompressorPage: React.FC = () => {
  const {
    config,
    setConfig,
    activeRun,
    executeCompression,
    isProcessing,
    pipelineStage,
    loadDemoData,
  } = useApp();

  const [inputQuery, setInputQuery] = useState(config.query || PRIMARY_DEMO_QUERY);
  const [contextInputText, setContextInputText] = useState(
    MOCK_CHUNKS.map(c => c.fullText).join('\n\n')
  );

  const [validationError, setValidationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleRunCompress = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const query = inputQuery.trim();
    const rawContext = contextInputText.trim();

    // Input Validation Guard
    if (!query) {
      setValidationError('Please provide a valid user query to direct semantic sentence filtering.');
      return;
    }

    if (!rawContext) {
      setValidationError('Retrieved context cannot be empty. Paste retrieved text or click "Load Primary Demo".');
      return;
    }

    if (rawContext.length < 15) {
      setValidationError('Retrieved context is too short to compress. Please provide at least 2 full sentences.');
      return;
    }

    const updatedConfig = { ...config, query };
    setConfig(updatedConfig);

    // Convert raw text to chunk objects if user edited the context
    const customChunks = compressionService.createChunkFromRawText(rawContext);

    try {
      await executeCompression(query, customChunks, updatedConfig);
    } catch (err: any) {
      setValidationError(err.message || 'Compression pipeline failed to process context.');
    }
  };

  const handleCopyPrompt = () => {
    if (!activeRun?.compressedText) return;
    navigator.clipboard.writeText(activeRun.compressedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const runMetrics = activeRun?.metrics || {
    originalTokens: 4820,
    compressedTokens: 1430,
    tokensSaved: 3390,
    compressionRatio: 0.703,
    estimatedLatencyReduction: 430,
    estimatedCostSavings: 0.00847,
    informationRetention: 0.978,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1F2937] pb-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Smart Context Compressor</h1>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Remove low-value context before it reaches your LLM.
          </p>
        </div>

        <button
          onClick={() => {
            setInputQuery(PRIMARY_DEMO_QUERY);
            setContextInputText(MOCK_CHUNKS.map(c => c.fullText).join('\n\n'));
            loadDemoData();
          }}
          disabled={isProcessing}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0D111C] border border-violet-500/30 hover:border-violet-500 text-violet-300 font-mono text-xs font-semibold shadow-sm transition-all self-start sm:self-auto"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
          <span>Load Primary Demo</span>
        </button>
      </div>

      {/* Validation Error Banner */}
      {validationError && (
        <div className="p-4 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs font-mono flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Controls & Input Configuration */}
        <div className="lg:col-span-5 space-y-5">
          <form onSubmit={handleRunCompress} className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] space-y-4">
            <div className="flex items-center justify-between border-b border-[#1F2937] pb-3">
              <span className="text-xs font-bold text-white uppercase font-mono tracking-wider flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-violet-400" />
                <span>Compression Pipeline Setup</span>
              </span>
              <span className="text-[10px] font-mono bg-violet-950 text-violet-300 border border-violet-800 px-2 py-0.5 rounded">
                Simulated Engine
              </span>
            </div>

            {/* Query Input */}
            <div className="space-y-1.5 font-mono text-xs">
              <label className="text-slate-300 font-semibold block">User Query Focus</label>
              <textarea
                value={inputQuery}
                onChange={e => setInputQuery(e.target.value)}
                rows={2}
                className="w-full p-3 rounded-lg bg-[#070A12] border border-[#1F2937] text-slate-100 focus:outline-none focus:border-violet-500 text-xs font-sans"
                placeholder="Enter user query..."
                required
              />
            </div>

            {/* Context Textarea */}
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-slate-300">
                <label className="font-semibold flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5 text-violet-400" />
                  <span>Retrieved Context Text</span>
                </label>
                <span className="text-slate-500 text-[10px]">~{contextInputText.length} chars</span>
              </div>
              <textarea
                value={contextInputText}
                onChange={e => setContextInputText(e.target.value)}
                rows={6}
                className="w-full p-3 rounded-lg bg-[#070A12] border border-[#1F2937] text-slate-200 focus:outline-none focus:border-violet-500 text-xs font-sans scrollbar-thin"
                placeholder="Paste retrieved text documents or context chunks..."
                required
              />
            </div>

            {/* Strategy Select */}
            <div className="space-y-1.5 font-mono text-xs">
              <label className="text-slate-300 font-semibold block">Ranking Strategy (Simulated)</label>
              <select
                value={config.rankingStrategy}
                onChange={e => setConfig(prev => ({ ...prev, rankingStrategy: e.target.value as RankingStrategy }))}
                className="w-full px-3 py-2 rounded-lg bg-[#070A12] border border-[#1F2937] text-slate-200 focus:outline-none focus:border-violet-500"
              >
                <option value="Cross-Encoder">Cross-Encoder (Simulated High Precision)</option>
                <option value="Semantic Similarity">Semantic Similarity (Dense Embedding)</option>
                <option value="BM25">BM25 (Keyword Term Frequency)</option>
                <option value="Hybrid">Hybrid (BM25 + Dense Fusion)</option>
              </select>
            </div>

            {/* Compression Target Slider */}
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-slate-300">
                <label className="font-semibold">Compression Target %</label>
                <span className="font-bold text-violet-400">{config.compressionTarget}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="90"
                step="5"
                value={config.compressionTarget}
                onChange={e => setConfig(prev => ({ ...prev, compressionTarget: Number(e.target.value) }))}
                className="w-full accent-violet-500 bg-[#070A12] rounded cursor-pointer"
              />
            </div>

            {/* Relevance Threshold Slider */}
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-slate-300">
                <label className="font-semibold">Minimum Relevance Score</label>
                <span className="font-bold text-cyan-400">{config.relevanceThreshold.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.25"
                max="0.85"
                step="0.02"
                value={config.relevanceThreshold}
                onChange={e => setConfig(prev => ({ ...prev, relevanceThreshold: Number(e.target.value) }))}
                className="w-full accent-cyan-500 bg-[#070A12] rounded cursor-pointer"
              />
            </div>

            {/* Compress Context Button */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-mono font-bold text-xs shadow-lg shadow-violet-950/50 flex items-center justify-center gap-2 transition-all active:scale-98 disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <RotateCcw className="w-4 h-4 animate-spin text-cyan-300" />
                  <span>Executing Pipeline (Stage {pipelineStage}/7)...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 text-cyan-300 fill-cyan-300" />
                  <span>Compress Context</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: Results & Sentence Inspection */}
        <div className="lg:col-span-7 space-y-5">
          {/* Dynamic Metrics Ribbon */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
            <div className="p-3 rounded-xl bg-[#111827] border border-[#1F2937]">
              <span className="text-[10px] text-slate-400 uppercase block">Original Tokens</span>
              <span className="text-base font-bold text-slate-200">
                {formatTokenCount(runMetrics.originalTokens, '~')}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#111827] border border-[#1F2937]">
              <span className="text-[10px] text-slate-400 uppercase block">Compressed Tokens</span>
              <span className="text-base font-bold text-emerald-400">
                {formatTokenCount(runMetrics.compressedTokens, '~')}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#111827] border border-violet-500/30 bg-violet-950/10">
              <span className="text-[10px] text-violet-300 uppercase block">Compression %</span>
              <span className="text-base font-extrabold text-violet-400">
                {(runMetrics.compressionRatio * 100).toFixed(1)}%
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#111827] border border-[#1F2937]">
              <span className="text-[10px] text-slate-400 uppercase block">Info Retention</span>
              <span className="text-base font-bold text-cyan-400">
                {(runMetrics.informationRetention * 100).toFixed(1)}%
              </span>
            </div>
          </div>

          {/* Pipeline Stage Animation View */}
          {(isProcessing || pipelineStage > 0) && (
            <PipelineAnimation currentStage={pipelineStage} isProcessing={isProcessing} />
          )}

          {/* Copy Prompt Header Action */}
          {activeRun && (
            <div className="flex justify-end">
              <button
                onClick={handleCopyPrompt}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111827] border border-[#1F2937] hover:border-violet-500/50 text-slate-300 text-xs font-mono transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied Payload!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-violet-400" />
                    <span>Copy Compressed Context Prompt</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Sentence Inspector Component */}
          {activeRun && <SentenceInspector sentences={activeRun.sentences} />}
        </div>
      </div>
    </div>
  );
};
