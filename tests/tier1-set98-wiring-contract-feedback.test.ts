/**
 * SET 112 — wiring contract enumerated in every fill candidate; surface
 * rejections feed forward so candidate N+1 knows what candidate N violated.
 */
import { describe, expect, it } from 'vitest';
import type { FeatureSpec, LlmClient } from '../src/core/types';
import { runTier1Job } from '../src/tier1/runner';
import { makeEvalSuiteRunner } from '../src/tier1/testExec';
import {
  extractSymbolFromSurfaceError,
  formatWiringContract,
} from '../src/tier1/wiringContract';

function makeSpec(): FeatureSpec {
  return {
    title: 'Adder',
    prompt: 'adder',
    features: [{
      id: 'F1', name: 'add', description: 'adds two numbers', parentId: null,
      deps: [], files: ['src/adder.ts'], testFile: 'tests/f1-add.test.ts',
      edgeCases: ['adds when inputs are large'],
      envVars: [],
      exports: [{ file: 'src/adder.ts', symbol: 'add' }],
      stubs: [{
        path: 'src/adder.ts',
        content: `export function add(a: number, b: number): number { throw new Error('stub: not implemented'); }`,
      }],
    }],
  };
}

describe('SET 112 — formatWiringContract', () => {
  it('is deterministic and includes every allowed symbol + WILL be rejected clause', () => {
    const opts = {
      allowed: ['add', 'Helper'],
      imports: [{ from: 'src/adder.ts', symbols: ['add'] }, { from: 'src/helper.ts', symbols: ['Helper', 'Skip'] }],
      feature: { exports: [{ file: 'src/adder.ts', symbol: 'add' }] },
    };
    const a = formatWiringContract(opts);
    const b = formatWiringContract(opts);
    expect(a).toBe(b);
    expect(a).toContain('add');
    expect(a).toContain('Helper');
    expect(a).not.toContain('Skip');
    expect(a).toMatch(/WILL be rejected/);
    expect(a).toMatch(/^WIRING CONTRACT \(LITERAL/);
  });

  it('extractSymbolFromSurfaceError pulls the undeclared symbol', () => {
    expect(extractSymbolFromSurfaceError(
      'undeclared symbol "ArticleRepository" — not in wiring contract',
    )).toBe('ArticleRepository');
    expect(extractSymbolFromSurfaceError('accept-body: predicate rejected body')).toBeNull();
  });
});

/**
 * Class-based LlmClient: candidate 1 uses an undeclared symbol; candidate 2+
 * uses only the legal `add` symbol. Captures the errors[] fed to candidate 2.
 */
class WiringFeedbackLlm implements Partial<LlmClient> {
  candidate2Errors: string[] = [];
  /** Per-ladder: first draw with a stated wiring contract uses UndeclaredRepo. */
  badBodyForContract = new Set<string>();

  async encodeFeatures() {
    return makeSpec();
  }
  async generateTests() {
    return { content: '', parts: { imports: [], cases: [] } };
  }
  async generateImplementation() {
    return [{
      path: 'src/adder.ts',
      content: 'export function add(a: number, b: number): number { return a + b; }',
    }];
  }
  async repair() {
    return [];
  }
  async fixTestCases(
    _spec: unknown,
    _feature: unknown,
    req: { name: string; kind: 'behavior' | 'edge' | 'integration'; errors?: string[] }[],
  ) {
    const target = req[0]!;
    const errs = target.errors ?? [];
    if (errs.some(e => /Prior candidate \d+\/\d+ rejected — used undeclared symbol "UndeclaredRepo"/.test(e))) {
      this.candidate2Errors = [...errs];
    }
    const hasContract = errs.some(e => /WIRING CONTRACT \(LITERAL/.test(e));
    const hasPrior = errs.some(e => /Prior candidate/.test(e));
    // First candidate of a wiring-contract ladder: emit the undeclared symbol.
    if (hasContract && !hasPrior && !this.badBodyForContract.has(target.name)) {
      this.badBodyForContract.add(target.name);
      return {
        cases: [{
          name: target.name,
          kind: target.kind,
          body: 'expect(UndeclaredRepo(1, 2)).toBe(3);',
        }],
      };
    }
    return {
      cases: [{
        name: target.name,
        kind: target.kind,
        body: 'expect(add(1, 2)).toBe(3);',
      }],
    };
  }
}

describe('SET 112 — wiring contract feed-forward in fill K-ladder', () => {
  it('states the contract, rejects undeclared symbol, feeds it to candidate 2', async () => {
    const mock = new WiringFeedbackLlm();
    const res = await runTier1Job({
      prompt: 'adder',
      llm: mock as unknown as LlmClient,
      runSuite: makeEvalSuiteRunner(),
      // Force LLM fill: disable substrate-first so the K-ladder runs.
      gates: { grammarEnabled: false, holeOnlyFill: false },
    });

    expect(res.metrics.wiringContractStated).toBeGreaterThanOrEqual(1);
    expect(res.metrics.wiringContractViolations).toBeGreaterThanOrEqual(1);
    expect(res.metrics.wiringContractViolationsAfterFeedback).toBe(0);

    expect(res.log.some(e =>
      /surface-conformance:.*undeclared symbol "UndeclaredRepo"/.test(e.message),
    )).toBe(true);

    expect(mock.candidate2Errors.some((e: string) =>
      /Prior candidate 1\/3 rejected — used undeclared symbol "UndeclaredRepo"/.test(e),
    )).toBe(true);
    expect(mock.candidate2Errors.some((e: string) =>
      /WIRING CONTRACT \(LITERAL/.test(e),
    )).toBe(true);

    expect(res.log.some(e =>
      /wiring contract: stated \d+× · violations \d+ · after-feedback \d+/.test(e.message),
    )).toBe(true);
  });
});
