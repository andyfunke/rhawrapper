/**
 * SET 2a — deterministic IR suite plan. The substrate authors the case list
 * and imports; the model only fills bodies for holes the template bank cannot.
 */
import type { FeatureNode, FeatureSpec } from '../core/types';
import type { IRImport } from '../core/irScaffold';

export type PlannedCaseKind = 'behavior' | 'edge' | 'integration';

export interface PlannedCase {
  name: string;
  kind: PlannedCaseKind;
  /** Licensing text: export symbol, edge-case string, or dep id. */
  license: string;
  source: 'export' | 'edge' | 'dep';
  symbol?: string;
  /** Parsed from the owning stub when available. */
  signature?: ParsedSig | null;
}

export interface ParsedSig {
  name: string;
  params: { name: string; type: string }[];
  returnType: string;
}

export interface SuitePlan {
  imports: IRImport[];
  cases: PlannedCase[];
}

const SIG_RE =
  /export\s+(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)\s*:\s*([^{;]+)/;

/** Extract a simple function signature from feature stubs. */
export function parseExportSignature(feature: FeatureNode, symbol: string): ParsedSig | null {
  for (const stub of feature.stubs) {
    const m = SIG_RE.exec(stub.content);
    // Find the matching export — scan all matches
    const re = new RegExp(
      `export\\s+(?:async\\s+)?function\\s+(${symbol.replace(/[$]/g, '\\$&')})\\s*\\(([^)]*)\\)\\s*:\\s*([^{;]+)`,
    );
    const hit = re.exec(stub.content);
    if (!hit) continue;
    const params = hit[2]!.split(',').map(p => p.trim()).filter(Boolean).map(p => {
      const [n, t] = p.split(':').map(s => s.trim());
      return { name: n || 'arg', type: (t || 'unknown').replace(/\s+/g, ' ') };
    });
    return { name: hit[1]!, params, returnType: hit[3]!.trim() };
  }
  return null;
}

/** Wiring imports — substrate-authored from this feature's exports + deps. */
export function wiringImports(spec: FeatureSpec, feature: FeatureNode): IRImport[] {
  const byModule = new Map<string, Set<string>>();
  const add = (file: string, symbol: string) => {
    const mod = file.replace(/\.(ts|js)$/, '');
    if (!byModule.has(mod)) byModule.set(mod, new Set());
    byModule.get(mod)!.add(symbol);
  };
  for (const exp of feature.exports) add(exp.file, exp.symbol);
  for (const depId of feature.deps) {
    const dep = spec.features.find(f => f.id === depId);
    if (!dep) continue;
    for (const exp of dep.exports) add(exp.file, exp.symbol);
  }
  return [...byModule.entries()].map(([from, symbols]) => ({
    from,
    symbols: [...symbols],
  }));
}

/**
 * Binding plan: 1 behavior per export, 1 edge per edgeCases entry (name
 * verbatim), 1 integration per dep. Imports come from the wiring contract.
 */
export function planSuite(spec: FeatureSpec, feature: FeatureNode): SuitePlan {
  const cases: PlannedCase[] = [];
  for (const exp of feature.exports) {
    cases.push({
      name: exp.symbol,
      kind: 'behavior',
      license: exp.symbol,
      source: 'export',
      symbol: exp.symbol,
      signature: parseExportSignature(feature, exp.symbol),
    });
  }
  const primary = feature.exports[0];
  const primarySig = primary ? parseExportSignature(feature, primary.symbol) : null;
  for (const edge of feature.edgeCases) {
    const name = edge.trim();
    if (!name) continue;
    cases.push({
      name,
      kind: 'edge',
      license: name,
      source: 'edge',
      symbol: primary?.symbol,
      signature: primarySig,
    });
  }
  for (const depId of feature.deps) {
    const dep = spec.features.find(f => f.id === depId);
    if (!dep) continue;
    cases.push({
      name: `uses ${dep.name}`,
      kind: 'integration',
      license: dep.id,
      source: 'dep',
      symbol: dep.exports[0]?.symbol,
    });
  }
  return { imports: wiringImports(spec, feature), cases };
}

/** Every identifier a body calls must exist in wiring imports or stub exports. */
export function surfaceConformanceErrors(
  body: string,
  allowed: Set<string>,
): string[] {
  // Rough call sites: foo(  — skip expect/describe/it and keywords.
  const reserved = new Set([
    'expect', 'describe', 'it', 'test', 'beforeEach', 'afterEach',
    'async', 'await', 'return', 'throw', 'new', 'typeof', 'instanceof',
    'if', 'else', 'for', 'while', 'const', 'let', 'var', 'function',
    'true', 'false', 'null', 'undefined', 'String', 'Number', 'Boolean',
    'Array', 'Object', 'Error', 'Math', 'JSON', 'Promise', 'Date',
    // Vitest matchers / chainers — not wiring symbols.
    'toBe', 'toEqual', 'toThrow', 'toMatch', 'toContain', 'toBeTruthy',
    'toBeFalsy', 'toBeNull', 'toBeUndefined', 'toBeDefined', 'toBeCloseTo',
    'toHaveLength', 'toBeInstanceOf', 'toStrictEqual', 'not', 'resolves', 'rejects',
  ]);
  const errs: string[] = [];
  // Only flag bare calls, not `obj.method(` — wiring symbols are free functions.
  const re = /(?<![\w$.])([A-Za-z_$][\w$]*)\s*\(/g;
  let m: RegExpExecArray | null;
  const seen = new Set<string>();
  while ((m = re.exec(body))) {
    const sym = m[1]!;
    if (reserved.has(sym) || seen.has(sym)) continue;
    seen.add(sym);
    if (!allowed.has(sym)) {
      errs.push(`undeclared symbol "${sym}" — not in wiring contract`);
    }
  }
  return errs;
}

export function allowedSymbols(plan: SuitePlan, feature: FeatureNode): Set<string> {
  const s = new Set<string>();
  for (const imp of plan.imports) for (const sym of imp.symbols) s.add(sym);
  for (const exp of feature.exports) s.add(exp.symbol);
  for (const stub of feature.stubs) {
    for (const m of stub.content.matchAll(/export\s+(?:async\s+)?(?:function|class|const)\s+([A-Za-z_$][\w$]*)/g)) {
      s.add(m[1]!);
    }
  }
  return s;
}
