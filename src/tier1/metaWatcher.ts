/**
 * SET 76 — the META-WATCHER (Andy, 2026-07-27: "Oh fuck we need another
 * passive agent to summarize the metasupercache").
 *
 * Same dumb-agent contract as the run watcher, pointed at the OTHER memory:
 * the metasupercache is cross-run candidate history — every draw ever taken,
 * what layer took it, at what temperature, how it scored, and whether it
 * parsed. Raw, that is thousands of rows nobody can read. Digested, it says
 * which shapes are already dead, which temperatures actually pay, and which
 * classes have never once been beaten.
 *
 * Deterministic: trigger (a draw about to be submitted), evidence (the meta
 * records), digest, output shape, disposition (advisory page). The LLM
 * supplies one reading per material change; no model → the digest stands.
 */
import type { MetaCandidateRecord } from './metaSb';

export interface MetaDigest {
  /** Records considered. */
  records: number;
  /** Distinct normalized draw hashes — the corpse population. */
  corpses: number;
  /** Per classKey: draws taken, best score seen, and whether anything won. */
  classes: {
    classKey: string;
    draws: number;
    bestScore: number;
    everWon: boolean;
    /** Temperature that produced the best score. */
    bestTemp: number | null;
  }[];
  /** Per layer: draws and how often they parsed. */
  layers: { layer: string; draws: number; parsed: number }[];
  /** Temperature bands and their yield (best-score mean ×100, integer). */
  temps: { temp: number; draws: number; meanScore: number }[];
  /** Classes with many draws and zero wins — the never-cracked set. */
  intractable: string[];
  /**
   * SET 77 — the SHAPES themselves. A cache that reports "3 draws, never won"
   * tells the next draw nothing it can act on; the dead bodies do. Verbatim
   * excerpts, labeled with why they died.
   */
  deadShapes: { classKey: string; why: string; body: string }[];
  /** Shapes that actually won, for the same reason in reverse. */
  winningShapes: { classKey: string; body: string }[];
  /**
   * SET 77 — exhibit clustering: N failed draws that all saw the SAME
   * defective node. High counts mean the node is the problem, not the draws.
   */
  stuckNodes: { exhibitHash: string; failedDraws: number; classKey: string }[];
}

/** Digest the cross-run candidate memory. Pure; 0 tokens. */
export function buildMetaDigest(records: readonly MetaCandidateRecord[]): MetaDigest {
  const byClass = new Map<string, { draws: number; best: number; bestTemp: number | null; won: boolean }>();
  const byLayer = new Map<string, { draws: number; parsed: number }>();
  const byTemp = new Map<number, { draws: number; sum: number }>();
  const hashes = new Set<string>();

  for (const r of records) {
    hashes.add(r.hash);
    const c = byClass.get(r.classKey) ?? { draws: 0, best: 0, bestTemp: null, won: false };
    c.draws++;
    if (r.score > c.best) { c.best = r.score; c.bestTemp = r.temp; }
    if (r.findings === 0 && r.score > 0) c.won = true;
    byClass.set(r.classKey, c);

    const l = byLayer.get(r.layer) ?? { draws: 0, parsed: 0 };
    l.draws++;
    if (r.parseStatus === 'parsed') l.parsed++;
    byLayer.set(r.layer, l);

    const t = byTemp.get(r.temp) ?? { draws: 0, sum: 0 };
    t.draws++;
    t.sum += r.score;
    byTemp.set(r.temp, t);
  }

  const classes = [...byClass.entries()]
    .map(([classKey, v]) => ({
      classKey, draws: v.draws, bestScore: v.best, everWon: v.won, bestTemp: v.bestTemp,
    }))
    .sort((a, b) => b.draws - a.draws || a.classKey.localeCompare(b.classKey))
    .slice(0, 12);

  // SET 77 — carry the bodies out, deduped by shape, most recent first.
  const deadShapes: MetaDigest['deadShapes'] = [];
  const winningShapes: MetaDigest['winningShapes'] = [];
  const seenDead = new Set<string>();
  const seenWon = new Set<string>();
  for (const r of [...records].reverse()) {
    if (!r.body || !r.body.trim()) continue;
    const won = r.findings === 0 && r.score > 0;
    if (won && winningShapes.length < 3 && !seenWon.has(r.hash)) {
      seenWon.add(r.hash);
      winningShapes.push({ classKey: r.classKey, body: r.body.slice(0, 240) });
    } else if (!won && deadShapes.length < 4 && !seenDead.has(r.hash)) {
      seenDead.add(r.hash);
      const why = r.parseStatus !== 'parsed'
        ? `did not ${r.parseStatus === 'crashed' ? 'run' : 'parse'}`
        : `left ${r.findings} finding${r.findings === 1 ? '' : 's'} unfixed`;
      deadShapes.push({ classKey: r.classKey, why, body: r.body.slice(0, 240) });
    }
  }
  // Exhibit clustering: same defective node, many dead draws.
  const byExhibit = new Map<string, { failed: number; classKey: string }>();
  for (const r of records) {
    if (!r.exhibitHash) continue;
    if (r.findings === 0 && r.score > 0) continue;
    const e = byExhibit.get(r.exhibitHash) ?? { failed: 0, classKey: r.classKey };
    e.failed++;
    byExhibit.set(r.exhibitHash, e);
  }
  const stuckNodes = [...byExhibit.entries()]
    .filter(([, v]) => v.failed >= 3)
    .map(([exhibitHash, v]) => ({ exhibitHash, failedDraws: v.failed, classKey: v.classKey }))
    .sort((a, b) => b.failedDraws - a.failedDraws)
    .slice(0, 4);

  return {
    records: records.length,
    corpses: hashes.size,
    classes,
    deadShapes,
    winningShapes,
    stuckNodes,
    layers: [...byLayer.entries()]
      .map(([layer, v]) => ({ layer, draws: v.draws, parsed: v.parsed }))
      .sort((a, b) => a.layer.localeCompare(b.layer)),
    temps: [...byTemp.entries()]
      .map(([temp, v]) => ({ temp, draws: v.draws, meanScore: Math.round((v.sum / v.draws) * 100) / 100 }))
      .sort((a, b) => a.temp - b.temp),
    intractable: classes.filter(c => c.draws >= 3 && !c.everWon).map(c => c.classKey),
  };
}

export function formatMetaDigest(d: MetaDigest): string {
  // SET 77 — every number states its denominator and what it MEANS. A bare
  // `meanScore 0.67` or `trope: 50` is unreadable and therefore unusable.
  const lines = [
    `Metasupercache — ${d.records} draws recorded across runs; ${d.corpses} were distinct shapes`
    + (d.records > d.corpses ? ` (${d.records - d.corpses} were exact repeats already rejected without execution).` : '.'),
  ];
  for (const l of d.layers) {
    const failed = l.draws - l.parsed;
    lines.push(`Layer ${l.layer}: ${l.draws} draw${l.draws === 1 ? '' : 's'}, `
      + `${l.parsed} produced runnable code`
      + (failed > 0 ? ` and ${failed} did not parse or crashed.` : '.'));
  }
  for (const t of d.temps) {
    lines.push(`At temperature ${t.temp}: ${t.draws} draw${t.draws === 1 ? '' : 's'}, `
      + `averaging ${t.meanScore} passing assertion${t.meanScore === 1 ? '' : 's'} per draw`
      + (t.meanScore === 0 ? ' — this temperature has never produced a passing draw.' : '.'));
  }
  for (const c of d.classes.slice(0, 6)) {
    lines.push(c.everWon
      ? `Class ${c.classKey}: solved — best result ${c.bestScore} passing at temperature ${c.bestTemp}, after ${c.draws} draw${c.draws === 1 ? '' : 's'}.`
      : `Class ${c.classKey}: NEVER solved in ${c.draws} draw${c.draws === 1 ? '' : 's'} across all runs.`);
  }
  for (const n of d.stuckNodes) {
    lines.push(`${n.failedDraws} different draws against the SAME defective node all failed (${n.classKey})`
      + ' — the node itself is the obstacle, not the draws.');
  }
  if (d.winningShapes.length) {
    lines.push('Shapes that WORKED:');
    for (const w of d.winningShapes) lines.push(`  [${w.classKey}] ${w.body.replace(/\s+/g, ' ')}`);
  }
  if (d.deadShapes.length) {
    lines.push('Shapes already tried and DEAD (do not reproduce these):');
    for (const x of d.deadShapes) lines.push(`  [${x.classKey}, ${x.why}] ${x.body.replace(/\s+/g, ' ')}`);
  }
  return lines.join('\n');
}

export const META_WATCH_SYSTEM = [
  'You are summarizing a cache of past code-generation attempts across runs.',
  'From the deterministic digest, state what has been TRIED and failed, what has WORKED, and which',
  'approaches are exhausted. You do not propose fixes; you describe the search space already covered.',
  'Every claim must cite the digest. Return JSON only.',
].join(' ');

export function metaWatchPrompt(d: MetaDigest): string {
  return [
    formatMetaDigest(d),
    '',
    'Report in EXACTLY this format, one item per line, no prose:',
    'EXHAUSTED: <approach already covered and not paying> — <evidence>',
    'PRODUCTIVE: <approach that has actually won> — <evidence>',
    'SUMMARY: <one sentence on the state of the search space>',
  ].join('\n');
}

export interface MetaReport {
  exhausted: string[];
  productive: string[];
  summary: string;
}

export function parseMetaReport(raw: string): MetaReport | null {
  const grab = (tag: string) => raw.split('\n').map(l => l.trim())
    .filter(l => l.toUpperCase().startsWith(`${tag}:`))
    .map(l => l.slice(tag.length + 1).trim())
    .filter(Boolean)
    .slice(0, 6);
  const exhausted = grab('EXHAUSTED');
  const productive = grab('PRODUCTIVE');
  const summary = grab('SUMMARY')[0] ?? '';
  if (!exhausted.length && !productive.length && !summary) return null;
  return { exhausted, productive, summary };
}

/** SET 82 — hard ceiling; the dead SHAPES are the payload, not the tallies. */
export const META_PAGE_CAP = 420;

/** Advisory page — negative/positive search-space evidence, never instruction. */
export function formatMetaPage(d: MetaDigest, r: MetaReport | null): string {
  const head = 'Page meta — do not reproduce shapes already tried:';
  // The SHAPES are the payload. Tallies are context and go last, so the cap
  // never truncates the one thing a draw can actually act on.
  const body: string[] = [];
  if (r?.summary) body.push(r.summary);
  for (const x of d.deadShapes.slice(0, 2)) {
    body.push(`DEAD (${x.why}): ${x.body.replace(/\s+/g, ' ').slice(0, 110)}`);
  }
  for (const w of d.winningShapes.slice(0, 1)) {
    body.push(`WORKED: ${w.body.replace(/\s+/g, ' ').slice(0, 110)}`);
  }
  for (const n of d.stuckNodes.slice(0, 1)) {
    body.push(`${n.failedDraws} draws against the same node all failed — the node is the obstacle.`);
  }
  if (d.intractable.length) {
    body.push(`Never solved across runs: ${d.intractable.slice(0, 3).join(', ')}.`);
  }
  for (const e of (r?.exhausted ?? []).slice(0, 2)) body.push(`Exhausted: ${e}`);
  return `${head}\n${body.join('\n')}`.slice(0, META_PAGE_CAP);
}

export function formatMetaWatchEvent(
  d: MetaDigest,
  r: MetaReport | null,
  read: boolean,
  /** SET 88 — failure text when the summary engine threw or is backing off. */
  detail?: string,
): string {
  if (read && r) {
    return `meta-watcher: fresh reading — ${r.exhausted.length} exhausted, ${r.productive.length} productive over ${d.records} cross-run draws (advisory)`;
  }
  if (detail) {
    return `meta-watcher: summary engine unavailable (${detail}) — deterministic digest over ${d.records} cross-run draws, ${d.corpses} distinct shapes`;
  }
  return `meta-watcher: deterministic digest over ${d.records} cross-run draws, ${d.corpses} distinct shapes${r ? ' (reading reused)' : ''}`;
}
