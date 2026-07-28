/**
 * SET 76 — resident agents + fill-ladder authentication (Andy, 2026-07-27):
 *  a. "every time information from supergit needs to be shown to the LLM, we
 *     need to execute the agent synthesis … every stage monitors for a
 *     trigger, which is the need to submit context to LLM" — the watcher is
 *     no longer scheduled at epoch boundaries; it fires on demand, scoped to
 *     the node whose draw is about to happen, and refreshes its model reading
 *     only when the ledger materially moved.
 *  b. "stop looping once something is accepted. we don't need to accumulate
 *     the bodies" — the fill ladder authenticates each draw and breaks.
 *  c. "they aren't informing the metasupercache" — fill bodies are recorded.
 *  d. "another passive agent to summarize the metasupercache" — the
 *     meta-watcher, same dumb-agent contract, its own engine.
 */
import { describe, expect, it } from 'vitest';
import type { FeatureSpec, LlmClient, RepairInput } from '../src/core/types';
import {
  buildMetaDigest,
  formatMetaPage,
  META_PAGE_CAP,
  metaWatchPrompt,
  parseMetaReport,
} from '../src/tier1/metaWatcher';
import type { MetaCandidateRecord } from '../src/tier1/metaSb';
import { Tier1Supergit } from '../src/tier1/supergit';
import { runTier1Job } from '../src/tier1/runner';
import { makeEvalSuiteRunner } from '../src/tier1/testExec';

const WRONG = 'export function add(a: number, b: number): number { return a - b; }';
const RIGHT = 'export function add(a: number, b: number): number { return a + b; }';

function makeSpec(): FeatureSpec {
  return {
    title: 'Adder', prompt: 'adder',
    features: [{
      id: 'F1', name: 'add', description: 'adds two numbers', parentId: null,
      deps: [], files: ['src/adder.ts'], testFile: 'tests/f1-add.test.ts',
      edgeCases: ['zero'], envVars: [],
      exports: [{ file: 'src/adder.ts', symbol: 'add' }],
      stubs: [{ path: 'src/adder.ts', content: `export function add(a: number, b: number): number { throw new Error('stub: not implemented'); }` }],
    }],
  } as unknown as FeatureSpec;
}

describe('SET 76a — the agent is resident, not scheduled', () => {
  it('SET 78 — there is NO staleness threshold: synthesis is complete every trigger', async () => {
    // Andy, 2026-07-27: "Did you make an arbitrary threshold as to how much
    // was substantial enough to matter? It needs to be every single time."
    const prompts: string[] = [];
    const llm = {
      async encodeFeatures() { return makeSpec(); },
      async generateTests() { return { content: '', parts: { imports: [], cases: [] } }; },
      async fixTestCases(_s: unknown, _f: unknown, req: { name: string }[]) {
        const n = req[0]!.name;
        return { cases: [{ name: n, kind: (n === 'zero' ? 'edge' : 'behavior') as 'edge' | 'behavior',
          body: n === 'zero' ? 'expect(add(7, 0)).toBe(7);' : 'expect(add(2, 3)).toBe(5);' }] };
      },
      async generateImplementation() { return [{ path: 'src/adder.ts', content: RIGHT }]; },
      async repair(_i: RepairInput) { return [{ path: 'src/adder.ts', content: RIGHT }]; },
      async watchEpoch(p: string) {
        prompts.push(p);
        return 'IDIOM: steady\nUNION: nothing has changed at all.';
      },
    } as unknown as LlmClient;
    const res = await runTier1Job({ prompt: 'adder', llm, runSuite: makeEvalSuiteRunner() });
    // Every synthesis took a reading — no world-unchanged shortcut anywhere.
    expect(res.metrics.watcherReadings).toBe(res.metrics.watcherSyntheses);
    expect(prompts.length).toBe(res.metrics.watcherSyntheses);
    expect(res.log.some(e => /reading reused/.test(e.message))).toBe(false);
    expect(res.log.some(e => /world unchanged/.test(e.message))).toBe(false);
  });

  it('synthesis fires per draw and is node-scoped', async () => {
    const prompts: string[] = [];
    const llm = {
      async encodeFeatures() { return makeSpec(); },
      async generateTests() { return { content: '', parts: { imports: [], cases: [] } }; },
      async fixTestCases(_s: unknown, _f: unknown, req: { name: string }[]) {
        const n = req[0]!.name;
        return { cases: [{ name: n, kind: (n === 'zero' ? 'edge' : 'behavior') as 'edge' | 'behavior',
          body: n === 'zero' ? 'expect(add(7, 0)).toBe(7);' : 'expect(add(2, 3)).toBe(5);' }] };
      },
      async generateImplementation() { return [{ path: 'src/adder.ts', content: WRONG }]; },
      async repair(_i: RepairInput) { return [{ path: 'src/adder.ts', content: RIGHT }]; },
      async watchEpoch(p: string) {
        prompts.push(p);
        return 'IDIOM: leans on subtraction\nUNION: one node under repair.';
      },
    } as unknown as LlmClient;

    const res = await runTier1Job({ prompt: 'adder', llm, runSuite: makeEvalSuiteRunner() });
    // Fired on multiple triggers…
    expect(res.metrics.watcherSyntheses).toBeGreaterThanOrEqual(3);
    // SET 78 — asked once per trigger, always.
    expect(res.metrics.watcherReadings).toBe(res.metrics.watcherSyntheses);
    expect(res.metrics.watcherReadings).toBe(prompts.length);
    // Every reading was scoped to the node whose draw was pending.
    expect(prompts.every(p => /^Supergit state at "\w+" for F1/.test(p))).toBe(true);
    // Each firing is a fresh reading, stated honestly in the log.
    expect(res.log.some(e => /watcher synthesis @ .*fresh reading —/.test(e.message))).toBe(true);
    expect(res.problems).toEqual([]);
  });
});

describe('SET 76b/c — fill authenticates, stops, and feeds the cache', () => {
  it('a clean first draw ends the ladder; no bodies accumulated', async () => {
    let fillDraws = 0;
    const llm = {
      async encodeFeatures() { return makeSpec(); },
      async generateTests() { return { content: '', parts: { imports: [], cases: [] } }; },
      async fixTestCases(_s: unknown, _f: unknown, req: { name: string }[]) {
        fillDraws++;
        const n = req[0]!.name;
        return { cases: [{ name: n, kind: (n === 'zero' ? 'edge' : 'behavior') as 'edge' | 'behavior',
          body: n === 'zero' ? 'expect(add(7, 0)).toBe(7);' : 'expect(add(2, 3)).toBe(5);' }] };
      },
      async generateImplementation() { return [{ path: 'src/adder.ts', content: RIGHT }]; },
      async repair(_i: RepairInput) { return [{ path: 'src/adder.ts', content: RIGHT }]; },
    } as unknown as LlmClient;
    const res = await runTier1Job({ prompt: 'adder', llm, runSuite: makeEvalSuiteRunner() });
    // Two planned cases, one accepted draw each — not 3 draws per case.
    expect(fillDraws).toBe(2);
    expect(res.log.some(e => /fill accepted at try 1\/3 .* ladder stopped/.test(e.message))).toBe(true);
    expect(res.problems).toEqual([]);
  });

  it('a failing draw escalates the ladder, and BOTH bodies reach the metasupercache', async () => {
    const recs: MetaCandidateRecord[] = [];
    let n = 0;
    const llm = {
      async encodeFeatures() { return makeSpec(); },
      async generateTests() { return { content: '', parts: { imports: [], cases: [] } }; },
      async fixTestCases(_s: unknown, _f: unknown, req: { name: string }[]) {
        n++;
        // First draw for each case is unusable; second is honest.
        const body = n % 2 === 1 ? '' : 'expect(add(2, 3)).toBe(5);';
        return { cases: [{ name: req[0]!.name, kind: 'behavior' as const, body }] };
      },
      async generateImplementation() { return [{ path: 'src/adder.ts', content: RIGHT }]; },
      async repair(_i: RepairInput) { return [{ path: 'src/adder.ts', content: RIGHT }]; },
    } as unknown as LlmClient;
    const res = await runTier1Job({
      prompt: 'adder', llm, runSuite: makeEvalSuiteRunner(),
      onMetaCandidate: r => recs.push(r),
    });
    // Fill draws are recorded in the cross-run cache — the layer says so.
    const fills = recs.filter(r => r.layer === 'fill');
    expect(fills.length).toBeGreaterThanOrEqual(2);
    // Losers are recorded too — dead shapes are the point of the cache.
    expect(fills.some(r => r.parseStatus === 'unparseable')).toBe(true);
    expect(fills.some(r => r.parseStatus === 'parsed')).toBe(true);
    expect(fills.every(r => !!r.hash)).toBe(true);
    expect(res.problems).toEqual([]);
  });
});

describe('SET 76d — the meta-watcher', () => {
  const records: MetaCandidateRecord[] = [
    { classKey: 'assertion|toBe', layer: 'L3', temp: 0.3, score: 0, findings: 2, parseStatus: 'parsed', hash: 'h1' },
    { classKey: 'assertion|toBe', layer: 'L3', temp: 0.7, score: 0, findings: 2, parseStatus: 'parsed', hash: 'h2' },
    { classKey: 'assertion|toBe', layer: 'L3', temp: 1.0, score: 0, findings: 1, parseStatus: 'parsed', hash: 'h3' },
    { classKey: 'fill|behavior', layer: 'fill', temp: 0.3, score: 1, findings: 0, parseStatus: 'parsed', hash: 'h4' },
    { classKey: 'fill|behavior', layer: 'fill', temp: 0.3, score: 1, findings: 0, parseStatus: 'parsed', hash: 'h4' },
  ];

  it('digests the cross-run search space: never-won classes, layer + temp yield', () => {
    const d = buildMetaDigest(records);
    expect(d.records).toBe(5);
    expect(d.corpses).toBe(4); // h4 repeated
    expect(d.intractable).toEqual(['assertion|toBe']);
    const fill = d.classes.find(c => c.classKey === 'fill|behavior')!;
    expect(fill.everWon).toBe(true);
    expect(fill.bestTemp).toBe(0.3);
    expect(d.layers.find(l => l.layer === 'fill')!.draws).toBe(2);
    expect(d.temps.find(t => t.temp === 0.3)!.draws).toBe(3);
  });

  it('page is advisory and names exhausted ground; parse is deterministic', () => {
    const d = buildMetaDigest(records);
    expect(metaWatchPrompt(d)).toContain('EXHAUSTED:');
    const r = parseMetaReport('EXHAUSTED: temp ladder on assertion|toBe — 3 draws, never won\nSUMMARY: assertions are the wall.');
    expect(r!.exhausted).toHaveLength(1);
    expect(r!.summary).toBe('assertions are the wall.');
    expect(parseMetaReport('nothing structured here')).toBeNull();
    const page = formatMetaPage(d, r);
    // Observation, never instruction.
    expect(page).toContain('do not reproduce shapes already tried');
    expect(page).not.toMatch(/you must|apply this/i);
    expect(page).toContain('assertions are the wall');
    // SET 82 — bounded for a small model; the SHAPES and the verdict survive
    // truncation, the tallies are what gets cut.
    expect(page.length).toBeLessThanOrEqual(META_PAGE_CAP);
    // No engine at all → the page still names the never-solved ground.
    expect(formatMetaPage(d, null)).toContain('Never solved across runs');
  });

  it('runs as a second resident agent with its own engine; failure is contained', async () => {
    const metaPrompts: string[] = [];
    const dossiers: string[] = [];
    const llm = {
      async encodeFeatures() { return makeSpec(); },
      async generateTests() { return { content: '', parts: { imports: [], cases: [] } }; },
      async fixTestCases(_s: unknown, _f: unknown, req: { name: string }[]) {
        const n = req[0]!.name;
        return { cases: [{ name: n, kind: (n === 'zero' ? 'edge' : 'behavior') as 'edge' | 'behavior',
          body: n === 'zero' ? 'expect(add(7, 0)).toBe(7);' : 'expect(add(2, 3)).toBe(5);' }] };
      },
      async generateImplementation() { return [{ path: 'src/adder.ts', content: WRONG }]; },
      async repair(i: RepairInput) {
        dossiers.push(i.failureOutput ?? '');
        return [{ path: 'src/adder.ts', content: RIGHT }];
      },
      async summarizeMeta(p: string) {
        metaPrompts.push(p);
        return 'EXHAUSTED: subtraction shapes — never won\nSUMMARY: the arithmetic direction is the open question.';
      },
    } as unknown as LlmClient;

    const res = await runTier1Job({ prompt: 'adder', llm, runSuite: makeEvalSuiteRunner() });
    expect(res.metrics.metaWatcherSyntheses).toBeGreaterThanOrEqual(1);
    expect(metaPrompts[0]).toContain('Metasupercache —');
    // Its page reached the repair dossier as advisory search-space evidence.
    expect(dossiers.some(d => /Page meta — do not reproduce shapes already tried/.test(d))).toBe(true);
    expect(res.problems).toEqual([]);
  });

  it('a throwing meta engine is contained — run unaffected, digest still used', async () => {
    const llm = {
      async encodeFeatures() { return makeSpec(); },
      async generateTests() { return { content: '', parts: { imports: [], cases: [] } }; },
      async fixTestCases(_s: unknown, _f: unknown, req: { name: string }[]) {
        const n = req[0]!.name;
        return { cases: [{ name: n, kind: (n === 'zero' ? 'edge' : 'behavior') as 'edge' | 'behavior',
          body: n === 'zero' ? 'expect(add(7, 0)).toBe(7);' : 'expect(add(2, 3)).toBe(5);' }] };
      },
      async generateImplementation() { return [{ path: 'src/adder.ts', content: WRONG }]; },
      async repair(_i: RepairInput) { return [{ path: 'src/adder.ts', content: RIGHT }]; },
      async summarizeMeta() { throw new Error('meta engine exploded'); },
    } as unknown as LlmClient;
    const res = await runTier1Job({ prompt: 'adder', llm, runSuite: makeEvalSuiteRunner() });
    expect(res.metrics.metaWatcherSyntheses).toBeGreaterThanOrEqual(1);
    expect(res.metrics.metaWatcherReadings).toBe(0);
    // SET 88 — containment is no longer silent. The digest still stands, and
    // the line now NAMES what threw instead of quietly reporting a digest.
    expect(res.log.some(e =>
      /^meta-watcher: summary engine unavailable \(.*meta engine exploded/.test(e.message)
      && /deterministic digest over \d+ cross-run draws/.test(e.message))).toBe(true);
    expect(res.metrics.metaWatcherEngineFailures).toBeGreaterThan(0);
    expect(res.problems).toEqual([]);
  });
});
