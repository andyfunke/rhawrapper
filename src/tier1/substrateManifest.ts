/**
 * Compiler substrate manifest — the versioned seam between the deterministic
 * substrate (this side) and the encode layer (Codex's side).
 *
 * The manifest is a FLAT, content-hashed descriptor list: every catalog
 * template, case-grammar chord, delimiter oracle entry, repair oracle route,
 * solution-stratum row, and mechanical handler gets exactly one descriptor
 * derived mechanically from the frozen tables. Consumers (encode) read it
 * read-only; they never import substrate internals.
 *
 * Versioning: catalogHash is sha256 over the stable serialization of the
 * constituent frozen tables; catalogVersion = `sub-1.<hash8>` — reproducible
 * from content alone, so a table change is detectable by diffing versions.
 *
 * Every descriptor carries proofOracleId — the mutation-farm section that
 * kills (certifies) it — or null where the member is advisory (hints,
 * strata) rather than executable. Doctrine 4: per-member certification,
 * never aggregate.
 */
import { createHash } from 'node:crypto';
import { ERROR_CATALOG } from './errorCatalog.generated';
import { DELIMITER_ORACLE } from './delimiterOracle.generated';
import { CASE_GRAMMAR } from './caseGrammar.generated';
import { REPAIR_ORACLE } from './repairOracle.generated';
import { SOLUTION_STRATA } from './solutionStrata.generated';

// ---------------------------------------------------------------------------
// Contract types (schemaVersion 1 — additive changes only, ever).
// ---------------------------------------------------------------------------

export type SubstratePhase = 'ir' | 'rha';
export type SubstrateAuthority = 'deterministic' | 'model-assisted';
export type SubstrateCostClass = 'zero-token' | 'cpu' | 'model-draw';

export interface CompilerSubstrateEntry {
  /** Stable descriptor id, namespaced by member kind: catalog:/chord:/…. */
  id: string;
  /** Pipeline phase the member serves: test construction (ir) or repair (rha). */
  phase: SubstratePhase;
  inputKinds: string[];
  outputKinds: string[];
  applicabilityTags: string[];
  /** Grammar productions this member realizes (chords: their own id). */
  grammarProductions: string[];
  /** Mutation-farm section certifying this member, or null when advisory. */
  proofOracleId: string | null;
  authority: SubstrateAuthority;
  costClass: SubstrateCostClass;
  /** Member ids this member must never co-fire with. */
  incompatibilities: string[];
}

export interface CompilerSubstrateManifest {
  schemaVersion: 1;
  catalogVersion: string;
  catalogHash: string;
  entries: CompilerSubstrateEntry[];
}

// ---------------------------------------------------------------------------
// Stable hashing over constituent tables.
// ---------------------------------------------------------------------------

function stableSerialize(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableSerialize).join(',')}]`;
  if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    return `{${Object.keys(obj).sort().map((k) => `${JSON.stringify(k)}:${stableSerialize(obj[k])}`).join(',')}}`;
  }
  return JSON.stringify(value) ?? 'null';
}

export function computeCatalogHash(): string {
  const payload = stableSerialize({
    errorCatalog: ERROR_CATALOG,
    delimiterOracle: DELIMITER_ORACLE,
    caseGrammar: CASE_GRAMMAR,
    repairOracle: REPAIR_ORACLE,
    solutionStrata: SOLUTION_STRATA,
  });
  return createHash('sha256').update(payload).digest('hex');
}

// ---------------------------------------------------------------------------
// Handler descriptors — mirrors mutationFarm.MUTANTS (the kill list). The
// farm is the certification; these descriptors are how consumers discover
// the capability. Known-gaps are listed with authority deterministic and a
// 'known-gap' tag: they are the enumerated backlog, not hidden fallthrough.
// ---------------------------------------------------------------------------

const HANDLER_DESCRIPTORS: ReadonlyArray<{
  slug: string;
  classKey: string;
  knownGap?: boolean;
  note?: string;
}> = [
  { slug: 'throw-mismatch-literal-loosen', classKey: 'throw-mismatch|toThrow' },
  {
    slug: 'throw-mismatch-stub-sentinel-no-throw',
    classKey: 'throw-mismatch|toThrow',
    note: 'more-specific stub-sentinel shape; dispatch tries it before literal-loosen',
  },
  { slug: 'assertion-rejects-sync-throw', classKey: 'assertion|rejects' },
  { slug: 'assign-const-unique', classKey: 'runtime|assign-const' },
  { slug: 'missing-new-insert', classKey: 'catalog-drift|missing-new|*' },
  { slug: 'jest-to-vi', classKey: 'undefined-symbol|jest' },
  { slug: 'spec-constant-tobe', classKey: 'assertion|toBe' },
  { slug: 'known-gap-assertion-toequal', classKey: 'assertion|toEqual', knownGap: true },
  { slug: 'known-gap-undefined-symbol-no-exporter', classKey: 'undefined-symbol|*', knownGap: true },
];

// ---------------------------------------------------------------------------
// Builder.
// ---------------------------------------------------------------------------

export function buildSubstrateManifest(): CompilerSubstrateManifest {
  const entries: CompilerSubstrateEntry[] = [];

  for (const e of ERROR_CATALOG) {
    entries.push({
      id: `catalog:${e.id}`,
      phase: 'rha',
      inputKinds: ['failure-message'],
      outputKinds: ['classification'],
      applicabilityTags: [e.stratum, e.source],
      grammarProductions: [],
      proofOracleId: 'mutation-farm:catalog-chain',
      authority: 'deterministic',
      costClass: 'zero-token',
      incompatibilities: [],
    });
  }

  for (const c of CASE_GRAMMAR) {
    entries.push({
      id: `chord:${c.id}`,
      phase: 'ir',
      inputKinds: ['planned-case'],
      outputKinds: ['case-body'],
      applicabilityTags: [c.invariant, c.spine, c.subjectShape, c.literalFamily, c.polarity],
      grammarProductions: [c.id],
      proofOracleId: 'mutation-farm:chord-verify',
      authority: 'deterministic',
      costClass: 'cpu',
      incompatibilities: [],
    });
  }

  for (const d of DELIMITER_ORACLE) {
    entries.push({
      id: `delimiter:${d.id}`,
      phase: 'rha',
      inputKinds: ['suite-content', 'error-hint'],
      outputKinds: ['healed-content'],
      applicabilityTags: [d.kind],
      grammarProductions: [],
      proofOracleId: 'mutation-farm:delimiter-kill',
      authority: 'deterministic',
      costClass: 'zero-token',
      incompatibilities: [],
    });
  }

  for (const r of REPAIR_ORACLE) {
    entries.push({
      id: `repair:${r.id}`,
      phase: 'rha',
      inputKinds: ['classified-failure'],
      outputKinds: ['repair-route', 'repair-hint'],
      applicabilityTags: [r.category, r.route],
      grammarProductions: [],
      proofOracleId: null,
      authority: 'deterministic',
      costClass: 'zero-token',
      incompatibilities: [],
    });
  }

  for (const s of SOLUTION_STRATA) {
    entries.push({
      id: `strata:${s.classFamily}`,
      phase: 'rha',
      inputKinds: ['class-key'],
      outputKinds: ['strategy-order'],
      applicabilityTags: ['empirical'],
      grammarProductions: [],
      proofOracleId: null,
      authority: 'deterministic',
      costClass: 'cpu',
      incompatibilities: [],
    });
  }

  for (const h of HANDLER_DESCRIPTORS) {
    entries.push({
      id: `handler:${h.slug}`,
      phase: 'rha',
      inputKinds: ['classified-failure', 'artifact', 'frozen-suite'],
      outputKinds: h.knownGap ? ['refusal'] : ['mechanical-fix'],
      applicabilityTags: [h.classKey, ...(h.knownGap ? ['known-gap'] : ['kill-verified'])],
      grammarProductions: [],
      proofOracleId: 'mutation-farm:handler-kill',
      authority: 'deterministic',
      costClass: 'zero-token',
      incompatibilities: [],
    });
  }

  const catalogHash = computeCatalogHash();
  return {
    schemaVersion: 1,
    catalogVersion: `sub-1.${catalogHash.slice(0, 8)}`,
    catalogHash,
    entries,
  };
}
