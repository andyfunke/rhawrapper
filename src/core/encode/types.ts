/**
 * Canonical data grammar for the encode compiler.
 *
 * These are data contracts, not model prompts and not executable substrate
 * implementations.  Semantic fields are grounded in immutable source atoms;
 * filesystem ownership, feature ids, and stub syntax are deliberately absent
 * from FeatureDraft because deterministic assembly owns them.
 */

/** All offsets use JavaScript UTF-16 code units and all range ends are exclusive. */
export interface SourceRange {
  startOffset: number;
  endOffset: number;
  /** One-based physical line number. */
  startLine: number;
  /** One-based UTF-16 column. */
  startColumn: number;
  /** One-based physical line number. */
  endLine: number;
  /** One-based UTF-16 column. */
  endColumn: number;
}

export type SourceAtomKind = 'content' | 'blank';
export type RequirementModality =
  | 'mandatory'
  | 'recommended'
  | 'optional'
  | 'unspecified';
export type RequirementPolarity = 'affirmative' | 'negative' | 'mixed';

/**
 * Smallest immutable prompt unit consumed by semantic enumeration.
 *
 * `sourceText` contains the exact source slice, including its original line
 * terminator. `normalizedText` is an analysis aid only and is never a
 * replacement for source evidence.
 */
export interface SourceAtom {
  id: string;
  kind: SourceAtomKind;
  sourceText: string;
  normalizedText: string;
  ranges: SourceRange[];
  modality: RequirementModality;
  mandatory: boolean;
  polarity: RequirementPolarity;
  /** References decisions emitted by explicit capability hooks. */
  capabilityDispositionIds: string[];
}

export type CapabilityDispositionKind =
  | 'native'
  | 'simulated'
  | 'deferred'
  | 'excluded'
  | 'unsupported'
  | 'unclassified';

export interface CapabilityDisposition {
  id: string;
  capabilityId: string;
  disposition: CapabilityDispositionKind;
  sourceAtomIds: string[];
  reason: string;
  evidence: string[];
  decidedBy: 'deterministic-hook' | 'llm-proposal' | 'human';
}

/** A semantic value plus the source and compiler productions that support it. */
export interface Grounded<T> {
  value: T;
  sourceAtomIds: string[];
  substrateIds: string[];
}

export interface ObservableDraft {
  trigger: string;
  input: string;
  outputOrState: string;
}

export interface ContractDraft {
  kind: 'function' | 'class' | 'type' | 'constant';
  name: string;
  declaration: string;
}

export interface DependencyClaimDraft {
  targetClusterId: string;
  /** Concrete declared symbol, type, or state consumed by this feature. */
  consumes: string;
  rationale: string;
}

/**
 * Model-permutable feature content before deterministic assembly.
 *
 * This grammar intentionally excludes final ids, paths, stub bodies, and
 * dependency order. The encode compiler assigns those after selection.
 */
export interface FeatureDraft {
  candidateId: string;
  obligationClusterId: string;
  /** Exact reconciled obligations this candidate claims to implement. */
  obligationIds: string[];
  name: Grounded<string>;
  description: Grounded<string>;
  observables: Array<Grounded<ObservableDraft>>;
  contracts: Array<Grounded<ContractDraft>>;
  dependencyClaims: Array<Grounded<DependencyClaimDraft>>;
  edgeCases: Array<Grounded<string>>;
  capabilityDispositionIds: string[];
}

export type EncodeFindingKind =
  | 'omission'
  | 'invention'
  | 'contradiction'
  | 'wrong-boundary'
  | 'wrong-dependency'
  | 'unobservable-contract'
  | 'invalid-grammar'
  | 'unsupported-capability'
  | 'unprovenanced-field'
  | 'assembly-drift';

export interface EncodeFinding {
  id: string;
  kind: EncodeFindingKind;
  severity: 'error' | 'warning';
  message: string;
  sourceAtomIds: string[];
  affectedCandidateIds: string[];
  evidence: string[];
  repairSlots: string[];
}

export interface EncodeAuditVerdict {
  decision: 'approve' | 'reject';
  findings: EncodeFinding[];
  checkedSourceAtomIds: string[];
  checkedCandidateIds: string[];
}
