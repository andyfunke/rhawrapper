import { describe, expect, it } from 'vitest';
import { runEncodeCompiler } from '../src/core/encode/orchestrator';
import type {
  FeatureDraftRequest,
  ObligationDrawRequest,
  SemanticSpecReviewRequest,
} from '../src/core/encode/modelProtocol';
import type { FeatureDraft } from '../src/core/encode/types';
import type { DrawOpts, LlmClient } from '../src/core/types';

function compilerLlm(): LlmClient {
  return {
    async proposeObligations(request: ObligationDrawRequest, opts?: DrawOpts) {
      const atom = request.atoms[0]!;
      return [{
        proposalId: `p${opts?.candidate?.n}`,
        predicate: {
          value: 'Calling add with two numbers returns their sum',
          sourceAtomIds: [atom.id],
          substrateIds: [],
        },
      }];
    },
    async proposeFeatureDraft(request: FeatureDraftRequest, opts?: DrawOpts): Promise<FeatureDraft> {
      const atom = request.atoms[0]!;
      const grounded = <T>(value: T) => ({
        value,
        sourceAtomIds: [atom.id],
        substrateIds: [],
      });
      return {
        candidateId: `ignored-${opts?.candidate?.n}`,
        obligationClusterId: request.clusterId,
        obligationIds: request.obligations.map(obligation => obligation.id),
        name: grounded('Addition'),
        description: grounded('Add two numbers and return their sum.'),
        observables: [grounded({
          trigger: 'call add',
          input: 'two finite numbers',
          outputOrState: 'their numeric sum',
        })],
        contracts: [grounded({
          kind: 'function',
          name: 'add',
          declaration: 'function add(a: number, b: number): number',
        })],
        dependencyClaims: [],
        edgeCases: [grounded('negative operands remain valid')],
        capabilityDispositionIds: [],
      };
    },
    async evaluateEncodedSpec(request: SemanticSpecReviewRequest) {
      return {
        decision: 'approve' as const,
        findings: [],
        checkedSourceAtomIds: request.atoms.map(atom => atom.id),
        checkedCandidateIds: Object.values(request.featureCandidates),
        summary: 'Every source obligation is represented by an observable typed contract.',
      };
    },
  } as unknown as LlmClient;
}

describe('encode compiler orchestrator', () => {
  it('measures all three semantic candidates and freezes only after independent approval', async () => {
    const calls: string[] = [];
    const llm = compilerLlm();
    const originalObligations = llm.proposeObligations!.bind(llm);
    const originalFeature = llm.proposeFeatureDraft!.bind(llm);
    llm.proposeObligations = async (request, opts) => {
      calls.push(`obligation-${opts?.candidate?.n}`);
      return originalObligations(request, opts);
    };
    llm.proposeFeatureDraft = async (request, opts) => {
      calls.push(`feature-${opts?.candidate?.n}`);
      return originalFeature(request, opts);
    };
    const result = await runEncodeCompiler({
      prompt: 'The add function must return the sum of two numbers.',
      llm,
    });
    expect(result.status).toBe('approved');
    expect(calls.filter(call => call.startsWith('obligation'))).toHaveLength(3);
    expect(calls.filter(call => call.startsWith('feature'))).toHaveLength(3);
    if (result.status === 'approved') {
      expect(result.assembly.spec.features[0]?.exports[0]?.symbol).toBe('add');
      expect(result.semanticVerdict.decision).toBe('approve');
    }
  });

  it('does not freeze an evidence-bounded semantic rejection', async () => {
    const llm = compilerLlm();
    llm.evaluateEncodedSpec = async request => ({
      decision: 'reject',
      findings: [{
        id: 'missing-negative',
        kind: 'omission',
        message: 'The contract does not state the negative-number behavior.',
        sourceAtomIds: request.atoms.map(atom => atom.id),
        affectedCandidateIds: ['C1:candidate:1'],
        evidence: ['the source requires two numbers without a positive-only restriction'],
        counterexample: 'add(-1, 2) is left semantically unspecified',
        repairSlots: ['edgeCases'],
      }],
      checkedSourceAtomIds: request.atoms.map(atom => atom.id),
      checkedCandidateIds: Object.values(request.featureCandidates),
      summary: 'A grounded edge-case omission remains.',
    });
    const result = await runEncodeCompiler({
      prompt: 'The add function must return the sum of two numbers.',
      llm,
    });
    expect(result.status).toBe('rejected');
    if (result.status === 'rejected') expect(result.stage).toBe('semantic-review');
  });

  it('settles every concurrent draw before returning a failed stage', async () => {
    const llm = compilerLlm();
    let settled = 0;
    llm.proposeObligations = async (_request, opts) => {
      const candidate = opts?.candidate?.n ?? 0;
      if (candidate === 1) {
        settled++;
        throw new Error('first draw failed');
      }
      await new Promise(resolve => setTimeout(resolve, 15));
      settled++;
      return [];
    };

    const result = await runEncodeCompiler({
      prompt: 'The add function must return the sum of two numbers.',
      llm,
    });

    expect(result.status).toBe('rejected');
    expect(settled).toBe(3);
    if (result.status === 'rejected') {
      expect(result.stage).toBe('obligations');
      expect(result.problems).toEqual(['obligation draw 1/3 failed: first draw failed']);
    }
  });

  it('preserves excluded capability atoms without compiling them into executable nodes', async () => {
    const llm = compilerLlm();
    llm.proposeObligations = async (request, opts) => request.atoms.map((atom, index) => ({
      proposalId: `d${opts?.candidate?.n}-${index + 1}`,
      predicate: {
        value: atom.normalizedText,
        sourceAtomIds: [atom.id],
        substrateIds: [],
      },
    }));
    let reviewedDispositionCount = 0;
    llm.evaluateEncodedSpec = async request => {
      reviewedDispositionCount = request.capabilityDispositions.length;
      return {
        decision: 'approve',
        findings: [],
        checkedSourceAtomIds: request.atoms.map(atom => atom.id),
        checkedCandidateIds: Object.values(request.featureCandidates),
        summary: 'The executable arithmetic requirement is represented and the browser item is explicitly excluded.',
      };
    };

    const result = await runEncodeCompiler({
      prompt: 'The add function must return the sum of two numbers.\nMust use a real browser.',
      llm,
      ingestion: {
        capabilityHooks: [atom => atom.normalizedText.includes('browser') ? {
          id: `cap_${atom.id}`,
          capabilityId: 'browser',
          disposition: 'excluded',
          sourceAtomIds: [atom.id],
          reason: 'The in-memory harness has no real browser.',
          evidence: ['deterministic capability scan'],
          decidedBy: 'deterministic-hook',
        } : null],
      },
    });

    expect(result.status).toBe('approved');
    expect(reviewedDispositionCount).toBe(1);
    if (result.status === 'approved') {
      expect(result.obligations).toHaveLength(1);
      expect(result.assembly.spec.features).toHaveLength(1);
    }
  });

  it('rejects when all three obligation draws omit an executable mandatory atom', async () => {
    const llm = compilerLlm();
    const result = await runEncodeCompiler({
      prompt: 'The add function must return the sum.\nThe subtract function must return the difference.',
      llm,
    });

    expect(result.status).toBe('rejected');
    if (result.status === 'rejected') {
      expect(result.stage).toBe('obligations');
      expect(result.problems.join('\n')).toMatch(/mandatory source atom .* omitted by all three/);
    }
  });
});
