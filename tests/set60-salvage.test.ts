/**
 * SET 60 — per-case cross-candidate salvage: when the winning candidate's
 * version of a case is unusable but a LOSING candidate's version validated,
 * selection composes the loser's case instead of dropping + fallback-burning.
 */
import { describe, expect, it } from 'vitest';
import type { FeatureSpec, LlmClient, RepairInput } from '../src/core/types';
import { runTier1Job } from '../src/tier1/runner';
import { makeEvalSuiteRunner } from '../src/tier1/testExec';

const RIGHT = 'export function add(a: number, b: number): number { return a + b; }';

function makeSpec(): FeatureSpec {
  return {
    title: 'Adder', prompt: 'adder',
    features: [{
      id: 'F1', name: 'add', description: 'adds two numbers', parentId: null,
      deps: [], files: ['src/adder.ts'], testFile: 'tests/f1-add.test.ts',
      edgeCases: ['zero'], envVars: [],
      exports: [{ file: 'src/adder.ts', symbol: 'add' }],
      stubs: [{ path: 'src/adder.ts', content: `export function add(a: number, b: number): number { throw new Error('stub'); }` }],
    }],
  } as unknown as FeatureSpec;
}

const GOOD_A = 'expect(add(2, 3)).toBe(5);';
const GOOD_B = 'expect(add(7, 0)).toBe(7);';

describe('SET 60 — cross-candidate salvage', () => {
  it('composes a losing candidate\'s validated case; no drop, no fallback', async () => {
    let fallbackCalls = 0;
    const llm = {
      async encodeFeatures() { return makeSpec(); },
      async generateTests() {
        fallbackCalls++;
        return { content: '', parts: { imports: [], cases: [] } };
      },
      async generateImplementation() { return [{ path: 'src/adder.ts', content: RIGHT }]; },
      async repair(_i: RepairInput) { return [{ path: 'src/adder.ts', content: RIGHT }]; },
      async fixTestCases(
        _s: unknown, _f: unknown, _req: unknown, _p: unknown, _imports: unknown,
        opts?: { candidate?: { n: number } },
      ) {
        const n = opts?.candidate?.n ?? 1;
        // Candidate 1: case A good, case B empty (unusable).
        // Candidate 2: case A empty, case B good — the salvage donor.
        // Candidate 3: both empty.
        return {
          cases: [
            { name: 'adds', kind: 'behavior' as const, body: n === 1 ? GOOD_A : '' },
            { name: 'zero', kind: 'edge' as const, body: n === 2 ? GOOD_B : '' },
          ],
        };
      },
    } as unknown as LlmClient;

    const res = await runTier1Job({ prompt: 'adder', llm, runSuite: makeEvalSuiteRunner() });
    const msgs = res.log.map(e => e.message);

    expect(res.metrics.salvagedCases).toBeGreaterThanOrEqual(1);
    expect(msgs.some(m => /salvaged from candidate t=/.test(m))).toBe(true);
    // Neither planned case may be dropped as unparseable.
    expect(msgs.some(m => /dropped — unparseable/.test(m))).toBe(false);
    // The frozen suite carries BOTH case bodies, one from each candidate.
    const suite = res.frozenTests[0]?.content ?? '';
    expect(suite).toContain(GOOD_A);
    expect(suite).toContain(GOOD_B);
    // Salvage means the fallback path never fires for these cases.
    expect(fallbackCalls).toBe(0);
  });
});
