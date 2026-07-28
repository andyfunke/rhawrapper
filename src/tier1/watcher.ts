/**
 * SET 75 — the watcher: a DUMB agent in the agentic sense (Andy, 2026-07-27:
 * "not an LLM watcher agent, a dumb agent … and an LLM just powers it every
 * applicable epoch-cycle").
 *
 * Everything about the agent is deterministic: when it fires (epoch boundary),
 * what it reads (the supergit ledger, whole-artifact), how it digests that
 * into evidence, what shape it may emit, and what happens to the output
 * (advisory context page — never a validator, never auto-admitted). The LLM
 * supplies ONE interpretation per epoch over a digest it did not choose.
 *
 * This is L2 doctrine turned on the run's own history instead of a single
 * finding: the digest is the schema, the ledger is the evidence, and the
 * model executes a procedure rather than reasoning free-hand.
 */
import type { LedgerRow } from '../core/types';

/** Epoch label — the deterministic firing points. */
export type WatchEpoch = 'ir' | 'build' | 'rha';

export interface ArtifactShape {
  path: string;
  bytes: number;
  exports: string[];
}

/**
 * Deterministic digest of the run so far. Computed from the ledger + the
 * artifact with ZERO model involvement; useful on its own even when the
 * model call is unavailable or unparseable.
 */
export interface EpochDigest {
  epoch: WatchEpoch;
  nodes: number;
  /** classKey → occurrences, most frequent first. */
  recurringClasses: { classKey: string; count: number }[];
  /** Repairs that healed a class which then recurred — the oscillation set. */
  oscillating: { classKey: string; heals: number; recurrences: number }[];
  /** Fixes attributed by layer, from repair-node summaries. */
  layerMix: { L1: number; L2: number; L3: number; L4: number };
  /** Features with the widest forward blast radius (dependency edges out). */
  hotDependencies: { featureId: string; downstream: number }[];
  /** Findings still open at this epoch. */
  unhealed: { featureId: string; classKey: string; summary: string }[];
  /** Whole-artifact shape: what actually exists right now. */
  artifact: ArtifactShape[];
}

const LAYER_RE = /^(L[1-4])\b/;

/** Build the digest. Pure, deterministic, 0 tokens. */
export function buildEpochDigest(opts: {
  epoch: WatchEpoch;
  rows: readonly LedgerRow[];
  artifact: { path: string; content: string }[];
}): EpochDigest {
  const { rows } = opts;
  const errors = rows.filter(r => r.type === 'error');
  const repairs = rows.filter(r => r.type === 'repair');

  const counts = new Map<string, number>();
  for (const e of errors) {
    if (!e.bugClass) continue;
    counts.set(e.bugClass, (counts.get(e.bugClass) ?? 0) + 1);
  }
  const recurringClasses = [...counts.entries()]
    .map(([classKey, count]) => ({ classKey, count }))
    .sort((a, b) => b.count - a.count || a.classKey.localeCompare(b.classKey))
    .slice(0, 12);

  // Oscillation: a class healed at least once that keeps coming back.
  const healsByClass = new Map<string, number>();
  for (const r of repairs) {
    if (!r.bugClass) continue;
    healsByClass.set(r.bugClass, (healsByClass.get(r.bugClass) ?? 0) + 1);
  }
  const oscillating = [...healsByClass.entries()]
    .map(([classKey, heals]) => ({ classKey, heals, recurrences: counts.get(classKey) ?? 0 }))
    .filter(o => o.heals >= 1 && o.recurrences > o.heals)
    .sort((a, b) => (b.recurrences - b.heals) - (a.recurrences - a.heals))
    .slice(0, 8);

  const layerMix = { L1: 0, L2: 0, L3: 0, L4: 0 };
  for (const r of repairs) {
    const m = LAYER_RE.exec(r.summary);
    if (m) layerMix[m[1] as keyof typeof layerMix]++;
  }

  // Forward blast radius per feature, from edge rows → spec-node features.
  const specFeature = new Map<string, string>();
  for (const r of rows) if (r.type === 'spec' && r.featureId) specFeature.set(r.id, r.featureId);
  const downstreamCount = new Map<string, number>();
  for (const r of rows) {
    if (r.type !== 'edge' || !r.edgeFrom) continue;
    const fid = specFeature.get(r.edgeFrom);
    if (!fid) continue;
    downstreamCount.set(fid, (downstreamCount.get(fid) ?? 0) + 1);
  }
  const hotDependencies = [...downstreamCount.entries()]
    .map(([featureId, downstream]) => ({ featureId, downstream }))
    .sort((a, b) => b.downstream - a.downstream || a.featureId.localeCompare(b.featureId))
    .slice(0, 6);

  // Open findings = error nodes with no later repair for the same feature+class.
  const unhealed: EpochDigest['unhealed'] = [];
  for (const e of errors) {
    const healed = repairs.some(r =>
      r.featureId === e.featureId && r.bugClass === e.bugClass && r.step > e.step);
    if (!healed && e.featureId) {
      unhealed.push({ featureId: e.featureId, classKey: e.bugClass ?? 'unclassified', summary: e.summary });
    }
  }

  const artifact = opts.artifact.map(f => ({
    path: f.path,
    bytes: f.content.length,
    exports: [...f.content.matchAll(/export\s+(?:async\s+)?(?:function|class|const|type|interface)\s+([A-Za-z_$][\w$]*)/g)]
      .map(m => m[1]!)
      .slice(0, 12),
  }));

  return {
    epoch: opts.epoch,
    nodes: rows.length,
    recurringClasses,
    oscillating,
    layerMix,
    hotDependencies,
    unhealed: unhealed.slice(0, 12),
    artifact,
  };
}

/** Human/model-readable rendering of the digest — the agent's fixed input. */
export function formatDigest(d: EpochDigest): string {
  const lines: string[] = [
    `Supergit state at epoch "${d.epoch}" — ${d.nodes} ledger nodes.`,
    `Repair layer mix: L1(mechanical)=${d.layerMix.L1} L2(schema-guided)=${d.layerMix.L2} L3(free-permutation)=${d.layerMix.L3} L4(entropy-reset)=${d.layerMix.L4}`,
  ];
  if (d.recurringClasses.length) {
    lines.push('Recurring failure classes: '
      + d.recurringClasses.map(c => `${c.classKey}×${c.count}`).join(', '));
  }
  if (d.oscillating.length) {
    lines.push('Oscillating (healed then returned): '
      + d.oscillating.map(o => `${o.classKey} (${o.heals} heals / ${o.recurrences} sightings)`).join(', '));
  }
  if (d.hotDependencies.length) {
    lines.push('Widest blast radius: '
      + d.hotDependencies.map(h => `${h.featureId}→${h.downstream}`).join(', '));
  }
  if (d.unhealed.length) {
    lines.push('Still open: '
      + d.unhealed.map(u => `${u.featureId}/${u.classKey}`).join(', '));
  }
  if (d.artifact.length) {
    lines.push('Artifact: '
      + d.artifact.map(a => `${a.path}(${a.bytes}b: ${a.exports.join(',') || 'no exports'})`).join('; '));
  }
  return lines.join('\n');
}

export const WATCH_SYSTEM = [
  'You are a static observer of a code-generation run. You do not repair, choose, or instruct.',
  'From the deterministic digest, name the recurring IDIOMS (habits the generator repeats),',
  'TROPES (failure shapes that keep reappearing), and SCHEMES (structural strategies that are working).',
  'Every claim must cite evidence present in the digest. Say only what the digest supports.',
  'Return JSON only.',
].join(' ');

export function watchPrompt(d: EpochDigest): string {
  return [
    formatDigest(d),
    '',
    'Report in EXACTLY this format, one item per line, no prose:',
    'IDIOM: <habit> — <evidence from the digest>',
    'TROPE: <recurring failure shape> — <evidence>',
    'SCHEME: <structural strategy that is working> — <evidence>',
    'UNION: <one-sentence state of the union>',
  ].join('\n');
}

export interface WatchReport {
  idioms: string[];
  tropes: string[];
  schemes: string[];
  union: string;
}

/** Deterministic parse. Anything unparseable yields null → digest-only. */
export function parseWatchReport(raw: string): WatchReport | null {
  const grab = (tag: string) => raw
    .split('\n')
    .map(l => l.trim())
    .filter(l => l.toUpperCase().startsWith(`${tag}:`))
    .map(l => l.slice(tag.length + 1).trim())
    .filter(Boolean)
    .slice(0, 6);
  const idioms = grab('IDIOM');
  const tropes = grab('TROPE');
  const schemes = grab('SCHEME');
  const union = grab('UNION')[0] ?? '';
  if (!idioms.length && !tropes.length && !schemes.length && !union) return null;
  return { idioms, tropes, schemes, union };
}

/**
 * The advisory page. Framed as OBSERVATION, never instruction — a watcher
 * that started dictating repairs would be an LLM judge by the back door.
 */
export function formatUnionPage(d: EpochDigest, r: WatchReport | null): string {
  const head = `Page union — state of the union at epoch "${d.epoch}" (OBSERVATION ONLY; advisory context, not instruction):`;
  const body = [formatDigest(d)];
  if (r) {
    if (r.union) body.push(`State of the union: ${r.union}`);
    for (const i of r.idioms) body.push(`Idiom: ${i}`);
    for (const t of r.tropes) body.push(`Trope: ${t}`);
    for (const s of r.schemes) body.push(`Scheme: ${s}`);
  }
  return `${head}\n${body.join('\n')}`.slice(0, 1400);
}

export function formatWatchEvent(d: EpochDigest, r: WatchReport | null): string {
  return r
    ? `watcher @ ${d.epoch}: ${r.idioms.length} idioms, ${r.tropes.length} tropes, ${r.schemes.length} schemes over ${d.nodes} ledger nodes (advisory)`
    : `watcher @ ${d.epoch}: deterministic digest only over ${d.nodes} ledger nodes (no model reading)`;
}
