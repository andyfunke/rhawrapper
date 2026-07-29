/**
 * SET 109 — strip named vitest imports; leave namespace/default imports alone.
 */
import { describe, expect, it } from 'vitest';
import { stripVitestImport } from '../src/tier1/substrate';

describe('SET 109 — stripVitestImport', () => {
  it('strips named import; bare it/expect remain', () => {
    const src = [
      "import { it, expect } from 'vitest';",
      '',
      "it('ok', () => { expect(1).toBe(1); });",
      '',
    ].join('\n');
    const next = stripVitestImport(src);
    expect(next).not.toBeNull();
    expect(next!).not.toMatch(/from\s*['"]vitest['"]/);
    expect(next!).toMatch(/\bit\s*\(/);
    expect(next!).toMatch(/\bexpect\s*\(/);
  });

  it('returns null for namespace import (unsafe to strip)', () => {
    const src = "import * as vitest from 'vitest';\nvitest.it('x', () => {});\n";
    expect(stripVitestImport(src)).toBeNull();
  });
});
