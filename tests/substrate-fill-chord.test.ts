import { describe, expect, it } from 'vitest';
import type { FeatureNode, FeatureSpec } from '../src/core/types';
import { buildChordQueries, substrateFillOne } from '../src/tier1/substrateFill';
import { CASE_GRAMMAR } from '../src/tier1/caseGrammar.generated';
import { lookupChord } from '../src/tier1/caseGrammarChords';

function feature(partial?: Partial<FeatureNode>): FeatureNode {
  return {
    id: 'F1',
    name: 'clamp',
    description: 'clamp a number into a range',
    parentId: null,
    deps: [],
    files: ['src/clamp.ts'],
    testFile: 'src/clamp.test.ts',
    edgeCases: ['empty input'],
    exports: [{ symbol: 'clamp', kind: 'function' } as never],
    envVars: [],
    stubs: [{
      path: 'src/clamp.ts',
      content: `export function clamp(n: number, lo: number, hi: number): number {\n  throw new Error('stub: not implemented');\n}\n`,
    }],
    ...partial,
  };
}

const spec: FeatureSpec = { title: 't', prompt: 't', features: [feature()] };

/** Stub-simulating runner: any real invocation of a throwing stub is red. */
const stubRunSuite = async (_files: never, test: { content: string }) => {
  // Vacuous guard: a body that never mentions clamp cannot be red.
  if (!test.content.includes('clamp(')) {
    return { total: 1, failures: [] };
  }
  return { total: 1, failures: [{ name: 'c', message: 'stub: not implemented' }] };
};

describe('substrateFillOne — case-grammar chord mechanism', () => {
  it('builds queries from grammar invariants in priority order', () => {
    const queries = buildChordQueries(
      feature(),
      { name: 'clamp rejects invalid range', kind: 'edge', symbol: 'clamp' },
      { license: 'clamp' },
    );
    expect(queries.length).toBeGreaterThan(0);
    // rejection/error-contract surface before the boundary default.
    expect(queries[0]!.invariant).toBe('rejection');
    expect(queries[0]!.polarity).toBe('negative');
    expect(queries.some((q) => q.invariant === 'boundary')).toBe(true);
  });

  it('maps rate-window names to staged clock-injected chords', () => {
    const queries = buildChordQueries(
      feature(),
      { name: 'rate limit allows N per minute', kind: 'behavior', symbol: 'clamp' },
      { license: 'rate limit' },
    );
    expect(queries[0]!.invariant).toBe('rate-window');
    expect(queries[0]!.subjectShape).toBe('clock-injected');
    expect(queries[0]!.spinePreference).toEqual(['staged']);
    const hit = lookupChord(CASE_GRAMMAR, queries[0]!);
    expect(hit).not.toBeNull();
    expect(hit!.chord.invariant).toBe('rate-window');
  });

  it('yields a born-red body via the chord mechanism against stubs', async () => {
    const results: [string, string][] = [];
    const hit = await substrateFillOne({
      spec,
      feature: feature(),
      caseGen: {
        name: 'clamp determinism for typical args',
        kind: 'behavior',
        symbol: 'clamp',
        body: '',
      } as never,
      plannedCase: {
        name: 'clamp determinism for typical args',
        kind: 'behavior',
        license: 'clamp deterministic same input',
        source: 'export',
        symbol: 'clamp',
      } as never,
      stubs: feature().stubs,
      runSuite: stubRunSuite as never,
      imports: [{ names: ['clamp'], from: './clamp' }] as never,
      onMechanismResult: (m, r) => results.push([m, r]),
    });
    expect(hit).not.toBeNull();
    expect(hit!.mechanism).toBe('caseGrammarChord');
    expect(hit!.templateId).toContain('determinism/');
    expect(hit!.body).toContain('clamp(');
    expect(results.some(([m, r]) => m === 'caseGrammarChord' && r === 'red')).toBe(true);
  });

  it('rejects vacuous chord bodies and falls through the ladder', async () => {
    // Runner reports green for everything → chord candidates are vacuous,
    // later mechanisms too → null (LLM ladder must not be suppressed).
    const greenRunSuite = async () => ({ total: 1, failures: [] });
    const results: [string, string][] = [];
    const hit = await substrateFillOne({
      spec,
      feature: feature(),
      caseGen: {
        name: 'clamp determinism for typical args',
        kind: 'behavior',
        symbol: 'clamp',
        body: '',
      } as never,
      plannedCase: {
        name: 'clamp determinism for typical args',
        kind: 'behavior',
        license: 'clamp',
        source: 'export',
        symbol: 'clamp',
      } as never,
      stubs: feature().stubs,
      runSuite: greenRunSuite as never,
      imports: [{ names: ['clamp'], from: './clamp' }] as never,
      onMechanismResult: (m, r) => results.push([m, r]),
    });
    expect(hit).toBeNull();
    const chordResults = results.filter(([m]) => m === 'caseGrammarChord');
    expect(chordResults.length).toBeGreaterThan(0);
    expect(chordResults.every(([, r]) => r === 'vacuous' || r === 'empty')).toBe(true);
  });
});
