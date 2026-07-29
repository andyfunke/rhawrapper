/**
 * SET 111 — frozen↔IRParts drift unresolved entry carries byte offset + snippets.
 */
import { describe, expect, it } from 'vitest';
import type { FeatureNode, FeatureSpec } from '../src/core/types';
import type { IRParts } from '../src/core/irScaffold';
import { assembleTestFile } from '../src/core/irScaffold';
import {
  certifyArtifact,
  firstDivergenceIndex,
  type FrozenState,
} from '../src/tier1/frozenSuiteGateway';
import { wireSuiteScaffoldImports } from '../src/tier1/suiteScaffoldWire';
import { makeEvalSuiteRunner } from '../src/tier1/testExec';

function makeSpec(): FeatureSpec {
  const f1: FeatureNode = {
    id: 'F1', name: 'match',
    description: 'match',
    parentId: null, deps: [],
    files: ['src/re.ts'],
    testFile: 'tests/re.test.ts',
    edgeCases: [], envVars: [],
    exports: [{ file: 'src/re.ts', symbol: 'match' }],
    stubs: [{
      path: 'src/re.ts',
      content: 'export function match(s: string): boolean { throw new Error("stub: not implemented"); }\n',
    }],
  } as unknown as FeatureNode;
  return { title: 're', prompt: 're', features: [f1] } as unknown as FeatureSpec;
}

describe('SET 111 — drift diagnostic', () => {
  it('firstDivergenceIndex finds the inserted-character offset', () => {
    expect(firstDivergenceIndex('abcdef', 'abXdef')).toBe(2);
    expect(firstDivergenceIndex('abc', 'abcd')).toBe(3);
  });

  it('certifyArtifact unresolved entry includes diverge offset and snippets', async () => {
    const spec = makeSpec();
    const feature = spec.features[0]!;
    const parts: IRParts = {
      imports: [{ from: 'src/re.ts', symbols: ['match'] }],
      cases: [{
        name: 'match',
        kind: 'behavior',
        body: 'expect(match("abc")).toBe(true);',
      }],
    };
    const reassembled = wireSuiteScaffoldImports(
      assembleTestFile(feature, parts.imports, parts.cases),
      feature.testFile, spec,
    ).content;
    // Insert a single character partway through so lengths and content diverge.
    const insertAt = Math.floor(reassembled.length / 2);
    const frozenContent = reassembled.slice(0, insertAt) + 'X' + reassembled.slice(insertAt);
    expect(firstDivergenceIndex(reassembled, frozenContent)).toBe(insertAt);

    const state: FrozenState = {
      frozenTests: [{ path: feature.testFile, content: frozenContent }],
      frozenByFeature: new Map([[feature.id, frozenContent]]),
      irPartsByFeature: new Map([[feature.id, parts]]),
    };

    const cert = await certifyArtifact({
      spec,
      prompt: 'p',
      runSuite: makeEvalSuiteRunner(),
      artifact: [{
        path: 'src/re.ts',
        content: 'export function match(s: string): boolean { return true; }\n',
      }],
      state,
    });

    expect(cert.representationInconsistent).toContain(feature.id);
    const entry = cert.unresolved.find(u =>
      u.includes('frozen suite bytes disagree with canonical IRParts reassembly'),
    );
    expect(entry).toBeTruthy();
    expect(entry!).toMatch(new RegExp(`diverge at byte ${insertAt}/`));
    expect(entry!).toMatch(/canonical="/);
    expect(entry!).toMatch(/frozen="/);
    // Snippets must show the actual differing text (the inserted X on frozen side).
    expect(entry!).toContain('X');
  });
});
