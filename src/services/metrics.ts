import { CompressionMetrics, CompressionSettings, Sentence } from '../types/compression';
import { estimateTokenCount } from './tokenEstimator';

/**
 * Centralized Metrics Calculation Service for Token-Diet.
 * Dynamically computes token savings, compression ratio, estimated latency,
 * cost savings, and information retention while strictly enforcing metric invariants.
 */
export function calculateCompressionMetrics(
  originalText: string,
  compressedText: string,
  sentences: Sentence[],
  settings: CompressionSettings
): CompressionMetrics {
  const originalTokens = estimateTokenCount(originalText);
  const compressedTokens = Math.min(originalTokens, estimateTokenCount(compressedText));
  
  // Invariant 1: tokensSaved >= 0
  const tokensSaved = Math.max(0, originalTokens - compressedTokens);
  
  // Invariant 2: 0 <= compressionRatio <= 1
  const rawRatio = originalTokens > 0 ? tokensSaved / originalTokens : 0;
  const compressionRatio = Math.min(1.0, Math.max(0.0, Number(rawRatio.toFixed(3))));

  // Latency Model: Base overhead + ms per K input tokens
  const baseMs = settings.baseLatencyMs || 950;
  const msPerK = settings.msPerKTokens || 180;
  const estLatencyBefore = Math.round(baseMs + (originalTokens / 1000) * msPerK);
  const estLatencyAfter = Math.round(baseMs + (compressedTokens / 1000) * msPerK);
  const estLatencyReduction = Math.max(0, estLatencyBefore - estLatencyAfter);

  // Cost Model: Price per million input tokens
  const costPerToken = (settings.costPerMillionInputTokens || 2.50) / 1_000_000;
  const estCostBefore = Number((originalTokens * costPerToken).toFixed(5));
  const estCostAfter = Number((compressedTokens * costPerToken).toFixed(5));
  const estCostSavings = Math.max(0, Number((estCostBefore - estCostAfter).toFixed(5)));

  // Kept vs Total Sentences scoring breakdown
  const keptSentences = sentences.filter(s => s.status === 'keep');
  const totalSentenceScoreSum = sentences.reduce((sum, s) => sum + s.relevanceScore, 0);
  const keptSentenceScoreSum = keptSentences.reduce((sum, s) => sum + s.relevanceScore, 0);

  // Information Retention: ratio of retained score sum vs total score sum
  let rawRetention = 1.0;
  if (sentences.length > 0 && totalSentenceScoreSum > 0) {
    rawRetention = (keptSentenceScoreSum / totalSentenceScoreSum);
    // Give slight density multiplier if retained sentences are highest quality
    if (keptSentences.length > 0) {
      const avgKept = keptSentenceScoreSum / keptSentences.length;
      if (avgKept >= 0.70) rawRetention *= 1.08;
    }
  }
  const informationRetention = Math.min(0.995, Math.max(0.0, Number(rawRetention.toFixed(3))));

  // Average relevance score of kept content
  const avgRelevance = keptSentences.length > 0
    ? keptSentenceScoreSum / keptSentences.length
    : sentences.length > 0 ? (totalSentenceScoreSum / sentences.length) : 0;

  return {
    originalTokens,
    compressedTokens,
    tokensSaved,
    compressionRatio,
    estimatedLatencyBefore: estLatencyBefore,
    estimatedLatencyAfter: estLatencyAfter,
    estimatedLatencyReduction: estLatencyReduction,
    estimatedCostBefore: estCostBefore,
    estimatedCostAfter: estCostAfter,
    estimatedCostSavings: estCostSavings,
    relevanceScore: Number(avgRelevance.toFixed(2)),
    informationRetention,
  };
}
