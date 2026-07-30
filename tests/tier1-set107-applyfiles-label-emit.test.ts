/**
 * SET 107 — applyFiles success emits ladder-level `${label} applied:` summary.
 */
import { describe, expect, it } from 'vitest';
import type { FeatureSpec, LlmClient } from '../src/core/types';
import { runTier1Job } from '../src/tier1/runner';
import { makeEvalSuiteRunner } from '../src/tier1/testExec';

const WRONG = 'export function add(a: number, b: number): number { return a - b; }\n';
const RIGHT = 'export function add(a: number, b: number): number { return a + b; }\n';

function makeSpec(): FeatureSpec {
  return {
    title: 'Add',
    prompt: 'add',
    features: [{
      id: 'F1', name: 'add', description: 'add', parentId: null,
      deps: [], files: ['src/add.ts'], testFile: 'tests/add.test.ts',
      edgeCases: ['zero'], envVars: [],
      exports: [{ file: 'src/add.ts', symbol: 'add' }],
      stubs: [{
        path: 'src/add.ts',
        content: 'export function add(a: number, b: number): number { throw new Error("stub"); }\n',
      }],
    }],
  } as unknown as FeatureSpec;
}

describe('SET 107 — applyFiles label emit', () => {
  it('reset draw applied lists committed paths', async () => {
    let fresh = 0;
    const llm = {
      async encodeFeatures() { return makeSpec(); },
      async generateTests() {
        return {
          content: '',
          parts: {
            imports: [{ from: 'src/add.ts', symbols: ['add'] }],
            cases: [
              { name: 'adds', kind: 'behavior' as const, body: 'expect(add(2, 3)).toBe(5);' },
              { name: 'zero', kind: 'edge' as const, body: 'expect(add(7, 0)).toBe(7);' },
            ],
          },
        };
      },
      async fixTestCases(
        _s: unknown,
        _f: unknown,
        req: { name: string; kind: 'behavior' | 'edge' | 'integration' }[],
      ) {
        return {
          cases: req.map(r => ({
            name: r.name,
            kind: r.kind,
            body: r.name === 'zero' || r.kind === 'edge'
              ? 'expect(add(7, 0)).toBe(7);'
              : 'expect(add(2, 3)).toBe(5);',
          })),
        };
      },
      async generateImplementation(_s: unknown, _f: unknown, _t: unknown, _d: unknown, opts?: { temperature?: number }) {
        fresh++;
        return [{ path: 'src/add.ts', content: (opts?.temperature ?? 0) >= 1 ? RIGHT : WRONG }];
      },
      async repair() {
        return [{ path: 'src/add.ts', content: WRONG }];
      },
    } as unknown as LlmClient;

    const events: string[] = [];
    await runTier1Job({
      prompt: 'add',
      llm,
      runSuite: makeEvalSuiteRunner(),
      gates: { maxPasses: 4, stallLimit: 1, progressStall: 1, shellLock: false },
      onEvent: e => events.push(`${e.phase}: ${e.message}`),
    });

    expect(events.some(m => /^rha: reset draw applied as repair layer: src\/add\.ts$/.test(m))).toBe(true);
  });

  it('rejected reset draw emits no applied line', async () => {
    let fresh = 0;
    const llm = {
      async encodeFeatures() { return makeSpec(); },
      async generateTests() {
        return {
          content: '',
          parts: {
            imports: [{ from: 'src/add.ts', symbols: ['add'] }],
            cases: [
              { name: 'adds', kind: 'behavior' as const, body: 'expect(add(2, 3)).toBe(5);' },
              { name: 'zero', kind: 'edge' as const, body: 'expect(add(7, 0)).toBe(7);' },
            ],
          },
        };
      },
      async fixTestCases(
        _s: unknown,
        _f: unknown,
        req: { name: string; kind: 'behavior' | 'edge' | 'integration' }[],
      ) {
        return {
          cases: req.map(r => ({
            name: r.name,
            kind: r.kind,
            body: r.name === 'zero' || r.kind === 'edge'
              ? 'expect(add(7, 0)).toBe(7);'
              : 'expect(add(2, 3)).toBe(5);',
          })),
        };
      },
      async generateImplementation(_s: unknown, _f: unknown, _t: unknown, _d: unknown, opts?: { temperature?: number }) {
        fresh++;
        if (fresh === 1) return [{ path: 'src/add.ts', content: WRONG }];
        return [{ path: 'src/add.ts', content: 'export function add(a: number, b: number): number { return {\n' }];
      },
      async repair() {
        return [{ path: 'src/add.ts', content: WRONG }];
      },
    } as unknown as LlmClient;

    const events: string[] = [];
    await runTier1Job({
      prompt: 'add',
      llm,
      runSuite: makeEvalSuiteRunner(),
      gates: { maxPasses: 4, stallLimit: 1, progressStall: 1, shellLock: false },
      onEvent: e => events.push(`${e.phase}: ${e.message}`),
    });

    expect(events.some(m => /reset draw rejected:/.test(m))).toBe(true);
    expect(events.some(m => /^rha: reset draw applied:/.test(m))).toBe(false);
  });
});
