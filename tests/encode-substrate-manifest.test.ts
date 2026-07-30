import { describe, expect, it } from 'vitest';
import {
  EMPTY_SUBSTRATE_MANIFEST,
  substratesForProduction,
  validateSubstrateManifest,
  type CompilerSubstrateManifest,
} from '../src/core/encode/substrateManifest';

const HASH = 'a'.repeat(64);

describe('encode substrate manifest seam', () => {
  it('keeps absence explicit and valid', () => {
    expect(validateSubstrateManifest(EMPTY_SUBSTRATE_MANIFEST)).toEqual([]);
    expect(EMPTY_SUBSTRATE_MANIFEST.catalogHash).toBe('unavailable');
  });

  it('rejects malformed producer data while accepting producer-level repetition', () => {
    const manifest: CompilerSubstrateManifest = {
      schemaVersion: 1,
      catalogVersion: '1',
      catalogHash: 'not-a-hash',
      entries: [
        {
          id: 'mechanical:test',
          phase: 'ir',
          inputKinds: ['intent'],
          outputKinds: ['contract'],
          applicabilityTags: [],
          grammarProductions: ['contract', ''],
          proofOracleId: 'oracle',
          authority: 'deterministic',
          costClass: 'cpu',
          incompatibilities: [],
        },
        {
          id: 'mechanical:test',
          phase: 'rha',
          inputKinds: ['intent'],
          outputKinds: ['contract'],
          applicabilityTags: [],
          grammarProductions: [],
          proofOracleId: 'oracle',
          authority: 'model-assisted',
          costClass: 'model-draw',
          incompatibilities: [],
        },
      ],
    };
    const problems = validateSubstrateManifest(manifest);
    expect(problems.map(problem => problem.path)).toContain('catalogHash');
    expect(problems.map(problem => problem.path)).toContain('entries[0].grammarProductions');
    expect(problems.map(problem => problem.path)).not.toContain('entries[1].id');
  });

  it('refuses unhashed catalog entries', () => {
    const manifest = {
      ...EMPTY_SUBSTRATE_MANIFEST,
      entries: [{
        id: 'encode:typed-contract',
        phase: 'ir' as const,
        inputKinds: ['source-atom'],
        outputKinds: ['contract'],
        applicabilityTags: ['typed'],
        grammarProductions: ['feature.contract'],
        proofOracleId: 'typescript-parser',
        authority: 'deterministic' as const,
        costClass: 'cpu' as const,
        incompatibilities: [],
      }],
    };
    expect(validateSubstrateManifest(manifest)).toContainEqual({
      path: 'catalogHash',
      message: 'cannot be unavailable when catalog entries are present',
    });
  });

  it('orders certified deterministic, advisory deterministic, then model-assisted entries', () => {
    const base = {
      phase: 'ir' as const,
      inputKinds: ['intent'],
      outputKinds: ['contract'],
      applicabilityTags: [],
      grammarProductions: ['contract'],
      proofOracleId: 'oracle',
      costClass: 'zero-token' as const,
      incompatibilities: [],
    };
    const manifest: CompilerSubstrateManifest = {
      schemaVersion: 1,
      catalogVersion: '1',
      catalogHash: HASH,
      entries: [
        {
          ...base,
          id: 'z-advisory',
          authority: 'deterministic',
          proofOracleId: null,
        },
        { ...base, id: 'b-model', authority: 'model-assisted' },
        { ...base, id: 'a-deterministic', authority: 'deterministic' },
      ],
    };
    expect(substratesForProduction(manifest, 'contract').map(entry => entry.id))
      .toEqual(['a-deterministic', 'z-advisory', 'b-model']);
  });
});
