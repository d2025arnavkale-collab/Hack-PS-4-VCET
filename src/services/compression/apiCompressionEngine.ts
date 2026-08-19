import { CompressionConfig, CompressionRun, CompressionSettings, RetrievedChunk } from '../../types/compression';
import { CompressionEngine } from './compressionEngine';
import { DemoCompressionEngine } from './demoCompressionEngine';

export class ApiCompressionEngine implements CompressionEngine {
  private fallbackEngine = new DemoCompressionEngine();

  async compress(
    query: string,
    chunks: RetrievedChunk[],
    config: CompressionConfig,
    settings: CompressionSettings
  ): Promise<CompressionRun> {
    if (!settings.apiEndpoint || settings.apiEndpoint.includes('localhost') || settings.apiEndpoint.includes('example.com')) {
      console.info('Token-Diet API endpoint not configured or offline. Falling back to DemoCompressionEngine.');
      const result = await this.fallbackEngine.compress(query, chunks, config, settings);
      return {
        ...result,
        id: `api_fallback_${result.id}`,
      };
    }

    try {
      const response = await fetch(settings.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${settings.apiKeyPlaceholder || ''}`
        },
        body: JSON.stringify({
          query,
          chunks,
          config,
        })
      });

      if (!response.ok) {
        throw new Error(`API compression failed with status ${response.status}`);
      }

      return await response.json();
    } catch (err) {
      console.warn('Backend API request error, using fallback local demo engine:', err);
      return this.fallbackEngine.compress(query, chunks, config, settings);
    }
  }
}
