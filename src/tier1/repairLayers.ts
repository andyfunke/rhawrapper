/**
 * Freeze-and-concatenate repair substrate.
 *
 * Canonical state is an immutable base module plus append-only declaration
 * layers. Evaluation consumes a deterministic effective module in which the
 * newest declaration for a symbol wins. Raw layers are never evaluated as
 * sibling modules, so redeclaration cannot crash module loading.
 */
import type { GeneratedFile } from '../core/types';

export interface ModuleDeclaration {
  symbol: string;
  kind: 'function' | 'class' | 'const' | 'let' | 'var' | 'enum' | 'interface' | 'type';
  start: number;
  end: number;
  text: string;
}

export interface RepairLayer {
  id: string;
  basePath: string;
  path: string;
  ordinal: number;
  dispatchedSymbols: string[];
  content: string;
  declarations: ModuleDeclaration[];
}

export type LayerDraft =
  | { ok: true; layer: RepairLayer }
  | { ok: false; reason: string; offendingSymbols: string[] };

function maskTriviaAndStrings(source: string): string {
  const out = source.split('');
  let mode: 'code' | 'single' | 'double' | 'template' | 'line' | 'block' = 'code';
  let escaped = false;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i]!;
    const next = source[i + 1] ?? '';
    if (mode === 'line') {
      if (ch === '\n') mode = 'code';
      else out[i] = ' ';
      continue;
    }
    if (mode === 'block') {
      out[i] = ch === '\n' ? '\n' : ' ';
      if (ch === '*' && next === '/') {
        out[i + 1] = ' ';
        i++;
        mode = 'code';
      }
      continue;
    }
    if (mode !== 'code') {
      out[i] = ch === '\n' ? '\n' : ' ';
      if (escaped) {
        escaped = false;
        continue;
      }
      if (ch === '\\') {
        escaped = true;
        continue;
      }
      if (
        (mode === 'single' && ch === '\'')
        || (mode === 'double' && ch === '"')
        || (mode === 'template' && ch === '`')
      ) {
        mode = 'code';
      }
      continue;
    }
    if (ch === '/' && next === '/') {
      out[i] = out[i + 1] = ' ';
      i++;
      mode = 'line';
    } else if (ch === '/' && next === '*') {
      out[i] = out[i + 1] = ' ';
      i++;
      mode = 'block';
    } else if (ch === '\'') {
      out[i] = ' ';
      mode = 'single';
    } else if (ch === '"') {
      out[i] = ' ';
      mode = 'double';
    } else if (ch === '`') {
      out[i] = ' ';
      mode = 'template';
    }
  }
  return out.join('');
}

function braceDepths(masked: string): number[] {
  const depths = new Array<number>(masked.length + 1);
  let depth = 0;
  for (let i = 0; i < masked.length; i++) {
    depths[i] = depth;
    const ch = masked[i]!;
    if (ch === '{' || ch === '(' || ch === '[') depth++;
    else if (ch === '}' || ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
  }
  depths[masked.length] = depth;
  return depths;
}

function declarationEnd(masked: string, start: number, kind: ModuleDeclaration['kind']): number {
  let round = 0;
  let square = 0;
  let curly = 0;
  let sawBody = false;
  for (let i = start; i < masked.length; i++) {
    const ch = masked[i]!;
    if (ch === '(') round++;
    else if (ch === ')') round = Math.max(0, round - 1);
    else if (ch === '[') square++;
    else if (ch === ']') square = Math.max(0, square - 1);
    else if (ch === '{') {
      curly++;
      sawBody = true;
    } else if (ch === '}') {
      curly = Math.max(0, curly - 1);
      if (sawBody && round === 0 && square === 0 && curly === 0
        && /^(function|class|enum|interface)$/.test(kind)) {
        return masked[i + 1] === ';' ? i + 2 : i + 1;
      }
    } else if (ch === ';' && round === 0 && square === 0 && curly === 0) {
      return i + 1;
    } else if (ch === '\n' && round === 0 && square === 0 && curly === 0
      && /^(const|let|var|type)$/.test(kind)) {
      return i;
    }
  }
  return masked.length;
}

/**
 * Extract top-level named declarations with source ranges. Nested declarations,
 * comments, and string-shaped decoys are excluded deterministically.
 */
export function extractModuleDeclarations(source: string): ModuleDeclaration[] {
  const masked = maskTriviaAndStrings(source);
  const depths = braceDepths(masked);
  const pattern =
    /(?:^|\n)[ \t]*(?:export\s+)?(?:default\s+)?(?:declare\s+)?(?:async\s+)?(function|class|const|let|var|enum|interface|type)\s+([A-Za-z_$][\w$]*)/g;
  const out: ModuleDeclaration[] = [];
  for (const hit of masked.matchAll(pattern)) {
    const rawStart = hit.index ?? 0;
    const lineBreak = masked[rawStart] === '\n' ? 1 : 0;
    const start = rawStart + lineBreak;
    if (depths[start] !== 0) continue;
    const kind = hit[1] as ModuleDeclaration['kind'];
    const end = declarationEnd(masked, start, kind);
    out.push({
      symbol: hit[2]!,
      kind,
      start,
      end,
      text: source.slice(start, end).trim(),
    });
  }
  return out;
}

function normalizedDeclaration(text: string): string {
  return maskTriviaAndStrings(text).replace(/\s+/g, ' ').trim();
}

function layerPath(basePath: string, ordinal: number): string {
  const suffix = `.repair.${String(ordinal).padStart(4, '0')}`;
  return basePath.replace(/(\.[^./]+)$/, `${suffix}$1`);
}

function importPrologue(source: string): string[] {
  const masked = maskTriviaAndStrings(source);
  const depths = braceDepths(masked);
  const out: string[] = [];
  const re = /(?:^|\n)[ \t]*import\b[^;\n]*(?:;|\n|$)/g;
  for (const hit of source.matchAll(re)) {
    const start = (hit.index ?? 0) + (hit[0].startsWith('\n') ? 1 : 0);
    if (depths[start] !== 0) continue;
    out.push(hit[0].trim());
  }
  return [...new Set(out)];
}

/**
 * Convert a whole-file model candidate into a bounded declaration layer.
 * Undispatched declarations must remain byte-semantically unchanged.
 */
export function draftRepairLayer(input: {
  base: GeneratedFile;
  candidate: GeneratedFile;
  ordinal: number;
  dispatchedSymbols: readonly string[];
}): LayerDraft {
  if (input.base.path !== input.candidate.path) {
    return {
      ok: false,
      reason: `candidate path ${input.candidate.path} does not match frozen base ${input.base.path}`,
      offendingSymbols: [],
    };
  }
  const allowed = new Set(input.dispatchedSymbols);
  const incumbent = new Map(
    extractModuleDeclarations(input.base.content).map(d => [d.symbol, d]),
  );
  const candidateDecls = extractModuleDeclarations(input.candidate.content);
  const byCandidate = new Map(candidateDecls.map(d => [d.symbol, d]));
  const offending = new Set<string>();

  for (const [symbol, declaration] of byCandidate) {
    if (allowed.has(symbol)) continue;
    const before = incumbent.get(symbol);
    if (!before || normalizedDeclaration(before.text) !== normalizedDeclaration(declaration.text)) {
      offending.add(symbol);
    }
  }
  for (const [symbol] of incumbent) {
    if (!allowed.has(symbol) && !byCandidate.has(symbol)) offending.add(symbol);
  }
  if (offending.size) {
    return {
      ok: false,
      reason: `repair changed undispatched declaration(s): ${[...offending].sort().join(', ')}`,
      offendingSymbols: [...offending].sort(),
    };
  }

  const selected = [...allowed]
    .map(symbol => byCandidate.get(symbol))
    .filter((d): d is ModuleDeclaration => d != null)
    .filter(d => normalizedDeclaration(d.text)
      !== normalizedDeclaration(incumbent.get(d.symbol)?.text ?? ''));
  const missing = [...allowed].filter(symbol => !byCandidate.has(symbol));
  if (missing.length) {
    return {
      ok: false,
      reason: `repair omitted dispatched declaration(s): ${missing.sort().join(', ')}`,
      offendingSymbols: missing.sort(),
    };
  }
  if (!selected.length) {
    return {
      ok: false,
      reason: 'repair layer is a no-op',
      offendingSymbols: [],
    };
  }
  const imports = importPrologue(input.candidate.content);
  const content = [...imports, ...selected.map(d => d.text)].join('\n\n').trim() + '\n';
  const path = layerPath(input.base.path, input.ordinal);
  return {
    ok: true,
    layer: {
      id: `${input.base.path}#${String(input.ordinal).padStart(4, '0')}`,
      basePath: input.base.path,
      path,
      ordinal: input.ordinal,
      dispatchedSymbols: [...allowed].sort(),
      content,
      declarations: extractModuleDeclarations(content),
    },
  };
}

/**
 * Materialize one effective module. Original base bytes and layer bytes remain
 * canonical and untouched; this derived result alone is passed to evaluation.
 */
export function linkEffectiveModule(
  base: GeneratedFile,
  layers: readonly RepairLayer[],
): GeneratedFile {
  const baseDecls = extractModuleDeclarations(base.content);
  const winners = new Map<string, ModuleDeclaration>();
  for (const declaration of baseDecls) winners.set(declaration.symbol, declaration);
  const ordered = [...layers]
    .filter(layer => layer.basePath === base.path)
    .sort((a, b) => a.ordinal - b.ordinal || a.id.localeCompare(b.id));
  for (const layer of ordered) {
    for (const declaration of layer.declarations) winners.set(declaration.symbol, declaration);
  }

  let content = base.content;
  for (const declaration of [...baseDecls].sort((a, b) => b.start - a.start)) {
    const winner = winners.get(declaration.symbol);
    if (!winner || winner.text === declaration.text) continue;
    content = content.slice(0, declaration.start) + winner.text + content.slice(declaration.end);
  }
  const baseSymbols = new Set(baseDecls.map(d => d.symbol));
  const appended = [...winners.values()].filter(d => !baseSymbols.has(d.symbol));
  if (appended.length) content = `${content.trimEnd()}\n\n${appended.map(d => d.text).join('\n\n')}\n`;

  const baseImports = new Set(importPrologue(base.content));
  const newImports = ordered.flatMap(layer => importPrologue(layer.content))
    .filter(statement => !baseImports.has(statement));
  if (newImports.length) content = `${[...new Set(newImports)].join('\n')}\n${content}`;
  return { path: base.path, content };
}

/**
 * Sole owner for post-build implementation state. There is deliberately no
 * "write effective file" operation: once frozen, the only state transition is
 * appending a validated repair layer.
 */
export class FrozenLayerStore {
  private readonly bases = new Map<string, GeneratedFile>();
  private readonly layersByBase = new Map<string, RepairLayer[]>();
  private frozen = false;

  constructor(files: readonly GeneratedFile[] = []) {
    for (const file of files) this.writeBuildFile(file);
  }

  writeBuildFile(file: GeneratedFile): void {
    if (this.frozen) {
      throw new Error(`frozen artifact refuses write to ${file.path}`);
    }
    this.bases.set(file.path, { ...file });
  }

  freeze(): void {
    this.frozen = true;
  }

  get isFrozen(): boolean {
    return this.frozen;
  }

  baseFiles(): GeneratedFile[] {
    return [...this.bases.values()].map(file => ({ ...file }));
  }

  layers(basePath?: string): RepairLayer[] {
    const rows = basePath == null
      ? [...this.layersByBase.values()].flat()
      : (this.layersByBase.get(basePath) ?? []);
    return rows
      .map(layer => ({
        ...layer,
        dispatchedSymbols: [...layer.dispatchedSymbols],
        declarations: layer.declarations.map(declaration => ({ ...declaration })),
      }))
      .sort((a, b) => a.basePath.localeCompare(b.basePath) || a.ordinal - b.ordinal);
  }

  effectiveFiles(extraLayers: readonly RepairLayer[] = []): GeneratedFile[] {
    return this.baseFiles().map(base => linkEffectiveModule(base, [
      ...(this.layersByBase.get(base.path) ?? []),
      ...extraLayers.filter(layer => layer.basePath === base.path),
    ]));
  }

  effectiveFile(path: string): GeneratedFile | undefined {
    const base = this.bases.get(path);
    if (!base) return undefined;
    return linkEffectiveModule(base, this.layersByBase.get(path) ?? []);
  }

  draft(input: {
    candidate: GeneratedFile;
    dispatchedSymbols: readonly string[];
  }): LayerDraft {
    if (!this.frozen) {
      return {
        ok: false,
        reason: 'repair layers require a frozen build artifact',
        offendingSymbols: [],
      };
    }
    const current = this.effectiveFile(input.candidate.path);
    if (!current) {
      return {
        ok: false,
        reason: `no frozen base for ${input.candidate.path}`,
        offendingSymbols: [],
      };
    }
    const ordinal = (this.layersByBase.get(input.candidate.path)?.length ?? 0) + 1;
    return draftRepairLayer({
      base: current,
      candidate: input.candidate,
      ordinal,
      dispatchedSymbols: input.dispatchedSymbols,
    });
  }

  async measure<T>(
    layer: RepairLayer,
    measure: (effectiveFiles: GeneratedFile[]) => Promise<T> | T,
  ): Promise<T> {
    const expected = (this.layersByBase.get(layer.basePath)?.length ?? 0) + 1;
    if (layer.ordinal !== expected) {
      throw new Error(`stale repair layer ${layer.id}: expected ordinal ${expected}`);
    }
    // Trial state is derived only. Canonical base/layer storage is untouched.
    return measure(this.effectiveFiles([layer]));
  }

  append(layer: RepairLayer): void {
    this.appendMany([layer]);
  }

  appendMany(layers: readonly RepairLayer[]): void {
    if (!this.frozen) throw new Error('cannot append repair layer before freeze');
    const nextByBase = new Map<string, number>();
    for (const layer of layers) {
      if (!this.bases.has(layer.basePath)) {
        throw new Error(`repair layer has no frozen base: ${layer.basePath}`);
      }
      const prior = nextByBase.get(layer.basePath)
        ?? (this.layersByBase.get(layer.basePath)?.length ?? 0);
      const expected = prior + 1;
      if (layer.ordinal !== expected) {
        throw new Error(`repair layer ordinal ${layer.ordinal} does not follow ${prior}`);
      }
      nextByBase.set(layer.basePath, expected);
    }
    for (const layer of layers) {
      const rows = this.layersByBase.get(layer.basePath) ?? [];
      rows.push({
        ...layer,
        dispatchedSymbols: [...layer.dispatchedSymbols],
        declarations: layer.declarations.map(declaration => ({ ...declaration })),
      });
      this.layersByBase.set(layer.basePath, rows);
    }
  }
}
