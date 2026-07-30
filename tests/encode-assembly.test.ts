import { describe, expect, it } from 'vitest';
import { assembleEncodedSpec, auditEncodedAssembly } from '../src/core/encode/assembly';
import type { FeatureDraft, Grounded } from '../src/core/encode/types';

const grounded = <T>(value: T, atoms: string[]): Grounded<T> => ({
  value,
  sourceAtomIds: atoms,
  substrateIds: [],
});

function draft(
  candidateId: string,
  cluster: string,
  atom: string,
  name: string,
  dependencyClaims: FeatureDraft['dependencyClaims'] = [],
): FeatureDraft {
  return {
    candidateId,
    obligationClusterId: cluster,
    obligationIds: [`O-${cluster}`],
    name: grounded(name, [atom]),
    description: grounded(`${name} behavior`, [atom]),
    observables: [grounded({
      trigger: `call ${name}`,
      input: 'a value',
      outputOrState: 'a deterministic result',
    }, [atom])],
    contracts: [grounded({
      kind: 'function',
      name: `${name}Fn`,
      declaration: `function ${name}Fn(value: string): string`,
    }, [atom])],
    dependencyClaims,
    edgeCases: [grounded('empty input is rejected', [atom])],
    capabilityDispositionIds: [],
  };
}

describe('deterministic encode assembly', () => {
  it('owns ids, paths, stubs, dependency ids, and traceability', () => {
    const first = draft('c1', 'cluster-a', 'A1', 'Codec');
    const second = draft('c2', 'cluster-b', 'A2', 'Service', [
      grounded({
        targetClusterId: 'cluster-a',
        consumes: 'CodecFn',
        rationale: 'service encodes values',
      }, ['A2']),
    ]);
    const assembly = assembleEncodedSpec({
      title: 'Product',
      prompt: 'prompt',
      selected: [
        { clusterId: 'cluster-b', draft: second },
        { clusterId: 'cluster-a', draft: first },
      ],
      requiredSourceAtomIds: ['A1', 'A2'],
    });
    expect(assembly.problems).toEqual([]);
    expect(assembly.spec.features.map(feature => feature.id)).toEqual(['F1', 'F2']);
    expect(assembly.spec.features[1]?.deps).toEqual(['F1']);
    expect(assembly.spec.features[0]?.files).toEqual(['src/f1-codec.ts']);
    expect(assembly.spec.features[0]?.stubs[0]?.content).toContain('export function CodecFn');
    expect(assembly.traceability).toEqual({ F1: ['A1'], F2: ['A2'] });
  });

  it('fails reverse audit when final construction drifts', () => {
    const assembly = assembleEncodedSpec({
      title: 'Product',
      prompt: 'prompt',
      selected: [{ clusterId: 'a', draft: draft('c1', 'a', 'A1', 'Codec') }],
      requiredSourceAtomIds: ['A1'],
    });
    const changed = structuredClone(assembly.spec);
    changed.features[0]!.description = 'invented replacement';
    expect(auditEncodedAssembly(assembly, changed).map(problem => problem.message))
      .toContain('assembled specification bytes differ from canonical encode assembly');
  });
});
