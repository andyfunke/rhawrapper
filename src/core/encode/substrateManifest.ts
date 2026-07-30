/**
 * Read-only seam between the encode compiler and Kimi's enumerated backend
 * substrata.  This module deliberately contains data contracts only: encode
 * must never import a repair handler or execute an applicability predicate.
 */

export type SubstrateAuthority = 'deterministic' | 'model-proposed' | 'advisory';
export type SubstrateCostClass = 'cpu' | 'zero-token' | 'model';

export interface CompilerSubstrateDescriptor {
  /** Stable catalog identity, e.g. "testgen:model-schema-construct". */
  id: string;
  /** Pipeline phase that owns the production. */
  phase: string;
  inputKinds: string[];
  outputKinds: string[];
  /** Declarative tags only. Runtime functions are forbidden at this seam. */
  applicabilityTags: string[];
  /** Grammar production ids whose holes this substrate can fill. */
  grammarProductions: string[];
  /** Stable identifier for the backend proof oracle. */
  proofOracleId: string;
  authority: SubstrateAuthority;
  costClass: SubstrateCostClass;
  incompatibilities: string[];
}

export interface CompilerSubstrateManifest {
  schemaVersion: 1;
  catalogVersion: string;
  /** Hash of canonical catalog bytes, supplied by the producer. */
  catalogHash: string;
  entries: readonly CompilerSubstrateDescriptor[];
}

export const EMPTY_SUBSTRATE_MANIFEST: Readonly<CompilerSubstrateManifest> =
  Object.freeze({
    schemaVersion: 1,
    catalogVersion: 'unavailable',
    catalogHash: 'unavailable',
    entries: Object.freeze([]),
  });

export interface ManifestProblem {
  path: string;
  message: string;
}

const IDENT = /^[a-z0-9][a-z0-9:._/-]*$/i;
const SHA256 = /^[a-f0-9]{64}$/i;

/**
 * Deterministic boundary validation. A missing manifest is represented by the
 * explicit EMPTY_SUBSTRATE_MANIFEST; malformed producer data is never treated
 * as an empty/healthy catalog.
 */
export function validateSubstrateManifest(
  manifest: CompilerSubstrateManifest,
): ManifestProblem[] {
  const problems: ManifestProblem[] = [];
  if (manifest.schemaVersion !== 1) {
    problems.push({ path: 'schemaVersion', message: 'must equal 1' });
  }
  if (!manifest.catalogVersion.trim()) {
    problems.push({ path: 'catalogVersion', message: 'must be non-empty' });
  }
  if (
    manifest.catalogHash !== 'unavailable'
    && !SHA256.test(manifest.catalogHash)
  ) {
    problems.push({
      path: 'catalogHash',
      message: 'must be a lowercase/uppercase SHA-256 hex digest',
    });
  }
  if (manifest.catalogHash === 'unavailable' && manifest.entries.length > 0) {
    problems.push({
      path: 'catalogHash',
      message: 'cannot be unavailable when catalog entries are present',
    });
  }

  const seen = new Set<string>();
  manifest.entries.forEach((entry, index) => {
    const at = `entries[${index}]`;
    if (!IDENT.test(entry.id)) {
      problems.push({ path: `${at}.id`, message: 'must be a stable identifier' });
    } else if (seen.has(entry.id)) {
      problems.push({ path: `${at}.id`, message: `duplicate id ${entry.id}` });
    }
    seen.add(entry.id);
    if (!entry.phase.trim()) {
      problems.push({ path: `${at}.phase`, message: 'must be non-empty' });
    }
    if (!entry.proofOracleId.trim()) {
      problems.push({ path: `${at}.proofOracleId`, message: 'must be non-empty' });
    }
    for (const [field, values] of [
      ['inputKinds', entry.inputKinds],
      ['outputKinds', entry.outputKinds],
      ['applicabilityTags', entry.applicabilityTags],
      ['grammarProductions', entry.grammarProductions],
      ['incompatibilities', entry.incompatibilities],
    ] as const) {
      if (values.some(value => !value.trim())) {
        problems.push({ path: `${at}.${field}`, message: 'must not contain empty values' });
      }
      if (new Set(values).size !== values.length) {
        problems.push({ path: `${at}.${field}`, message: 'must not contain duplicates' });
      }
    }
  });
  return problems;
}

/** Select catalog entries without granting them authority they do not have. */
export function substratesForProduction(
  manifest: CompilerSubstrateManifest,
  productionId: string,
): CompilerSubstrateDescriptor[] {
  return manifest.entries
    .filter(entry => entry.grammarProductions.includes(productionId))
    .slice()
    .sort((a, b) => {
      const rank = (authority: SubstrateAuthority) =>
        authority === 'deterministic' ? 0 : authority === 'model-proposed' ? 1 : 2;
      return rank(a.authority) - rank(b.authority) || a.id.localeCompare(b.id);
    });
}
