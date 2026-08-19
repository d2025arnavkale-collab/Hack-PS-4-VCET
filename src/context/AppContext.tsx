import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  CompressionConfig,
  CompressionRun,
  CompressionSettings,
  RetrievedChunk,
  SentenceStatus
} from '../types/compression';
import { DEFAULT_CONFIG, DEFAULT_SETTINGS, MOCK_CHUNKS, MOCK_RUNS_HISTORY, PRIMARY_DEMO_QUERY } from '../services/mockData';
import { compressionService } from '../services/compression/compressionService';
import { DemoCompressionEngine } from '../services/compression/demoCompressionEngine';

// ─── Toast System ──────────────────────────────────────────────────────────────
export type ToastVariant = 'success' | 'error' | 'info';

export interface Toast {
  id: string;
  message: string;
  description?: string;
  variant: ToastVariant;
  duration?: number;
}

interface AppContextType {
  settings: CompressionSettings;
  config: CompressionConfig;
  activeRun: CompressionRun | null;
  runsHistory: CompressionRun[];
  isProcessing: boolean;
  pipelineStage: number;
  selectedChunk: RetrievedChunk | null;
  selectedRunDetail: CompressionRun | null;
  isAuthModalOpen: boolean;
  user: { name: string; email: string; avatar: string } | null;
  toasts: Toast[];

  // Actions
  setConfig: React.Dispatch<React.SetStateAction<CompressionConfig>>;
  setSelectedChunk: React.Dispatch<React.SetStateAction<RetrievedChunk | null>>;
  setSelectedRunDetail: React.Dispatch<React.SetStateAction<CompressionRun | null>>;
  setIsAuthModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setUser: React.Dispatch<React.SetStateAction<{ name: string; email: string; avatar: string } | null>>;

  updateSettings: (newSettings: Partial<CompressionSettings>) => void;
  loadDemoData: () => Promise<void>;
  executeCompression: (customQuery?: string, customChunks?: RetrievedChunk[], customConfig?: CompressionConfig) => Promise<CompressionRun>;
  handleSentenceToggle: (sentenceId: string, newStatus: SentenceStatus) => void;
  deleteRun: (runId: string) => void;
  clearHistory: () => void;

  // Toast helpers
  addToast: (message: string, variant?: ToastVariant, description?: string, duration?: number) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Helper: get initial settings and clear bad theme values
function getInitialSettings(): CompressionSettings {
  try {
    const saved = localStorage.getItem('tokendiet_settings');
    if (saved) {
      const parsed = JSON.parse(saved) as CompressionSettings;
      // Migrate theme: 'dim' → 'light'
      if ((parsed.theme as string) === 'dim') parsed.theme = 'light';
      return parsed;
    }
  } catch {
    // ignore
  }
  return DEFAULT_SETTINGS;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<CompressionSettings>(getInitialSettings);
  const [config, setConfig] = useState<CompressionConfig>(DEFAULT_CONFIG);
  const [runsHistory, setRunsHistory] = useState<CompressionRun[]>(() => {
    try {
      const saved = localStorage.getItem('tokendiet_runs');
      return saved ? JSON.parse(saved) : MOCK_RUNS_HISTORY;
    } catch { return MOCK_RUNS_HISTORY; }
  });

  const [activeRun, setActiveRun] = useState<CompressionRun | null>(runsHistory[0] || null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [pipelineStage, setPipelineStage] = useState<number>(0);
  const [selectedChunk, setSelectedChunk] = useState<RetrievedChunk | null>(null);
  const [selectedRunDetail, setSelectedRunDetail] = useState<CompressionRun | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [user, setUser] = useState<{ name: string; email: string; avatar: string } | null>({
    name: 'Alex Vance',
    email: 'alex.vance@ai-ops.dev',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  });
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastCounter = useRef(0);

  // ─── Theme Management ─────────────────────────────────────────────────────────
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  // ─── Persistence ──────────────────────────────────────────────────────────────
  useEffect(() => {
    localStorage.setItem('tokendiet_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('tokendiet_runs', JSON.stringify(runsHistory));
  }, [runsHistory]);

  // Execute initial demo compression if activeRun sentences are empty
  useEffect(() => {
    if (activeRun && activeRun.sentences.length === 0) {
      const demoEngine = new DemoCompressionEngine();
      demoEngine.compress(activeRun.query, MOCK_CHUNKS, activeRun.config, settings).then(run => {
        setActiveRun(run);
      });
    }
  }, []);

  // ─── Toast System ─────────────────────────────────────────────────────────────
  const addToast = useCallback((
    message: string,
    variant: ToastVariant = 'info',
    description?: string,
    duration: number = 3500
  ) => {
    const id = `toast_${++toastCounter.current}`;
    setToasts(prev => [...prev, { id, message, description, variant, duration }]);
    setTimeout(() => removeToast(id), duration + 500);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // ─── Settings ─────────────────────────────────────────────────────────────────
  const updateSettings = (newSettings: Partial<CompressionSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  // ─── Compression ──────────────────────────────────────────────────────────────
  const executeCompression = async (
    customQuery?: string,
    customChunks?: RetrievedChunk[],
    customConfig?: CompressionConfig
  ): Promise<CompressionRun> => {
    const activeConfig = customConfig || config;
    const query = customQuery || activeConfig.query || PRIMARY_DEMO_QUERY;
    const chunks = customChunks || MOCK_CHUNKS;

    setIsProcessing(true);
    setPipelineStage(1);

    // Animate 7 stages cleanly over ~1.8 seconds
    for (let stage = 1; stage <= 7; stage++) {
      setPipelineStage(stage);
      await new Promise(res => setTimeout(res, 220));
    }

    const runResult = await compressionService.compressContext(
      query,
      chunks,
      activeConfig,
      settings
    );

    setActiveRun(runResult);
    setRunsHistory(prev => [runResult, ...prev]);
    setIsProcessing(false);
    setPipelineStage(0);

    return runResult;
  };

  const loadDemoData = async () => {
    const demoConfig: CompressionConfig = {
      ...DEFAULT_CONFIG,
      query: PRIMARY_DEMO_QUERY,
      compressionTarget: 70,
      relevanceThreshold: 0.62,
      rankingStrategy: 'Cross-Encoder',
    };
    setConfig(demoConfig);
    await executeCompression(PRIMARY_DEMO_QUERY, MOCK_CHUNKS, demoConfig);
  };

  const handleSentenceToggle = (sentenceId: string, newStatus: SentenceStatus) => {
    if (!activeRun) return;

    const updatedSentences = activeRun.sentences.map(s => {
      if (s.id === sentenceId) {
        let reason = s.reason;
        if (newStatus === 'keep') {
          reason = 'KEEP — Manually retained by engineer override.';
        } else if (newStatus === 'remove') {
          reason = 'REMOVE — Manually discarded by engineer override.';
        } else {
          reason = 'OPTIONAL — Marked as optional secondary background.';
        }
        return { ...s, status: newStatus, reason };
      }
      return s;
    });

    const { metrics, compressedText } = compressionService.recalculateMetrics(
      updatedSentences,
      activeRun.metrics.originalTokens,
      settings
    );

    const updatedRun: CompressionRun = {
      ...activeRun,
      sentences: updatedSentences,
      compressedText,
      metrics,
    };

    setActiveRun(updatedRun);
    setRunsHistory(prev => prev.map(r => (r.id === updatedRun.id ? updatedRun : r)));
  };

  const deleteRun = (runId: string) => {
    setRunsHistory(prev => prev.filter(r => r.id !== runId));
    if (activeRun?.id === runId) {
      setActiveRun(runsHistory.find(r => r.id !== runId) || null);
    }
  };

  const clearHistory = () => {
    setRunsHistory([]);
    setActiveRun(null);
  };

  return (
    <AppContext.Provider
      value={{
        settings,
        config,
        activeRun,
        runsHistory,
        isProcessing,
        pipelineStage,
        selectedChunk,
        selectedRunDetail,
        isAuthModalOpen,
        user,
        toasts,
        setConfig,
        setSelectedChunk,
        setSelectedRunDetail,
        setIsAuthModalOpen,
        setUser,
        updateSettings,
        loadDemoData,
        executeCompression,
        handleSentenceToggle,
        deleteRun,
        clearHistory,
        addToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within an AppProvider');
  return ctx;
};
