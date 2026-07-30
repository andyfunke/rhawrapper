/**
 * SET 119 — class-anchor fill from planner/stub structure, not *Model regex.
 * AuthService / ArticleRenderer must hit substrate (0 tok) with `new`.
 */
import { describe, expect, it } from 'vitest';
import type { FeatureNode, FeatureSpec } from '../src/core/types';
import { methodAnchorBody } from '../src/tier1/clades';
import {
  injectClassAnchor,
  isClassExportSymbol,
  planSuite,
} from '../src/tier1/planSuite';
import { substrateFillOne } from '../src/tier1/substrateFill';
import { makeEvalSuiteRunner } from '../src/tier1/testExec';

const feature: FeatureNode = {
  id: 'F2',
  name: 'auth',
  description: 'authentication service',
  parentId: null,
  deps: [],
  files: ['src/auth.ts'],
  testFile: 'tests/auth.test.ts',
  edgeCases: [],
  envVars: [],
  exports: [{ file: 'src/auth.ts', symbol: 'AuthService' }],
  stubs: [{
    path: 'src/auth.ts',
    content: [
      'export class AuthService {',
      '  constructor(_opts: object) { throw new Error("stub: not implemented"); }',
      '  login() { throw new Error("stub: not implemented"); }',
      '}',
    ].join('\n'),
  }],
};

const spec: FeatureSpec = {
  title: 'Auth',
  prompt: 'auth service',
  features: [feature],
};

describe('SET 119 — structural class-anchor recognition', () => {
  it('detects export class AuthService (not *Model) as a class export', () => {
    expect(isClassExportSymbol(feature, 'AuthService')).toBe(true);
    expect(isClassExportSymbol(feature, 'login')).toBe(false);
  });

  it('injectClassAnchor tags AuthService with model-schema cladeFamily', () => {
    const emptyPlan = { imports: [], cases: [] };
    const { plan, injected } = injectClassAnchor(emptyPlan, feature);
    expect(injected?.name).toBe('AuthService');
    expect(injected?.cladeFamily).toBe('model-schema');
    expect(plan.cases[0]?.cladeFamily).toBe('model-schema');
  });

  it('planSuite tags export class symbols without requiring Model suffix', () => {
    const plan = planSuite(spec, feature);
    const anchor = plan.cases.find(c => c.name === 'AuthService');
    expect(anchor?.cladeFamily).toBe('model-schema');
  });

  it('methodAnchorBody uses new for the class-anchor path', () => {
    const body = methodAnchorBody('AuthService', 'object', { isClass: true });
    expect(body).toContain('new AuthService(');
    expect(body).not.toMatch(/(?<!new )AuthService\s*\(/);
  });

  it('substrateFillOne fills AuthService with new (0 tok) via plan-time clade tag', async () => {
    const outcomes: string[] = [];
    const hit = await substrateFillOne({
      spec,
      feature,
      caseGen: { name: 'AuthService', kind: 'behavior', body: '', symbol: 'AuthService' },
      plannedCase: {
        name: 'AuthService',
        kind: 'behavior',
        license: 'AuthService',
        source: 'export',
        symbol: 'AuthService',
        cladeFamily: 'model-schema',
      },
      stubs: feature.stubs,
      runSuite: makeEvalSuiteRunner(),
      imports: [{ from: 'src/auth.ts', symbols: ['AuthService'] }],
      onMechanismResult: (m, r) => outcomes.push(`${m}:${r}`),
    });
    // Template bank may win first; either substrate mechanism is a SET 119 win
    // as long as the body constructs with `new` (0 tok, no LLM).
    expect(hit).not.toBeNull();
    expect(hit?.body).toContain('new AuthService');
    expect(outcomes.some(o => o.endsWith(':red'))).toBe(true);
  });
});
