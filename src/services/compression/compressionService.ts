import {
  CompressionConfig,
  CompressionMetrics,
  CompressionRun,
  CompressionSettings,
  RetrievedChunk,
  Sentence
} from '../../types/compression';
import { ApiCompressionEngine } from './apiCompressionEngine';
import { DemoCompressionEngine } from './demoCompressionEngine';
import { calculateCompressionMetrics } from '../metrics';
import { estimateTokenCount } from '../tokenEstimator';

class CompressionService {
  private demoEngine = new DemoCompressionEngine();
  private apiEngine = new ApiCompressionEngine();

  async compressContext(
    query: string,
    chunks: RetrievedChunk[],
    config: CompressionConfig,
    settings: CompressionSettings
  ): Promise<CompressionRun> {
    // Input validation: ensure query and chunks exist
    const safeQuery = (query || '').trim();
    const safeChunks = chunks && chunks.length > 0 ? chunks : [];

    if (safeChunks.length === 0) {
      throw new Error('No retrieved context chunks provided for compression.');
    }

    const engine = settings.engineType === 'api' ? this.apiEngine : this.demoEngine;
    return await engine.compress(safeQuery, safeChunks, config, settings);
  }

  /**
   * Helper to convert raw user context text into chunk objects if custom text is provided in UI.
   */
  createChunkFromRawText(rawText: string, docName: string = 'user_context.md'): RetrievedChunk[] {
    if (!rawText || rawText.trim().length === 0) return [];

    // Split large text blocks into chunks by double newline if multi-paragraph
    const paragraphs = rawText.split(/\n\s*\n/).filter(p => p.trim().length > 0);

    if (paragraphs.length <= 1) {
      return [{
        id: 'chunk_user_01',
        documentName: docName,
        similarityScore: 0.88,
        tokenCount: estimateTokenCount(rawText),
        rank: 1,
        compressionStatus: 'Pending',
        fullText: rawText.trim(),
        sentences: [],
      }];
    }

    return paragraphs.map((para, idx) => ({
      id: `chunk_user_0${idx + 1}`,
      documentName: docName,
      similarityScore: Math.max(0.65, Number((0.92 - idx * 0.05).toFixed(2))),
      tokenCount: estimateTokenCount(para),
      rank: idx + 1,
      compressionStatus: 'Pending',
      fullText: para.trim(),
      sentences: [],
    }));
  }

  /**
   * Recalculates all metrics dynamically when the user manually toggles sentence status.
   */
  recalculateMetrics(
    sentences: Sentence[],
    originalTokens: number,
    settings: CompressionSettings
  ): { metrics: CompressionMetrics; compressedText: string } {
    const keptSentences = sentences.filter(s => s.status === 'keep');
    const compressedText = keptSentences.map(s => s.text).join(' ');
    const originalText = sentences.map(s => s.text).join(' ');

    const metrics = calculateCompressionMetrics(
      originalText.length > 0 ? originalText : ' '.repeat(originalTokens * 4),
      compressedText,
      sentences,
      settings
    );

    return { metrics, compressedText };
  }
}

export const compressionService = new CompressionService();
