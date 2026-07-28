/**
 * SET 65 — shell-locked codegen (flagged: gates.shellLock).
 *
 * The impl file FRAME — non-function stub lines plus every exported function
 * declaration head — is emitted deterministically from the stubs; the model's
 * draw contributes function BODIES only, extracted by brace matching and
 * re-injected into the frame. Duplicate declarations, stray top-level prose,
 * and parse poison outside function bodies are structurally impossible in a
 * locked file. A slot whose body cannot be extracted falls back to the stub
 * body (still-parseable, still-red) and is reported.
 */
import type { GeneratedFile } from '../core/types';

export interface FrameSlot {
  symbol: string;
  /** Full declaration head, verbatim from the stub (up to the opening brace). */
  head: string;
  /** Stub's own body — the parseable fallback when the draw lacks the slot. */
  stubBody: string;
}

export interface FileFrame {
  path: string;
  /** Stub lines outside function declarations (imports, consts, types). */
  header: string;
  slots: FrameSlot[];
}

/** Find `export [async] function NAME(...)... {` heads with brace-matched bodies. */
function scanFunctionDecls(source: string): { symbol: string; head: string; body: string; start: number; end: number }[] {
  const out: { symbol: string; head: string; body: string; start: number; end: number }[] = [];
  const re = /export\s+(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/g;
  for (const m of source.matchAll(re)) {
    const start = m.index!;
    const braceAt = source.indexOf('{', start);
    if (braceAt < 0) continue;
    let depth = 0;
    let end = -1;
    for (let i = braceAt; i < source.length; i++) {
      const ch = source[i]!;
      if (ch === '{') depth++;
      else if (ch === '}') {
        depth--;
        if (depth === 0) { end = i; break; }
      }
    }
    if (end < 0) continue;
    out.push({
      symbol: m[1]!,
      head: source.slice(start, braceAt).trimEnd(),
      body: source.slice(braceAt + 1, end),
      start,
      end: end + 1,
    });
  }
  return out;
}

/** Build the deterministic frame from a stub file; null when no functions. */
export function buildFileFrame(stub: GeneratedFile): FileFrame | null {
  const decls = scanFunctionDecls(stub.content);
  if (!decls.length) return null;
  let header = stub.content;
  // Remove declarations back-to-front so indices stay valid.
  for (const d of [...decls].sort((a, b) => b.start - a.start)) {
    header = header.slice(0, d.start) + header.slice(d.end);
  }
  return {
    path: stub.path,
    header: header.trim(),
    slots: decls.map(d => ({ symbol: d.symbol, head: d.head, stubBody: d.body.trim() })),
  };
}

/** Extract the drawn body for one slot symbol (first match wins). */
export function extractDrawnBody(draw: string, symbol: string): string | null {
  const decls = scanFunctionDecls(draw);
  const hit = decls.find(d => d.symbol === symbol);
  if (hit) return hit.body.trim();
  // Arrow-const form: `export const NAME = (...) => { ... }` or `... => expr;`
  const sym = symbol.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const arrow = new RegExp(`(?:export\\s+)?const\\s+${sym}\\s*=[^=>{;\\n]*=>\\s*`).exec(draw);
  if (arrow) {
    const at = arrow.index + arrow[0].length;
    if (draw[at] === '{') {
      let depth = 0;
      for (let i = at; i < draw.length; i++) {
        if (draw[i] === '{') depth++;
        else if (draw[i] === '}') { depth--; if (depth === 0) return draw.slice(at + 1, i).trim(); }
      }
      return null;
    }
    const end = draw.indexOf(';', at);
    const expr = draw.slice(at, end < 0 ? undefined : end).trim();
    return expr ? `return ${expr};` : null;
  }
  return null;
}

export interface LockedResult {
  content: string;
  /** Slots the draw did not provide — kept on stub bodies, reported. */
  missing: string[];
}

/** Re-emit the file: frame + drawn bodies (stub fallback per missing slot). */
export function lockDrawToFrame(frame: FileFrame, draw: string): LockedResult {
  const missing: string[] = [];
  const parts: string[] = [];
  if (frame.header) parts.push(frame.header);
  for (const slot of frame.slots) {
    const body = extractDrawnBody(draw, slot.symbol);
    if (body == null) missing.push(slot.symbol);
    const indented = (body ?? slot.stubBody)
      .split('\n').map(l => (l.trim() ? `  ${l.replace(/^ {0,4}/, '')}` : l)).join('\n');
    parts.push(`${slot.head} {\n${indented}\n}`);
  }
  return { content: `${parts.join('\n\n')}\n`, missing };
}

export function formatShellLock(path: string, slots: number): string {
  return `shell-lock: ${path} re-emitted through deterministic frame (${slots} slot${slots === 1 ? '' : 's'}, draw bodies only)`;
}

export function formatShellLockFallback(path: string, missing: string[]): string {
  return `shell-lock: ${path} — draw missing bodies [${missing.join(', ')}]; stub bodies kept for those slots`;
}
