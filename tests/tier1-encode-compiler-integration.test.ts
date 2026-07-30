import { describe, expect, it } from 'vitest';
import { MockLlm } from '../src/mock/mockLlm';
import { runTier1Job } from '../src/tier1/runner';
import type { DrawOpts, FeatureSpec } from '../src/core/types';
import type {
  FeatureDraftRequest,
  ObligationDrawRequest,
  SemanticSpecReviewRequest,
} from '../src/core/encode/modelProtocol';
import type { FeatureDraft } from '../src/core/encode/types';
import { SUBSTRATE_MANIFEST } from '../src/tier1/substrateManifest.generated';

class CompilerMock extends MockLlm {
  legacyEncodeCalls = 0;

  override async encodeFeatures(): Promise<FeatureSpec> {
    this.legacyEncodeCalls++;
    throw new Error('legacy encodeFeatures must not run');
  }

  async proposeObligations(request: ObligationDrawRequest, opts?: DrawOpts) {
    const atom = request.atoms[0]!;
    return [{
      proposalId: `codec-${opts?.candidate?.n}`,
      predicate: {
        value: 'Encode non-negative integer ids to base62 and decode them losslessly',
        sourceAtomIds: [atom.id],
        substrateIds: [],
      },
    }];
  }

  async proposeFeatureDraft(
    request: FeatureDraftRequest,
    opts?: DrawOpts,
  ): Promise<FeatureDraft> {
    const atom = request.atoms[0]!;
    const grounded = <T>(value: T) => ({
      value,
      sourceAtomIds: [atom.id],
      substrateIds: [],
    });
    return {
      candidateId: `codec-${opts?.candidate?.n}`,
      obligationClusterId: request.clusterId,
      obligationIds: request.obligations.map(obligation => obligation.id),
      name: grounded('Base62 codec'),
      description: grounded(
        'Encode non-negative integer ids to base62 strings and decode them back.',
      ),
      observables: [grounded({
        trigger: 'call encodeId then decodeId',
        input: 'a non-negative integer',
        outputOrState: 'the original integer',
      })],
      contracts: [
        grounded({
          kind: 'function',
          name: 'encodeId',
          declaration: 'function encodeId(n: number): string',
        }),
        grounded({
          kind: 'function',
          name: 'decodeId',
          declaration: 'function decodeId(value: string): number',
        }),
      ],
      dependencyClaims: [],
      edgeCases: [
        grounded('zero encodes to "0"'),
        grounded('negative input is rejected'),
        grounded('invalid characters are rejected on decode'),
      ],
      capabilityDispositionIds: [],
    };
  }

  async evaluateEncodedSpec(request: SemanticSpecReviewRequest) {
    return {
      decision: 'approve' as const,
      findings: [],
      checkedSourceAtomIds: request.atoms.map(atom => atom.id),
      checkedCandidateIds: Object.values(request.featureCandidates),
      summary: 'The assembled codec contract faithfully represents the source obligation.',
    };
  }
}

describe('Tier1 grammar-bounded encode integration', () => {
  it('uses the compiler protocol and carries approval evidence into the result', async () => {
    const llm = new CompilerMock();
    const result = await runTier1Job({
      prompt: 'The codec must encode non-negative integer ids to base62 and decode them losslessly.',
      llm,
      gates: { irAttempts: 1, maxPasses: 1 },
    });
    expect(llm.legacyEncodeCalls).toBe(0);
    expect(result.spec.features).toHaveLength(1);
    expect(result.spec.features[0]?.exports.map(exp => exp.symbol))
      .toEqual(['encodeId', 'decodeId']);
    expect(result.encodeCompiler?.semanticDecision).toBe('approve');
    expect(result.encodeCompiler?.catalogHash).toBe(SUBSTRATE_MANIFEST.catalogHash);
    expect(result.encodeCompiler?.metrics.nodesWithThreeDraws).toBe(1);
    expect(result.log.some(event => /semantic construction approved/.test(event.message)))
      .toBe(true);
    expect(result.log.some(event => /specification frozen/.test(event.message)))
      .toBe(true);
  });
});
