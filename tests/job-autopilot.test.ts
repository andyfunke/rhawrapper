import { describe, expect, it } from 'vitest';
import { resolveJobAutopilot } from '../src/server/jobAutopilot';

describe('SET 23c resolveJobAutopilot', () => {
  it('omitted autopilot falls back to autopilotDefault', () => {
    expect(resolveJobAutopilot(undefined, true)).toBe(true);
    expect(resolveJobAutopilot(null, true)).toBe(true);
    expect(resolveJobAutopilot(undefined, false)).toBe(false);
  });

  it('explicit false stays supervised even when default is true', () => {
    expect(resolveJobAutopilot(false, true)).toBe(false);
  });

  it('explicit true enables autopilot even when default is false', () => {
    expect(resolveJobAutopilot(true, false)).toBe(true);
  });
});

describe('SET 23e MOCK_LLM precedence', () => {
  it('documents that MOCK_LLM is checked before providers.json in bootstrap', async () => {
    // Source-level invariant: the mock branch must appear before primaryOperator()
    // preference in bootstrapConnectionFromEnv.
    const fs = await import('node:fs');
    const path = await import('node:path');
    const src = fs.readFileSync(
      path.resolve('src/server/index.ts'),
      'utf8',
    );
    const mockIdx = src.indexOf("if (process.env.MOCK_LLM === '1')");
    const persistIdx = src.indexOf('Prefer already-persisted verified operator');
    expect(mockIdx).toBeGreaterThan(0);
    expect(persistIdx).toBeGreaterThan(0);
    expect(mockIdx).toBeLessThan(persistIdx);
  });
});
