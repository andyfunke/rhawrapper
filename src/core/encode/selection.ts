import type {
  CapabilityDisposition,
  ContractDraft,
  FeatureDraft,
  Grounded,
  SourceAtom,
} from './types';
import type { CompilerSubstrateManifest } from './substrateManifest';

export interface ObligationProposal {
  proposalId: string;
  predicate: Grounded<string>;
}

export interface GroundedObligation {
  id: string;
  predicate: string;
  sourceAtomIds: string[];
  substrateIds: string[];
  mandatory: boolean;
  /** One-based draw numbers that independently proposed this obligation. */
  proposedBy: number[];
  proposalIds: string[];
}

export interface RejectedObligationProposal {
  draw: number;
  proposalId: string;
  reasons: string[];
}

export interface ObligationReconciliation {
  obligations: GroundedObligation[];
  rejected: RejectedObligationProposal[];
}

export interface FeatureCandidateContext {
  obligationClusterId: string;
  requiredObligationIds: string[];
  /** Source atoms the approved obligation cluster requires this node to cover. */
  requiredSourceAtomIds: string[];
  sourceAtoms: SourceAtom[];
  capabilityDispositions: CapabilityDisposition[];
  substrateManifest: CompilerSubstrateManifest;
  /** Symbols already declared by dependency clusters. */
  dependencyContracts?: Readonly<Record<string, readonly string[]>>;
}

export type CandidateGateCode =
  | 'wrong-cluster'
  | 'invalid-grammar'
  | 'empty-field'
  | 'unprovenanced-field'
  | 'unknown-source-atom'
  | 'unknown-obligation'
  | 'unknown-substrate'
  | 'omitted-obligation'
  | 'unobservable-contract'
  | 'invalid-contract'
  | 'duplicate-contract'
  | 'unknown-capability-disposition'
  | 'unsupported-capability'
  | 'unjustified-dependency'
  | 'unknown-dependency-contract';

export interface CandidateGateFailure {
  code: CandidateGateCode;
  path: string;
  message: string;
}

export interface CandidateQuality {
  mandatoryCoverage: number;
  hallucinatedClaims: number;
  deterministicSubstrateCoverage: number;
  observableCount: number;
  coherentContractCount: number;
  edgeCaseCount: number;
  /** Canonical semantic byte count; lower wins only after all quality axes tie. */
  complexity: number;
}

export interface CandidateAssessment {
  candidate: FeatureDraft;
  failures: CandidateGateFailure[];
  quality: CandidateQuality;
}

export interface FeatureSelection {
  selected: FeatureDraft | null;
  selectedFrom: string[];
  selectionKind: 'candidate' | 'composed' | 'none';
  assessments: CandidateAssessment[];
}

const IDENT = /^[A-Za-z_$][\w$]*$/;

function normalized(value: string): string {
  return value.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();
}

function stableUnique(values: readonly string[]): string[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

function fnv1a(value: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function evidenceProblems<T>(
  value: Grounded<T>,
  path: string,
  atomIds: ReadonlySet<string>,
  substrateIds: ReadonlySet<string>,
): CandidateGateFailure[] {
  const failures: CandidateGateFailure[] = [];
  if (value.sourceAtomIds.length === 0) {
    failures.push({
      code: 'unprovenanced-field',
      path,
      message: `${path} cites no immutable source atoms`,
    });
  }
  for (const id of stableUnique(value.sourceAtomIds)) {
    if (!atomIds.has(id)) {
      failures.push({
        code: 'unknown-source-atom',
        path,
        message: `${path} cites unknown source atom ${id}`,
      });
    }
  }
  for (const id of stableUnique(value.substrateIds)) {
    if (!substrateIds.has(id)) {
      failures.push({
        code: 'unknown-substrate',
        path,
        message: `${path} cites unknown substrate ${id}`,
      });
    }
  }
  return failures;
}

/**
 * Recall-oriented reconciliation of exactly three isolated obligation draws.
 *
 * Supported alternatives are retained. Proposals are merged only when both
 * their normalized predicate and exact source-atom set agree.
 */
export function reconcileObligationDraws(
  sourceAtoms: readonly SourceAtom[],
  draws: readonly [
    readonly ObligationProposal[],
    readonly ObligationProposal[],
    readonly ObligationProposal[],
  ],
  substrateManifest: CompilerSubstrateManifest,
): ObligationReconciliation {
  if (draws.length !== 3) {
    throw new RangeError(`obligation reconciliation requires exactly 3 draws; received ${draws.length}`);
  }
  const atoms = new Map(sourceAtoms.map(atom => [atom.id, atom]));
  const substrateIds = new Set(substrateManifest.entries.map(entry => entry.id));
  const accepted = new Map<string, GroundedObligation>();
  const rejected: RejectedObligationProposal[] = [];

  draws.forEach((draw, drawIndex) => {
    const seenProposalIds = new Set<string>();
    for (const proposal of draw) {
      const reasons: string[] = [];
      const predicate = proposal.predicate.value.trim();
      if (!proposal.proposalId.trim()) reasons.push('proposalId must be non-empty');
      if (seenProposalIds.has(proposal.proposalId)) {
        reasons.push(`duplicate proposalId ${proposal.proposalId} in draw ${drawIndex + 1}`);
      }
      seenProposalIds.add(proposal.proposalId);
      if (!predicate) reasons.push('predicate must be non-empty');
      const citedAtoms = stableUnique(proposal.predicate.sourceAtomIds);
      if (citedAtoms.length === 0) reasons.push('predicate cites no source atoms');
      for (const id of citedAtoms) {
        const atom = atoms.get(id);
        if (!atom) reasons.push(`unknown source atom ${id}`);
        else if (atom.kind === 'blank') reasons.push(`source atom ${id} contains no requirement`);
      }
      const citedSubstrates = stableUnique(proposal.predicate.substrateIds);
      for (const id of citedSubstrates) {
        if (!substrateIds.has(id)) reasons.push(`unknown substrate ${id}`);
      }
      if (reasons.length > 0) {
        rejected.push({
          draw: drawIndex + 1,
          proposalId: proposal.proposalId,
          reasons: stableUnique(reasons),
        });
        continue;
      }

      const key = `${citedAtoms.join('\u001f')}\u001e${normalized(predicate)}`;
      const prior = accepted.get(key);
      if (prior) {
        prior.proposedBy = stableUnique([
          ...prior.proposedBy.map(String),
          String(drawIndex + 1),
        ]).map(Number);
        prior.proposalIds = stableUnique([...prior.proposalIds, proposal.proposalId]);
        prior.substrateIds = stableUnique([...prior.substrateIds, ...citedSubstrates]);
        continue;
      }
      accepted.set(key, {
        id: `O-${fnv1a(key)}`,
        predicate,
        sourceAtomIds: citedAtoms,
        substrateIds: citedSubstrates,
        mandatory: citedAtoms.some(id => atoms.get(id)?.mandatory),
        proposedBy: [drawIndex + 1],
        proposalIds: [proposal.proposalId],
      });
    }
  });

  return {
    obligations: [...accepted.values()].sort((a, b) =>
      a.sourceAtomIds.join('\u001f').localeCompare(b.sourceAtomIds.join('\u001f'))
      || normalized(a.predicate).localeCompare(normalized(b.predicate))
      || a.id.localeCompare(b.id)),
    rejected: rejected.sort((a, b) => a.draw - b.draw || a.proposalId.localeCompare(b.proposalId)),
  };
}

function contractProblem(contract: ContractDraft): string | null {
  if (!IDENT.test(contract.name)) return `invalid contract name ${contract.name}`;
  const declaration = contract.declaration.trim().replace(/^export\s+/, '');
  const escaped = contract.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const patterns: Record<ContractDraft['kind'], RegExp> = {
    function: new RegExp(`^(?:declare\\s+)?(?:async\\s+)?function\\s+${escaped}\\s*\\(`),
    class: new RegExp(`^(?:declare\\s+)?class\\s+${escaped}(?:\\s|\\{|<)`),
    type: new RegExp(`^type\\s+${escaped}(?:\\s|=|<)`),
    constant: new RegExp(`^(?:declare\\s+)?const\\s+${escaped}(?:\\s|:)`),
  };
  if (!patterns[contract.kind].test(declaration)) {
    return `${contract.kind} declaration does not declare ${contract.name}`;
  }
  return null;
}

function allGroundedFields(candidate: FeatureDraft): Array<[string, Grounded<unknown>]> {
  return [
    ['name', candidate.name],
    ['description', candidate.description],
    ...candidate.observables.map((value, i) => [`observables[${i}]`, value] as [string, Grounded<unknown>]),
    ...candidate.contracts.map((value, i) => [`contracts[${i}]`, value] as [string, Grounded<unknown>]),
    ...candidate.dependencyClaims.map((value, i) => [`dependencyClaims[${i}]`, value] as [string, Grounded<unknown>]),
    ...candidate.edgeCases.map((value, i) => [`edgeCases[${i}]`, value] as [string, Grounded<unknown>]),
  ];
}

function semanticSize(candidate: FeatureDraft): number {
  return JSON.stringify({
    name: candidate.name.value,
    description: candidate.description.value,
    observables: candidate.observables.map(value => value.value),
    contracts: candidate.contracts.map(value => value.value),
    dependencyClaims: candidate.dependencyClaims.map(value => value.value),
    edgeCases: candidate.edgeCases.map(value => value.value),
  }).length;
}

/** Hard grammar/provenance gate for one bounded feature candidate. */
export function validateFeatureCandidate(
  candidate: FeatureDraft,
  context: FeatureCandidateContext,
): CandidateAssessment {
  const failures: CandidateGateFailure[] = [];
  const atomIds = new Set(context.sourceAtoms.map(atom => atom.id));
  const substrateEntries = new Map(
    context.substrateManifest.entries.map(entry => [entry.id, entry]),
  );
  const substrateIds = new Set(substrateEntries.keys());
  const dispositions = new Map(
    context.capabilityDispositions.map(disposition => [disposition.id, disposition]),
  );

  if (candidate.obligationClusterId !== context.obligationClusterId) {
    failures.push({
      code: 'wrong-cluster',
      path: 'obligationClusterId',
      message: `expected ${context.obligationClusterId}, received ${candidate.obligationClusterId}`,
    });
  }
  const requiredObligationIds = stableUnique(context.requiredObligationIds);
  const candidateObligationIds = stableUnique(candidate.obligationIds);
  if (candidateObligationIds.length !== candidate.obligationIds.length) {
    failures.push({
      code: 'invalid-grammar',
      path: 'obligationIds',
      message: 'obligationIds must not contain duplicates',
    });
  }
  for (const obligationId of requiredObligationIds) {
    if (!candidateObligationIds.includes(obligationId)) {
      failures.push({
        code: 'omitted-obligation',
        path: 'obligationIds',
        message: `candidate omits obligation ${obligationId}`,
      });
    }
  }
  for (const obligationId of candidateObligationIds) {
    if (!requiredObligationIds.includes(obligationId)) {
      failures.push({
        code: 'unknown-obligation',
        path: 'obligationIds',
        message: `candidate cites unknown obligation ${obligationId}`,
      });
    }
  }
  if (!candidate.name.value.trim()) {
    failures.push({ code: 'empty-field', path: 'name', message: 'name must be non-empty' });
  }
  if (!candidate.description.value.trim()) {
    failures.push({
      code: 'empty-field',
      path: 'description',
      message: 'description must be non-empty',
    });
  }

  for (const [path, field] of allGroundedFields(candidate)) {
    failures.push(...evidenceProblems(field, path, atomIds, substrateIds));
  }

  const citedAtoms = new Set(
    allGroundedFields(candidate).flatMap(([, field]) => field.sourceAtomIds),
  );
  for (const atomId of stableUnique(context.requiredSourceAtomIds)) {
    if (!atomIds.has(atomId)) {
      failures.push({
        code: 'unknown-source-atom',
        path: 'requiredSourceAtomIds',
        message: `obligation cluster references unknown source atom ${atomId}`,
      });
    } else if (!citedAtoms.has(atomId)) {
      failures.push({
        code: 'omitted-obligation',
        path: 'requiredSourceAtomIds',
        message: `candidate omits required source atom ${atomId}`,
      });
    }
  }

  if (candidate.observables.length === 0) {
    failures.push({
      code: 'unobservable-contract',
      path: 'observables',
      message: 'candidate has no trigger/input/observable result contract',
    });
  }
  candidate.observables.forEach((observable, index) => {
    const { trigger, input, outputOrState } = observable.value;
    if (!trigger.trim() || !input.trim() || !outputOrState.trim()) {
      failures.push({
        code: 'unobservable-contract',
        path: `observables[${index}]`,
        message: 'observable must state a trigger, input, and output or state transition',
      });
    }
  });

  const contractNames = new Set<string>();
  candidate.contracts.forEach((contract, index) => {
    const problem = contractProblem(contract.value);
    if (problem) {
      failures.push({
        code: 'invalid-contract',
        path: `contracts[${index}]`,
        message: problem,
      });
    }
    if (contractNames.has(contract.value.name)) {
      failures.push({
        code: 'duplicate-contract',
        path: `contracts[${index}]`,
        message: `duplicate contract name ${contract.value.name}`,
      });
    }
    contractNames.add(contract.value.name);
  });
  if (candidate.contracts.length === 0) {
    failures.push({
      code: 'invalid-contract',
      path: 'contracts',
      message: 'candidate declares no typed contract',
    });
  }

  for (const id of stableUnique(candidate.capabilityDispositionIds)) {
    const disposition = dispositions.get(id);
    if (!disposition) {
      failures.push({
        code: 'unknown-capability-disposition',
        path: 'capabilityDispositionIds',
        message: `unknown capability disposition ${id}`,
      });
      continue;
    }
    if (
      (disposition.disposition === 'unsupported'
        || disposition.disposition === 'excluded'
        || disposition.disposition === 'unclassified')
      && candidate.contracts.length > 0
    ) {
      failures.push({
        code: 'unsupported-capability',
        path: 'capabilityDispositionIds',
        message: `${disposition.capabilityId} is ${disposition.disposition} but the candidate presents an implementation contract`,
      });
    }
  }
  const requiredDispositionIds = stableUnique(
    context.requiredSourceAtomIds.flatMap(
      atomId => context.sourceAtoms.find(atom => atom.id === atomId)?.capabilityDispositionIds ?? [],
    ),
  );
  for (const dispositionId of requiredDispositionIds) {
    if (!candidate.capabilityDispositionIds.includes(dispositionId)) {
      failures.push({
        code: 'unsupported-capability',
        path: 'capabilityDispositionIds',
        message: `candidate omits required capability disposition ${dispositionId}`,
      });
    }
  }

  candidate.dependencyClaims.forEach((claim, index) => {
    const { targetClusterId, consumes, rationale } = claim.value;
    if (
      !targetClusterId.trim()
      || targetClusterId === candidate.obligationClusterId
      || !consumes.trim()
      || !rationale.trim()
    ) {
      failures.push({
        code: 'unjustified-dependency',
        path: `dependencyClaims[${index}]`,
        message: 'dependency must target another cluster and name a consumed declaration plus rationale',
      });
      return;
    }
    const available = context.dependencyContracts?.[targetClusterId];
    if (context.dependencyContracts && (!available || !available.includes(consumes))) {
      failures.push({
        code: 'unknown-dependency-contract',
        path: `dependencyClaims[${index}]`,
        message: `${targetClusterId} does not declare consumed symbol ${consumes}`,
      });
    }
  });

  const allSubstrates = new Set(
    allGroundedFields(candidate).flatMap(([, field]) => field.substrateIds),
  );
  const deterministicSubstrateCoverage = [...allSubstrates].filter(
    id => substrateEntries.get(id)?.authority === 'deterministic',
  ).length;
  const knownAtoms = new Set(context.sourceAtoms.map(atom => atom.id));
  const hallucinatedClaims = [...citedAtoms].filter(id => !knownAtoms.has(id)).length;
  const mandatoryCoverage = stableUnique(context.requiredSourceAtomIds)
    .filter(id => citedAtoms.has(id)).length;

  return {
    candidate,
    failures,
    quality: {
      mandatoryCoverage,
      hallucinatedClaims,
      deterministicSubstrateCoverage,
      observableCount: candidate.observables.length,
      coherentContractCount: candidate.contracts.filter(c => !contractProblem(c.value)).length,
      edgeCaseCount: candidate.edgeCases.length,
      complexity: semanticSize(candidate),
    },
  };
}

/**
 * Lexicographic dominance. A positive value means `left` is preferable.
 * No weighted scalar can trade an upstream requirement for cosmetic quality.
 */
export function compareCandidateQuality(
  left: CandidateQuality,
  right: CandidateQuality,
): number {
  const descending: Array<keyof Omit<CandidateQuality, 'complexity'>> = [
    'mandatoryCoverage',
    'hallucinatedClaims',
    'deterministicSubstrateCoverage',
    'observableCount',
    'coherentContractCount',
    'edgeCaseCount',
  ];
  for (const key of descending) {
    const delta = key === 'hallucinatedClaims'
      ? right[key] - left[key]
      : left[key] - right[key];
    if (delta !== 0) return delta;
  }
  return right.complexity - left.complexity;
}

function groundedKey(value: Grounded<unknown>): string {
  return normalized(JSON.stringify(value.value));
}

function mergeGrounded<T>(values: readonly Grounded<T>[]): Grounded<T>[] {
  const merged = new Map<string, Grounded<T>>();
  for (const item of values) {
    const key = groundedKey(item);
    const prior = merged.get(key);
    if (!prior) {
      merged.set(key, {
        value: structuredClone(item.value),
        sourceAtomIds: stableUnique(item.sourceAtomIds),
        substrateIds: stableUnique(item.substrateIds),
      });
    } else {
      prior.sourceAtomIds = stableUnique([...prior.sourceAtomIds, ...item.sourceAtomIds]);
      prior.substrateIds = stableUnique([...prior.substrateIds, ...item.substrateIds]);
    }
  }
  return [...merged.values()].sort((a, b) => groundedKey(a).localeCompare(groundedKey(b)));
}

function exactCore(candidate: FeatureDraft): string {
  return JSON.stringify({
    cluster: candidate.obligationClusterId,
    obligations: stableUnique(candidate.obligationIds),
    name: normalized(candidate.name.value),
    description: normalized(candidate.description.value),
    capabilities: stableUnique(candidate.capabilityDispositionIds),
    contracts: candidate.contracts.map(groundedKey).sort(),
    dependencies: candidate.dependencyClaims.map(groundedKey).sort(),
  });
}

function composeCandidates(candidates: readonly FeatureDraft[]): FeatureDraft | null {
  if (candidates.length < 2) return null;
  const core = exactCore(candidates[0]!);
  if (candidates.some(candidate => exactCore(candidate) !== core)) return null;
  const base = structuredClone(candidates[0]!);
  base.candidateId = `composed:${stableUnique(candidates.map(c => c.candidateId)).join('+')}`;
  base.name = mergeGrounded(candidates.map(candidate => candidate.name))[0]!;
  base.description = mergeGrounded(candidates.map(candidate => candidate.description))[0]!;
  base.observables = mergeGrounded(candidates.flatMap(candidate => candidate.observables));
  base.edgeCases = mergeGrounded(candidates.flatMap(candidate => candidate.edgeCases));
  base.capabilityDispositionIds = stableUnique(
    candidates.flatMap(candidate => candidate.capabilityDispositionIds),
  );
  return base;
}

/**
 * Evaluate all three permutations, select lexicographically, and compose only
 * when all passing candidates have identical core contracts and dependencies.
 */
export function selectFeatureCandidate(
  candidates: readonly [FeatureDraft, FeatureDraft, FeatureDraft],
  context: FeatureCandidateContext,
): FeatureSelection {
  if (candidates.length !== 3) {
    throw new RangeError(`feature selection requires exactly 3 candidates; received ${candidates.length}`);
  }
  const assessments = candidates.map(candidate => validateFeatureCandidate(candidate, context));
  const candidateIdCounts = new Map<string, number>();
  for (const candidate of candidates) {
    candidateIdCounts.set(candidate.candidateId, (candidateIdCounts.get(candidate.candidateId) ?? 0) + 1);
  }
  for (const assessment of assessments) {
    if (!assessment.candidate.candidateId.trim()) {
      assessment.failures.push({
        code: 'empty-field',
        path: 'candidateId',
        message: 'candidateId must be non-empty',
      });
    } else if ((candidateIdCounts.get(assessment.candidate.candidateId) ?? 0) > 1) {
      assessment.failures.push({
        code: 'empty-field',
        path: 'candidateId',
        message: `candidateId ${assessment.candidate.candidateId} is not unique within the batch`,
      });
    }
  }
  const survivors = assessments
    .filter(assessment => assessment.failures.length === 0)
    .slice()
    .sort((a, b) =>
      -compareCandidateQuality(a.quality, b.quality)
      || a.candidate.candidateId.localeCompare(b.candidate.candidateId));
  if (survivors.length === 0) {
    return { selected: null, selectedFrom: [], selectionKind: 'none', assessments };
  }

  let selectedAssessment = survivors[0]!;
  let selectedFrom = [selectedAssessment.candidate.candidateId];
  let selectionKind: FeatureSelection['selectionKind'] = 'candidate';
  const composed = composeCandidates(survivors.map(survivor => survivor.candidate));
  if (composed) {
    const composedAssessment = validateFeatureCandidate(composed, context);
    if (
      composedAssessment.failures.length === 0
      && compareCandidateQuality(composedAssessment.quality, selectedAssessment.quality) > 0
    ) {
      selectedAssessment = composedAssessment;
      selectedFrom = survivors.map(survivor => survivor.candidate.candidateId).sort();
      selectionKind = 'composed';
    }
  }

  return {
    selected: structuredClone(selectedAssessment.candidate),
    selectedFrom,
    selectionKind,
    assessments,
  };
}
