import { CompressionConfig, CompressionRun, CompressionSettings, RetrievedChunk } from '../../types/compression';

export interface CompressionEngine {
  compress(
    query: string,
    chunks: RetrievedChunk[],
    config: CompressionConfig,
    settings: CompressionSettings
  ): Promise<CompressionRun>;
}
