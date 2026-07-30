import { describe, expect, it } from 'vitest';
import type {
  CapabilityDisposition,
  FeatureDraft,
  Grounded,
  ObservableDraft,
  SourceAtom,
} from '../src/core/encode/types';
import type { CompilerSubstrateManifest } from '../src/core/encode/substrateManifest';
import {
  compareCandidateQuality,
  reconcileObligationDraws,
  selectFeatureCandidate,
  validateFeatureCandidate,
  type CandidateQuality,
  type GroundedObligation,
} from '../src/core/encode/selection';
import {
  auditEncodeAssembly,
  type EncodeAssembly,
  type EncodeTraceabilityEntry,
} from '../src/core/encode/reverseAudit';
import { validateStructuredSemanticVerdict } from '../src/core/encode/semanticVerdict';

function atom(id: string, text: string, mandatory = true): SourceAtom {
  return {
    id,
    kind: 'content',
    sourceText: text,
    normalizedText: text.trim().toLowerCase(),
    ranges: [{
      startOffset: 0,
      endOffset: text.length,
      startLine: 1,
      startColumn: 1,
      endLine: 1,
      endColumn: text.length + 1,
    }],
    modality: mandatory ? 'mandatory' : 'optional',
    mandatory,
    polarity: 'affirmative',
    capabilityDispositionIds: [],
  };
}

const MANIFEST: CompilerSubstrateManifest = {
  schemaVersion: 1,
  catalogVersion: 'test',
  catalogHash: 'a'.repeat(64),
  entries: [{
    id: 'encode:typed-function',
    phase: 'encode',
    inputKinds: ['obligation'],
    outputKinds: ['contract'],
    applicabilityTags: ['function'],
    grammarProductions: ['contract:function'],
    proofOracleId: 'parse:function',
    authority: 'deterministic',
    costClass: 'cpu',
    incompatibilities: [],
  }],
};

function grounded<T>(value: T, atoms = ['A1'], substrates: string[] = []): Grounded<T> {
  return { value, sourceAtomIds: atoms, substrateIds: substrates };
}

function draft(candidateId: string, overrides: Partial<FeatureDraft> = {}): FeatureDraft {
  return {
    candidateId,
    obligationClusterId: 'C1',
    obligationIds: ['O1'],
    name: grounded('Session store'),
    description: grounded('Stores a session and returns it by key.'),
    observables: [grounded<ObservableDraft>({
      trigger: 'put then get',
      input: 'a session key and value',
      outputOrState: 'the stored value is returned',
    })],
    contracts: [grounded({
      kind: 'function' as const,
      name: 'getSession',
      declaration: 'export function getSession(key: string): string | null',
    }, ['A1'], ['encode:typed-function'])],
    dependencyClaims: [],
    edgeCases: [grounded('missing key returns null')],
    capabilityDispositionIds: [],
    ...overrides,
  };
}

function candidateContext(sourceAtoms = [atom('A1', 'Store and retrieve sessions.')]) {
  return {
    obligationClusterId: 'C1',
    requiredObligationIds: ['O1'],
    requiredSourceAtomIds: sourceAtoms.filter(a => a.mandatory).map(a => a.id),
    sourceAtoms,
    capabilityDispositions: [] as CapabilityDisposition[],
    substrateManifest: MANIFEST,
    dependencyContracts: {},
  };
}

describe('encode obligation reconciliation', () => {
  it('takes the grounded union of all three draws without erasing alternatives', () => {
    const result = reconcileObligationDraws(
      [atom('A1', 'Store sessions.')],
      [
        [{ proposalId: 'd1-a', predicate: grounded('Store sessions') }],
        [{ proposalId: 'd2-a', predicate: grounded('  STORE   sessions ') }],
        [{ proposalId: 'd3-a', predicate: grounded('Expire sessions') }],
      ],
      MANIFEST,
    );

    expect(result.obligations).toHaveLength(2);
    const store = result.obligations.find(item => item.predicate.trim().toLowerCase() === 'store sessions')!;
    expect(store.proposedBy).toEqual([1, 2]);
    expect(store.proposalIds).toEqual(['d1-a', 'd2-a']);
    expect(result.obligations.map(item => item.predicate)).toContain('Expire sessions');
  });

  it('rejects uncited, blank-grounded, and unknown-substrate proposals', () => {
    const blank = { ...atom('B1', '', false), kind: 'blank' as const };
    const result = reconcileObligationDraws(
      [atom('A1', 'Store sessions.'), blank],
      [
        [{ proposalId: 'uncited', predicate: grounded('Invent', []) }],
        [{ proposalId: 'blank', predicate: grounded('Blank', ['B1']) }],
        [{ proposalId: 'substrate', predicate: grounded('Store', ['A1'], ['missing']) }],
      ],
      MANIFEST,
    );
    expect(result.obligations).toEqual([]);
    expect(result.rejected).toHaveLength(3);
    expect(result.rejected.flatMap(item => item.reasons).join('\n')).toMatch(
      /no source atoms|contains no requirement|unknown substrate/,
    );
  });

  it('requires the complete best-of-three batch at runtime', () => {
    expect(() => reconcileObligationDraws(
      [atom('A1', 'Store sessions.')],
      [[]] as unknown as [[], [], []],
      MANIFEST,
    )).toThrow(/exactly 3 draws/);
  });
});

describe('encode feature candidate gate and selection', () => {
  it('requires the exact reconciled obligation binding', () => {
    const omitted = validateFeatureCandidate(
      draft('candidate-1', { obligationIds: [] }),
      candidateContext(),
    );
    expect(omitted.failures).toContainEqual(expect.objectContaining({
      code: 'omitted-obligation',
      path: 'obligationIds',
    }));

    const invented = validateFeatureCandidate(
      draft('candidate-2', { obligationIds: ['O1', 'O-invented'] }),
      candidateContext(),
    );
    expect(invented.failures).toContainEqual(expect.objectContaining({
      code: 'unknown-obligation',
      path: 'obligationIds',
    }));
  });

  it('rejects omissions, invented citations, invalid contracts, and unobservable nodes', () => {
    const sourceAtoms = [
      atom('A1', 'Store sessions.'),
      atom('A2', 'Expired sessions return null.'),
    ];
    const bad = draft('bad', {
      description: grounded('Invented behavior', ['UNKNOWN']),
      observables: [],
      contracts: [grounded({
        kind: 'function',
        name: 'getSession',
        declaration: 'class NotAFunction {}',
      })],
    });
    const assessment = validateFeatureCandidate(bad, candidateContext(sourceAtoms));
    expect(assessment.failures.map(failure => failure.code)).toEqual(expect.arrayContaining([
      'unknown-source-atom',
      'omitted-obligation',
      'unobservable-contract',
      'invalid-contract',
    ]));
  });

  it('rejects dependencies which do not consume a declared target symbol', () => {
    const candidate = draft('bad-dep', {
      dependencyClaims: [grounded({
        targetClusterId: 'C0',
        consumes: 'missingSymbol',
        rationale: 'needed for storage',
      })],
    });
    const assessment = validateFeatureCandidate(candidate, {
      ...candidateContext(),
      dependencyContracts: { C0: ['Database'] },
    });
    expect(assessment.failures.some(f => f.code === 'unknown-dependency-contract')).toBe(true);
  });

  it('uses lexicographic dominance rather than a weighted score', () => {
    const base: CandidateQuality = {
      mandatoryCoverage: 2,
      hallucinatedClaims: 0,
      deterministicSubstrateCoverage: 0,
      observableCount: 1,
      coherentContractCount: 1,
      edgeCaseCount: 0,
      complexity: 100,
    };
    const lowerCoverageButOtherwiseHuge: CandidateQuality = {
      mandatoryCoverage: 1,
      hallucinatedClaims: 0,
      deterministicSubstrateCoverage: 100,
      observableCount: 100,
      coherentContractCount: 100,
      edgeCaseCount: 100,
      complexity: 1,
    };
    expect(compareCandidateQuality(base, lowerCoverageButOtherwiseHuge)).toBeGreaterThan(0);
  });

  it('evaluates all three and composes only additive fields over an identical core', () => {
    const candidates = [
      draft('c1'),
      draft('c2', {
        observables: [grounded({
          trigger: 'delete then get',
          input: 'an existing key',
          outputOrState: 'null is returned',
        })],
        edgeCases: [grounded('deleting a missing key is stable')],
      }),
      draft('c3', {
        observables: [grounded({
          trigger: 'put then overwrite',
          input: 'the same key twice',
          outputOrState: 'the last value is returned',
        })],
        edgeCases: [grounded('overwrite preserves the key')],
      }),
    ] as const;
    const result = selectFeatureCandidate(candidates, candidateContext());
    expect(result.assessments).toHaveLength(3);
    expect(result.assessments.every(item => item.failures.length === 0)).toBe(true);
    expect(result.selectionKind).toBe('composed');
    expect(result.selectedFrom).toEqual(['c1', 'c2', 'c3']);
    expect(result.selected?.observables).toHaveLength(3);
    expect(result.selected?.edgeCases).toHaveLength(3);
  });

  it('does not splice incompatible semantic cores', () => {
    const result = selectFeatureCandidate([
      draft('c1'),
      draft('c2', { description: grounded('A different API boundary.') }),
      draft('c3', { name: grounded('Different feature') }),
    ], candidateContext());
    expect(result.selectionKind).toBe('candidate');
    expect(result.selectedFrom).toHaveLength(1);
  });

  it('rejects duplicate candidate identities instead of laundering provenance', () => {
    const result = selectFeatureCandidate([
      draft('same'),
      draft('same'),
      draft('same'),
    ], candidateContext());
    expect(result.selectionKind).toBe('none');
    expect(result.assessments.every(a => a.failures.some(f => f.path === 'candidateId'))).toBe(true);
  });
});

function traceFor(
  featureId: string,
  candidate: FeatureDraft,
  obligationId: string,
): EncodeTraceabilityEntry[] {
  const fields: Array<[string, Grounded<unknown>]> = [
    ['name', candidate.name],
    ['description', candidate.description],
    ...candidate.observables.map((value, i) => [`observables[${i}]`, value] as [string, Grounded<unknown>]),
    ...candidate.contracts.map((value, i) => [`contracts[${i}]`, value] as [string, Grounded<unknown>]),
    ...candidate.dependencyClaims.map((value, i) => [`dependencyClaims[${i}]`, value] as [string, Grounded<unknown>]),
    ...candidate.edgeCases.map((value, i) => [`edgeCases[${i}]`, value] as [string, Grounded<unknown>]),
  ];
  return fields.flatMap(([fieldPath, field]) => field.sourceAtomIds.map(sourceAtomId => ({
    sourceAtomId,
    obligationId,
    featureId,
    candidateId: candidate.candidateId,
    fieldPath,
  })));
}

describe('encode reverse assembly audit', () => {
  const sourceAtoms = [atom('A1', 'Store and retrieve sessions.')];
  const obligation: GroundedObligation = {
    id: 'O1',
    predicate: 'Store and retrieve sessions',
    sourceAtomIds: ['A1'],
    substrateIds: [],
    mandatory: true,
    proposedBy: [1, 2, 3],
    proposalIds: ['p1', 'p2', 'p3'],
  };

  function assembly(): EncodeAssembly {
    const candidate = draft('selected');
    return {
      substrateCatalogHash: MANIFEST.catalogHash,
      capabilityDispositionIds: [],
      features: [{
        featureId: 'F1',
        candidate,
        obligationIds: ['O1'],
        files: ['src/session.ts'],
        testFile: 'tests/f1-session.test.ts',
        exports: [{
          file: 'src/session.ts',
          symbol: 'getSession',
          contractName: 'getSession',
        }],
      }],
      traceability: traceFor('F1', candidate, 'O1'),
    };
  }

  it('approves an assembly that reverses exactly to source, obligation, and contract', () => {
    const verdict = auditEncodeAssembly(assembly(), {
      sourceAtoms,
      obligations: [obligation],
      capabilityDispositions: [],
      expectedSubstrateCatalogHash: MANIFEST.catalogHash,
    });
    expect(verdict).toMatchObject({ decision: 'approve', findings: [] });
    expect(verdict.checkedSourceAtomIds).toEqual(['A1']);
    expect(verdict.checkedCandidateIds).toEqual(['selected']);
  });

  it('rejects export drift and a missing field trace instead of silently freezing', () => {
    const broken = assembly();
    broken.features[0]!.exports[0]!.symbol = 'inventedExport';
    broken.traceability = broken.traceability.filter(trace => trace.fieldPath !== 'description');
    const verdict = auditEncodeAssembly(broken, {
      sourceAtoms,
      obligations: [obligation],
      capabilityDispositions: [],
      expectedSubstrateCatalogHash: MANIFEST.catalogHash,
    });
    expect(verdict.decision).toBe('reject');
    expect(verdict.findings.map(finding => finding.kind)).toEqual(expect.arrayContaining([
      'assembly-drift',
      'unprovenanced-field',
    ]));
  });
});

describe('bounded final semantic verdict gate', () => {
  const context = {
    sourceAtomIds: ['A1'],
    candidateIds: ['selected'],
    allowedRepairSlots: ['description', 'observables[0]'],
  };

  it('accepts an explicit complete approval', () => {
    const result = validateStructuredSemanticVerdict({
      decision: 'approve',
      findings: [],
      checkedSourceAtomIds: ['A1'],
      checkedCandidateIds: ['selected'],
      summary: 'The assembled specification faithfully covers the prompt.',
    }, context);
    expect(result.ok).toBe(true);
    expect(result.verdict?.decision).toBe('approve');
  });

  it('accepts only localized evidence-bearing rejection findings', () => {
    const result = validateStructuredSemanticVerdict({
      decision: 'reject',
      findings: [{
        id: 'semantic-1',
        kind: 'omission',
        message: 'Expiry behavior is absent.',
        sourceAtomIds: ['A1'],
        affectedCandidateIds: ['selected'],
        evidence: ['A1 requires expiry to be observable.'],
        counterexample: 'Reading an expired session returns its old value.',
        repairSlots: ['description', 'observables[0]'],
      }],
      checkedSourceAtomIds: ['A1'],
      checkedCandidateIds: ['selected'],
      summary: 'One localized omission blocks approval.',
    }, context);
    expect(result).toMatchObject({ ok: true, verdict: { decision: 'reject' } });
  });

  it('rejects unchecked input, unknown references, prose extensions, and unbounded repair', () => {
    const result = validateStructuredSemanticVerdict({
      decision: 'reject',
      findings: [{
        id: 'semantic-1',
        kind: 'omission',
        message: 'Something seems wrong.',
        sourceAtomIds: ['UNKNOWN'],
        affectedCandidateIds: ['other'],
        evidence: [],
        counterexample: '',
        repairSlots: ['entire-spec'],
        rewrittenSpec: {},
      }],
      checkedSourceAtomIds: [],
      checkedCandidateIds: ['selected'],
      summary: 'Rejected.',
      waiver: true,
    }, context);
    expect(result.ok).toBe(false);
    expect(result.verdict).toBeNull();
    expect(result.problems.join('\n')).toMatch(
      /unsupported field|exactly cover|unknown|non-empty|cannot reopen/,
    );
  });
});
