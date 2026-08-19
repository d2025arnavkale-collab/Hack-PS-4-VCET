import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RankingStrategy } from '../types/compression';
import { Check, Cpu, CreditCard, Key, Layers, Save, ShieldCheck, Sliders, Monitor } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings } = useApp();

  const [formState, setFormState] = useState(settings);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(formState);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      <div className="flex items-center justify-between border-b border-[#1F2937] pb-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">System Settings</h1>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Configure Token-Diet engine defaults, cost models, latency parameters, and API integration.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-mono text-xs font-bold shadow-md transition-all active:scale-95"
        >
          {saved ? (
            <>
              <Check className="w-4 h-4 text-emerald-300" />
              <span>Saved!</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save Configuration</span>
            </>
          )}
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6 font-mono text-xs">
        {/* Section 1: Compression Engine */}
        <div className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sliders className="w-4 h-4 text-violet-400" />
            <span>Compression Engine Defaults</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-slate-400 block text-[11px] mb-1">Default Strategy</label>
              <select
                value={formState.defaultStrategy}
                onChange={e => setFormState({ ...formState, defaultStrategy: e.target.value as RankingStrategy })}
                className="w-full px-3 py-2 rounded-lg bg-[#070A12] border border-[#1F2937] text-slate-200"
              >
                <option value="Cross-Encoder">Cross-Encoder</option>
                <option value="Semantic Similarity">Semantic Similarity</option>
                <option value="BM25">BM25</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 block text-[11px] mb-1">Default Target %</label>
              <input
                type="number"
                value={formState.defaultTarget}
                onChange={e => setFormState({ ...formState, defaultTarget: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg bg-[#070A12] border border-[#1F2937] text-slate-200"
              />
            </div>

            <div>
              <label className="text-slate-400 block text-[11px] mb-1">Default Threshold</label>
              <input
                type="number"
                step="0.02"
                value={formState.defaultThreshold}
                onChange={e => setFormState({ ...formState, defaultThreshold: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg bg-[#070A12] border border-[#1F2937] text-slate-200"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Cost & Latency Parameters */}
        <div className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-emerald-400" />
            <span>Cost & Latency Modeling</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-400 block text-[11px] mb-1">Input Price / 1M Tokens ($)</label>
              <input
                type="number"
                step="0.10"
                value={formState.costPerMillionInputTokens}
                onChange={e => setFormState({ ...formState, costPerMillionInputTokens: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg bg-[#070A12] border border-[#1F2937] text-slate-200"
              />
            </div>

            <div>
              <label className="text-slate-400 block text-[11px] mb-1">Base Overhead (ms)</label>
              <input
                type="number"
                value={formState.baseLatencyMs}
                onChange={e => setFormState({ ...formState, baseLatencyMs: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg bg-[#070A12] border border-[#1F2937] text-slate-200"
              />
            </div>
          </div>
        </div>

        {/* Section 3: API Credentials & Mode */}
        <div className="p-5 rounded-xl bg-[#111827] border border-[#1F2937] space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Key className="w-4 h-4 text-cyan-400" />
            <span>API & Remote Engine Mode</span>
          </h3>

          <div className="space-y-3">
            <div>
              <label className="text-slate-400 block text-[11px] mb-1">Engine Execution Mode</label>
              <div className="flex items-center gap-4 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="engineType"
                    checked={formState.engineType === 'demo'}
                    onChange={() => setFormState({ ...formState, engineType: 'demo' })}
                    className="accent-violet-500"
                  />
                  <span className="text-slate-200">Demo Engine (Local Deterministic)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="engineType"
                    checked={formState.engineType === 'api'}
                    onChange={() => setFormState({ ...formState, engineType: 'api' })}
                    className="accent-cyan-500"
                  />
                  <span className="text-slate-200">Live API Endpoint</span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="text-slate-400 block text-[11px] mb-1">API Endpoint URL</label>
                <input
                  type="text"
                  value={formState.apiEndpoint}
                  onChange={e => setFormState({ ...formState, apiEndpoint: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#070A12] border border-[#1F2937] text-slate-200"
                />
              </div>

              <div>
                <label className="text-slate-400 block text-[11px] mb-1">API Secret Key Placeholder</label>
                <input
                  type="password"
                  value={formState.apiKeyPlaceholder}
                  onChange={e => setFormState({ ...formState, apiKeyPlaceholder: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#070A12] border border-[#1F2937] text-slate-200"
                />
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
