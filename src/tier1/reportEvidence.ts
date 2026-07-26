/**
 * SET 34 — Report diagnostics: every verdict carries claim-bound evidence.
 *
 * Admission rule: a datum enters the report only if it (a) substantiates a
 * specific claim, (b) is bounded (snippets ≤120 / parse ≤80, names not
 * contents, aggregates not dumps), and (c) changes what a reader would DO next.
 *
 * Kept free of `testExec`/sucrase so the web UI can import collectors safely.
 */
import type { FeatureSpec } from '../core/types';
import type { PlannedCase } from './planSuite';
import { TESTGEN_TEMPLATES } from './testgenOracle.generated';
import { nameTokenOverlap, signatureSimilarity } from './superbuffer';

/** ±120-char seam window — SET 34a explicit budget. */
export const SEAM_DUMP_RADIUS = 120;
/** Offending parse snippet bound — SET 34b. */
export const PARSE_SNIPPET_MAX = 80;

/** Seam dump shape (produced by `dumpConcatenationSeams` in testExec). */
export interface SeamDump {
  leftPath: string;
  rightPath: string;
  /** Bounded window around the join (≤ 2*radius + 1). */
  snippet: string;
}

export function formatSeamDumpLine(d: SeamDump): string {
  return `seam-dump: ${d.leftPath} ⨝ ${d.rightPath} · «${d.snippet}»`;
}

/**
 * SET 36g — sync fingerprint of a program state for seam-dump dedupe.
 * Not cryptographic; only needs collision resistance within one run.
 */
export function programStateHash(files: { path: string; content: string }[], test: { path: string; content: string }): string {
  const s = [...files, test].map(f => `${f.path}\0${f.content}`).join('\n');
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

/**
 * SET 36g — seam dumps are for genuine parse-class attribution-miss only.
 * Runtime/load crashes (36a position payload) suppress them entirely.
 */
export function shouldEmitSeamDumps(crashMessage: string): boolean {
  const first = (crashMessage.split('\n')[0] ?? '').trim();
  if (/^crash while loading /.test(first)) return false;
  if (/^crash while executing /.test(first)) return false;
  // Position-attributed wrappers already carry the stack; seams add noise.
  if (/\bat\s+.+:\d+/.test(crashMessage) && /Invalid regular expression|is not defined|TypeError|ReferenceError/i.test(crashMessage)) {
    return false;
  }
  return true;
}

/** Verbatim crash + seam dumps attached to an attribution-miss claim. */
export function formatAttributionMissEvidence(opts: {
  miss: string;
  crashMessage: string;
  seams: SeamDump[];
  /** SET 36g — program hash; first emission carries dumps, repeats reference it. */
  programHash?: string;
  /** SET 36g — when true, omit dumps (runtime/load position payload replaces them). */
  suppressSeams?: boolean;
  /** SET 36g — prior emission of the same program hash; emit a reference only. */
  seamRefHash?: string;
}): string[] {
  const crash = opts.crashMessage.replace(/\s+/g, ' ').trim().slice(0, 240);
  const lines = [opts.miss, `crash: ${crash}`];
  if (opts.suppressSeams || !shouldEmitSeamDumps(opts.crashMessage)) {
    return lines;
  }
  if (opts.seamRefHash) {
    lines.push(`seam-dump: (see program ${opts.seamRefHash})`);
    return lines;
  }
  if (opts.programHash) {
    lines.push(`seam-dump-program: ${opts.programHash}`);
  }
  lines.push(...opts.seams.map(formatSeamDumpLine));
  return lines;
}

export function formatParseEvidence(
  error: string,
  body: string,
): { firstLine: string; snippet: string } {
  const firstLine = (error.split('\n')[0] ?? 'unparseable').trim().slice(0, 120);
  const pos = /\((\d+):(\d+)\)/.exec(error);
  let snippet: string;
  if (pos) {
    const lines = body.split('\n');
    const lineIdx = Math.max(0, parseInt(pos[1]!, 10) - 1);
    const col = Math.max(0, parseInt(pos[2]!, 10) - 1);
    const line = lines[lineIdx] ?? body;
    const start = Math.max(0, col - Math.floor(PARSE_SNIPPET_MAX / 2));
    snippet = line.slice(start, start + PARSE_SNIPPET_MAX);
  } else {
    snippet = body.replace(/\s+/g, ' ').trim().slice(0, PARSE_SNIPPET_MAX);
  }
  if (!snippet) snippet = '(empty)';
  return { firstLine, snippet };
}

/**
 * Drop reason with parse payload (SET 34b).
 * Full problem line: `case "N" dropped — unparseable: <line> at "<snip>" (coverage reduced)`.
 */
export function formatUnparseableDropReason(error: string, body: string): string {
  const { firstLine, snippet } = formatParseEvidence(error, body);
  return `dropped — unparseable: ${firstLine} at "${snippet}"`;
}

/** Canonical encode-output bytes for the sha256-8 tripwire (SET 34c). */
export function encodeOutputCanonical(spec: FeatureSpec): string {
  return JSON.stringify({
    title: spec.title,
    features: spec.features.map(f => ({
      id: f.id,
      name: f.name,
      description: f.description,
      deps: [...f.deps],
      edgeCases: [...f.edgeCases],
      exports: f.exports.map(e => ({ file: e.file, symbol: e.symbol })),
      files: [...f.files],
      testFile: f.testFile,
    })),
  });
}

/** First 8 hex chars of SHA-256 (Web Crypto; browser + Node). */
export async function sha256Hex8(text: string): Promise<string> {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) throw new Error('crypto.subtle required for SET 34c spec hash');
  const digest = await subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)]
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 8);
}

/**
 * `spec: <sha256-8> of encode output — matches run <id> | NEW carve`
 */
export function formatSpecHashLine(hash8: string, matchingRunId: string | null): string {
  const tail = matchingRunId ? `matches run ${matchingRunId}` : 'NEW carve';
  return `spec: ${hash8} of encode output — ${tail}`;
}

export function resolveSpecHashMatch(
  hash8: string,
  prior: readonly { runId: string; hash: string }[] | undefined,
): string | null {
  if (!prior?.length) return null;
  const hit = prior.find(p => p.hash === hash8);
  return hit?.runId ?? null;
}

export type EfficacyBucket = { cases: number; filled: number };

/**
 * `buffer had templates: N cases, M filled (X%) · no templates: N', M' (X'%)`
 */
export function formatSuperbufferEfficacy(
  withTemplates: EfficacyBucket,
  withoutTemplates: EfficacyBucket,
): string {
  const pct = (m: number, n: number) => (n === 0 ? 0 : Math.round((100 * m) / n));
  const a = withTemplates;
  const b = withoutTemplates;
  return (
    `buffer had templates: ${a.cases} cases, ${a.filled} filled (${pct(a.filled, a.cases)}%)`
    + ` · no templates: ${b.cases} cases, ${b.filled} filled (${pct(b.filled, b.cases)}%)`
  );
}

/** `planner bypass: N matching templates unused` */
export function formatPlannerBypass(n: number): string {
  return `planner bypass: ${n} matching templates unused`;
}

/**
 * Count corpus templates that match planned cases by signature/family/license
 * overlap — the SET 34e tripwire when the plan still reports 0 substrate-templated.
 * Read-only over the oracle; does not call applyTemplates.
 */
export function countMatchingTemplatesForPlan(
  planCases: readonly PlannedCase[],
  edgeTexts: readonly string[] = [],
): number {
  if (!planCases.length) return 0;
  const matched = new Set<string>();
  for (const t of TESTGEN_TEMPLATES) {
    for (const p of planCases) {
      const sig = p.signature
        ? {
          name: p.signature.name,
          params: p.signature.params.map(x => x.type),
          returnType: p.signature.returnType,
        }
        : null;
      const soft = signatureSimilarity(sig, t, p.symbol);
      const nameHit =
        nameTokenOverlap(t.family, p.name) >= 0.25
        || nameTokenOverlap(t.license, p.license) >= 0.25
        || edgeTexts.some(e => nameTokenOverlap(t.license, e) >= 0.25);
      if (soft > 0 || nameHit) {
        matched.add(t.id);
        break;
      }
    }
  }
  return matched.size;
}

/** Evidence prefixes admitted into the report / export evidence section. */
const EVIDENCE_PREFIXES = [
  'attribution-miss:',
  'crash:',
  'seam-dump:',
  'seam-dump-program:',
  'spec:',
  'buffer had templates:',
  'planner bypass:',
] as const;

export function isReportEvidenceLine(message: string): boolean {
  const m = message.trim();
  return EVIDENCE_PREFIXES.some(p => m.startsWith(p))
    || /dropped — unparseable:/.test(m);
}

export type CollectedReportEvidence = {
  attributionMiss: string[];
  seamDumps: string[];
  crashLines: string[];
  specHash: string | null;
  efficacy: string | null;
  plannerBypass: string[];
  parseDrops: string[];
  /** Flat list in stable report order for rendering / export. */
  lines: string[];
};

/** Pull claim-bound evidence lines from pipeline events (+ optional problems). */
export function collectReportEvidence(
  events: readonly { message: string }[],
  problems: readonly string[] = [],
): CollectedReportEvidence {
  const attributionMiss: string[] = [];
  const seamDumps: string[] = [];
  const crashLines: string[] = [];
  const plannerBypass: string[] = [];
  const parseDrops: string[] = [];
  let specHash: string | null = null;
  let efficacy: string | null = null;

  const consider = (raw: string) => {
    const m = raw.trim();
    if (m.startsWith('attribution-miss:')) attributionMiss.push(m);
    else if (m.startsWith('seam-dump:')) seamDumps.push(m);
    else if (m.startsWith('crash:')) crashLines.push(m);
    else if (m.startsWith('spec:') && m.includes('of encode output')) specHash = m;
    else if (m.startsWith('buffer had templates:')) efficacy = m;
    else if (m.startsWith('planner bypass:')) plannerBypass.push(m);
    else if (/dropped — unparseable:/.test(m)) parseDrops.push(m);
  };

  for (const e of events) consider(e.message);
  for (const p of problems) consider(p);

  const lines = [
    ...attributionMiss,
    ...crashLines,
    ...seamDumps,
    ...(specHash ? [specHash] : []),
    ...(efficacy ? [efficacy] : []),
    ...plannerBypass,
    ...parseDrops,
  ];

  return {
    attributionMiss,
    seamDumps,
    crashLines,
    specHash,
    efficacy,
    plannerBypass,
    parseDrops,
    lines,
  };
}
