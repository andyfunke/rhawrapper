import type { DrawOpts, LlmClient } from '../types';
import {
  assembleEncodedSpec,
  type CompiledFeatureSpecAssembly,
  type SelectedFeatureDraft,
} from './assembly';
import { ingestPrompt, type PromptIngestionOptions } from './ingestion';
import type {
  FeatureDraftRequest,
  ObligationDrawRequest,
  SemanticSpecReviewRequest,
} from './modelProtocol';
import { EncodeReporter } from './provenance';
import type { EncodeReportEvent } from './reporting';
import {
  auditEncodeAssembly,
  type AssembledEncodeFeature,
  type EncodeAssembly as ReverseEncodeAssembly,
  type EncodeTraceabilityEntry,
} from './reverseAudit';
import {
  reconcileObligationDraws,
  selectFeatureCandidate,
  type GroundedObligation,
  type ObligationProposal,
} from './selection';
import {
  validateStructuredSemanticVerdict,
  type StructuredSemanticVerdict,
} from './semanticVerdict';
import {
  EMPTY_SUBSTRATE_MANIFEST,
  validateSubstrateManifest,
  type CompilerSubstrateManifest,
} from './substrateManifest';
import type { FeatureDraft, Grounded } from './types';

const TEMPERATURES = [0.2, 0.6, 1] as const;

export interface EncodeCompilerCallContext {
  kind: 'obligation' | 'feature' | 'semantic-review';
  target: string;
  candidate?: 1 | 2 | 3;
}

export interface EncodeCompilerOptions {
  prompt: string;
  title?: string;
  llm: LlmClient;
  substrateManifest?: CompilerSubstrateManifest;
  ingestion?: PromptIngestionOptions;
  reporter?: EncodeReporter;
  /** Wrap token-bearing calls in the host's canonical action ledger. */
  call?: <T>(
    context: EncodeCompilerCallContext,
    fn: () => Promise<T>,
  ) => Promise<T>;
  maxConcurrentNodes?: number;
}

export interface EncodeCompilerSuccess {
  status: 'approved';
  assembly: CompiledFeatureSpecAssembly;
  obligations: GroundedObligation[];
  semanticVerdict: StructuredSemanticVerdict;
  reporter?: EncodeReporter;
}

export interface EncodeCompilerRejected {
  status: 'rejected';
  stage: 'manifest' | 'obligations' | 'node' | 'assembly' | 'semantic-review';
  problems: string[];
  affectedNodeIds: string[];
  reporter?: EncodeReporter;
}

export type EncodeCompilerResult = EncodeCompilerSuccess | EncodeCompilerRejected;

export function supportsEncodeCompiler(
  llm: LlmClient,
): llm is LlmClient & Required<Pick<
  LlmClient,
  'proposeObligations' | 'proposeFeatureDraft' | 'evaluateEncodedSpec'
>> {
  return typeof llm.proposeObligations === 'function'
    && typeof llm.proposeFeatureDraft === 'function'
    && typeof llm.evaluateEncodedSpec === 'function';
}

function stableUnique(values: readonly string[]): string[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

function defaultTitle(prompt: string): string {
  const line = prompt.split(/\r?\n/).map(value => value.trim()).find(Boolean) ?? 'Compiled product';
  return line.replace(/^#+\s*/, '').slice(0, 120);
}

function clusterKey(obligation: GroundedObligation): string {
  return obligation.sourceAtomIds.join('\u001f');
}

function clusterObligations(
  obligations: readonly GroundedObligation[],
): Array<{ clusterId: string; obligations: GroundedObligation[]; sourceAtomIds: string[] }> {
  const groups = new Map<string, GroundedObligation[]>();
  for (const obligation of obligations) {
    const key = clusterKey(obligation);
    const group = groups.get(key) ?? [];
    group.push(obligation);
    groups.set(key, group);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, group], index) => ({
      clusterId: `C${index + 1}`,
      obligations: group.slice().sort((a, b) => a.id.localeCompare(b.id)),
      sourceAtomIds: stableUnique(key.split('\u001f').filter(Boolean)),
    }));
}

async function mapLimit<T, R>(
  values: readonly T[],
  width: number,
  fn: (value: T, index: number) => Promise<R>,
): Promise<R[]> {
  const out = new Array<R>(values.length);
  let cursor = 0;
  const workers = Array.from(
    { length: Math.min(Math.max(1, width), Math.max(1, values.length)) },
    async () => {
      while (cursor < values.length) {
        const index = cursor++;
        out[index] = await fn(values[index]!, index);
      }
    },
  );
  await Promise.all(workers);
  return out;
}

function groundedFields(
  draft: FeatureDraft,
): Array<{ path: string; value: Grounded<unknown> }> {
  return [
    { path: 'name', value: draft.name },
    { path: 'description', value: draft.description },
    ...draft.observables.map((value, index) => ({ path: `observables[${index}]`, value })),
    ...draft.contracts.map((value, index) => ({ path: `contracts[${index}]`, value })),
    ...draft.dependencyClaims.map((value, index) => ({
      path: `dependencyClaims[${index}]`,
      value,
    })),
    ...draft.edgeCases.map((value, index) => ({ path: `edgeCases[${index}]`, value })),
  ];
}

function reverseAssembly(
  compiled: CompiledFeatureSpecAssembly,
  selected: readonly SelectedFeatureDraft[],
  obligationsByCluster: ReadonlyMap<string, readonly GroundedObligation[]>,
  manifest: CompilerSubstrateManifest,
  capabilityDispositionIds: readonly string[],
): ReverseEncodeAssembly {
  const selectedByCluster = new Map(selected.map(item => [item.clusterId, item.draft]));
  const features: AssembledEncodeFeature[] = [];
  const traceability: EncodeTraceabilityEntry[] = [];

  for (const [clusterId, featureId] of Object.entries(compiled.clusterToFeatureId)) {
    const candidate = selectedByCluster.get(clusterId)!;
    const feature = compiled.spec.features.find(item => item.id === featureId)!;
    const obligations = obligationsByCluster.get(clusterId) ?? [];
    const obligationIds = obligations.map(obligation => obligation.id).sort();
    features.push({
      featureId,
      candidate,
      obligationIds,
      files: [...feature.files],
      testFile: feature.testFile,
      exports: feature.exports.map(exp => ({
        file: exp.file,
        symbol: exp.symbol,
        contractName: exp.symbol,
      })),
    });
    for (const field of groundedFields(candidate)) {
      for (const atomId of stableUnique(field.value.sourceAtomIds)) {
        const supporting = obligations
          .filter(obligation => obligation.sourceAtomIds.includes(atomId))
          .map(obligation => obligation.id)
          .sort();
        for (const obligationId of supporting) {
          traceability.push({
            sourceAtomId: atomId,
            obligationId,
            featureId,
            candidateId: candidate.candidateId,
            fieldPath: field.path,
          });
        }
      }
    }
  }
  return {
    substrateCatalogHash: manifest.catalogHash,
    features: features.sort((a, b) => a.featureId.localeCompare(b.featureId)),
    capabilityDispositionIds: stableUnique(capabilityDispositionIds),
    traceability,
  };
}

async function sha256(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}

function reporterEmit(
  reporter: EncodeReporter | undefined,
  event: EncodeReportEvent,
  sourceAtomIds: readonly string[] = [],
): void {
  reporter?.emit(event, { sourceAtomIds });
}

/**
 * Grammar-bounded Phase A compiler:
 * lossless ingestion → 3 obligation draws → 3 candidates per node →
 * deterministic assembly/reverse audit → independent semantic approval.
 */
export async function runEncodeCompiler(
  options: EncodeCompilerOptions,
): Promise<EncodeCompilerResult> {
  const manifest = options.substrateManifest ?? EMPTY_SUBSTRATE_MANIFEST;
  const manifestProblems = validateSubstrateManifest(manifest);
  if (manifestProblems.length) {
    return {
      status: 'rejected',
      stage: 'manifest',
      problems: manifestProblems.map(problem => `${problem.path}: ${problem.message}`),
      affectedNodeIds: [],
      reporter: options.reporter,
    };
  }
  if (!supportsEncodeCompiler(options.llm)) {
    return {
      status: 'rejected',
      stage: 'obligations',
      problems: ['LLM client does not implement the grammar-bounded encode protocol'],
      affectedNodeIds: [],
      reporter: options.reporter,
    };
  }

  const ingestion = ingestPrompt(options.prompt, options.ingestion);
  const contentAtoms = ingestion.atoms.filter(atom => atom.kind === 'content');
  for (const atom of contentAtoms) {
    reporterEmit(options.reporter, {
      kind: 'atom-approved',
      atomId: atom.id,
      sourceRangeCount: atom.ranges.length,
    }, [atom.id]);
  }
  const invoke = async <T>(
    context: EncodeCompilerCallContext,
    fn: () => Promise<T>,
  ): Promise<T> => options.call ? options.call(context, fn) : fn();

  const obligationRequest: ObligationDrawRequest = {
    sourceId: ingestion.sourceId,
    atoms: contentAtoms,
    capabilityDispositions: ingestion.capabilityDispositions,
    substrateManifest: manifest,
  };
  let obligationDraws: [ObligationProposal[], ObligationProposal[], ObligationProposal[]];
  const obligationResults = await Promise.all(TEMPERATURES.map(async (temperature, index) => {
    const candidate = (index + 1) as 1 | 2 | 3;
    try {
      const proposals = await invoke(
        { kind: 'obligation', target: '@prompt', candidate },
        () => options.llm.proposeObligations!(
          obligationRequest,
          { temperature, candidate: { n: index + 1, k: 3 } },
        ),
      );
      reporterEmit(options.reporter, {
        kind: 'obligation-draw',
        candidate,
        proposalCount: proposals.length,
      }, contentAtoms.map(atom => atom.id));
      return { ok: true as const, candidate, proposals };
    } catch (error) {
      return { ok: false as const, candidate, error };
    }
  }));
  const obligationFailures = obligationResults.filter(result => !result.ok);
  if (obligationFailures.length) {
    return {
      status: 'rejected',
      stage: 'obligations',
      problems: obligationFailures.map(result => {
        const error = result.error;
        return `obligation draw ${result.candidate}/3 failed: ${
          error instanceof Error ? error.message : String(error)
        }`;
      }),
      affectedNodeIds: [],
      reporter: options.reporter,
    };
  }
  obligationDraws = obligationResults.map(result => result.ok ? result.proposals : []) as [
    ObligationProposal[],
    ObligationProposal[],
    ObligationProposal[],
  ];
  const reconciliation = reconcileObligationDraws(
    contentAtoms,
    obligationDraws,
    manifest,
  );
  const nonExecutableAtoms = new Set(
    ingestion.capabilityDispositions
      .filter(disposition =>
        disposition.disposition === 'deferred'
        || disposition.disposition === 'excluded'
        || disposition.disposition === 'unsupported')
      .flatMap(disposition => disposition.sourceAtomIds),
  );
  const activeObligations = reconciliation.obligations.filter(obligation =>
    !obligation.sourceAtomIds.some(atomId => nonExecutableAtoms.has(atomId)));
  const coveredObligationAtoms = new Set(
    activeObligations.flatMap(obligation => obligation.sourceAtomIds),
  );
  const uncoveredMandatoryAtoms = contentAtoms
    .filter(atom =>
      atom.mandatory
      && !nonExecutableAtoms.has(atom.id)
      && !coveredObligationAtoms.has(atom.id));
  for (const rejected of reconciliation.rejected) {
    reporterEmit(options.reporter, {
      kind: 'obligation-rejected',
      candidate: rejected.draw as 1 | 2 | 3,
      proposalId: rejected.proposalId || '(blank)',
      reason: rejected.reasons.join('; '),
    }, contentAtoms.map(atom => atom.id));
  }
  if (!activeObligations.length || uncoveredMandatoryAtoms.length) {
    return {
      status: 'rejected',
      stage: 'obligations',
      problems: [
        ...(!activeObligations.length ? [
          reconciliation.obligations.length
            ? 'all grounded obligations were deterministically disposed as non-executable capabilities'
            : 'all three obligation draws produced no grounded obligations',
        ] : []),
        ...uncoveredMandatoryAtoms.map(atom =>
          `mandatory source atom ${atom.id} was omitted by all three obligation draws`),
        ...reconciliation.rejected.flatMap(item => item.reasons),
      ],
      affectedNodeIds: [],
      reporter: options.reporter,
    };
  }
  reporterEmit(options.reporter, {
    kind: 'obligations-reconciled',
    obligationCount: activeObligations.length,
    rejectedProposalCount: reconciliation.rejected.length,
  }, stableUnique(activeObligations.flatMap(item => item.sourceAtomIds)));

  const clusters = clusterObligations(activeObligations);
  const clusterCatalog = clusters.map(cluster => ({
    clusterId: cluster.clusterId,
    obligationIds: cluster.obligations.map(obligation => obligation.id),
    sourceAtomIds: cluster.sourceAtomIds,
  }));
  const selected: SelectedFeatureDraft[] = [];
  const nodeProblems: string[] = [];
  await mapLimit(
    clusters,
    options.maxConcurrentNodes ?? 3,
    async cluster => {
      const request: FeatureDraftRequest = {
        clusterId: cluster.clusterId,
        obligations: cluster.obligations,
        atoms: contentAtoms,
        capabilityDispositions: ingestion.capabilityDispositions,
        clusterCatalog,
        substrateManifest: manifest,
      };
      const candidateResults = await Promise.all(
        TEMPERATURES.map(async (temperature, index) => {
          const candidateIndex = (index + 1) as 1 | 2 | 3;
          try {
            const draft = await invoke(
              { kind: 'feature', target: cluster.clusterId, candidate: candidateIndex },
              () => options.llm.proposeFeatureDraft!(
                request,
                { temperature, candidate: { n: index + 1, k: 3 } },
              ),
            );
            draft.candidateId = `${cluster.clusterId}:candidate:${candidateIndex}`;
            draft.obligationClusterId = cluster.clusterId;
            reporterEmit(options.reporter, {
              kind: 'candidate-draw',
              nodeId: cluster.clusterId,
              candidate: candidateIndex,
            }, cluster.sourceAtomIds);
            return { ok: true as const, draft };
          } catch (error) {
            return { ok: false as const, candidateIndex, error };
          }
        }),
      );
      const candidateFailures = candidateResults.filter(result => !result.ok);
      if (candidateFailures.length) {
        nodeProblems.push(...candidateFailures.map(result =>
          `${cluster.clusterId} candidate ${result.candidateIndex}/3 failed: ${
            result.error instanceof Error ? result.error.message : String(result.error)
          }`));
        return;
      }
      const candidates = candidateResults.map(result => result.ok ? result.draft : null) as [
        FeatureDraft,
        FeatureDraft,
        FeatureDraft,
      ];
      const selection = selectFeatureCandidate(candidates, {
        obligationClusterId: cluster.clusterId,
        requiredObligationIds: cluster.obligations.map(obligation => obligation.id),
        requiredSourceAtomIds: cluster.sourceAtomIds,
        sourceAtoms: contentAtoms,
        capabilityDispositions: ingestion.capabilityDispositions,
        substrateManifest: manifest,
      });
      selection.assessments.forEach((assessment, index) => {
        if (!assessment.failures.length) return;
        reporterEmit(options.reporter, {
          kind: 'candidate-rejected',
          nodeId: cluster.clusterId,
          candidate: (index + 1) as 1 | 2 | 3,
          reason: assessment.failures.map(failure => failure.message).join('; '),
        }, cluster.sourceAtomIds);
      });
      if (!selection.selected) {
        reporterEmit(options.reporter, {
          kind: 'node-exhausted',
          nodeId: cluster.clusterId,
          draws: 3,
          resolution: 'repair the rejected grammar slots against cited source atoms',
        }, cluster.sourceAtomIds);
        nodeProblems.push(
          `${cluster.clusterId}: all candidates rejected — ${selection.assessments
            .flatMap(assessment => assessment.failures.map(failure => failure.message))
            .join('; ')}`,
        );
        return;
      }
      const picked = candidates.findIndex(candidate =>
        selection.selectedFrom.includes(candidate.candidateId));
      const pickedIndex = (Math.max(0, picked) + 1) as 1 | 2 | 3;
      reporterEmit(options.reporter, {
        kind: 'node-selected',
        nodeId: cluster.clusterId,
        candidate: pickedIndex,
        reason: selection.selectionKind === 'composed'
          ? `composed compatible fields from ${selection.selectedFrom.length} passing candidates`
          : 'lexicographic semantic dominance after all three candidates completed',
      }, cluster.sourceAtomIds);
      for (const substrateId of stableUnique(
        groundedFields(selection.selected).flatMap(field => field.value.substrateIds),
      )) {
        const substrate = manifest.entries.find(entry => entry.id === substrateId);
        if (!substrate?.proofOracleId) continue;
        reporterEmit(options.reporter, {
          kind: 'substrate-match',
          nodeId: cluster.clusterId,
          substrateId,
          proofOracleId: substrate.proofOracleId,
        }, cluster.sourceAtomIds);
      }
      reporterEmit(options.reporter, {
        kind: 'contract-approved',
        nodeId: cluster.clusterId,
        declarationCount: selection.selected.contracts.length,
      }, cluster.sourceAtomIds);
      selected.push({ clusterId: cluster.clusterId, draft: selection.selected });
    },
  );
  selected.sort((a, b) => a.clusterId.localeCompare(b.clusterId));
  if (nodeProblems.length || selected.length !== clusters.length) {
    return {
      status: 'rejected',
      stage: 'node',
      problems: nodeProblems,
      affectedNodeIds: clusters
        .filter(cluster => !selected.some(item => item.clusterId === cluster.clusterId))
        .map(cluster => cluster.clusterId),
      reporter: options.reporter,
    };
  }

  // Dependency approval is deliberately delayed until every selected node is
  // present. A green dependency line therefore always means the target symbol
  // was deterministically found, never merely claimed by a model candidate.
  const selectedByCluster = new Map(selected.map(item => [item.clusterId, item.draft]));
  for (const item of selected) {
    for (const claim of item.draft.dependencyClaims) {
      const target = selectedByCluster.get(claim.value.targetClusterId);
      const targetSymbols = new Set(target?.contracts.map(contract => contract.value.name) ?? []);
      if (!target || !targetSymbols.has(claim.value.consumes)) continue;
      reporterEmit(options.reporter, {
        kind: 'dependency-approved',
        nodeId: item.clusterId,
        dependsOn: claim.value.targetClusterId,
        consumedDeclaration: claim.value.consumes,
      }, claim.sourceAtomIds);
    }
  }

  const requiredSourceAtomIds = stableUnique(
    activeObligations.flatMap(obligation => obligation.sourceAtomIds),
  );
  const assembly = assembleEncodedSpec({
    title: options.title ?? defaultTitle(options.prompt),
    prompt: options.prompt,
    selected,
    requiredSourceAtomIds,
  });
  const obligationsByCluster = new Map(
    clusters.map(cluster => [cluster.clusterId, cluster.obligations] as const),
  );
  const reversed = reverseAssembly(
    assembly,
    selected,
    obligationsByCluster,
    manifest,
    ingestion.capabilityDispositions.map(item => item.id),
  );
  const reverseVerdict = auditEncodeAssembly(reversed, {
    sourceAtoms: contentAtoms,
    obligations: activeObligations,
    capabilityDispositions: ingestion.capabilityDispositions,
    expectedSubstrateCatalogHash: manifest.catalogHash,
  });
  const assemblyProblems = [
    ...assembly.problems.map(problem => problem.message),
    ...reverseVerdict.findings
      .filter(finding => finding.severity === 'error')
      .map(finding => finding.message),
  ];
  reporterEmit(options.reporter, {
    kind: 'assembly-audit',
    passed: assemblyProblems.length === 0,
    nodeCount: assembly.spec.features.length,
    findingCount: assemblyProblems.length,
    ...(assemblyProblems.length ? { reason: assemblyProblems.join('; ') } : {}),
  }, requiredSourceAtomIds);
  if (assemblyProblems.length) {
    return {
      status: 'rejected',
      stage: 'assembly',
      problems: assemblyProblems,
      affectedNodeIds: reverseVerdict.findings.flatMap(finding => finding.affectedCandidateIds),
      reporter: options.reporter,
    };
  }

  reporterEmit(options.reporter, { kind: 'semantic-review' });
  const semanticRequest: SemanticSpecReviewRequest = {
    sourceId: ingestion.sourceId,
    atoms: contentAtoms,
    substrateManifest: manifest,
    spec: assembly.spec,
    traceability: assembly.traceability,
    capabilityDispositions: ingestion.capabilityDispositions,
    featureCandidates: Object.fromEntries(selected.map(item => [
      assembly.clusterToFeatureId[item.clusterId]!,
      item.draft.candidateId,
    ])),
  };
  let rawVerdict: StructuredSemanticVerdict;
  try {
    rawVerdict = await invoke(
      { kind: 'semantic-review', target: '@spec' },
      () => options.llm.evaluateEncodedSpec!(semanticRequest, { temperature: 0.2 }),
    );
  } catch (error) {
    return {
      status: 'rejected',
      stage: 'semantic-review',
      problems: [error instanceof Error ? error.message : String(error)],
      affectedNodeIds: [],
      reporter: options.reporter,
    };
  }
  const verdictGate = validateStructuredSemanticVerdict(rawVerdict, {
    sourceAtomIds: contentAtoms.map(atom => atom.id),
    candidateIds: selected.map(item => item.draft.candidateId),
    allowedRepairSlots: [
      'obligationIds',
      'name',
      'description',
      'observables',
      'contracts',
      'dependencyClaims',
      'edgeCases',
      'capabilityDispositionIds',
    ],
  });
  if (!verdictGate.ok || !verdictGate.verdict) {
    const affectedNodeIds = selected.map(item => item.clusterId);
    reporterEmit(options.reporter, {
      kind: 'semantic-verdict',
      decision: 'reject',
      findingCount: Math.max(1, verdictGate.problems.length),
      affectedNodeIds,
      reason: verdictGate.problems.join('; '),
    }, requiredSourceAtomIds);
    return {
      status: 'rejected',
      stage: 'semantic-review',
      problems: verdictGate.problems,
      affectedNodeIds,
      reporter: options.reporter,
    };
  }
  const semanticVerdict = verdictGate.verdict;
  const candidateToCluster = new Map(
    selected.map(item => [item.draft.candidateId, item.clusterId] as const),
  );
  const affectedNodeIds = stableUnique(
    semanticVerdict.findings
      .flatMap(finding => finding.affectedCandidateIds)
      .map(candidateId => candidateToCluster.get(candidateId))
      .filter((clusterId): clusterId is string => Boolean(clusterId)),
  );
  reporterEmit(options.reporter, {
    kind: 'semantic-verdict',
    decision: semanticVerdict.decision,
    findingCount: semanticVerdict.findings.length,
    affectedNodeIds,
    reason: semanticVerdict.summary,
  }, semanticVerdict.decision === 'reject'
    ? stableUnique(semanticVerdict.findings.flatMap(finding => finding.sourceAtomIds))
    : requiredSourceAtomIds);
  if (semanticVerdict.decision === 'reject') {
    return {
      status: 'rejected',
      stage: 'semantic-review',
      problems: semanticVerdict.findings.map(finding =>
        `${finding.id}: ${finding.message} — ${finding.counterexample}`),
      affectedNodeIds,
      reporter: options.reporter,
    };
  }

  const specHash = await sha256(JSON.stringify(assembly.spec));
  reporterEmit(options.reporter, {
    kind: 'spec-frozen',
    nodeCount: assembly.spec.features.length,
    atomCount: contentAtoms.length,
    specHash,
    catalogHash: manifest.catalogHash,
  }, contentAtoms.map(atom => atom.id));
  return {
    status: 'approved',
    assembly,
    obligations: activeObligations,
    semanticVerdict,
    reporter: options.reporter,
  };
}
