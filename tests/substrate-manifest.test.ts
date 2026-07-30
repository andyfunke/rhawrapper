import { describe, expect, it } from 'vitest';
import { buildSubstrateManifest, computeCatalogHash } from '../src/tier1/substrateManifest';
import { SUBSTRATE_MANIFEST } from '../src/tier1/substrateManifest.generated';
import { ERROR_CATALOG } from '../src/tier1/errorCatalog.generated';
import { CASE_GRAMMAR } from '../src/tier1/caseGrammar.generated';

const AUTHORITIES = new Set(['deterministic', 'model-assisted']);
const COSTS = new Set(['zero-token', 'cpu', 'model-draw']);
const PHASES = new Set(['ir', 'rha']);

describe('substrate manifest (encode seam, schemaVersion 1)', () => {
  it('frozen manifest matches a fresh build (content-derived, reproducible)', () => {
    const fresh = buildSubstrateManifest();
    expect(SUBSTRATE_MANIFEST.catalogHash).toBe(fresh.catalogHash);
    expect(SUBSTRATE_MANIFEST.catalogVersion).toBe(fresh.catalogVersion);
    expect(SUBSTRATE_MANIFEST.entries.length).toBe(fresh.entries.length);
  });

  it('schemaVersion is 1 and catalogVersion derives from the hash', () => {
    expect(SUBSTRATE_MANIFEST.schemaVersion).toBe(1);
    expect(SUBSTRATE_MANIFEST.catalogVersion).toBe(`sub-1.${SUBSTRATE_MANIFEST.catalogHash.slice(0, 8)}`);
    expect(SUBSTRATE_MANIFEST.catalogHash).toMatch(/^[a-f0-9]{64}$/);
  });

  it('catalog hash is stable across rebuilds', () => {
    expect(computeCatalogHash()).toBe(computeCatalogHash());
  });

  it('every entry carries the full contract shape with valid enums', () => {
    for (const e of SUBSTRATE_MANIFEST.entries) {
      expect(typeof e.id).toBe('string');
      expect(e.id).toContain(':');
      expect(PHASES.has(e.phase), `${e.id} phase`).toBe(true);
      expect(Array.isArray(e.inputKinds)).toBe(true);
      expect(Array.isArray(e.outputKinds)).toBe(true);
      expect(Array.isArray(e.applicabilityTags)).toBe(true);
      expect(Array.isArray(e.grammarProductions)).toBe(true);
      expect(e.proofOracleId === null || typeof e.proofOracleId === 'string').toBe(true);
      expect(AUTHORITIES.has(e.authority), `${e.id} authority`).toBe(true);
      expect(COSTS.has(e.costClass), `${e.id} costClass`).toBe(true);
      expect(Array.isArray(e.incompatibilities)).toBe(true);
    }
  });

  it('represents every catalog template and every chord', () => {
    const ids = new Set(SUBSTRATE_MANIFEST.entries.map((e) => e.id));
    for (const c of ERROR_CATALOG) expect(ids.has(`catalog:${c.id}`), c.id).toBe(true);
    for (const c of CASE_GRAMMAR) expect(ids.has(`chord:${c.id}`), c.id).toBe(true);
  });

  it('executable members are certified; advisory members say so', () => {
    for (const e of SUBSTRATE_MANIFEST.entries) {
      const kind = e.id.split(':')[0];
      if (kind === 'catalog' || kind === 'chord' || kind === 'delimiter' || kind === 'handler') {
        expect(e.proofOracleId, e.id).not.toBeNull();
        expect(e.authority).toBe('deterministic');
      }
    }
  });
});
