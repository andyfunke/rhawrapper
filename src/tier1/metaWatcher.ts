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

  return {
    records: records.length,
    corpses: hashes.size,
    classes,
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
  const lines = [
    `Metasupercache — ${d.records} recorded draws across runs, ${d.corpses} distinct shapes.`,
  ];
  if (d.layers.length) {
    lines.push('By layer: ' + d.layers.map(l => `${l.layer} ${l.draws} draws (${l.parsed} parsed)`).join(', '));
  }
  if (d.temps.length) {
    lines.push('By temperature: ' + d.temps.map(t => `t=${t.temp} ${t.draws} draws, mean score ${t.meanScore}`).join('; '));
  }
  if (d.classes.length) {
    lines.push('By class: ' + d.classes
      .map(c => `${c.classKey} ${c.draws} draws${c.everWon ? `, best ${c.bestScore}@t=${c.bestTemp}` : ', NEVER won'}`)
      .join('; '));
  }
  if (d.intractable.length) {
    lines.push(`Never cracked in ≥3 attempts: ${d.intractable.join(', ')}`);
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

/** Advisory page — negative/positive search-space evidence, never instruction. */
export function formatMetaPage(d: MetaDigest, r: MetaReport | null): string {
  const head = 'Page meta — cross-run search space already covered (OBSERVATION ONLY; do not repeat exhausted shapes):';
  const body = [formatMetaDigest(d)];
  if (r) {
    if (r.summary) body.push(`Summary: ${r.summary}`);
    for (const e of r.exhausted) body.push(`Exhausted: ${e}`);
    for (const p of r.productive) body.push(`Productive: ${p}`);
  }
  return `${head}\n${body.join('\n')}`.slice(0, 1200);
}

export function formatMetaWatchEvent(d: MetaDigest, r: MetaReport | null, read: boolean): string {
  if (read && r) {
    return `meta-watcher: fresh reading — ${r.exhausted.length} exhausted, ${r.productive.length} productive over ${d.records} cross-run draws (advisory)`;
  }
  return `meta-watcher: deterministic digest over ${d.records} cross-run draws, ${d.corpses} distinct shapes${r ? ' (reading reused)' : ''}`;
}
