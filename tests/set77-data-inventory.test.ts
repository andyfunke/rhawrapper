/**
 * SET 77 — data inventory (Andy, 2026-07-27: "every detail that we capture,
 * take inventory as to whether we are using the data. and whether that data
 * is decipherable. like if we just have {parse; $token/.mil} or {trope: 50}
 * that's useless").
 *
 * Two standing rules, enforced here:
 *  1. NO WRITE-ONLY CAPTURE — a field we record must be read by something.
 *  2. NO UNDECIPHERABLE OUTPUT — anything shown to a model or a human states
 *     its denominator and its meaning. Bare counts and bare ratios fail.
 *
 * The audit that produced this set found three dead fields: the draw BODIES
 * (captured, never read), `exhibitHash` (captured, never read), and
 * handler-candidate `fixtures` (assembled, never read).
 */
import { describe, expect, it } from 'vitest';
import { buildMetaDigest, formatMetaDigest, formatMetaPage } from '../src/tier1/metaWatcher';
import { buildEpochDigest, formatDigest } from '../src/tier1/watcher';
import { promoteLessonsToHandlerCandidates } from '../src/tier1/handlerCandidate';
import { Tier1Supergit } from '../src/tier1/supergit';
import type { MetaCandidateRecord } from '../src/tier1/metaSb';

const DEAD_BODY = 'export function add(a: number, b: number): number { return a - b; }';
const LIVE_BODY = 'export function add(a: number, b: number): number { return a + b; }';

describe('SET 77 rule 1 — nothing captured is write-only', () => {
  it('draw BODIES are read back and rendered verbatim, with a verdict', () => {
    const records: MetaCandidateRecord[] = [
      { classKey: 'assertion|toBe', layer: 'L3', temp: 0.3, score: 0, findings: 2,
        parseStatus: 'parsed', hash: 'h1', body: DEAD_BODY },
      { classKey: 'assertion|toBe', layer: 'L3', temp: 1.0, score: 2, findings: 0,
        parseStatus: 'parsed', hash: 'h2', body: LIVE_BODY },
    ];
    const d = buildMetaDigest(records);
    // The shapes come back out — not just their scores.
    expect(d.deadShapes[0]!.body).toContain('return a - b');
    expect(d.deadShapes[0]!.why).toBe('left 2 findings unfixed');
    expect(d.winningShapes[0]!.body).toContain('return a + b');
    const text = formatMetaDigest(d);
    expect(text).toContain('Shapes already tried and DEAD (do not reproduce these)');
    expect(text).toContain('return a - b');
    expect(text).toContain('Shapes that WORKED');
    expect(text).toContain('return a + b');
  });

  it('unparseable and crashed bodies say WHY they died, in words', () => {
    const d = buildMetaDigest([
      { classKey: 'x', layer: 'L3', temp: 0.3, score: 0, findings: 1, parseStatus: 'unparseable', hash: 'a', body: 'const x = )(' },
      { classKey: 'y', layer: 'L3', temp: 0.3, score: 0, findings: 1, parseStatus: 'crashed', hash: 'b', body: 'throw new Error()' },
    ]);
    expect(d.deadShapes.map(s => s.why).sort()).toEqual(['did not parse', 'did not run']);
  });

  it('exhibitHash is read: repeated failures on ONE node are named as such', () => {
    const same = 'exhibit-abc';
    const d = buildMetaDigest([
      { classKey: 'assertion|toBe', layer: 'L3', temp: 0.3, score: 0, findings: 1, parseStatus: 'parsed', hash: 'a', exhibitHash: same },
      { classKey: 'assertion|toBe', layer: 'L3', temp: 0.7, score: 0, findings: 1, parseStatus: 'parsed', hash: 'b', exhibitHash: same },
      { classKey: 'assertion|toBe', layer: 'L3', temp: 1.0, score: 0, findings: 1, parseStatus: 'parsed', hash: 'c', exhibitHash: same },
    ]);
    expect(d.stuckNodes[0]).toMatchObject({ exhibitHash: same, failedDraws: 3 });
    expect(formatMetaDigest(d)).toContain('the node itself is the obstacle, not the draws');
  });

  it('handler-candidate fixtures exist and carry a real before→after pair', () => {
    const promoted = promoteLessonsToHandlerCandidates([
      { classKey: 'assertion|toBe', editShape: 'reset swap-operator', beforeSnippet: DEAD_BODY, afterSnippet: LIVE_BODY },
      { classKey: 'assertion|toBe', editShape: 'reset swap-operator', beforeSnippet: DEAD_BODY, afterSnippet: LIVE_BODY },
      { classKey: 'assertion|toBe', editShape: 'reset swap-operator', beforeSnippet: DEAD_BODY, afterSnippet: LIVE_BODY },
    ]);
    expect(promoted).toHaveLength(1);
    // Previously assembled and read by NOTHING; now the runner emits it.
    expect(promoted[0]!.fixtures[0]).toEqual({ before: DEAD_BODY, after: LIVE_BODY });
  });
});

describe('SET 77 rule 2 — output is decipherable', () => {
  const sg = new Tier1Supergit();
  const f1 = sg.recordNode({ type: 'spec', featureId: 'F1', summary: 'F1 add' });
  const f2 = sg.recordNode({ type: 'spec', featureId: 'F2', summary: 'F2 double' });
  sg.recordEdge(f1, f2);
  const e1 = sg.recordNode({ type: 'error', featureId: 'F1', bugClass: 'assertion|toBe', summary: 'expected 5' });
  sg.recordNode({ type: 'repair', featureId: 'F1', causeId: e1, bugClass: 'assertion|toBe', status: 'healed', summary: 'L1 substrate (0 tok): x' });
  sg.recordNode({ type: 'error', featureId: 'F1', bugClass: 'assertion|toBe', summary: 'expected 5 again' });
  const text = formatDigest(buildEpochDigest({
    epoch: 'rha', rows: sg.allRows(), featureId: 'F1',
    artifact: [{ path: 'src/adder.ts', content: LIVE_BODY }],
  }));

  it('every number carries its denominator and its meaning', () => {
    // Layer mix: shares, not `L1=1 L2=0`.
    expect(text).toContain('1 of 1 were deterministic substrate fixes costing no tokens');
    // Recurrence: says what the number counts.
    expect(text).toContain('by number of separate sightings');
    // Oscillation: states the consequence in words.
    expect(text).toContain('the fix is not holding');
    // Blast radius: says what the arrow meant.
    expect(text).toContain('changing F1 affects 1 dependent node');
    // Artifact: says what the bytes and exports are.
    expect(text).toMatch(/src\/adder\.ts is \d+ bytes and exports add/);
  });

  it('no bare key:number fragments survive in model-facing text', () => {
    // The shapes Andy called out: `{trope: 50}` / `L1=3` / `F1→2` / `x(120b)`.
    expect(text).not.toMatch(/\bL[1-4]=\d/);
    expect(text).not.toMatch(/\w+→\d/);
    expect(text).not.toMatch(/\(\d+b:/);
    expect(text).not.toMatch(/×\d+(,|$)/);
  });

  it('meta page explains never-solved rather than printing a bare tally', () => {
    const d = buildMetaDigest([
      { classKey: 'assertion|toBe', layer: 'L3', temp: 0.3, score: 0, findings: 1, parseStatus: 'parsed', hash: 'a' },
      { classKey: 'assertion|toBe', layer: 'L3', temp: 0.7, score: 0, findings: 1, parseStatus: 'parsed', hash: 'b' },
      { classKey: 'assertion|toBe', layer: 'L3', temp: 1.0, score: 0, findings: 1, parseStatus: 'parsed', hash: 'c' },
    ]);
    const page = formatMetaPage(d, null);
    expect(page).toContain('NEVER solved in 3 draws across all runs');
    expect(page).toContain('this temperature has never produced a passing draw');
    expect(page).not.toMatch(/meanScore/);
    // Repeats are explained, not just subtracted.
    const withRepeats = formatMetaDigest(buildMetaDigest([
      { classKey: 'k', layer: 'L3', temp: 0.3, score: 0, findings: 1, parseStatus: 'parsed', hash: 'same' },
      { classKey: 'k', layer: 'L3', temp: 0.3, score: 0, findings: 1, parseStatus: 'parsed', hash: 'same' },
    ]));
    expect(withRepeats).toContain('exact repeats already rejected without execution');
  });
});
