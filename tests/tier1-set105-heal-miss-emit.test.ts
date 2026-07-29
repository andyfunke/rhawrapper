/**
 * SET 105 — failed delimiter-oracle heal emits crash-site line context.
 */
import { describe, expect, it } from 'vitest';
import type { FeatureSpec, LlmClient } from '../src/core/types';
import { extractRegexCrashLine } from '../src/tier1/delimiterOracle';
import { runTier1Job } from '../src/tier1/runner';
import { makeEvalSuiteRunner } from '../src/tier1/testExec';

/** Multi-line regex poison — delimiter oracle cannot close it. */
const BAD_IMPL = [
  'export function match(s: string): boolean {',
  '  const re = /[a-z',
  '  +]/;',
  '  return re.test(s);',
  '}',
  '',
].join('\n');

function makeSpec(): FeatureSpec {
  return {
    title: 'Re',
    prompt: 'regex match',
    features: [{
      id: 'F1', name: 'match', description: 'match lowercase', parentId: null,
      deps: [], files: ['src/re.ts'], testFile: 'tests/re.test.ts',
      edgeCases: [], envVars: [],
      exports: [{ file: 'src/re.ts', symbol: 'match' }],
      stubs: [{
        path: 'src/re.ts',
        content: 'export function match(s: string): boolean { throw new Error("stub"); }\n',
      }],
    }],
  } as unknown as FeatureSpec;
}

describe('SET 105 — heal miss emit', () => {
  it('extractRegexCrashLine locates the offending line', () => {
    const site = extractRegexCrashLine(BAD_IMPL, 'Invalid regular expression: missing /');
    expect(site).toContain('/[a-z');
  });

  it('build gate emits heal-attempted miss with site line text', async () => {
    const llm = {
      async encodeFeatures() { return makeSpec(); },
      async generateTests() {
        return {
          content: '',
          parts: {
            imports: [{ from: 'src/re.ts', symbols: ['match'] }],
            cases: [{
              name: 'match',
              kind: 'behavior' as const,
              body: 'expect(match("abc")).toBe(true);',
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
            body: 'expect(match("abc")).toBe(true);',
          })),
        };
      },
      async generateImplementation() {
        return [{ path: 'src/re.ts', content: BAD_IMPL }];
      },
      async repair() {
        throw new Error('SET 105: repair must not run');
      },
    } as unknown as LlmClient;

    const events: string[] = [];
    const res = await runTier1Job({
      prompt: 'regex match',
      llm,
      runSuite: makeEvalSuiteRunner(),
      gates: { maxPasses: 1, stallLimit: 1, progressStall: 1, shellLock: false },
      onEvent: e => events.push(e.message),
    });

    const miss = events.find(m =>
      /program-parse heal attempted, no fix — delimiterOracle could not close:/.test(m),
    );
    expect(miss).toBeDefined();
    expect(miss).toMatch(/\[a-z/);
    expect(res.metrics.regexLiteralGateHealMisses).toBeGreaterThanOrEqual(1);
    expect(events.some(m =>
      /program-parse healed via delimiterOracle/.test(m),
    )).toBe(false);
  });
});
