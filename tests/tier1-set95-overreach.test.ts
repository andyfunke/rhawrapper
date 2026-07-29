/**
 * SET 95c — canary: a freeform response (full describe/it boilerplate
 * instead of a ⟨HOLE⟩…⟨/END⟩ block) is rejected as `overreach|body` at the
 * primary fill site — it never becomes the case body.
 */
import { describe, expect, it } from 'vitest';
import type { FeatureSpec, LlmClient } from '../src/core/types';
import { runTier1Job } from '../src/tier1/runner';
import { makeEvalSuiteRunner } from '../src/tier1/testExec';

function makeSpec(): FeatureSpec {
  return {
    title: 'Adder',
    prompt: 'adder',
    features: [{
      id: 'F1', name: 'add', description: 'adds two numbers', parentId: null,
      deps: [], files: ['src/adder.ts'], testFile: 'tests/f1-add.test.ts',
      edgeCases: [], envVars: [],
      exports: [{ file: 'src/adder.ts', symbol: 'add' }],
      stubs: [{
        path: 'src/adder.ts',
        content: `export function add(a: number, b: number): number { throw new Error('stub: not implemented'); }`,
      }],
    }],
  };
}

const FREEFORM_BOILERPLATE =
  "describe('add', () => { it('adds', () => { expect(add(2, 3)).toBe(5); }); });";

/** Class-based LlmClient: fixTestCases always reproduces full boilerplate. */
class OverreachLlm implements Partial<LlmClient> {
  async encodeFeatures() {
    return makeSpec();
  }
  async generateTests() {
    return { content: '', parts: { imports: [], cases: [] } };
  }
  async generateImplementation() {
    return [{ path: 'src/adder.ts', content: 'export function add(a: number, b: number): number { return a + b; }' }];
  }
  async repair() {
    return [];
  }
  async fixTestCases(
    _spec: unknown,
    _feature: unknown,
    req: { name: string; kind: 'behavior' | 'edge' | 'integration' }[],
  ) {
    const target = req[0]!;
    return { cases: [{ name: target.name, kind: target.kind, body: FREEFORM_BOILERPLATE }] };
  }
}

describe('SET 95c — freeform boilerplate rejected as overreach|body', () => {
  it('increments overreachBodyRejections and never freezes the freeform body verbatim', async () => {
    const llm = new OverreachLlm() as unknown as LlmClient;
    const res = await runTier1Job({
      prompt: 'adder',
      llm,
      runSuite: makeEvalSuiteRunner(),
      gates: { holeOnlyFill: true, grammarEnabled: false },
    });

    expect(res.metrics.overreachBodyRejections).toBeGreaterThanOrEqual(1);
    expect(res.log.some(e => /rejected overreach\|body: no hole marker in response/.test(e.message))).toBe(true);

    const suite = res.frozenTests.find(t => t.path.includes('f1-add'))?.content ?? '';
    expect(suite).not.toContain(FREEFORM_BOILERPLATE);
  });
});
