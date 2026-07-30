/**
 * SET 113d — runtime|assign-const mechanical handler (0 tok).
 * Rewrite `const <name>` → `let <name>` at the reassigned binding.
 */
import type { MechanicalFixContext, MechanicalFixResult } from './types';

export function handleAssignConst(ctx: MechanicalFixContext): MechanicalFixResult {
  const { cls, artifact } = ctx;
  if (
    cls.classKey !== 'runtime|assign-const'
    && !/Assignment to constant variable/i.test(cls.message)
  ) {
    return { status: 'no-handler' };
  }

  const named = extractAssignedName(cls.message, artifact);
  if (!named) {
    return { status: 'refused', reason: 'could not identify reassigned const identifier' };
  }
  const { name, file } = named;
  const declRe = new RegExp(`\\bconst(\\s+${escapeRegex(name)}\\b)`);
  if (!declRe.test(file.content)) {
    return { status: 'refused', reason: `const ${name} declaration not found` };
  }
  // Only rewrite the first declaration (owner binding).
  const next = file.content.replace(declRe, 'let$1');
  if (next === file.content) {
    return { status: 'refused', reason: 'const→let rewrite produced no change' };
  }
  return {
    status: 'fixed',
    fixes: [{ path: file.path, content: next }],
    reason: `const→let for ${name}`,
  };
}

function extractAssignedName(
  message: string,
  artifact: Array<{ path: string; content: string }>,
): { name: string; file: { path: string; content: string } } | null {
  // Explicit name in message when present.
  const fromMsg = /Assignment to constant variable[^A-Za-z0-9_]*([A-Za-z_$][\w$]*)/i.exec(message)
    ?? /constant variable['\s:]+([A-Za-z_$][\w$]*)/i.exec(message);
  if (fromMsg) {
    const name = fromMsg[1]!;
    const file = artifact.find(f => new RegExp(`\\bconst\\s+${escapeRegex(name)}\\b`).test(f.content));
    if (file) return { name, file };
  }

  // Stack frame → line → LHS of assignment.
  const frame = /\(([^)]+\.(?:ts|js)):(\d+):\d+\)/.exec(message)
    ?? /at\s+\S+\s+\(([^)]+\.(?:ts|js)):(\d+):\d+\)/.exec(message);
  if (frame) {
    const pathHint = frame[1]!.replace(/^\.\//, '');
    const lineNo = Number(frame[2]);
    const file = artifact.find(f =>
      f.path === pathHint || f.path.endsWith(pathHint) || pathHint.endsWith(f.path));
    if (file && lineNo > 0) {
      const line = file.content.split('\n')[lineNo - 1] ?? '';
      const lhs = /^\s*([A-Za-z_$][\w$]*)\s*=(?!=)/.exec(line);
      if (lhs && new RegExp(`\\bconst\\s+${escapeRegex(lhs[1]!)}\\b`).test(file.content)) {
        return { name: lhs[1]!, file };
      }
    }
  }

  // Unique reassigned const across the artifact.
  const hits: Array<{ name: string; file: { path: string; content: string } }> = [];
  for (const file of artifact) {
    for (const m of file.content.matchAll(/\bconst\s+([A-Za-z_$][\w$]*)\b/g)) {
      const name = m[1]!;
      const after = file.content.slice(m.index! + m[0].length);
      if (new RegExp(`(?:^|[;{\\n]\\s*)${escapeRegex(name)}\\s*=(?!=)`, 'm').test(after)) {
        hits.push({ name, file });
      }
    }
  }
  if (hits.length === 1) return hits[0]!;
  return null;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
