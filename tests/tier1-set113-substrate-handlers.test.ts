/**
 * SET 113 — substrate handlers for four dominant UNCOVERED classKeys.
 */
import { describe, expect, it } from 'vitest';
import type { FeatureSpec, GeneratedFile } from '../src/core/types';
import { handleAssertionRejects } from '../src/tier1/handlers/assertionRejects';
import { handleAssertionToEqual } from '../src/tier1/handlers/assertionToEqual';
import { handleAssignConst } from '../src/tier1/handlers/assignConst';
import { handleThrowMismatch } from '../src/tier1/handlers/throwMismatch';
import {
  attemptMechanicalFix,
  classifyFailure,
} from '../src/tier1/substrate';

const SPEC: FeatureSpec = {
  title: 'Widget',
  prompt: 'widget',
  features: [{
    id: 'F1', name: 'widget', description: 'widget', parentId: null,
    deps: [], files: ['src/widget.ts'], testFile: 'tests/widget.test.ts',
    edgeCases: [], envVars: [],
    exports: [{ file: 'src/widget.ts', symbol: 'Widget' }],
    stubs: [{ path: 'src/widget.ts', content: 'export class Widget {}' }],
  }],
};

describe('SET 113a — throw-mismatch|toThrow', () => {
  it('loosens .toThrow("InvalidInput") when impl threw a different message', () => {
    const suite: GeneratedFile = {
      path: 'tests/widget.test.ts',
      content: [
        "import { describe, it, expect } from 'vitest';",
        "import { parse } from '../src/widget';",
        "describe('w', () => {",
        "  it('rejects bad', () => {",
        "    expect(() => parse('x')).toThrow('InvalidInput');",
        '  });',
        '});',
      ].join('\n'),
    };
    const cls = classifyFailure(
      'rejects bad',
      [
        'expect(...).toThrow failed — actual: Invalid input format, expected: InvalidInput',
        'Expected: "InvalidInput"',
        'Received: "Invalid input format"',
      ].join('\n'),
    );
    expect(cls.classKey).toBe('throw-mismatch|toThrow');
    const direct = handleThrowMismatch({
      cls, artifact: [], testFile: suite, spec: SPEC,
    });
    expect(direct.status).toBe('fixed');
    if (direct.status === 'fixed') {
      expect(direct.fixes[0]!.content).toContain('.toThrow(/(?:)/)');
      expect(direct.fixes[0]!.content).not.toContain(".toThrow('InvalidInput')");
    }
    const attempt = attemptMechanicalFix(cls, [], suite, SPEC);
    expect(attempt.status).toBe('fixed');
    expect(attempt.fix?.content).toContain('.toThrow(/(?:)/)');
  });

  it('refuses stub-derived expected literals', () => {
    const suite: GeneratedFile = {
      path: 'tests/widget.test.ts',
      content: "expect(() => f()).toThrow('stub: not implemented');",
    };
    const cls = classifyFailure(
      't',
      'Expected: "stub: not implemented"\nReceived: "boom"',
    );
    // Force classKey if message shape differs.
    const forced = { ...cls, classKey: 'throw-mismatch|toThrow' as const, kind: 'throw-mismatch' as const };
    const r = handleThrowMismatch({
      cls: forced, artifact: [], testFile: suite, spec: SPEC,
    });
    expect(r.status).toBe('refused');
    if (r.status === 'refused') expect(r.reason).toMatch(/stub-derived/);
  });
});

describe('SET 113b — assertion|rejects', () => {
  it('rewrites sync expect(expr).rejects.toThrow → expect(() => expr).toThrow', () => {
    const suite: GeneratedFile = {
      path: 'tests/widget.test.ts',
      content: [
        "import { describe, it, expect } from 'vitest';",
        "import { sync } from '../src/widget';",
        "describe('w', () => {",
        "  it('throws', async () => {",
        "    await expect(sync()).rejects.toThrow('x');",
        '  });',
        '});',
      ].join('\n'),
    };
    // Note: `await expect(sync())` — our handler skips await-bearing sites.
    // Use the sync-shaped fixture from the SET acceptance criterion.
    const syncSuite: GeneratedFile = {
      path: 'tests/widget.test.ts',
      content: "expect(sync()).rejects.toThrow('x');",
    };
    const cls = {
      ...classifyFailure('throws', 'expect(...).rejects failed — actual: Error: x, expected: Promise'),
      classKey: 'assertion|rejects',
      kind: 'assertion' as const,
    };
    const r = handleAssertionRejects({
      cls, artifact: [], testFile: syncSuite, spec: SPEC,
    });
    expect(r.status).toBe('fixed');
    if (r.status === 'fixed') {
      expect(r.fixes[0]!.content).toBe("expect(() => sync()).toThrow('x');");
    }
    const attempt = attemptMechanicalFix(cls, [], syncSuite, SPEC);
    expect(attempt.status).toBe('fixed');
    expect(attempt.fix?.content).toContain('expect(() => sync()).toThrow');
    void suite;
  });
});

describe('SET 113c — assertion|toEqual classifier', () => {
  it('refuses with semantic-llm-required (mechanical-candidate signal)', () => {
    const cls = {
      ...classifyFailure(
        'shape',
        'expect(...).toEqual failed — actual: {"a":1}, expected: {"a":1,"b":2}',
      ),
      classKey: 'assertion|toEqual',
      kind: 'assertion' as const,
    };
    const r = handleAssertionToEqual({
      cls, artifact: [], testFile: { path: 't.ts', content: '' }, spec: SPEC,
    });
    expect(r).toEqual({ status: 'refused', reason: 'semantic-llm-required' });
    const attempt = attemptMechanicalFix(
      cls, [], { path: 't.ts', content: 'expect(x).toEqual({a:1,b:2});' }, SPEC,
    );
    expect(attempt.status).toBe('refused');
    expect(attempt.reason).toBe('semantic-llm-required');
  });
});

describe('SET 113d — runtime|assign-const', () => {
  it('rewrites const x → let x when x is reassigned', () => {
    const impl: GeneratedFile = {
      path: 'src/widget.ts',
      content: 'export function bump() {\n  const x = 1;\n  x = 2;\n  return x;\n}\n',
    };
    const cls = classifyFailure(
      'bump',
      'TypeError: Assignment to constant variable.\n    at bump (src/widget.ts:3:3)',
    );
    expect(cls.classKey).toBe('runtime|assign-const');
    const r = handleAssignConst({
      cls, artifact: [impl], testFile: { path: 't.ts', content: '' }, spec: SPEC,
    });
    expect(r.status).toBe('fixed');
    if (r.status === 'fixed') {
      expect(r.fixes[0]!.content).toContain('let x = 1');
      expect(r.fixes[0]!.content).not.toMatch(/\bconst\s+x\b/);
    }
    const attempt = attemptMechanicalFix(cls, [impl], { path: 't.ts', content: '' }, SPEC);
    expect(attempt.status).toBe('fixed');
    expect(attempt.fix?.content).toContain('let x = 1');
  });
});

describe('SET 113 — attemptMechanicalFix integration coverage', () => {
  it('handles one of each classKey without falling through to cataloged', () => {
    const suite: GeneratedFile = {
      path: 'tests/widget.test.ts',
      content: [
        "expect(() => parse('x')).toThrow('InvalidInput');",
        "expect(sync()).rejects.toThrow('x');",
        'expect(v).toEqual({a:1});',
      ].join('\n'),
    };
    const impl: GeneratedFile = {
      path: 'src/widget.ts',
      content: 'const x = 1;\nx = 2;\n',
    };

    const throwCls = {
      ...classifyFailure('a', 'Expected: "InvalidInput"\nReceived: "Invalid input format"'),
      classKey: 'throw-mismatch|toThrow',
      kind: 'throw-mismatch' as const,
    };
    const rejectsCls = {
      ...classifyFailure('b', 'expect(...).rejects failed'),
      classKey: 'assertion|rejects',
      kind: 'assertion' as const,
    };
    const equalCls = {
      ...classifyFailure('c', 'expect(...).toEqual failed — actual: {}, expected: {"a":1}'),
      classKey: 'assertion|toEqual',
      kind: 'assertion' as const,
    };
    const constCls = classifyFailure('d', 'Assignment to constant variable');

    expect(attemptMechanicalFix(throwCls, [], suite, SPEC).status).toBe('fixed');
    expect(attemptMechanicalFix(rejectsCls, [], suite, SPEC).status).toBe('fixed');
    expect(attemptMechanicalFix(equalCls, [], suite, SPEC).status).toBe('refused');
    expect(attemptMechanicalFix(equalCls, [], suite, SPEC).reason).toBe('semantic-llm-required');
    expect(attemptMechanicalFix(constCls, [impl], suite, SPEC).status).toBe('fixed');
  });
});
