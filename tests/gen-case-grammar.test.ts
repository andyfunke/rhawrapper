import { describe, expect, it } from 'vitest';
import { CASE_GRAMMAR } from '../src/tier1/caseGrammar.generated';
import { lookupChord, verifyChordBody } from '../src/tier1/caseGrammarChords';

describe('case-grammar chord table (frozen)', () => {
  it('ships a substantial verified table', () => {
    expect(CASE_GRAMMAR.length).toBeGreaterThanOrEqual(400);
  });

  it('has unique chord ids', () => {
    const ids = new Set(CASE_GRAMMAR.map((c) => c.id));
    expect(ids.size).toBe(CASE_GRAMMAR.length);
  });

  it('every frozen chord re-passes the gen-time oracle (doctrine 4)', () => {
    const failures = CASE_GRAMMAR
      .map((c) => ({ id: c.id, why: verifyChordBody(c) }))
      .filter((r) => r.why != null);
    expect(failures).toEqual([]);
  });

  it('rate-window chords are always staged + clock-injected', () => {
    const rw = CASE_GRAMMAR.filter((c) => c.invariant === 'rate-window');
    expect(rw.length).toBeGreaterThan(0);
    for (const c of rw) {
      expect(c.spine).toBe('staged');
      expect(c.subjectShape).toBe('clock-injected');
    }
  });

  it('every invariant has at least one chord', () => {
    const invariants = new Set(CASE_GRAMMAR.map((c) => c.invariant));
    for (const inv of [
      'existence', 'determinism', 'idempotence', 'boundary', 'rejection',
      'error-contract', 'ordering', 'referential-integrity', 'state-transition',
      'roundtrip', 'uses-dep', 'rate-window',
    ]) {
      expect(invariants.has(inv as never), `missing invariant ${inv}`).toBe(true);
    }
  });

  it('lookupChord exact-matches a known chord', () => {
    const hit = lookupChord(CASE_GRAMMAR, {
      invariant: 'determinism',
      subjectShape: 'fn-unary',
      literalFamily: 'typical',
      polarity: 'positive',
      spinePreference: ['bound'],
    });
    expect(hit).not.toBeNull();
    expect(hit!.chord.id).toBe('determinism/bound/fn-unary/typical/positive');
    expect(hit!.degraded).toEqual([]);
  });

  it('lookupChord degrades along the explicit ladder, never silently', () => {
    // boundary + staged does not exist → spine degrades.
    const spineHit = lookupChord(CASE_GRAMMAR, {
      invariant: 'boundary',
      subjectShape: 'fn-unary',
      literalFamily: 'typical',
      polarity: 'positive',
      spinePreference: ['staged', 'bound', 'direct'],
    });
    expect(spineHit).not.toBeNull();
    expect(spineHit!.degraded.some((d) => d.startsWith('spine:'))).toBe(true);

    // existence has no negative polarity → polarity degrades.
    const polHit = lookupChord(CASE_GRAMMAR, {
      invariant: 'existence',
      subjectShape: 'fn-unary',
      literalFamily: 'typical',
      polarity: 'negative',
    });
    expect(polHit).not.toBeNull();
    expect(polHit!.degraded.some((d) => d.startsWith('polarity:'))).toBe(true);
  });
});
