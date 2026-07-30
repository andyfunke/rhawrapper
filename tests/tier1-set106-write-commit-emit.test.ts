/**
 * SET 106 — successful write commits emit per-file confirmation lines.
 */
import { describe, expect, it } from 'vitest';
import type { FeatureSpec, LlmClient } from '../src/core/types';
import { runTier1Job } from '../src/tier1/runner';
import { makeEvalSuiteRunner } from '../src/tier1/testExec';

const GOOD_IMPL = 'export function add(a: number, b: number): number { return a + b; }\n';
const WRONG = 'export function add(a: number, b: number): number { return a - b; }\n';
const RIGHT = GOOD_IMPL;

function makeSpec(): FeatureSpec {
  return {
    title: 'Add',
    prompt: 'add',
    features: [{
      id: 'F1', name: 'add', description: 'add', parentId: null,
      deps: [], files: ['src/add.ts'], testFile: 'tests/add.test.ts',
      edgeCases: [], envVars: [],
      exports: [{ file: 'src/add.ts', symbol: 'add' }],
      stubs: [{
        path: 'src/add.ts',
        content: 'export function add(a: number, b: number): number { throw new Error("stub"); }\n',
      }],
    }],
  } as unknown as FeatureSpec;
}

describe('SET 106 — write committed emit', () => {
  it('build emits write committed before node summary', async () => {
    const llm = {
      async encodeFeatures() { return makeSpec(); },
      async generateTests() {
        return {
          content: '',
          parts: {
            imports: [{ from: 'src/add.ts', symbols: ['add'] }],
            cases: [{
              name: 'adds',
              kind: 'behavior' as const,
              body: 'expect(add(2, 3)).toBe(5);',
            }],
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
            body: 'expect(add(2, 3)).toBe(5);',
          })),
        };
      },
      async generateImplementation() {
        return [{ path: 'src/add.ts', content: GOOD_IMPL }];
      },
      async repair() {
        throw new Error('SET 106: repair must not run');
      },
    } as unknown as LlmClient;

    const events: string[] = [];
    await runTier1Job({
      prompt: 'add',
      llm,
      runSuite: makeEvalSuiteRunner(),
      gates: { maxPasses: 1, stallLimit: 1, progressStall: 1, shellLock: false },
      onEvent: e => events.push(`${e.phase}: ${e.message}`),
    });

    const commitIdx = events.findIndex(m => /^build: write committed: src\/add\.ts \(\d+B\)$/.test(m));
    const summaryIdx = events.findIndex(m => /^build: node \d+ of \d+ built/.test(m));
    expect(commitIdx).toBeGreaterThanOrEqual(0);
    expect(summaryIdx).toBeGreaterThan(commitIdx);
  });

  it('RHA emits measured layer acceptance instead of a whole-file write', async () => {
    const spec = makeSpec();
    const llm = {
      async encodeFeatures() { return spec; },
      async generateTests() {
        return {
          content: '',
          parts: {
            imports: [{ from: 'src/add.ts', symbols: ['add'] }],
            cases: [
              { name: 'adds', kind: 'behavior' as const, body: 'expect(add(2, 3)).toBe(5);' },
              { name: 'zero', kind: 'edge' as const, body: 'expect(add(1, 0)).toBe(1);' },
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
            body: r.name === 'zero'
              ? 'expect(add(1, 0)).toBe(1);'
              : 'expect(add(2, 3)).toBe(5);',
          })),
        };
      },
      async generateImplementation() {
        return [{ path: 'src/add.ts', content: WRONG }];
      },
      async repair() {
        return [{ path: 'src/add.ts', content: RIGHT }];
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

    expect(events.some(m =>
      /^rha: repair layer accepted by confirming measurement: src\/add\.repair\.\d+\.ts \(\d+→\d+\)$/.test(m),
    )).toBe(true);
  });
});
