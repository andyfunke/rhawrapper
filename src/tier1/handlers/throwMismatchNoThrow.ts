/**
 * SET 122 step 3 — L1 handler for the SET 116 shared shape:
 *   expected stub-sentinel throw (`stub` / `not implemented`) + received undefined
 *   (impl did not throw). Frozen suites still assert `.toThrow('stub:…')` after
 *   the impl healed past the stub; rewrite to `.not.toThrow()`.
 *
 * Not a general throw-mismatch handler — only this evidenced shape (A4: additional
 * dispatch entry; miss falls through to existing 113a / catalog path).
 */
import type { MechanicalFixContext, MechanicalFixResult } from './types';

export function handleThrowMismatchNoThrow(ctx: MechanicalFixContext): MechanicalFixResult {
  const { cls, testFile } = ctx;
  if (cls.classKey !== 'throw-mismatch|toThrow') return { status: 'no-handler' };

  const expected = (cls.detail.expected ?? extractExpected(cls.message) ?? '').trim();
  const received = (cls.detail.received ?? extractReceived(cls.message) ?? '').trim();
  const gotNone = !received
    || received === 'undefined'
    || /\(did not throw\)|actual:\s*undefined/i.test(cls.message)
    || (cls.detail.threw === false);

  if (!gotNone) return { status: 'no-handler' };
  if (!/\bstub\b/i.test(expected) && !/\bnot\s+implemented\b/i.test(expected)) {
    return { status: 'no-handler' };
  }

  const lit = expected.replace(/^['"`]/, '').replace(/['"`]$/, '');
  const re = new RegExp(`\\.toThrow\\(\\s*['"\`]${escapeRegex(lit)}['"\`]\\s*\\)`);
  const m = re.exec(testFile.content);
  if (!m) {
    return { status: 'refused', reason: 'stub-sentinel toThrow call not found in test file' };
  }
  const next = testFile.content.slice(0, m.index)
    + `.not.toThrow()`
    + testFile.content.slice(m.index + m[0].length);
  return {
    status: 'fixed',
    fixes: [{ path: testFile.path, content: next }],
    reason: `stub-sentinel toThrow + no throw → .not.toThrow() (impl healed past stub)`,
  };
}

function extractExpected(message: string): string | null {
  const m = /Expected(?:\s+substring)?:\s*"?([^"\n]+)"?/i.exec(message)
    ?? /,\s*expected:\s*(.*)$/i.exec(message.split('\n')[0] ?? message);
  return m ? m[1]!.trim() : null;
}

function extractReceived(message: string): string | null {
  const m = /Received:\s*"?([^"\n]+)"?/i.exec(message)
    ?? /actual:\s*(.*?)(?:,\s*expected:|$)/i.exec(message.split('\n')[0] ?? message);
  return m ? m[1]!.trim() : null;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
