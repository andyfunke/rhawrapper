import type {
  EncodeCandidateIndex,
  EncodeLogEvent,
  EncodeReportEvent,
} from './reporting';
import { toEncodeLogEvent } from './reporting';

/**
 * Run-local evidence context. There is deliberately no module-global ledger:
 * an encode run cannot observe or mutate another run's provenance.
 */
export interface EncodeProvenanceContext {
  runId: string;
  promptHash: string;
  catalogHash: string;
}

export interface EncodeProvenanceRecord {
  sequence: number;
  runId: string;
  promptHash: string;
  catalogHash: string;
  /** Supplied by the caller; never synthesized during deterministic replay. */
  occurredAt?: string;
  causeSequences: readonly number[];
  sourceAtomIds: readonly string[];
  event: Readonly<EncodeReportEvent>;
}

export interface EncodeTraceProblem {
  sequence: number;
  message: string;
}

export interface EncodeMetrics {
  atomsApproved: number;
  obligationDraws: number;
  obligationProposalsRejected: number;
  obligationsApproved: number;
  candidateDraws: number;
  candidateRejections: number;
  nodesWithThreeDraws: number;
  substrateMatches: number;
  nodesSelected: number;
  contractsApproved: number;
  dependenciesApproved: number;
  assemblyAuditsPassed: number;
  assemblyAuditsRejected: number;
  semanticReviews: number;
  semanticApprovals: number;
  semanticRejections: number;
  recoverableExhaustions: number;
  specificationsFrozen: number;
  llmInputTokens: number;
  llmOutputTokens: number;
}

function asCandidateKey(nodeId: string, candidate: EncodeCandidateIndex): string {
  return `${nodeId}\0${candidate}`;
}

function isNonNegativeInteger(value: number): boolean {
  return Number.isInteger(value) && value >= 0;
}

function eventShapeProblems(event: EncodeReportEvent): string[] {
  const problems: string[] = [];
  if ('nodeId' in event && !event.nodeId.trim()) problems.push('nodeId must be non-empty');
  if ('candidate' in event && ![1, 2, 3].includes(event.candidate)) {
    problems.push('candidate must be 1, 2, or 3');
  }
  switch (event.kind) {
    case 'atom-approved':
      if (!event.atomId.trim()) problems.push('atomId must be non-empty');
      if (!isNonNegativeInteger(event.sourceRangeCount) || event.sourceRangeCount === 0) {
        problems.push('sourceRangeCount must be a positive integer');
      }
      break;
    case 'obligation-draw':
      if (!isNonNegativeInteger(event.proposalCount)) {
        problems.push('proposalCount must be a non-negative integer');
      }
      if (event.inputTokens !== undefined && !isNonNegativeInteger(event.inputTokens)) {
        problems.push('inputTokens must be a non-negative integer');
      }
      if (event.outputTokens !== undefined && !isNonNegativeInteger(event.outputTokens)) {
        problems.push('outputTokens must be a non-negative integer');
      }
      break;
    case 'obligation-rejected':
      if (!event.proposalId.trim()) problems.push('proposalId must be non-empty');
      if (!event.reason.trim()) problems.push('reason must be non-empty');
      break;
    case 'obligations-reconciled':
      if (!isNonNegativeInteger(event.obligationCount) || event.obligationCount === 0) {
        problems.push('obligationCount must be a positive integer');
      }
      if (!isNonNegativeInteger(event.rejectedProposalCount)) {
        problems.push('rejectedProposalCount must be a non-negative integer');
      }
      break;
    case 'candidate-draw':
    case 'semantic-review':
      if (event.inputTokens !== undefined && !isNonNegativeInteger(event.inputTokens)) {
        problems.push('inputTokens must be a non-negative integer');
      }
      if (event.outputTokens !== undefined && !isNonNegativeInteger(event.outputTokens)) {
        problems.push('outputTokens must be a non-negative integer');
      }
      break;
    case 'candidate-rejected':
    case 'node-selected':
      if (!event.reason.trim()) problems.push('reason must be non-empty');
      break;
    case 'substrate-match':
      if (!event.substrateId.trim()) problems.push('substrateId must be non-empty');
      if (!event.proofOracleId.trim()) problems.push('proofOracleId must be non-empty');
      break;
    case 'contract-approved':
      if (!isNonNegativeInteger(event.declarationCount) || event.declarationCount === 0) {
        problems.push('declarationCount must be a positive integer');
      }
      break;
    case 'dependency-approved':
      if (!event.dependsOn.trim()) problems.push('dependsOn must be non-empty');
      if (event.dependsOn === event.nodeId) problems.push('dependency cannot target itself');
      if (!event.consumedDeclaration.trim()) problems.push('consumedDeclaration must be non-empty');
      break;
    case 'assembly-audit':
      if (!isNonNegativeInteger(event.nodeCount)) problems.push('nodeCount must be a non-negative integer');
      if (!isNonNegativeInteger(event.findingCount)) problems.push('findingCount must be a non-negative integer');
      if (event.passed && event.findingCount !== 0) problems.push('approved assembly audit must have zero findings');
      if (!event.passed && event.findingCount === 0) problems.push('rejected assembly audit must have at least one finding');
      break;
    case 'semantic-verdict':
      if (!isNonNegativeInteger(event.findingCount)) problems.push('findingCount must be a non-negative integer');
      if (event.decision === 'approve' && event.findingCount !== 0) {
        problems.push('semantic approval must have zero findings');
      }
      if (event.decision === 'reject' && event.findingCount === 0) {
        problems.push('semantic rejection must have at least one finding');
      }
      if (event.decision === 'approve' && event.affectedNodeIds.length !== 0) {
        problems.push('semantic approval cannot identify affected nodes');
      }
      if (event.decision === 'reject' && event.affectedNodeIds.length === 0) {
        problems.push('semantic rejection must identify at least one affected node');
      }
      if (event.decision === 'reject' && !event.reason?.trim()) {
        problems.push('semantic rejection must state a grounded reason');
      }
      break;
    case 'node-exhausted':
      if (!event.resolution.trim()) problems.push('recoverable exhaustion must state a resolution');
      break;
    case 'spec-frozen':
      if (!isNonNegativeInteger(event.nodeCount) || event.nodeCount === 0) {
        problems.push('frozen nodeCount must be a positive integer');
      }
      if (!isNonNegativeInteger(event.atomCount) || event.atomCount === 0) {
        problems.push('frozen atomCount must be a positive integer');
      }
      if (!event.specHash.trim()) problems.push('specHash must be non-empty');
      if (!event.catalogHash.trim()) problems.push('catalogHash must be non-empty');
      break;
  }
  return problems;
}

/**
 * Audits both event shapes and ordering. An in-progress trace is allowed; the
 * freeze event is the point where complete construction invariants are forced.
 */
export function auditEncodeTrace(
  events: readonly EncodeReportEvent[],
): EncodeTraceProblem[] {
  const problems: EncodeTraceProblem[] = [];
  const atoms = new Set<string>();
  const obligationDraws = new Set<EncodeCandidateIndex>();
  let obligationsReconciled = false;
  const draws = new Map<string, Set<EncodeCandidateIndex>>();
  const rejected = new Set<string>();
  const selected = new Map<string, EncodeCandidateIndex>();
  let assemblyPassed = false;
  let semanticReviewSeen = false;
  let semanticApproved = false;
  let frozen = false;

  const problem = (sequence: number, message: string): void => {
    problems.push({ sequence, message });
  };

  events.forEach((event, index) => {
    const sequence = index + 1;
    for (const message of eventShapeProblems(event)) problem(sequence, message);
    if (frozen) {
      problem(sequence, 'events cannot be appended after specification freeze');
      return;
    }

    switch (event.kind) {
      case 'atom-approved':
        if (atoms.has(event.atomId)) problem(sequence, `atom ${event.atomId} approved more than once`);
        atoms.add(event.atomId);
        break;
      case 'obligation-draw':
        if (obligationDraws.has(event.candidate)) {
          problem(sequence, `obligation candidate ${event.candidate} drawn more than once`);
        }
        obligationDraws.add(event.candidate);
        break;
      case 'obligation-rejected':
        if (!obligationDraws.has(event.candidate)) {
          problem(sequence, 'obligation rejection must follow its draw');
        }
        break;
      case 'obligations-reconciled':
        if (obligationDraws.size !== 3) {
          problem(sequence, 'obligation reconciliation requires all three draws');
        }
        if (obligationsReconciled) {
          problem(sequence, 'obligations reconciled more than once');
        }
        obligationsReconciled = true;
        break;
      case 'candidate-draw': {
        if (!obligationsReconciled) {
          problem(sequence, 'feature candidate draw requires reconciled obligations');
        }
        const nodeDraws = draws.get(event.nodeId) ?? new Set<EncodeCandidateIndex>();
        if (nodeDraws.has(event.candidate)) {
          problem(sequence, `${event.nodeId} candidate ${event.candidate} drawn more than once`);
        }
        nodeDraws.add(event.candidate);
        draws.set(event.nodeId, nodeDraws);
        break;
      }
      case 'candidate-rejected': {
        const key = asCandidateKey(event.nodeId, event.candidate);
        if (!draws.get(event.nodeId)?.has(event.candidate)) {
          problem(sequence, 'candidate rejection must follow its draw');
        }
        if (rejected.has(key)) problem(sequence, 'candidate rejected more than once');
        if (selected.has(event.nodeId)) problem(sequence, 'candidate cannot be rejected after node selection');
        rejected.add(key);
        break;
      }
      case 'substrate-match':
        break;
      case 'node-selected': {
        const nodeDraws = draws.get(event.nodeId);
        if (nodeDraws?.size !== 3) {
          problem(sequence, 'node selection requires all three candidate draws');
        }
        if (!nodeDraws?.has(event.candidate)) {
          problem(sequence, 'selected candidate has not been drawn');
        }
        if (rejected.has(asCandidateKey(event.nodeId, event.candidate))) {
          problem(sequence, 'rejected candidate cannot be selected');
        }
        if (selected.has(event.nodeId)) problem(sequence, 'node selected more than once');
        selected.set(event.nodeId, event.candidate);
        break;
      }
      case 'contract-approved':
      case 'dependency-approved':
        if (!selected.has(event.nodeId)) {
          problem(sequence, `${event.kind} requires an approved node selection`);
        }
        break;
      case 'assembly-audit':
        if (event.passed && selected.size === 0) {
          problem(sequence, 'assembly cannot pass without selected nodes');
        }
        if (event.passed && event.nodeCount !== selected.size) {
          problem(sequence, `assembly nodeCount ${event.nodeCount} does not match ${selected.size} selected node(s)`);
        }
        assemblyPassed = event.passed;
        semanticReviewSeen = false;
        semanticApproved = false;
        break;
      case 'semantic-review':
        if (!assemblyPassed) problem(sequence, 'semantic review requires a passing assembly audit');
        semanticReviewSeen = true;
        semanticApproved = false;
        break;
      case 'semantic-verdict':
        if (!assemblyPassed) problem(sequence, 'semantic verdict requires a passing assembly audit');
        if (!semanticReviewSeen) problem(sequence, 'semantic verdict requires an independent semantic review event');
        semanticApproved = event.decision === 'approve';
        break;
      case 'node-exhausted':
        if (draws.get(event.nodeId)?.size !== 3) {
          problem(sequence, 'node exhaustion requires all three candidate draws');
        }
        if (selected.has(event.nodeId)) {
          problem(sequence, 'selected node cannot also be exhausted');
        }
        break;
      case 'spec-frozen':
        if (!obligationsReconciled) problem(sequence, 'freeze requires reconciled obligations');
        if (!assemblyPassed) problem(sequence, 'freeze requires a passing assembly audit');
        if (!semanticApproved) problem(sequence, 'freeze requires explicit semantic approval');
        if (event.nodeCount !== selected.size) {
          problem(sequence, `freeze nodeCount ${event.nodeCount} does not match ${selected.size} selected node(s)`);
        }
        if (event.atomCount !== atoms.size) {
          problem(sequence, `freeze atomCount ${event.atomCount} does not match ${atoms.size} approved atom(s)`);
        }
        frozen = true;
        break;
    }
  });

  return problems;
}

export function deriveEncodeMetrics(
  events: readonly EncodeReportEvent[],
): EncodeMetrics {
  const draws = new Map<string, Set<EncodeCandidateIndex>>();
  const metrics: EncodeMetrics = {
    atomsApproved: 0,
    obligationDraws: 0,
    obligationProposalsRejected: 0,
    obligationsApproved: 0,
    candidateDraws: 0,
    candidateRejections: 0,
    nodesWithThreeDraws: 0,
    substrateMatches: 0,
    nodesSelected: 0,
    contractsApproved: 0,
    dependenciesApproved: 0,
    assemblyAuditsPassed: 0,
    assemblyAuditsRejected: 0,
    semanticReviews: 0,
    semanticApprovals: 0,
    semanticRejections: 0,
    recoverableExhaustions: 0,
    specificationsFrozen: 0,
    llmInputTokens: 0,
    llmOutputTokens: 0,
  };

  for (const event of events) {
    switch (event.kind) {
      case 'atom-approved': metrics.atomsApproved++; break;
      case 'obligation-draw':
        metrics.obligationDraws++;
        metrics.llmInputTokens += event.inputTokens ?? 0;
        metrics.llmOutputTokens += event.outputTokens ?? 0;
        break;
      case 'obligation-rejected': metrics.obligationProposalsRejected++; break;
      case 'obligations-reconciled': metrics.obligationsApproved += event.obligationCount; break;
      case 'candidate-draw': {
        metrics.candidateDraws++;
        metrics.llmInputTokens += event.inputTokens ?? 0;
        metrics.llmOutputTokens += event.outputTokens ?? 0;
        const set = draws.get(event.nodeId) ?? new Set<EncodeCandidateIndex>();
        set.add(event.candidate);
        draws.set(event.nodeId, set);
        break;
      }
      case 'candidate-rejected': metrics.candidateRejections++; break;
      case 'substrate-match': metrics.substrateMatches++; break;
      case 'node-selected': metrics.nodesSelected++; break;
      case 'contract-approved': metrics.contractsApproved++; break;
      case 'dependency-approved': metrics.dependenciesApproved++; break;
      case 'assembly-audit':
        if (event.passed) metrics.assemblyAuditsPassed++;
        else metrics.assemblyAuditsRejected++;
        break;
      case 'semantic-review':
        metrics.semanticReviews++;
        metrics.llmInputTokens += event.inputTokens ?? 0;
        metrics.llmOutputTokens += event.outputTokens ?? 0;
        break;
      case 'semantic-verdict':
        if (event.decision === 'approve') metrics.semanticApprovals++;
        else metrics.semanticRejections++;
        break;
      case 'node-exhausted': metrics.recoverableExhaustions++; break;
      case 'spec-frozen': metrics.specificationsFrozen++; break;
    }
  }
  metrics.nodesWithThreeDraws = [...draws.values()].filter(set => set.size === 3).length;
  return metrics;
}

function deepFreezeJson<T>(value: T): Readonly<T> {
  if (Array.isArray(value)) {
    return Object.freeze(value.map(item => deepFreezeJson(item))) as unknown as Readonly<T>;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, child] of Object.entries(value)) out[key] = deepFreezeJson(child);
    return Object.freeze(out) as Readonly<T>;
  }
  return value;
}

export class EncodeProvenanceLedger {
  readonly #context: Readonly<EncodeProvenanceContext>;
  readonly #records: EncodeProvenanceRecord[] = [];

  constructor(context: EncodeProvenanceContext) {
    if (!context.runId.trim()) throw new Error('encode provenance runId must be non-empty');
    if (!context.promptHash.trim()) throw new Error('encode provenance promptHash must be non-empty');
    if (!context.catalogHash.trim()) throw new Error('encode provenance catalogHash must be non-empty');
    this.#context = Object.freeze({ ...context });
  }

  append(
    event: EncodeReportEvent,
    evidence: {
      occurredAt?: string;
      causeSequences?: readonly number[];
      sourceAtomIds?: readonly string[];
    } = {},
  ): EncodeProvenanceRecord {
    const causeSequences = [...(evidence.causeSequences ?? [])];
    const sourceAtomIds = [...(evidence.sourceAtomIds ?? [])];
    const nextSequence = this.#records.length + 1;
    for (const cause of causeSequences) {
      if (!Number.isInteger(cause) || cause < 1 || cause >= nextSequence) {
        throw new Error(`encode provenance cause ${cause} is not an earlier sequence`);
      }
    }
    if (new Set(causeSequences).size !== causeSequences.length) {
      throw new Error('encode provenance causes must be unique');
    }
    if (new Set(sourceAtomIds).size !== sourceAtomIds.length) {
      throw new Error('encode provenance sourceAtomIds must be unique');
    }
    if (
      event.kind === 'semantic-verdict'
      && event.decision === 'reject'
      && sourceAtomIds.length === 0
    ) {
      throw new Error('semantic rejection provenance must cite at least one source atom');
    }
    if (event.kind === 'spec-frozen' && event.catalogHash !== this.#context.catalogHash) {
      throw new Error('frozen specification catalogHash must match provenance context');
    }

    const frozenEvent = deepFreezeJson(event);
    const trace = [...this.#records.map(record => record.event), frozenEvent];
    const problems = auditEncodeTrace(trace);
    const newProblems = problems.filter(problem => problem.sequence === nextSequence);
    if (newProblems.length) {
      throw new Error(`encode trace rejected: ${newProblems.map(p => p.message).join('; ')}`);
    }

    const record = Object.freeze({
      sequence: nextSequence,
      ...this.#context,
      ...(evidence.occurredAt ? { occurredAt: evidence.occurredAt } : {}),
      causeSequences: Object.freeze(causeSequences),
      sourceAtomIds: Object.freeze(sourceAtomIds),
      event: frozenEvent,
    });
    this.#records.push(record);
    return record;
  }

  snapshot(): readonly EncodeProvenanceRecord[] {
    return Object.freeze([...this.#records]);
  }

  metrics(): EncodeMetrics {
    return deriveEncodeMetrics(this.#records.map(record => record.event));
  }
}

export type EncodeReportSink = (
  event: EncodeLogEvent,
  provenance: EncodeProvenanceRecord,
) => void;

/**
 * Runner-independent integration surface. The encode orchestrator emits one
 * typed event; this adapter validates/records it, derives the render contract,
 * and forwards both to an optional sink.
 */
export class EncodeReporter {
  readonly #ledger: EncodeProvenanceLedger;
  readonly #sink?: EncodeReportSink;

  constructor(context: EncodeProvenanceContext, sink?: EncodeReportSink) {
    this.#ledger = new EncodeProvenanceLedger(context);
    this.#sink = sink;
  }

  emit(
    event: EncodeReportEvent,
    evidence: {
      occurredAt?: string;
      causeSequences?: readonly number[];
      sourceAtomIds?: readonly string[];
    } = {},
  ): EncodeProvenanceRecord {
    const record = this.#ledger.append(event, evidence);
    this.#sink?.(toEncodeLogEvent(record.event), record);
    return record;
  }

  provenance(): readonly EncodeProvenanceRecord[] {
    return this.#ledger.snapshot();
  }

  metrics(): EncodeMetrics {
    return this.#ledger.metrics();
  }
}
