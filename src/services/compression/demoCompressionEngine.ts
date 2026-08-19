import {
  CompressionConfig,
  CompressionMetrics,
  CompressionRun,
  CompressionSettings,
  RankingStrategy,
  RetrievedChunk,
  Sentence,
  SentenceStatus
} from '../../types/compression';
import { CompressionEngine } from './compressionEngine';
import { estimateTokenCount } from '../tokenEstimator';
import { calculateCompressionMetrics } from '../metrics';

export class DemoCompressionEngine implements CompressionEngine {
  async compress(
    query: string,
    chunks: RetrievedChunk[],
    config: CompressionConfig,
    settings: CompressionSettings
  ): Promise<CompressionRun> {
    const queryLower = (query || '').toLowerCase().trim();
    const queryTerms = queryLower
      .split(/\W+/)
      .filter(t => t.length > 2 && !['what', 'how', 'why', 'the', 'are', 'and', 'for', 'with', 'that', 'this'].includes(t));

    const allSentences: Sentence[] = [];
    const seenSentenceSignatures = new Set<string>();
    let globalIndex = 0;

    // Process all chunks and split into sentences
    for (const chunk of chunks) {
      const textSentences = this.splitIntoSentences(chunk.fullText);

      for (const rawText of textSentences) {
        globalIndex++;
        const text = rawText.trim();
        const sentenceId = `sent_${chunk.id}_${globalIndex}`;
        const sentLower = text.toLowerCase();
        const sentenceTokens = estimateTokenCount(text);

        // 1. Calculate sentence score based on strategy and features
        const score = this.calculateSentenceScore(
          text,
          queryTerms,
          config.rankingStrategy,
          chunk.similarityScore || 0.85,
          globalIndex
        );

        // 2. Redundancy / Repeated Concepts Detection
        const normalizedSig = sentLower.replace(/[^a-z0-9]/g, '').substring(0, 45);
        const isRedundant = normalizedSig.length > 12 && seenSentenceSignatures.has(normalizedSig);
        if (!isRedundant && normalizedSig.length > 12) {
          seenSentenceSignatures.add(normalizedSig);
        }

        // 3. Initial Status Assignment
        let status: SentenceStatus;
        let reason = '';

        if (isRedundant) {
          status = 'remove';
          reason = `REMOVE — Redundant content already expressed in earlier context.`;
        } else if (score >= config.relevanceThreshold) {
          status = 'keep';
          reason = `KEEP — High relevance score (${(score * 100).toFixed(0)}%) with dense query-specific technical context [${config.rankingStrategy}].`;
        } else if (score >= Math.max(0.20, config.relevanceThreshold - 0.18)) {
          status = 'optional';
          reason = `OPTIONAL — Moderate score (${(score * 100).toFixed(0)}%), contains secondary background detail.`;
        } else {
          status = 'remove';
          reason = `REMOVE — Low semantic relevance score (${(score * 100).toFixed(0)}%) to active query context.`;
        }

        allSentences.push({
          id: sentenceId,
          text,
          relevanceScore: Number(score.toFixed(2)),
          status,
          reason,
          tokenCount: sentenceTokens,
          sourceChunkId: chunk.id,
        });
      }
    }

    // 4. Enforce Compression Target constraint if specified
    const processedSentences = this.applyTargetConstraint(
      allSentences,
      config.compressionTarget,
      config.relevanceThreshold
    );

    // 5. Build original and compressed texts
    const originalText = chunks.map(c => c.fullText).join('\n\n');
    const keptSentences = processedSentences.filter(s => s.status === 'keep');
    
    // If all sentences were removed due to high threshold, fallback to top 1 highest scoring sentence so context isn't 0
    let finalKept = keptSentences;
    if (finalKept.length === 0 && processedSentences.length > 0) {
      const topSentence = [...processedSentences].sort((a, b) => b.relevanceScore - a.relevanceScore)[0];
      topSentence.status = 'keep';
      topSentence.reason = 'KEEP — Mandatory fallback retainment of top scoring sentence.';
      finalKept = [topSentence];
    }

    const compressedText = finalKept.map(s => s.text).join(' ');

    // 6. Calculate Dynamic Metrics safely
    const metrics = calculateCompressionMetrics(
      originalText,
      compressedText,
      processedSentences,
      settings
    );

    const runId = `run_${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

    return {
      id: runId,
      query: query || 'Default Query Context',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      rawTimestamp: Date.now(),
      config,
      metrics,
      originalText,
      compressedText,
      sentences: processedSentences,
      chunks,
      status: 'Completed',
      rankingMethod: config.rankingStrategy,
    };
  }

  private splitIntoSentences(text: string): string[] {
    if (!text || text.trim().length === 0) return [];
    return text
      .split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
      .map(s => s.trim())
      .filter(s => s.length > 5);
  }

  private calculateSentenceScore(
    sentence: string,
    queryTerms: string[],
    strategy: RankingStrategy,
    chunkSimilarity: number,
    sentencePosition: number
  ): number {
    const sentLower = sentence.toLowerCase();

    // Feature 1: Query Term Overlap & Exact Matches
    let queryMatchCount = 0;
    queryTerms.forEach(term => {
      if (sentLower.includes(term)) queryMatchCount++;
    });
    const termOverlapRatio = queryTerms.length > 0 ? queryMatchCount / queryTerms.length : 0.4;

    // Feature 2: Technical Domain Keywords
    const techKeywords = [
      'latency', 'vector', 'rag', 'embedding', 'retrieval', 'llm', 'cross-encoder',
      'attention', 'token', 'cache', 'bm25', 'rerank', 'hnsw', 'postgres', 'index',
      'bottleneck', 'overhead', 'kv', 'ttft', 'gpu', 'throughput', 'memory', 'context'
    ];
    let techMatchCount = 0;
    techKeywords.forEach(kw => {
      if (sentLower.includes(kw)) techMatchCount++;
    });
    const techDensityScore = Math.min(0.35, techMatchCount * 0.09);

    // Feature 3: Technical Information Density (numbers, metrics, specs)
    const hasNumbers = /\d+(ms|sec|%|k|m|gb|mb|tokens)?/i.test(sentence);
    const densityBoost = hasNumbers ? 0.08 : 0.0;

    // Feature 4: Sentence Length Penalty
    let lengthPenalty = 0.0;
    if (sentence.length < 20) lengthPenalty = 0.15;
    if (sentence.length > 280) lengthPenalty = 0.10;

    // Feature 5: Filler / Preamble Penalty
    const fillerPhrases = [
      'it is worth noting', 'in conclusion', 'as mentioned earlier',
      'for the sake of completeness', 'it should be emphasized',
      'many systems have', 'in recent years', 'furthermore', 'nevertheless',
      'it is generally recognized', 'overall system documentation'
    ];
    let fillerPenalty = 0.0;
    fillerPhrases.forEach(fp => {
      if (sentLower.includes(fp)) fillerPenalty += 0.22;
    });

    // Strategy-driven weighting (Simulated Strategy Behaviors)
    let score = 0;
    if (strategy === 'BM25') {
      // BM25 prioritizes exact term frequency & keyword overlap
      score = (termOverlapRatio * 0.60) + (techDensityScore * 0.20) + (chunkSimilarity * 0.20) + densityBoost - fillerPenalty - lengthPenalty;
    } else if (strategy === 'Semantic Similarity') {
      // Semantic similarity prioritizes conceptual similarity and chunk score
      score = (chunkSimilarity * 0.45) + (termOverlapRatio * 0.25) + (techDensityScore * 0.30) + densityBoost - fillerPenalty - lengthPenalty;
    } else if (strategy === 'Cross-Encoder') {
      // Cross encoder combines deep term interaction, technical density, and query overlap
      score = (termOverlapRatio * 0.38) + (chunkSimilarity * 0.35) + (techDensityScore * 0.35) + densityBoost - fillerPenalty - lengthPenalty;
    } else {
      // Hybrid strategy (Fusion)
      score = (termOverlapRatio * 0.35) + (chunkSimilarity * 0.35) + (techDensityScore * 0.30) + densityBoost - fillerPenalty - lengthPenalty;
    }

    // Lead position boost for introductory sentences of retrieved chunks
    if (sentencePosition <= 2) score += 0.04;

    // Return score bounded between 0.10 and 0.98
    return Math.max(0.10, Math.min(0.98, Number(score.toFixed(2))));
  }

  private applyTargetConstraint(
    sentences: Sentence[],
    targetPct: number,
    threshold: number
  ): Sentence[] {
    if (sentences.length === 0) return sentences;

    const desiredKeepRatio = Math.max(0.1, 1 - (targetPct / 100));
    const targetKeepCount = Math.max(1, Math.round(sentences.length * desiredKeepRatio));

    // Sort by relevance score descending
    const sorted = [...sentences].sort((a, b) => b.relevanceScore - a.relevanceScore);
    const cutoffScore = sorted[Math.min(sorted.length - 1, targetKeepCount - 1)].relevanceScore;

    return sentences.map(s => {
      if (s.status === 'remove' && s.reason.includes('Redundant')) {
        return s;
      }

      if (s.relevanceScore >= cutoffScore && s.relevanceScore >= Math.max(0.20, threshold - 0.18)) {
        return {
          ...s,
          status: 'keep' as SentenceStatus,
          reason: `KEEP — Top density score (${(s.relevanceScore * 100).toFixed(0)}%) for target ${(100 - targetPct).toFixed(0)}% context retention.`
        };
      } else {
        return {
          ...s,
          status: 'remove' as SentenceStatus,
          reason: s.status === 'remove' ? s.reason : `REMOVE — Exceeded context target (${targetPct}% reduction target).`
        };
      }
    });
  }
}
