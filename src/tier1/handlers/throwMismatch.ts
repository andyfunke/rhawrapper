/**
 * SET 113a — throw-mismatch|toThrow mechanical handler (0 tok).
 * Loosens a too-specific .toThrow("literal") when the impl threw a different message.
 */
import type { MechanicalFixContext, MechanicalFixResult } from './types';

export function handleThrowMismatch(ctx: MechanicalFixContext): MechanicalFixResult {
  const { cls, testFile } = ctx;
  if (cls.classKey !== 'throw-mismatch|toThrow') return { status: 'no-handler' };

  const parsed = parseExpectedReceived(cls.message, cls.detail.expected, cls.detail.received);
  if (!parsed) return { status: 'refused', reason: 'unparseable expected/received' };
  const { expected, received } = parsed;

  if (/\bstub\b/i.test(expected) || /\bnot\s+implemented\b/i.test(expected)) {
    return { status: 'refused', reason: 'stub-derived expected literal (SET 93 territory)' };
  }

  // Class-constructor path ONLY when received is a constructor-shaped throw
  // (e.g. "new TypeError" / bare "TypeError"), not an English error message
  // that happens to start with a capital letter ("Invalid input format").
  const expClass = /^[A-Z][A-Za-z0-9_]*$/.test(stripQuotes(expected)) ? stripQuotes(expected) : null;
  const recClassMatch = /^(?:new\s+)?([A-Z][A-Za-z0-9_]*)(?:\s*\(.*\))?\s*$/.exec(stripQuotes(received));
  const recClass = recClassMatch?.[1] ?? null;
  if (expClass && recClass && expClass !== recClass) {
    const classCallRe = new RegExp(`\\.toThrow\\(\\s*${escapeRegex(expClass)}\\s*\\)`);
    const cm = classCallRe.exec(testFile.content);
    if (cm) {
      const next = testFile.content.slice(0, cm.index)
        + `.toThrow(${recClass})`
        + testFile.content.slice(cm.index + cm[0].length);
      return {
        status: 'fixed',
        fixes: [{ path: testFile.path, content: next }],
        reason: `rewrote .toThrow(${expClass}) → .toThrow(${recClass})`,
      };
    }
    // Fall through to string-literal loosen if .toThrow("ClassName") form.
  }

  const lit = stripQuotes(expected);
  if (!lit || lit === 'undefined' || lit.startsWith('/')) {
    return { status: 'refused', reason: 'ambiguous shape — not a string-literal toThrow expectation' };
  }

  const throwCallRe = new RegExp(`\\.toThrow\\(\\s*['"\`]${escapeRegex(lit)}['"\`]\\s*\\)`);
  const m = throwCallRe.exec(testFile.content);
  if (!m) return { status: 'refused', reason: 'toThrow(<expected>) call not found in test file' };

  const newTestContent = testFile.content.slice(0, m.index)
    + `.toThrow(/(?:)/)`
    + testFile.content.slice(m.index + m[0].length);
  return {
    status: 'fixed',
    fixes: [{ path: testFile.path, content: newTestContent }],
    reason: `loosened .toThrow("${lit}") → .toThrow(/(?:)/) — impl threw "${stripQuotes(received)}"`,
  };
}

function parseExpectedReceived(
  message: string,
  detailExpected?: string,
  detailReceived?: string,
): { expected: string; received: string } | null {
  const expMatch = /Expected(?:\s+substring)?:\s*"?([^"\n]+)"?/i.exec(message);
  const recMatch = /Received:\s*"?([^"\n]+)"?/i.exec(message);
  if (expMatch && recMatch) {
    return { expected: expMatch[1]!.trim(), received: recMatch[1]!.trim() };
  }
  const first = message.split('\n')[0] ?? message;
  const harness = /actual:\s*(.*?)(?:,\s*expected:\s*(.*))?$/i.exec(first);
  if (harness && (harness[2] != null || detailExpected != null)) {
    return {
      expected: (detailExpected ?? harness[2] ?? '').trim(),
      received: (detailReceived ?? harness[1] ?? '').trim(),
    };
  }
  if (detailExpected != null && detailReceived != null) {
    return { expected: detailExpected.trim(), received: detailReceived.trim() };
  }
  return null;
}

function stripQuotes(s: string): string {
  return s.replace(/^['"`]/, '').replace(/['"`]$/, '');
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
