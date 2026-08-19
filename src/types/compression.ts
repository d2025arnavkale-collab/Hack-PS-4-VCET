export type SentenceStatus = 'keep' | 'remove' | 'optional';

export type RankingStrategy = 'BM25' | 'Semantic Similarity' | 'Cross-Encoder' | 'Hybrid';

export interface Sentence {
  id: string;
  text: string;
  relevanceScore: number;
  status: SentenceStatus;
  reason: string;
  tokenCount: number;
  sourceChunkId: string;
}

export interface CompressionMetrics {
  originalTokens: number;
  compressedTokens: number;
  tokensSaved: number;
  compressionRatio: number; // 0.0 to 1.0 (e.g. 0.703 = 70.3%)
  estimatedLatencyBefore: number; // ms
  estimatedLatencyAfter: number; // ms
  estimatedLatencyReduction: number; // ms
  estimatedCostBefore: number; // USD
  estimatedCostAfter: number; // USD
  estimatedCostSavings: number; // USD
  relevanceScore: number; // 0.0 to 1.0
  informationRetention: number; // 0.0 to 1.0 (e.g. 0.978 = 97.8%)
}

export interface RetrievedChunk {
  id: string;
  documentName: string;
  similarityScore: number;
  tokenCount: number;
  rank: number;
  compressionStatus: string;
  fullText: string;
  sentences: Sentence[];
  metadata?: {
    author?: string;
    lastUpdated?: string;
    section?: string;
    chunkType?: string;
  };
}

export interface CompressionConfig {
  query: string;
  retrievedChunksCount: number;
  compressionTarget: number; // 0-90%
  relevanceThreshold: number; // 0.0 - 1.0
  rankingStrategy: RankingStrategy;
  rankingModel: string;
}

export interface CompressionSettings {
  engineType: 'demo' | 'api';
  defaultTarget: number;
  defaultThreshold: number;
  defaultStrategy: RankingStrategy;
  providerName: string;
  modelName: string;
  costPerMillionInputTokens: number; // e.g. 2.50 USD / 1M tokens
  currency: string;
  baseLatencyMs: number;
  msPerKTokens: number;
  maxChunks: number;
  cachingEnabled: boolean;
  theme: 'light' | 'dark';
  animationsEnabled: boolean;
  defaultDateRange: '24h' | '7d' | '30d';
  apiEndpoint: string;
  apiKeyPlaceholder: string;
}

export interface CompressionRun {
  id: string;
  query: string;
  timestamp: string; // ISO or relative
  rawTimestamp: number;
  config: CompressionConfig;
  metrics: CompressionMetrics;
  originalText: string;
  compressedText: string;
  sentences: Sentence[];
  chunks: RetrievedChunk[];
  status: 'Completed' | 'Processing' | 'Failed';
  rankingMethod: RankingStrategy;
}

export interface BenchmarkResult {
  metric: string;
  traditionalRag: string | number;
  tokenDiet: string | number;
  impact: string;
  isPositive: boolean;
}

export interface PipelineStage {
  id: number;
  name: string;
  description: string;
  status: 'idle' | 'active' | 'completed';
}
