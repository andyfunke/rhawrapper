import type {
  CapabilityDisposition,
  EncodeAuditVerdict,
  EncodeFinding,
  FeatureDraft,
  Grounded,
  SourceAtom,
} from './types';
import type { GroundedObligation } from './selection';

export interface AssembledExport {
  file: string;
  symbol: string;
  /** Name of the selected structured contract from which this export derives. */
  contractName: string;
}

export interface AssembledEncodeFeature {
  featureId: string;
  candidate: FeatureDraft;
  obligationIds: string[];
  files: string[];
  testFile: string;
  exports: AssembledExport[];
}

export interface EncodeTraceabilityEntry {
  sourceAtomId: string;
  obligationId: string;
  featureId: string;
  candidateId: string;
  /** Stable path such as `description` or `observables[0]`. */
  fieldPath: string;
}

export interface EncodeAssembly {
  substrateCatalogHash: string;
  features: AssembledEncodeFeature[];
  /** Explicitly preserved deferred/excluded/unsupported decisions. */
  capabilityDispositionIds: string[];
  traceability: EncodeTraceabilityEntry[];
}

export interface ReverseAuditContext {
  sourceAtoms: SourceAtom[];
  obligations: GroundedObligation[];
  capabilityDispositions: CapabilityDisposition[];
  expectedSubstrateCatalogHash: string;
}

interface GroundedField {
  path: string;
  value: Grounded<unknown>;
}

function groundedFields(candidate: FeatureDraft): GroundedField[] {
  return [
    { path: 'name', value: candidate.name },
    { path: 'description', value: candidate.description },
    ...candidate.observables.map((value, i) => ({ path: `observables[${i}]`, value })),
    ...candidate.contracts.map((value, i) => ({ path: `contracts[${i}]`, value })),
    ...candidate.dependencyClaims.map((value, i) => ({ path: `dependencyClaims[${i}]`, value })),
    ...candidate.edgeCases.map((value, i) => ({ path: `edgeCases[${i}]`, value })),
  ];
}

function normalizedPath(path: string): string {
  return path.replace(/\\/g, '/').replace(/^\.\//, '');
}

function key(...parts: string[]): string {
  return parts.join('\u001f');
}

/**
 * Reverse the deterministic assembly into its evidence graph. Any source,
 * contract, ownership, dependency, or field which cannot be reconstructed is
 * rejected before the encoded spec may freeze.
 */
export function auditEncodeAssembly(
  assembly: EncodeAssembly,
  context: ReverseAuditContext,
): EncodeAuditVerdict {
  const findings: EncodeFinding[] = [];
  let findingSequence = 0;
  const add = (
    kind: EncodeFinding['kind'],
    message: string,
    options: Partial<Omit<EncodeFinding, 'id' | 'kind' | 'message'>> = {},
  ) => {
    findingSequence += 1;
    findings.push({
      id: `reverse-audit-${String(findingSequence).padStart(4, '0')}`,
      kind,
      severity: options.severity ?? 'error',
      message,
      sourceAtomIds: options.sourceAtomIds ?? [],
      affectedCandidateIds: options.affectedCandidateIds ?? [],
      evidence: options.evidence ?? [],
      repairSlots: options.repairSlots ?? [],
    });
  };

  const atoms = new Map(context.sourceAtoms.map(atom => [atom.id, atom]));
  const obligations = new Map(context.obligations.map(obligation => [obligation.id, obligation]));
  const dispositions = new Map(
    context.capabilityDispositions.map(disposition => [disposition.id, disposition]),
  );
  const featuresById = new Map<string, AssembledEncodeFeature>();
  const featuresByCluster = new Map<string, AssembledEncodeFeature>();

  if (assembly.substrateCatalogHash !== context.expectedSubstrateCatalogHash) {
    add('assembly-drift', 'assembled substrate catalog hash differs from the validated catalog', {
      evidence: [
        `expected ${context.expectedSubstrateCatalogHash}`,
        `received ${assembly.substrateCatalogHash}`,
      ],
      repairSlots: ['substrateCatalogHash'],
    });
  }

  for (const feature of assembly.features) {
    if (!feature.featureId.trim() || featuresById.has(feature.featureId)) {
      add('invalid-grammar', `duplicate or empty feature id ${feature.featureId || '(empty)'}`, {
        affectedCandidateIds: [feature.candidate.candidateId],
        repairSlots: ['featureId'],
      });
    }
    featuresById.set(feature.featureId, feature);
    const clusterId = feature.candidate.obligationClusterId;
    if (featuresByCluster.has(clusterId)) {
      add('wrong-boundary', `obligation cluster ${clusterId} assembled into multiple features`, {
        affectedCandidateIds: [
          featuresByCluster.get(clusterId)!.candidate.candidateId,
          feature.candidate.candidateId,
        ],
        repairSlots: ['obligationClusterId'],
      });
    }
    featuresByCluster.set(clusterId, feature);
  }

  const fileOwners = new Map<string, string>();
  const exportedContracts = new Map<string, string>();
  for (const feature of assembly.features) {
    const candidateId = feature.candidate.candidateId;
    if (feature.files.length === 0) {
      add('wrong-boundary', `${feature.featureId} owns no implementation files`, {
        affectedCandidateIds: [candidateId],
        repairSlots: ['files'],
      });
    }
    for (const rawPath of feature.files) {
      const path = normalizedPath(rawPath);
      if (!path.startsWith('src/')) {
        add('wrong-boundary', `${feature.featureId} implementation file ${path} is outside src/`, {
          affectedCandidateIds: [candidateId],
          evidence: [path],
          repairSlots: ['files'],
        });
      }
      const prior = fileOwners.get(path);
      if (prior && prior !== feature.featureId) {
        add('wrong-boundary', `${path} is owned by both ${prior} and ${feature.featureId}`, {
          affectedCandidateIds: [candidateId],
          evidence: [path, prior, feature.featureId],
          repairSlots: ['files'],
        });
      }
      fileOwners.set(path, feature.featureId);
    }
    if (!normalizedPath(feature.testFile).startsWith('tests/')) {
      add('wrong-boundary', `${feature.featureId} test file must live under tests/`, {
        affectedCandidateIds: [candidateId],
        evidence: [feature.testFile],
        repairSlots: ['testFile'],
      });
    }

    const contractNames = new Set(feature.candidate.contracts.map(contract => contract.value.name));
    const exportCounts = new Map<string, number>();
    for (const exported of feature.exports) {
      const path = normalizedPath(exported.file);
      exportCounts.set(exported.contractName, (exportCounts.get(exported.contractName) ?? 0) + 1);
      if (!feature.files.map(normalizedPath).includes(path)) {
        add('wrong-boundary', `${feature.featureId} exports ${exported.symbol} from unowned ${path}`, {
          affectedCandidateIds: [candidateId],
          evidence: [path, exported.symbol],
          repairSlots: ['exports'],
        });
      }
      if (!contractNames.has(exported.contractName) || exported.symbol !== exported.contractName) {
        add('assembly-drift', `${feature.featureId} export ${exported.symbol} has no matching selected contract`, {
          affectedCandidateIds: [candidateId],
          evidence: [exported.symbol, exported.contractName],
          repairSlots: ['exports'],
        });
      }
      const exportKey = `${path}#${exported.symbol}`;
      const prior = exportedContracts.get(exportKey);
      if (prior && prior !== feature.featureId) {
        add('wrong-boundary', `${exportKey} is exported by both ${prior} and ${feature.featureId}`, {
          affectedCandidateIds: [candidateId],
          evidence: [exportKey],
          repairSlots: ['exports'],
        });
      }
      exportedContracts.set(exportKey, feature.featureId);
    }
    for (const contractName of contractNames) {
      if (exportCounts.get(contractName) !== 1) {
        add('assembly-drift', `${feature.featureId} contract ${contractName} must map to exactly one export`, {
          affectedCandidateIds: [candidateId],
          evidence: [`export count ${exportCounts.get(contractName) ?? 0}`],
          repairSlots: ['exports'],
        });
      }
    }
  }

  for (const feature of assembly.features) {
    const declaredObligations = [...new Set(feature.candidate.obligationIds)].sort();
    const ownedFeatureObligations = [...new Set(feature.obligationIds)].sort();
    if (
      declaredObligations.length !== ownedFeatureObligations.length
      || declaredObligations.some((id, index) => id !== ownedFeatureObligations[index])
    ) {
      add('assembly-drift', `${feature.featureId} candidate obligation binding does not match assembled ownership`, {
        affectedCandidateIds: [feature.candidate.candidateId],
        evidence: [
          `candidate=${declaredObligations.join(',')}`,
          `assembly=${ownedFeatureObligations.join(',')}`,
        ],
        repairSlots: ['obligationIds'],
      });
    }
    for (const claim of feature.candidate.dependencyClaims) {
      const target = featuresByCluster.get(claim.value.targetClusterId);
      if (!target) {
        add('wrong-dependency', `${feature.featureId} depends on absent cluster ${claim.value.targetClusterId}`, {
          sourceAtomIds: claim.sourceAtomIds,
          affectedCandidateIds: [feature.candidate.candidateId],
          evidence: [claim.value.rationale],
          repairSlots: ['dependencyClaims'],
        });
        continue;
      }
      const targetContracts = new Set(target.candidate.contracts.map(contract => contract.value.name));
      if (!targetContracts.has(claim.value.consumes)) {
        add('wrong-dependency', `${feature.featureId} consumes undeclared ${claim.value.consumes} from ${claim.value.targetClusterId}`, {
          sourceAtomIds: claim.sourceAtomIds,
          affectedCandidateIds: [feature.candidate.candidateId],
          evidence: [claim.value.rationale],
          repairSlots: ['dependencyClaims'],
        });
      }
    }
  }

  const traceKeys = new Set<string>();
  for (const trace of assembly.traceability) {
    const traceKey = key(
      trace.sourceAtomId,
      trace.obligationId,
      trace.featureId,
      trace.candidateId,
      trace.fieldPath,
    );
    if (traceKeys.has(traceKey)) {
      add('assembly-drift', 'duplicate traceability entry', {
        sourceAtomIds: [trace.sourceAtomId],
        affectedCandidateIds: [trace.candidateId],
        evidence: [traceKey],
        repairSlots: ['traceability'],
      });
    }
    traceKeys.add(traceKey);
    const feature = featuresById.get(trace.featureId);
    const obligation = obligations.get(trace.obligationId);
    if (!atoms.has(trace.sourceAtomId)) {
      add('invention', `trace cites unknown source atom ${trace.sourceAtomId}`, {
        affectedCandidateIds: [trace.candidateId],
        repairSlots: ['traceability'],
      });
    }
    if (!feature || feature.candidate.candidateId !== trace.candidateId) {
      add('assembly-drift', `trace candidate ${trace.candidateId} does not match feature ${trace.featureId}`, {
        affectedCandidateIds: [trace.candidateId],
        repairSlots: ['traceability'],
      });
    }
    if (!obligation || !obligation.sourceAtomIds.includes(trace.sourceAtomId)) {
      add('assembly-drift', `trace obligation ${trace.obligationId} does not support ${trace.sourceAtomId}`, {
        sourceAtomIds: [trace.sourceAtomId],
        affectedCandidateIds: [trace.candidateId],
        repairSlots: ['traceability'],
      });
    }
    if (feature && !feature.obligationIds.includes(trace.obligationId)) {
      add('assembly-drift', `${trace.featureId} does not own traced obligation ${trace.obligationId}`, {
        sourceAtomIds: [trace.sourceAtomId],
        affectedCandidateIds: [trace.candidateId],
        repairSlots: ['obligationIds', 'traceability'],
      });
    }
    if (feature) {
      const field = groundedFields(feature.candidate).find(item => item.path === trace.fieldPath);
      if (!field || !field.value.sourceAtomIds.includes(trace.sourceAtomId)) {
        add('assembly-drift', `trace field ${trace.fieldPath} does not cite ${trace.sourceAtomId}`, {
          sourceAtomIds: [trace.sourceAtomId],
          affectedCandidateIds: [trace.candidateId],
          repairSlots: ['traceability'],
        });
      }
    }
  }

  for (const feature of assembly.features) {
    for (const obligationId of feature.obligationIds) {
      if (!obligations.has(obligationId)) {
        add('invention', `${feature.featureId} cites unknown obligation ${obligationId}`, {
          affectedCandidateIds: [feature.candidate.candidateId],
          repairSlots: ['obligationIds'],
        });
      }
    }
    for (const field of groundedFields(feature.candidate)) {
      for (const atomId of field.value.sourceAtomIds) {
        const supportedBy = feature.obligationIds.filter(
          obligationId => obligations.get(obligationId)?.sourceAtomIds.includes(atomId),
        );
        const traced = supportedBy.some(obligationId => traceKeys.has(key(
          atomId,
          obligationId,
          feature.featureId,
          feature.candidate.candidateId,
          field.path,
        )));
        if (!traced) {
          add('unprovenanced-field', `${feature.featureId}.${field.path} cannot be reversed to an owned obligation`, {
            sourceAtomIds: [atomId],
            affectedCandidateIds: [feature.candidate.candidateId],
            evidence: [field.path],
            repairSlots: [field.path, 'traceability'],
          });
        }
      }
    }
  }

  const visibleDispositionIds = new Set(assembly.capabilityDispositionIds);
  for (const dispositionId of visibleDispositionIds) {
    if (!dispositions.has(dispositionId)) {
      add('unsupported-capability', `assembly cites unknown capability disposition ${dispositionId}`, {
        repairSlots: ['capabilityDispositionIds'],
      });
    }
  }
  for (const feature of assembly.features) {
    for (const dispositionId of feature.candidate.capabilityDispositionIds) {
      if (!dispositions.has(dispositionId)) {
        add('unsupported-capability', `${feature.featureId} cites unknown capability disposition ${dispositionId}`, {
          affectedCandidateIds: [feature.candidate.candidateId],
          repairSlots: ['capabilityDispositionIds'],
        });
      } else if (!visibleDispositionIds.has(dispositionId)) {
        add('omission', `${feature.featureId} capability disposition ${dispositionId} was not preserved by assembly`, {
          affectedCandidateIds: [feature.candidate.candidateId],
          repairSlots: ['capabilityDispositionIds'],
        });
      }
    }
  }
  const representedAtoms = new Set(
    assembly.traceability.map(trace => trace.sourceAtomId),
  );
  const ownedObligations = new Set(
    assembly.features.flatMap(feature => feature.obligationIds),
  );
  const tracedObligations = new Set(
    assembly.traceability.map(trace => trace.obligationId),
  );
  for (const obligation of context.obligations) {
    if (
      obligation.mandatory
      && (!ownedObligations.has(obligation.id) || !tracedObligations.has(obligation.id))
    ) {
      add('omission', `mandatory obligation ${obligation.id} is absent from feature traceability`, {
        sourceAtomIds: obligation.sourceAtomIds,
        evidence: [obligation.predicate],
        repairSlots: ['obligationIds', 'traceability'],
      });
    }
  }
  for (const atom of context.sourceAtoms) {
    for (const dispositionId of atom.capabilityDispositionIds) {
      if (!visibleDispositionIds.has(dispositionId)) {
        add('omission', `capability disposition ${dispositionId} for ${atom.id} was not preserved`, {
          sourceAtomIds: [atom.id],
          repairSlots: ['capabilityDispositionIds'],
        });
      }
    }
    const visiblyDisposed = atom.capabilityDispositionIds.some(id => {
      const kind = dispositions.get(id)?.disposition;
      return visibleDispositionIds.has(id)
        && (kind === 'deferred' || kind === 'excluded' || kind === 'unsupported');
    });
    if (atom.mandatory && !representedAtoms.has(atom.id) && !visiblyDisposed) {
      add('omission', `mandatory source atom ${atom.id} is absent from the assembled specification`, {
        sourceAtomIds: [atom.id],
        evidence: [atom.normalizedText],
        repairSlots: ['obligations', 'traceability'],
      });
    }
  }

  return {
    decision: findings.some(finding => finding.severity === 'error') ? 'reject' : 'approve',
    findings,
    checkedSourceAtomIds: context.sourceAtoms.map(atom => atom.id).sort(),
    checkedCandidateIds: assembly.features.map(feature => feature.candidate.candidateId).sort(),
  };
}
