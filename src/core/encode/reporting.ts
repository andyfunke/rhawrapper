/**
 * Encode-compiler reporting contract.
 *
 * This module deliberately does not import the Tier-1 event classifier. Encode
 * has two visual distinctions the legacy classifier cannot express faithfully:
 * model cost and deterministic (frost-blue) execution. The integration layer
 * can forward `message` to the existing log while the UI consumes `cssToken`.
 */

export type EncodeCandidateIndex = 1 | 2 | 3;

export type EncodeReportEvent =
  | {
      kind: 'atom-approved';
      atomId: string;
      sourceRangeCount: number;
    }
  | {
      kind: 'obligation-draw';
      candidate: EncodeCandidateIndex;
      proposalCount: number;
      inputTokens?: number;
      outputTokens?: number;
    }
  | {
      kind: 'obligation-rejected';
      candidate: EncodeCandidateIndex;
      proposalId: string;
      reason: string;
    }
  | {
      kind: 'obligations-reconciled';
      obligationCount: number;
      rejectedProposalCount: number;
    }
  | {
      kind: 'candidate-draw';
      nodeId: string;
      candidate: EncodeCandidateIndex;
      inputTokens?: number;
      outputTokens?: number;
    }
  | {
      kind: 'candidate-rejected';
      nodeId: string;
      candidate: EncodeCandidateIndex;
      reason: string;
    }
  | {
      kind: 'substrate-match';
      nodeId: string;
      substrateId: string;
      proofOracleId: string;
    }
  | {
      kind: 'node-selected';
      nodeId: string;
      candidate: EncodeCandidateIndex;
      reason: string;
    }
  | {
      kind: 'contract-approved';
      nodeId: string;
      declarationCount: number;
    }
  | {
      kind: 'dependency-approved';
      nodeId: string;
      dependsOn: string;
      consumedDeclaration: string;
    }
  | {
      kind: 'assembly-audit';
      passed: boolean;
      nodeCount: number;
      findingCount: number;
      reason?: string;
    }
  | {
      /** Token-bearing evaluator invocation, separate from its verdict. */
      kind: 'semantic-review';
      inputTokens?: number;
      outputTokens?: number;
    }
  | {
      kind: 'semantic-verdict';
      decision: 'approve' | 'reject';
      findingCount: number;
      affectedNodeIds: string[];
      reason?: string;
    }
  | {
      kind: 'node-exhausted';
      nodeId: string;
      draws: 3;
      resolution: string;
    }
  | {
      kind: 'spec-frozen';
      nodeCount: number;
      atomCount: number;
      specHash: string;
      catalogHash: string;
    };

export type EncodeVisualTone =
  | 'model-yellow'
  | 'model-orange'
  | 'deterministic-frost'
  | 'approval-green'
  | 'rejection-red'
  | 'recoverable-dark-orange';

/**
 * CSS-token contract for the future encode UI. `mechanical-frost` is
 * intentionally not collapsed into the legacy neutral/yellow bucket.
 */
export type EncodeCssToken =
  | 'warn'
  | 'warn-cost'
  | 'mechanical-frost'
  | 'ok'
  | 'bad'
  | 'friction';

export interface EncodeLogEvent {
  phase: 'encode';
  featureId: string | null;
  kind: `encode-${EncodeReportEvent['kind']}`;
  message: string;
  tone: EncodeVisualTone;
  cssToken: EncodeCssToken;
  /**
   * Groups a model draw with its direct result without merging another node or
   * candidate. The renderer may vary hue within the broader semantic tone.
   */
  correlationKey: string;
}

export function encodeEventTone(event: EncodeReportEvent): EncodeVisualTone {
  switch (event.kind) {
    case 'obligation-draw':
    case 'candidate-draw':
      return 'model-yellow';
    case 'semantic-review':
      return 'model-orange';
    case 'substrate-match':
      return 'deterministic-frost';
    case 'candidate-rejected':
    case 'obligation-rejected':
      return 'rejection-red';
    case 'assembly-audit':
      return event.passed ? 'approval-green' : 'rejection-red';
    case 'semantic-verdict':
      return event.decision === 'approve' ? 'approval-green' : 'rejection-red';
    case 'node-exhausted':
      return 'recoverable-dark-orange';
    case 'atom-approved':
    case 'obligations-reconciled':
    case 'node-selected':
    case 'contract-approved':
    case 'dependency-approved':
    case 'spec-frozen':
      return 'approval-green';
  }
}

export function encodeToneCssToken(tone: EncodeVisualTone): EncodeCssToken {
  switch (tone) {
    case 'model-yellow': return 'warn';
    case 'model-orange': return 'warn-cost';
    case 'deterministic-frost': return 'mechanical-frost';
    case 'approval-green': return 'ok';
    case 'rejection-red': return 'bad';
    case 'recoverable-dark-orange': return 'friction';
  }
}

function bounded(value: string, max = 180): string {
  const oneLine = value.replace(/\s+/g, ' ').trim();
  return oneLine.length <= max ? oneLine : `${oneLine.slice(0, max - 1)}…`;
}

function usage(inputTokens?: number, outputTokens?: number): string {
  if (inputTokens === undefined && outputTokens === undefined) return '';
  return ` (${inputTokens ?? 0}→ / ${outputTokens ?? 0}← tok)`;
}

function eventNodeId(event: EncodeReportEvent): string | null {
  return 'nodeId' in event ? event.nodeId : null;
}

export function encodeEventCorrelationKey(event: EncodeReportEvent): string {
  if (event.kind === 'obligation-draw' || event.kind === 'obligation-rejected') {
    return `encode:obligations:candidate:${event.candidate}`;
  }
  if (event.kind === 'obligations-reconciled') return 'encode:obligations';
  if ('nodeId' in event && 'candidate' in event) {
    return `encode:${event.nodeId}:candidate:${event.candidate}`;
  }
  if ('nodeId' in event) return `encode:${event.nodeId}`;
  if (event.kind === 'atom-approved') return `encode:atom:${event.atomId}`;
  if (event.kind === 'semantic-review' || event.kind === 'semantic-verdict') {
    return 'encode:semantic-review';
  }
  return 'encode:assembly';
}

export function formatEncodeEvent(event: EncodeReportEvent): string {
  switch (event.kind) {
    case 'atom-approved':
      return `atom ${event.atomId} approved — ${event.sourceRangeCount} source range(s)`;
    case 'obligation-draw':
      return `obligations · llm candidate ${event.candidate}/3 completed — ${event.proposalCount} proposal(s)${usage(event.inputTokens, event.outputTokens)}`;
    case 'obligation-rejected':
      return `obligations · candidate ${event.candidate}/3 proposal ${bounded(event.proposalId, 48)} rejected — ${bounded(event.reason)}`;
    case 'obligations-reconciled':
      return `obligations approved — ${event.obligationCount} grounded obligation(s), ${event.rejectedProposalCount} rejected proposal(s)`;
    case 'candidate-draw':
      return `${event.nodeId} · llm candidate ${event.candidate}/3 completed${usage(event.inputTokens, event.outputTokens)}`;
    case 'candidate-rejected':
      return `${event.nodeId} · candidate ${event.candidate}/3 rejected — ${bounded(event.reason)}`;
    case 'substrate-match':
      return `${event.nodeId} · deterministic substrate ${bounded(event.substrateId)} matched — oracle ${bounded(event.proofOracleId)} (0 tok)`;
    case 'node-selected':
      return `${event.nodeId} · candidate ${event.candidate}/3 selected — ${bounded(event.reason)}`;
    case 'contract-approved':
      return `${event.nodeId} · contract approved — ${event.declarationCount} declaration(s)`;
    case 'dependency-approved':
      return `${event.nodeId} → ${event.dependsOn} approved — consumes ${bounded(event.consumedDeclaration)}`;
    case 'assembly-audit':
      return event.passed
        ? `assembly audit approved — ${event.nodeCount} node(s), 0 findings`
        : `assembly audit rejected — ${event.findingCount} finding(s)${event.reason ? `: ${bounded(event.reason)}` : ''}`;
    case 'semantic-review':
      return `llm semantic review completed${usage(event.inputTokens, event.outputTokens)}`;
    case 'semantic-verdict':
      return event.decision === 'approve'
        ? 'semantic construction approved — 0 findings'
        : `semantic construction rejected — ${event.findingCount} finding(s)${event.reason ? `: ${bounded(event.reason)}` : ''}`;
    case 'node-exhausted':
      return `node failure: ${event.nodeId} — ${event.draws}/3 model draws exhausted; resolution: ${bounded(event.resolution)}`;
    case 'spec-frozen':
      return `specification frozen — ${event.nodeCount} node(s), ${event.atomCount} atom(s), spec ${bounded(event.specHash, 20)}, catalog ${bounded(event.catalogHash, 20)}`;
  }
}

export function toEncodeLogEvent(event: EncodeReportEvent): EncodeLogEvent {
  const tone = encodeEventTone(event);
  return {
    phase: 'encode',
    featureId: eventNodeId(event),
    kind: `encode-${event.kind}`,
    message: formatEncodeEvent(event),
    tone,
    cssToken: encodeToneCssToken(tone),
    correlationKey: encodeEventCorrelationKey(event),
  };
}
