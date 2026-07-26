/**
 * SET 17 — Superbuffer: substrate-sourced entropy for un-enumerated classes.
 *
 * When a failure/case has NO oracle entry (no-handler / freeform), the substrate
 * constructs a bound from its correctness corpus — frozen cases, clade templates,
 * adjacent lessons, sibling feature cases — then the LLM enumerates K candidates
 * inside that bound. Zero tokens for assembly; algorithm still selects by fitness.
 */
import type { FeatureNode, FeatureSpec, GeneratedFile } from '../core/types';
import type { IRCaseGen, IRParts } from '../core/irScaffold';
import type { Tier1Lesson } from './substrate';
import { TESTGEN_TEMPLATES } from './testgenOracle.generated';
import type { TestgenTemplate } from './testgenOracle.generated';
import { lookupRepairOracle } from './repairOracle.generated';

/** Soft token budget for the assembled buffer (~4 chars/token heuristic). */
export const SUPERBUFFER_TOKEN_CAP = 1200;

export interface SuperbufferContext {
  spec: FeatureSpec;
  feature: FeatureNode;
  parts: IRParts | null;
  stubs: GeneratedFile[];
  lessons: Tier1Lesson[];
  /** Sibling features' frozen IR parts (same run). */
  siblingParts: Map<string, IRParts>;
  /**
   * SET 36d — sibling implementations already in the artifact (build stage).
   * Packed under the same token cap as case siblings.
   */
  siblingImpls?: GeneratedFile[];
  /** Case name or classKey the buffer is for. */
  target: string;
  /** Optional signature for similarity scoring. */
  signature?: { name: string; params: string[]; returnType: string } | null;
}

export interface SuperbufferAssembly {
  templates: { id: string; family: string; body: string; score: number }[];
  lessons: Tier1Lesson[];
  siblingCases: { featureId: string; name: string; body: string; score: number }[];
  /** SET 36d — sibling impl snippets packed into the buffer. */
  siblingImpls: { path: string; body: string }[];
  frozenCases: { name: string; body: string }[];
  stubSignatures: string[];
  /** Count of stub signatures actually packed into promptBlock (≤ stubSignatures.length). */
  packedStubCount: number;
  /** Approximate tokens under SUPERBUFFER_TOKEN_CAP. */
  approxTokens: number;
  promptBlock: string;
  logLine: string;
}

export interface CladePromotionProposal {
  family: string;
  patternKey: string;
  /** In-run: superbuffer wins for this pattern. Cross-run: consecutive failed runs. */
  wins: number;
  /** Auto-drafted fixture pair (body under test + case body). */
  draft: { stubSketch: string; caseBody: string };
  featureId: string;
  ts: string;
  /**
   * SET 31d — provenance of the signal: an in-run superbuffer win-streak
   * (SET 17 original) vs a cross-run recurrence scan over stored run
   * records (SET 31d). Optional/omitted for pre-31d callers.
   */
  source?: 'in-run-win' | 'cross-run-failure';
  /** SET 31d — run ids contributing to a cross-run failure streak. */
  runIds?: string[];
}

/** Deterministic name-token overlap (Jaccard on alphanumeric tokens). */
export function nameTokenOverlap(a: string, b: string): number {
  const tok = (s: string) => new Set(
    s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/).filter(Boolean),
  );
  const A = tok(a);
  const B = tok(b);
  if (!A.size || !B.size) return 0;
  let inter = 0;
  for (const t of A) if (B.has(t)) inter++;
  return inter / (A.size + B.size - inter);
}

/** Signature-shape similarity: arity match + return-type token overlap + name overlap. */
export function signatureSimilarity(
  sig: { name: string; params: string[]; returnType: string } | null | undefined,
  template: TestgenTemplate,
  symbolHint?: string,
): number {
  if (!sig) {
    return symbolHint ? nameTokenOverlap(symbolHint, template.family) * 0.3 : 0;
  }
  const arity = sig.params.length === template.paramCount ? 1
    : 1 - Math.min(1, Math.abs(sig.params.length - template.paramCount) / 3);
  let typeScore = 0;
  const n = Math.min(sig.params.length, template.paramTypes.length);
  if (n > 0) {
    let hits = 0;
    for (let i = 0; i < n; i++) {
      const a = sig.params[i]!.toLowerCase().replace(/\s+/g, '');
      const b = template.paramTypes[i]!.toLowerCase().replace(/\s+/g, '');
      if (a === b || a.includes(b) || b.includes(a)) hits++;
    }
    typeScore = hits / Math.max(sig.params.length, template.paramTypes.length);
  } else if (sig.params.length === 0 && template.paramCount === 0) {
    typeScore = 1;
  }
  const retA = sig.returnType.toLowerCase().replace(/\s+/g, '');
  const retB = template.returnType.toLowerCase().replace(/\s+/g, '');
  const retScore = retA === retB || retA.includes(retB) || retB.includes(retA) ? 1 : 0;
  const nameScore = Math.max(
    nameTokenOverlap(sig.name, template.family),
    nameTokenOverlap(sig.name, template.id),
    symbolHint ? nameTokenOverlap(symbolHint, template.family) : 0,
  );
  return 0.35 * arity + 0.3 * typeScore + 0.15 * retScore + 0.2 * nameScore;
}

function approxTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

/** True when the classKey has no enumerated repair-oracle entry (optional oracle). */
export function isNoHandlerClass(classKey: string | undefined | null): boolean {
  if (!classKey) return true;
  try {
    return lookupRepairOracle(classKey) == null;
  } catch {
    return true;
  }
}

/**
 * Assemble a capped superbuffer for a freeform / no-handler target.
 * Deterministic; 0 tokens.
 */
export function assembleSuperbuffer(ctx: SuperbufferContext): SuperbufferAssembly {
  const frozenCases = (ctx.parts?.cases ?? []).map(c => ({
    name: c.name,
    body: c.body.slice(0, 240),
  }));

  // SET 28c — stub scaffolding always exists by this point (assembled at
  // encode time, well before any IR fill draw); the earlier "(0 stubs, …)"
  // symptom was a signature-EXTRACTION gap, not an ordering bug: only
  // `export function` declarations were recognized, so schema/Model
  // features (interface / class / type / const exports — no functions at
  // all) always reported 0 even though ctx.stubs was fully populated.
  const stubSignatures: string[] = [];
  for (const stub of ctx.stubs) {
    for (const m of stub.content.matchAll(
      /export\s+(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)\s*:\s*([^{;]+)/g,
    )) {
      stubSignatures.push(`${m[1]}(${m[2]}): ${m[3]!.trim()}`);
    }
    for (const m of stub.content.matchAll(/export\s+class\s+([A-Za-z_$][\w$]*)/g)) {
      stubSignatures.push(`class ${m[1]}`);
    }
    for (const m of stub.content.matchAll(/export\s+interface\s+([A-Za-z_$][\w$]*)/g)) {
      stubSignatures.push(`interface ${m[1]}`);
    }
    for (const m of stub.content.matchAll(/export\s+type\s+([A-Za-z_$][\w$]*)\s*=\s*([^;]+);/g)) {
      stubSignatures.push(`type ${m[1]} = ${m[2]!.trim()}`);
    }
    for (const m of stub.content.matchAll(/export\s+const\s+([A-Za-z_$][\w$]*)\s*:\s*([^=]+)=/g)) {
      stubSignatures.push(`${m[1]}: ${m[2]!.trim()}`);
    }
  }

  const symbolHint = ctx.signature?.name
    ?? ctx.feature.exports[0]?.symbol
    ?? ctx.target;

  const scoredTemplates = TESTGEN_TEMPLATES
    .map(t => ({
      id: t.id,
      family: t.family,
      body: t.body.replace(/SYM/g, symbolHint).slice(0, 200),
      score: signatureSimilarity(ctx.signature, t, symbolHint),
    }))
    .filter(t => t.score > 0.15)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  const targetPrefix = ctx.target.split('|')[0] ?? ctx.target;
  const scoredLessons = ctx.lessons
    .filter(l => {
      const p = l.classKey.split('|')[0] ?? '';
      return p === targetPrefix
        || l.classKey.startsWith(targetPrefix)
        || targetPrefix.startsWith(p)
        || nameTokenOverlap(l.classKey, ctx.target) > 0.2;
    })
    .slice(0, 8);

  const siblingCases: SuperbufferAssembly['siblingCases'] = [];
  for (const [fid, parts] of ctx.siblingParts) {
    if (fid === ctx.feature.id) continue;
    for (const c of parts.cases) {
      const score = Math.max(
        nameTokenOverlap(c.name, ctx.target),
        nameTokenOverlap(c.clade?.family ?? '', ctx.target),
        c.clade?.branch === 'freeform' ? 0.1 : 0.05,
      );
      if (score < 0.12) continue;
      siblingCases.push({
        featureId: fid,
        name: c.name,
        body: c.body.slice(0, 200),
        score,
      });
    }
  }
  siblingCases.sort((a, b) => b.score - a.score);
  const topSiblings = siblingCases.slice(0, 6);

  // SET 36d — sibling implementations (build stage) scored by path/symbol overlap.
  const scoredImpls = (ctx.siblingImpls ?? [])
    .filter(f => !ctx.feature.files.includes(f.path))
    .map(f => ({
      path: f.path,
      body: f.content.slice(0, 280),
      score: Math.max(
        nameTokenOverlap(f.path, ctx.target),
        nameTokenOverlap(f.path, symbolHint),
        nameTokenOverlap(f.content.slice(0, 120), symbolHint),
      ),
    }))
    .filter(f => f.score > 0.05 || (ctx.siblingImpls?.length ?? 0) <= 4)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  // Pack under token cap (priority: stubs → frozen → templates → lessons → siblings → impls).
  const lines: string[] = [
    'Superbuffer — verified correctness algorithms for similar structures.',
    'Enumerate idiopathic edge cases / apply the analogous strategy to THIS node.',
    '',
  ];
  let tokens = approxTokens(lines.join('\n'));
  const take = (block: string): boolean => {
    const t = approxTokens(block);
    if (tokens + t > SUPERBUFFER_TOKEN_CAP) return false;
    lines.push(block);
    tokens += t;
    return true;
  };

  let keptStubCount = 0;
  if (stubSignatures.length) {
    const packed = stubSignatures.slice(0, 8);
    if (take(`Stub signatures:\n${packed.map(s => `- ${s}`).join('\n')}`)) {
      keptStubCount = packed.length;
    }
  }
  const keptFrozen: typeof frozenCases = [];
  for (const c of frozenCases) {
    if (take(`Frozen case "${c.name}":\n${c.body}`)) keptFrozen.push(c);
  }
  const keptTemplates: typeof scoredTemplates = [];
  for (const t of scoredTemplates) {
    if (take(`Clade template ${t.id} (${t.family}, score=${t.score.toFixed(2)}):\n${t.body}`)) {
      keptTemplates.push(t);
    }
  }
  const keptLessons: Tier1Lesson[] = [];
  for (const l of scoredLessons) {
    if (take(`Lesson [${l.classKey}]: ${l.idiom} → ${l.resolution}`)) keptLessons.push(l);
  }
  const keptSiblings: typeof topSiblings = [];
  for (const s of topSiblings) {
    if (take(`Sibling ${s.featureId} "${s.name}":\n${s.body}`)) keptSiblings.push(s);
  }
  const keptImpls: { path: string; body: string }[] = [];
  for (const impl of scoredImpls) {
    if (take(`Sibling impl ${impl.path}:\n${impl.body}`)) {
      keptImpls.push({ path: impl.path, body: impl.body });
    }
  }

  const promptBlock = lines.join('\n');
  // SET 34f — name WHICH templates/lessons were pulled (ids/family names,
  // not contents) so clade efficacy is auditable per case.
  const tplNames = [...new Set(keptTemplates.map(t => t.family))];
  const lessonNames = [...new Set(keptLessons.map(l => {
    const head = l.classKey.split('|')[0] ?? l.classKey;
    return head.slice(0, 48);
  }))];
  const tplProv = keptTemplates.length
    ? `${keptTemplates.length} templates [${tplNames.join(', ')}]`
    : `${keptTemplates.length} templates`;
  const lessonProv = keptLessons.length
    ? `${keptLessons.length} lessons [${lessonNames.join(', ')}]`
    : `${keptLessons.length} lessons`;
  const implProv = keptImpls.length ? `, ${keptImpls.length} impls` : '';
  const logLine =
    `superbuffer: assembled (${keptStubCount} stubs, ${keptFrozen.length} frozen, `
    + `${tplProv}, ${lessonProv}, `
    + `${keptSiblings.length} siblings${implProv}) for "${ctx.target}"`;

  return {
    templates: keptTemplates,
    lessons: keptLessons,
    siblingCases: keptSiblings,
    siblingImpls: keptImpls,
    frozenCases: keptFrozen,
    stubSignatures,
    packedStubCount: keptStubCount,
    approxTokens: tokens,
    promptBlock,
    logLine,
  };
}

/** Prompt fragment for fixTestCases / repair failureOutput. */
export function formatSuperbufferForPrompt(assembly: SuperbufferAssembly): string {
  return assembly.promptBlock;
}

/** Stable key for freeform pattern compounding (≥3 wins → clade promotion). */
export function freeformPatternKey(opts: {
  classKey?: string;
  caseName?: string;
  cladeFamily?: string;
}): string {
  if (opts.cladeFamily && opts.cladeFamily !== 'freeform') {
    return `family:${opts.cladeFamily}`;
  }
  if (opts.classKey) return `class:${opts.classKey.split('|').slice(0, 2).join('|')}`;
  if (opts.caseName) return `case:${opts.caseName.toLowerCase().replace(/\s+/g, '-')}`;
  return 'freeform:unknown';
}

export function shouldProposeCladePromotion(wins: number): boolean {
  return wins >= 3;
}

export function draftCladePromotion(opts: {
  patternKey: string;
  featureId: string;
  wins: number;
  caseBody?: string;
  stubSketch?: string;
  source?: CladePromotionProposal['source'];
  runIds?: string[];
}): CladePromotionProposal {
  const family = opts.patternKey.replace(/^(family|class|case):/, '').slice(0, 48) || 'freeform-promoted';
  const proposal: CladePromotionProposal = {
    family,
    patternKey: opts.patternKey,
    wins: opts.wins,
    draft: {
      stubSketch: (opts.stubSketch ?? 'export function SYM(...args: unknown[]): unknown { throw new Error("stub"); }').slice(0, 400),
      caseBody: (opts.caseBody ?? 'expect(SYM()).toBeDefined();').slice(0, 400),
    },
    featureId: opts.featureId,
    ts: new Date().toISOString(),
  };
  if (opts.source) proposal.source = opts.source;
  if (opts.runIds) proposal.runIds = opts.runIds;
  return proposal;
}

/** SET 31d — the honesty line for a promotion candidate (in-run win-streak or cross-run loss-streak). */
export function formatCladeCandidateMessage(proposal: CladePromotionProposal): string {
  return proposal.source === 'in-run-win'
    ? `clade-candidate: "${proposal.family}" (won ${proposal.wins} times this run)`
    : `clade-candidate: "${proposal.family}" (failed ${proposal.wins} consecutive runs)`;
}

/** Pick an IRCaseGen-shaped sibling/frozen body as a freeform fill hint (0 tok). */
export function nearestFreeformBodies(parts: IRParts | null, limit = 3): IRCaseGen[] {
  if (!parts) return [];
  return parts.cases
    .filter(c => (c.clade?.branch ?? 'freeform') === 'freeform')
    .slice(0, limit);
}
