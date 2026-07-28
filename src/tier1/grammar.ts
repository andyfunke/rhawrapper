/**
 * SET 65 — synthesis grammar for IR fill (flagged: gates.grammarEnabled).
 *
 * An invariant taxonomy generalizes the clade templates: deterministic gates
 * (case kind + signature + spec tokens) choose the invariant, the skeleton is
 * a parseable test body with typed holes, and the LLM fills holes ONLY. A
 * conformant draw is re-emitted by deterministic reassembly (skeleton +
 * validated fills), so stray prose, imports, and parse poison cannot survive
 * even when the model emits them. Born-red vacuousness is impossible by
 * construction: every skeleton calls the symbol under test.
 */
import { isLiteralArgs } from './traceCapture';

export type InvariantId =
  | 'existence'
  | 'roundtrip'
  | 'idempotence'
  | 'determinism'
  | 'boundary'
  | 'rejection'
  | 'ordering'
  | 'referential-integrity'
  | 'error-contract'
  | 'state-transition'
  | 'uses-dep'
  | 'rate-window';

/** Hole marker: ⟨NAME⟩ — outside any legal TS token space. */
const HOLE = (name: string) => `⟨${name}⟩`;

/**
 * Structural skeleton per invariant. SYM is substituted at render; each hole
 * is validated at conform time (ARGS/ARGS2 literal-only, EXPECT literal-only).
 * Every skeleton invokes SYM — a filled skeleton can never be vacuous.
 */
const SKELETONS: Record<InvariantId, string> = {
  existence: `expect(typeof SYM(${HOLE('ARGS')})).toBe(${HOLE('EXPECT')});`,
  determinism: `expect(SYM(${HOLE('ARGS')})).toEqual(SYM(${HOLE('ARGS')}));`,
  idempotence: `expect(SYM(SYM(${HOLE('ARGS')}))).toEqual(SYM(${HOLE('ARGS')}));`,
  boundary: `expect(SYM(${HOLE('ARGS')})).toEqual(${HOLE('EXPECT')});`,
  rejection: `expect(() => SYM(${HOLE('ARGS')})).toThrow();`,
  'error-contract': `expect(() => SYM(${HOLE('ARGS')})).toThrow(${HOLE('EXPECT')});`,
  ordering: `expect(SYM(${HOLE('ARGS')})).toEqual(${HOLE('EXPECT')});`,
  'referential-integrity': `const input = ${HOLE('ARGS')};\nexpect(SYM(input)).not.toBe(input);`,
  'state-transition': `expect(SYM(${HOLE('ARGS')})).toEqual(${HOLE('EXPECT')});\nexpect(SYM(${HOLE('ARGS2')})).toEqual(${HOLE('EXPECT2')});`,
  roundtrip: `expect(SYM(${HOLE('ARGS')})).toEqual(${HOLE('EXPECT')});`,
  'uses-dep': `expect(SYM(${HOLE('ARGS')})).toEqual(${HOLE('EXPECT')});`,
  // SET 69 — time-boundary invariant with injected-clock scaffolding: the
  // clock is a plain closure, never a real timer. The window boundary is the
  // assertion: allowed before the advance, decided again after it.
  'rate-window': [
    `let now = 0;`,
    `const clock = () => now;`,
    `const limited = SYM(${HOLE('ARGS')}, clock);`,
    `expect(limited(${HOLE('KEY')})).toEqual(${HOLE('EXPECT')});`,
    `now += ${HOLE('ADVANCE')};`,
    `expect(limited(${HOLE('KEY')})).toEqual(${HOLE('EXPECT2')});`,
  ].join('\n'),
};

/**
 * Deterministic invariant gate: case kind + name/license tokens. First entry
 * is the rendered skeleton; the full set is reported for provenance.
 */
export function chooseInvariants(opts: {
  name: string;
  kind: string;
  license?: string | null;
}): InvariantId[] {
  const t = `${opts.name} ${opts.license ?? ''}`.toLowerCase();
  const out: InvariantId[] = [];
  // SET 69 — time-boundary semantics gate first: rate limits are counters +
  // clocks, maximally testable under an injected clock.
  if (/rate.?limit|sliding\s+window|throttl|per\s+(second|minute|hour|day)/.test(t)) out.push('rate-window');
  if (/throw|invalid|reject|error|fail|refuse/.test(t)) out.push('rejection', 'error-contract');
  if (/idempotent|twice|re-appl|stable under/.test(t)) out.push('idempotence');
  if (/sort|order|sequence|rank/.test(t)) out.push('ordering');
  if (/determinis|same input|consistent|repeatab/.test(t)) out.push('determinism');
  if (/clone|copy|mutat|immutab|reference/.test(t)) out.push('referential-integrity');
  if (/round.?trip|encode.*decode|parse.*format/.test(t)) out.push('roundtrip');
  if (/state|transition|then|after/.test(t) && /sequence|second|next/.test(t)) out.push('state-transition');
  if (opts.kind === 'edge') out.push('boundary');
  out.push('boundary');
  return [...new Set(out)];
}

export interface RenderedSkeleton {
  invariant: InvariantId;
  symbol: string;
  /** Parseable body with ⟨HOLE⟩ markers. */
  body: string;
  holes: string[];
}

export function renderSkeleton(invariant: InvariantId, symbol: string): RenderedSkeleton {
  const body = SKELETONS[invariant].replace(/SYM/g, symbol);
  const holes = [...body.matchAll(/⟨([A-Z0-9]+)⟩/g)].map(m => m[1]!);
  return { invariant, symbol, body, holes };
}

/** Prompt block instructing a holes-only fill. */
export function skeletonPrompt(sk: RenderedSkeleton): string {
  return [
    `Synthesis grammar — invariant "${sk.invariant}". Emit EXACTLY this skeleton with each ⟨HOLE⟩ replaced by a literal value; every other character verbatim. No imports, no prose.`,
    sk.body,
  ].join('\n');
}

/**
 * Conform a drawn body to the skeleton: flexible whitespace, holes captured,
 * fills validated (literal-only), then DETERMINISTIC REASSEMBLY — the
 * accepted body is the skeleton with validated fills, never the raw draw.
 */
export function conformDrawToSkeleton(
  draw: string,
  sk: RenderedSkeleton,
): { fills: Record<string, string>; body: string } | null {
  // Order matters: escape → relax whitespace → wrap punctuation → THEN inject
  // hole captures (whose own syntax must never be rewritten by earlier steps).
  const pattern = sk.body
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/\s+/g, '\\s*')
    // Optional whitespace at every punctuation boundary — draws may space
    // where the skeleton doesn't; the reassembled body stays canonical.
    .replace(/(\\\(|\\\)|\\\.|;|,)/g, m => `\\s*${m}\\s*`)
    .replace(/⟨([A-Z0-9]+)⟩/g, '([\\s\\S]{1,160}?)');
  const m = new RegExp(pattern).exec(draw.trim());
  if (!m) return null;
  const fills: Record<string, string> = {};
  for (let i = 0; i < sk.holes.length; i++) {
    const name = sk.holes[i]!;
    const val = (m[i + 1] ?? '').trim();
    if (!val || !isLiteralArgs(val)) return null;
    // Same hole name appearing twice (determinism/idempotence) must agree.
    if (fills[name] != null && fills[name] !== val) return null;
    fills[name] = val;
  }
  let body = sk.body;
  for (const [name, val] of Object.entries(fills)) {
    body = body.split(`⟨${name}⟩`).join(val);
  }
  return { fills, body };
}

export function formatGrammarConform(caseName: string, invariant: InvariantId): string {
  return `grammar: case "${caseName}" conformed to ${invariant} skeleton (holes-only, reassembled)`;
}

export function formatGrammarFallback(caseName: string): string {
  return `grammar fallback: case "${caseName}" accepted freeform (draw did not conform to skeleton)`;
}
