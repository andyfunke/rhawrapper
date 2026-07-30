/**
 * SET 122 — stub-sentinel toThrow + no throw → .not.toThrow();
 * async shape-match fire/join is read-only.
 */
import { describe, expect, it } from 'vitest';
import type { FeatureSpec, GeneratedFile } from '../src/core/types';
import {
  classifyShapeMatch,
  fireShapeMatch,
  joinShapeMatch,
} from '../src/tier1/asyncShapeMatch';
import { handleThrowMismatchNoThrow } from '../src/tier1/handlers/throwMismatchNoThrow';
import { attemptMechanicalFix, classifyFailure } from '../src/tier1/substrate';

const SPEC: FeatureSpec = {
  title: 'Obs',
  prompt: 'obs',
  features: [{
    id: 'F10', name: 'obs', description: 'obs', parentId: null,
    deps: [], files: ['src/observability.ts'], testFile: 'tests/observability.test.ts',
    edgeCases: [], envVars: [],
    exports: [{ file: 'src/observability.ts', symbol: 'ObservabilityService' }],
    stubs: [{ path: 'src/observability.ts', content: 'export class ObservabilityService {}' }],
  }],
};

describe('SET 122 step 3 — stub-sentinel toThrow + got none', () => {
  it('rewrites .toThrow("stub: not implemented") → .not.toThrow() when impl did not throw', () => {
    const suite: GeneratedFile = {
      path: 'tests/observability.test.ts',
      content: [
        "expect(() => service.log('info')).toThrow('stub: not implemented');",
        "expect(() => service.healthCheck()).toThrow('stub: not implemented');",
      ].join('\n'),
    };
    const cls = {
      ...classifyFailure(
        'ObservabilityService',
        'expect(...).toThrow failed — actual: undefined, expected: stub: not implemented',
      ),
      classKey: 'throw-mismatch|toThrow' as const,
      kind: 'throw-mismatch' as const,
      detail: {
        expected: 'stub: not implemented',
        received: 'undefined',
        threw: false,
      },
    };
    const r = handleThrowMismatchNoThrow({
      cls, artifact: [], testFile: suite, spec: SPEC,
    });
    expect(r.status).toBe('fixed');
    if (r.status === 'fixed') {
      // Minimal rewrite: first stub-sentinel site only (next pass gets the rest).
      expect(r.fixes[0]!.content).toContain("service.log('info')).not.toThrow()");
      expect(r.fixes[0]!.content).toContain("service.healthCheck()).toThrow('stub: not implemented')");
    }
    const attempt = attemptMechanicalFix(cls, [], suite, SPEC);
    expect(attempt.status).toBe('fixed');
    expect(attempt.fix?.content).toContain('.not.toThrow()');
  });

  it('does not claim the empty-expected / no-throw semantic shape', () => {
    const cls = {
      ...classifyFailure('edge', 'expect(...).toThrow failed — actual: undefined, expected: '),
      classKey: 'throw-mismatch|toThrow' as const,
      kind: 'throw-mismatch' as const,
      detail: { expected: '', received: 'undefined', threw: false },
    };
    const r = handleThrowMismatchNoThrow({
      cls, artifact: [], testFile: { path: 't.ts', content: 'expect(() => f()).toThrow();' }, spec: SPEC,
    });
    expect(r.status).toBe('no-handler');
  });
});

describe('SET 122 step 5 — async shape-match fire/join', () => {
  it('classifies stub-sentinel-no-throw as L1-eligible', () => {
    const cls = {
      ...classifyFailure('t', 'expect(...).toThrow failed — actual: undefined, expected: stub: not implemented'),
      classKey: 'throw-mismatch|toThrow' as const,
      kind: 'throw-mismatch' as const,
      detail: { expected: 'stub: not implemented', received: 'undefined', threw: false },
    };
    const sync = classifyShapeMatch(cls);
    expect(sync).toEqual({
      classKey: 'throw-mismatch|toThrow',
      kind: 'throw-mismatch|stub-sentinel-no-throw',
      l1Eligible: true,
    });
  });

  it('fire then join yields the same result (read-only)', async () => {
    const cls = {
      ...classifyFailure('t', 'expect(...).toThrow failed — actual: undefined, expected: stub: not implemented'),
      classKey: 'throw-mismatch|toThrow' as const,
      kind: 'throw-mismatch' as const,
      detail: { expected: 'stub: not implemented', received: 'undefined', threw: false },
    };
    const handle = fireShapeMatch(cls);
    const joined = await joinShapeMatch(handle, cls);
    expect(joined.l1Eligible).toBe(true);
    expect(joined.kind).toBe('throw-mismatch|stub-sentinel-no-throw');
  });
});
