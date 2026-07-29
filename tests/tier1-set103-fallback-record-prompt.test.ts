/**
 * SET 103 — minimal fallback persist record preserves the raw prompt.
 */
import { describe, expect, it } from 'vitest';
import { buildMinimalFallbackRecord } from '../src/tier1/persistSafe';

describe('SET 103 — fallback record preserves prompt', () => {
  it('includes the raw prompt alongside promptHash', () => {
    const rec = buildMinimalFallbackRecord({
      id: 'x',
      prompt: 'feature: foo\nbar',
      promptHash: 'abc',
    });
    expect(rec.prompt).toBe('feature: foo\nbar');
    expect(rec.promptHash).toBe('abc');
  });
});
