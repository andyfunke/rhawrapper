import { describe, expect, it } from 'vitest';
import {
  encodeEventCorrelationKey,
  encodeEventTone,
  formatEncodeEvent,
  toEncodeLogEvent,
  type EncodeReportEvent,
} from '../src/core/encode/reporting';
import {
  auditEncodeTrace,
  deriveEncodeMetrics,
  EncodeProvenanceLedger,
  EncodeReporter,
} from '../src/core/encode/provenance';

function completeTrace(): EncodeReportEvent[] {
  return [
    { kind: 'atom-approved', atomId: 'A1', sourceRangeCount: 1 },
    { kind: 'obligation-draw', candidate: 1, proposalCount: 1, inputTokens: 20, outputTokens: 10 },
    { kind: 'obligation-draw', candidate: 2, proposalCount: 2, inputTokens: 20, outputTokens: 10 },
    {
      kind: 'obligation-rejected',
      candidate: 2,
      proposalId: 'P2b',
      reason: 'uncited requirement',
    },
    { kind: 'obligation-draw', candidate: 3, proposalCount: 1, inputTokens: 20, outputTokens: 10 },
    { kind: 'obligations-reconciled', obligationCount: 1, rejectedProposalCount: 1 },
    { kind: 'candidate-draw', nodeId: 'F1', candidate: 1, inputTokens: 100, outputTokens: 30 },
    { kind: 'candidate-draw', nodeId: 'F1', candidate: 2, inputTokens: 100, outputTokens: 35 },
    { kind: 'candidate-rejected', nodeId: 'F1', candidate: 2, reason: 'omitted expiry behavior' },
    { kind: 'candidate-draw', nodeId: 'F1', candidate: 3, inputTokens: 100, outputTokens: 40 },
    {
      kind: 'substrate-match',
      nodeId: 'F1',
      substrateId: 'testgen:model-schema',
      proofOracleId: 'born-red:exactly-one',
    },
    { kind: 'node-selected', nodeId: 'F1', candidate: 1, reason: 'dominates on grounded coverage' },
    { kind: 'contract-approved', nodeId: 'F1', declarationCount: 2 },
    {
      kind: 'assembly-audit',
      passed: true,
      nodeCount: 1,
      findingCount: 0,
    },
    { kind: 'semantic-review', inputTokens: 400, outputTokens: 80 },
    {
      kind: 'semantic-verdict',
      decision: 'approve',
      findingCount: 0,
      affectedNodeIds: [],
    },
    {
      kind: 'spec-frozen',
      nodeCount: 1,
      atomCount: 1,
      specHash: 'spec-abc',
      catalogHash: 'catalog-def',
    },
  ];
}

describe('encode reporting tones', () => {
  it('uses cost tones, frost blue, green approvals, red rejections, and dark-orange exhaustion', () => {
    expect(encodeEventTone({ kind: 'candidate-draw', nodeId: 'F1', candidate: 1 })).toBe('model-yellow');
    expect(encodeEventTone({
      kind: 'obligation-draw',
      candidate: 1,
      proposalCount: 2,
    })).toBe('model-yellow');
    expect(encodeEventTone({ kind: 'semantic-review' })).toBe('model-orange');
    expect(encodeEventTone({
      kind: 'substrate-match',
      nodeId: 'F1',
      substrateId: 'x',
      proofOracleId: 'y',
    })).toBe('deterministic-frost');
    expect(encodeEventTone({
      kind: 'contract-approved',
      nodeId: 'F1',
      declarationCount: 1,
    })).toBe('approval-green');
    expect(encodeEventTone({
      kind: 'candidate-rejected',
      nodeId: 'F1',
      candidate: 2,
      reason: 'unsupported',
    })).toBe('rejection-red');
    expect(encodeEventTone({
      kind: 'node-exhausted',
      nodeId: 'F1',
      draws: 3,
      resolution: 'localized redraw queued',
    })).toBe('recoverable-dark-orange');
  });

  it('provides an integration adapter without collapsing deterministic frost into yellow', () => {
    const log = toEncodeLogEvent({
      kind: 'substrate-match',
      nodeId: 'F1',
      substrateId: 'grammar:typed-contract',
      proofOracleId: 'ts-parse',
    });
    expect(log).toMatchObject({
      phase: 'encode',
      featureId: 'F1',
      kind: 'encode-substrate-match',
      tone: 'deterministic-frost',
      cssToken: 'mechanical-frost',
      correlationKey: 'encode:F1',
    });
    expect(log.message).toContain('(0 tok)');
  });

  it('correlates each draw only with its directly related result', () => {
    const draw: EncodeReportEvent = { kind: 'candidate-draw', nodeId: 'F1', candidate: 2 };
    const rejected: EncodeReportEvent = {
      kind: 'candidate-rejected',
      nodeId: 'F1',
      candidate: 2,
      reason: 'omitted atom A1',
    };
    const other: EncodeReportEvent = { kind: 'candidate-draw', nodeId: 'F1', candidate: 3 };
    expect(encodeEventCorrelationKey(draw)).toBe(encodeEventCorrelationKey(rejected));
    expect(encodeEventCorrelationKey(draw)).not.toBe(encodeEventCorrelationKey(other));
  });

  it('bounds rejection evidence and requires an explicit exhaustion resolution in the message', () => {
    const text = formatEncodeEvent({
      kind: 'candidate-rejected',
      nodeId: 'F1',
      candidate: 1,
      reason: 'x'.repeat(500),
    });
    expect(text.length).toBeLessThan(240);
    expect(text.endsWith('…')).toBe(true);
    expect(formatEncodeEvent({
      kind: 'node-exhausted',
      nodeId: 'F1',
      draws: 3,
      resolution: 'reopen only the rejected grammar slots',
    })).toContain('resolution: reopen only the rejected grammar slots');
  });
});

describe('encode provenance and metrics', () => {
  it('accepts the complete best-of-three → audit → semantic approval → freeze trace', () => {
    const trace = completeTrace();
    expect(auditEncodeTrace(trace)).toEqual([]);
    expect(deriveEncodeMetrics(trace)).toMatchObject({
      atomsApproved: 1,
      obligationDraws: 3,
      obligationProposalsRejected: 1,
      obligationsApproved: 1,
      candidateDraws: 3,
      candidateRejections: 1,
      nodesWithThreeDraws: 1,
      substrateMatches: 1,
      nodesSelected: 1,
      contractsApproved: 1,
      assemblyAuditsPassed: 1,
      semanticReviews: 1,
      semanticApprovals: 1,
      specificationsFrozen: 1,
      llmInputTokens: 760,
      llmOutputTokens: 215,
    });
  });

  it('rejects first-valid selection and freeze without explicit semantic approval', () => {
    const early = auditEncodeTrace([
      { kind: 'candidate-draw', nodeId: 'F1', candidate: 1 },
      { kind: 'node-selected', nodeId: 'F1', candidate: 1, reason: 'first valid' },
    ]);
    expect(early.map(problem => problem.message)).toContain(
      'node selection requires all three candidate draws',
    );

    const noSemantic = completeTrace().filter(event =>
      event.kind !== 'semantic-review' && event.kind !== 'semantic-verdict');
    expect(auditEncodeTrace(noSemantic).at(-1)?.message).toBe(
      'freeze requires explicit semantic approval',
    );
  });

  it('requires assembly and semantic approvals to be internally honest', () => {
    const problems = auditEncodeTrace([
      { kind: 'assembly-audit', passed: true, nodeCount: 1, findingCount: 2 },
      {
        kind: 'semantic-verdict',
        decision: 'approve',
        findingCount: 1,
        affectedNodeIds: ['F1'],
      },
    ]);
    expect(problems.map(problem => problem.message)).toEqual(expect.arrayContaining([
      'approved assembly audit must have zero findings',
      'assembly cannot pass without selected nodes',
      'semantic approval must have zero findings',
      'semantic approval cannot identify affected nodes',
      'semantic verdict requires an independent semantic review event',
    ]));
  });

  it('requires semantic rejections to localize both source and affected nodes', () => {
    const trace = completeTrace().slice(0, -2);
    trace.push({
      kind: 'semantic-verdict',
      decision: 'reject',
      findingCount: 1,
      affectedNodeIds: [],
    });
    expect(auditEncodeTrace(trace).map(problem => problem.message)).toEqual(expect.arrayContaining([
      'semantic rejection must identify at least one affected node',
      'semantic rejection must state a grounded reason',
    ]));

    const ledger = new EncodeProvenanceLedger({
      runId: 'run-a',
      promptHash: 'prompt-a',
      catalogHash: 'catalog-a',
    });
    for (const event of completeTrace().slice(0, -2)) ledger.append(event);
    expect(() => ledger.append({
      kind: 'semantic-verdict',
      decision: 'reject',
      findingCount: 1,
      affectedNodeIds: ['F1'],
      reason: 'A1 was omitted from F1',
    })).toThrow(/must cite at least one source atom/);
  });

  it('keeps evidence append-only, immutable, causal, and isolated per run', () => {
    const ledger = new EncodeProvenanceLedger({
      runId: 'run-a',
      promptHash: 'prompt-a',
      catalogHash: 'catalog-a',
    });
    const atom = ledger.append(
      { kind: 'atom-approved', atomId: 'A1', sourceRangeCount: 1 },
      { occurredAt: '2026-07-30T00:00:00.000Z', sourceAtomIds: ['A1'] },
    );
    for (const candidate of [1, 2, 3] as const) {
      ledger.append(
        { kind: 'obligation-draw', candidate, proposalCount: 1 },
        { causeSequences: [atom.sequence], sourceAtomIds: ['A1'] },
      );
    }
    ledger.append(
      { kind: 'obligations-reconciled', obligationCount: 1, rejectedProposalCount: 0 },
      { causeSequences: [atom.sequence], sourceAtomIds: ['A1'] },
    );
    const draw = ledger.append(
      { kind: 'candidate-draw', nodeId: 'F1', candidate: 1 },
      { causeSequences: [atom.sequence], sourceAtomIds: ['A1'] },
    );

    expect(draw).toMatchObject({
      sequence: 6,
      runId: 'run-a',
      promptHash: 'prompt-a',
      catalogHash: 'catalog-a',
      causeSequences: [1],
    });
    expect(Object.isFrozen(draw)).toBe(true);
    expect(Object.isFrozen(draw.event)).toBe(true);
    expect(() => ledger.append(
      { kind: 'candidate-draw', nodeId: 'F1', candidate: 2 },
      { causeSequences: [99] },
    )).toThrow(/not an earlier sequence/);

    const other = new EncodeProvenanceLedger({
      runId: 'run-b',
      promptHash: 'prompt-b',
      catalogHash: 'catalog-b',
    });
    expect(other.snapshot()).toEqual([]);
    expect(ledger.snapshot()).toHaveLength(6);
  });

  it('refuses events after freeze', () => {
    const ledger = new EncodeProvenanceLedger({
      runId: 'run-a',
      promptHash: 'prompt-a',
      catalogHash: 'catalog-def',
    });
    for (const event of completeTrace()) ledger.append(event);
    expect(() => ledger.append({
      kind: 'atom-approved',
      atomId: 'A2',
      sourceRangeCount: 1,
    })).toThrow(/events cannot be appended after specification freeze/);
  });

  it('exposes a runner-independent emitter with log, provenance, and metrics', () => {
    const emitted: Array<{ message: string; sequence: number }> = [];
    const reporter = new EncodeReporter(
      { runId: 'run-a', promptHash: 'prompt-a', catalogHash: 'catalog-a' },
      (event, provenance) => emitted.push({
        message: event.message,
        sequence: provenance.sequence,
      }),
    );
    reporter.emit(
      { kind: 'atom-approved', atomId: 'A1', sourceRangeCount: 1 },
      { sourceAtomIds: ['A1'] },
    );

    expect(emitted).toEqual([{
      message: 'atom A1 approved — 1 source range(s)',
      sequence: 1,
    }]);
    expect(reporter.provenance()).toHaveLength(1);
    expect(reporter.metrics().atomsApproved).toBe(1);
  });
});
