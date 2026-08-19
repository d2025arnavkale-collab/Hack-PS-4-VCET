/**
 * Token Estimator for Token-Diet.
 * Provides fast, deterministic token counts labeled as estimates (~N tokens).
 * Formula is based on character & word statistics commonly found in LLM tokenizers (tiktoken / BPE).
 */

export function estimateTokenCount(text: string): number {
  if (!text || text.trim().length === 0) return 0;
  
  // Clean text
  const trimmed = text.trim();
  
  // Count words, characters, numbers, and special symbols
  const words = trimmed.split(/\s+/).filter(Boolean);
  const charCount = trimmed.length;
  
  // Base rule of thumb: ~4 chars per token in standard English
  // Adjust for code snippets, special characters, and short words
  let tokenEstimate = Math.ceil(charCount / 4.0);
  
  // If word count is high relative to chars, refine using ~1.3 tokens per word
  const wordBasedEstimate = Math.ceil(words.length * 1.3);
  
  // Blend estimates for high precision
  const blended = Math.round(tokenEstimate * 0.6 + wordBasedEstimate * 0.4);
  
  return Math.max(1, blended);
}

export function formatTokenCount(count: number, prefix: string = '~'): string {
  if (count >= 1_000_000) {
    return `${prefix}${(count / 1_000_000).toFixed(2)}M`;
  }
  if (count >= 10_000) {
    return `${prefix}${(count / 1_000).toFixed(1)}k`;
  }
  return `${prefix}${count.toLocaleString()}`;
}
