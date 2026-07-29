/**
 * SET 110 — toBe on deep-equal objects rewrites frozen suite to toEqual.
 */
import { describe, expect, it } from 'vitest';
import type { GeneratedFile } from '../src/core/types';
import {
  attemptMechanicalFix,
  attemptToBeMatcherConformance,
  classifyFailure,
} from '../src/tier1/substrate';
import { makeEvalSuiteRunner } from '../src/tier1/testExec';

const IMPL: GeneratedFile = {
  path: 'src/obj.ts',
  content: 'export function obj(): { a: number } { return { a: 1 }; }\n',
};

function makeSuite(body: string): GeneratedFile {
  return {
    path: 'tests/obj.test.ts',
    content: [
      "import { obj } from '../src/obj';",
      body,
    ].join('\n'),
  };
}

describe('SET 110 — toBe object identity conformance', () => {
  it('rewrites .toBe to .toEqual when values are deep-equal', async () => {
    const suite = makeSuite("it('works', () => { expect(obj()).toBe({ a: 1 }); });");
    const failure = classifyFailure(
      'works',
      'expect(...).toBe failed — actual: {"a":1}, expected: {"a":1}',
    );
    expect(failure.detail.receivedValue).toEqual({ a: 1 });
    expect(failure.detail.expectedValue).toEqual({ a: 1 });

    const attempt = attemptToBeMatcherConformance(failure, suite);
    expect(attempt?.status).toBe('fixed');
    expect(attempt!.fix!.content).toContain('.toEqual({ a: 1 })');
    expect(attempt!.fix!.content).not.toMatch(/\.toBe\(\s*\{\s*a:\s*1\s*\}/);

    const run = makeEvalSuiteRunner();
    const result = await run([IMPL], { ...suite, content: attempt!.fix!.content });
    expect(result.failures).toEqual([]);
  });

  it('attemptMechanicalFix routes assertion|toBe object identity to suite rewrite', () => {
    const suite = makeSuite("it('works', () => { expect(obj()).toBe({ a: 1 }); });");
    const failure = classifyFailure(
      'works',
      'expect(...).toBe failed — actual: {"a":1}, expected: {"a":1}',
    );
    const attempt = attemptMechanicalFix(failure, [IMPL], suite, {
      title: 'T', prompt: 't', features: [],
    } as never);
    expect(attempt.status).toBe('fixed');
    expect(attempt.fix?.path).toBe(suite.path);
    expect(attempt.fix?.content).toContain('.toEqual(');
  });

  it('returns null for genuine value mismatch (not identity)', () => {
    const suite = makeSuite("it('n', () => { expect(obj()).toBe(2); });");
    const failure = classifyFailure(
      'n',
      'expect(...).toBe failed — actual: 3, expected: 2',
    );
    expect(failure.detail.receivedValue).toBeUndefined();
    expect(attemptToBeMatcherConformance(failure, suite)).toBeNull();
  });
});
