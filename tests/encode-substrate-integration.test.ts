import { describe, expect, it } from 'vitest';
import { ingestPrompt } from '../src/core/encode/ingestion';
import {
  obligationUser,
  projectSubstrateManifest,
} from '../src/core/encode/modelProtocol';
import { SUBSTRATE_MANIFEST } from '../src/tier1/substrateManifest.generated';

describe('generated substrate manifest → encode seam', () => {
  it('accepts the generated catalog without an adapter copy', () => {
    const projected = projectSubstrateManifest(
      SUBSTRATE_MANIFEST,
      'A unicode roundtrip function must preserve ordering.',
    );

    expect(projected.catalogVersion).toBe('sub-1.f4acd201');
    expect(projected.catalogHash).toBe(SUBSTRATE_MANIFEST.catalogHash);
    expect(projected.totalEntries).toBe(606);
    expect(projected.countsByPrefix).toMatchObject({
      catalog: 143,
      chord: 412,
      delimiter: 11,
      handler: 9,
      repair: 17,
      strata: 14,
    });
    expect(projected.relevantEntries.length).toBeLessThanOrEqual(16);
    expect(projected.relevantEntries.some(entry =>
      entry.applicabilityTags.includes('unicode')
      || entry.applicabilityTags.includes('roundtrip')
      || entry.applicabilityTags.includes('ordering'))).toBe(true);
  });

  it('keeps the full 606-entry catalog out of model context', () => {
    const ingestion = ingestPrompt(
      'A unicode roundtrip function must preserve ordering.',
    );
    const serialized = obligationUser({
      sourceId: ingestion.sourceId,
      atoms: ingestion.atoms,
      capabilityDispositions: ingestion.capabilityDispositions,
      substrateManifest: SUBSTRATE_MANIFEST,
    });

    expect(JSON.stringify(SUBSTRATE_MANIFEST).length).toBeGreaterThan(200_000);
    expect(serialized.length).toBeLessThan(20_000);
    expect(serialized).toContain('"totalEntries":606');
  });
});
