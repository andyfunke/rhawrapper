/**
 * SET 113b — assertion|rejects mechanical handler (0 tok).
 * Sync throw wrapped as .rejects.toThrow → expect(() => expr).toThrow.
 */
import type { MechanicalFixContext, MechanicalFixResult } from './types';

export function handleAssertionRejects(ctx: MechanicalFixContext): MechanicalFixResult {
  const { cls, testFile } = ctx;
  if (cls.classKey !== 'assertion|rejects') return { status: 'no-handler' };

  // Match expect(<expr>).rejects.toThrow(<arg?>) with one level of nested parens in expr.
  const re = /expect\s*\(((?:[^()]|\([^()]*\))*)\)\s*\.rejects\s*\.toThrow(\([^)]*\))?/g;
  let m: RegExpExecArray | null;
  let rewritten: string | null = null;
  let next = testFile.content;
  while ((m = re.exec(testFile.content))) {
    const full = m[0];
    // Skip await expect(...) — those are intentionally async.
    const before = testFile.content.slice(Math.max(0, m.index - 6), m.index);
    if (/\bawait\s*$/.test(before) || /\bawait\b/.test(full)) continue;
    // Skip already-wrapped () => forms.
    const expr = m[1]!.trim();
    if (/^\(\s*(?:async\s*)?\(\s*\)\s*=>/.test(expr) || /^\(\s*\)\s*=>/.test(expr)) continue;
    const arg = m[2] ?? '()';
    const replacement = `expect(() => ${expr}).toThrow${arg}`;
    next = next.slice(0, m.index) + replacement + next.slice(m.index + full.length);
    rewritten = replacement;
    break;
  }
  if (!rewritten) {
    return {
      status: 'refused',
      reason: 'rejects.toThrow call not found in test file',
    };
  }
  return {
    status: 'fixed',
    fixes: [{ path: testFile.path, content: next }],
    reason: `sync→sync-throw: ${rewritten}`,
  };
}
