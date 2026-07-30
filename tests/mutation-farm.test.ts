import { describe, expect, it } from 'vitest';
import { diffAgainstBaseline, runMutationFarm } from '../src/tier1/mutationFarm';
import { MUTATION_FARM_BASELINE } from '../src/tier1/mutationFarm.generated';

describe('mutation farm', () => {
  const report = runMutationFarm();

  it('has zero regressions against the frozen baseline (doctrine 4)', () => {
    const { regressions } = diffAgainstBaseline(report, MUTATION_FARM_BASELINE);
    expect(regressions).toEqual([]);
  });

  it('kills every handler mutant designed as a kill', () => {
    const kills = report.rows.filter(
      (r) => r.section === 'handler-kill' && r.expected === 'fixed',
    );
    expect(kills.length).toBeGreaterThanOrEqual(7);
    for (const row of kills) {
      expect(row.kill, `${row.id}: ${row.note ?? ''}`).toBe(true);
      expect(row.actual).toBe('fixed');
    }
  });

  it('keeps known-gaps pinned refused (enumeration backlog, not LLM fallthrough)', () => {
    const gaps = report.rows.filter(
      (r) => r.section === 'handler-kill' && r.expected === 'refused',
    );
    expect(gaps.length).toBeGreaterThanOrEqual(2);
    for (const row of gaps) {
      expect(row.actual, `${row.id} flipped — update the pin`).toBe('refused');
      expect(row.kill).toBe(true);
    }
  });

  it('certifies every frozen chord', () => {
    const chords = report.rows.filter((r) => r.section === 'chord-verify');
    expect(chords.length).toBeGreaterThanOrEqual(400);
    expect(chords.every((r) => r.kill)).toBe(true);
  });

  it('certifies the catalog classification chain modulo pinned shadow misses', () => {
    const chain = report.rows.filter((r) => r.section === 'catalog-chain');
    expect(chain.length).toBeGreaterThan(100);
    // Pinned: broader patterns shadow 7 more-specific templates (pattern-order
    // backlog — see misses list in scripts/gen-mutation-farm output).
    const misses = chain.filter((r) => !r.kill);
    expect(misses.length).toBeLessThanOrEqual(7);
    for (const m of misses) expect(m.note).toMatch(/^stolen by /);
  });
});
