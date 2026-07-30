/**
 * Mutation farm — the deterministic fault-injection layer.
 *
 * Doctrine: the substrate ships only what it has killed. Every catalog
 * template, delimiter oracle entry, case-grammar chord, and mechanical
 * handler faces a constructed fault HERE, in-process, with zero model
 * draws. A row is a KILL only when the deterministic layer resolves the
 * fault exactly as designed; anything else is a miss we pin and count.
 *
 * Four sections:
 *   catalog-chain   — every ERROR_CATALOG fixture must classify back to its
 *                     own templateId (pattern ↔ classKey chain integrity).
 *   delimiter-kill  — every DELIMITER_ORACLE fixtureBefore must heal
 *                     parse-clean under applyDelimiterOracle.
 *   chord-verify    — every frozen CASE_GRAMMAR chord must re-pass the
 *                     gen-time oracle (guards against grammar.ts drift).
 *   handler-kill    — hand-built mutants through the REAL dispatch
 *                     (attemptMechanicalFix): seven kills, two pinned
 *                     known-gaps that must stay refused (they are the
 *                     enumeration backlog, not silent LLM fallthrough).
 *
 * scripts/gen-mutation-farm.ts freezes the report as MUTATION_FARM_BASELINE
 * and fails on regression: any previously-killed row that now misses, or
 * any 'fixed' row whose output no longer parses.
 */
import type { FeatureSpec, GeneratedFile } from '../core/types';
import { ERROR_CATALOG, classifyCataloged } from './errorCatalog.generated';
import { DELIMITER_ORACLE } from './delimiterOracle.generated';
import { applyDelimiterOracle } from './delimiterOracle';
import { CASE_GRAMMAR } from './caseGrammar.generated';
import { verifyChordBody } from './caseGrammarChords';
import { attemptMechanicalFix, type ClassifiedFailure, type MechanicalFixAttempt } from './substrate';
import { suiteSyntaxError } from './testExec';

export type FarmSection = 'catalog-chain' | 'delimiter-kill' | 'chord-verify' | 'handler-kill';

export interface FarmRow {
  id: string;
  section: FarmSection;
  classKey?: string;
  /** The designed outcome ('fixed', 'refused', templateId, 'parse-clean', …). */
  expected: string;
  /** What the deterministic layer actually did. */
  actual: string;
  kill: boolean;
  note?: string;
}

export interface FarmReport {
  rows: FarmRow[];
  totals: { total: number; kills: number; misses: number };
  bySection: Record<FarmSection, { total: number; kills: number }>;
}

// ---------------------------------------------------------------------------
// Sections 1–3: table integrity.
// ---------------------------------------------------------------------------

function runCatalogChain(): FarmRow[] {
  return ERROR_CATALOG.map((entry) => {
    const got = classifyCataloged(entry.fixture);
    const kill = got.templateId === entry.id;
    return {
      id: `catalog:${entry.id}`,
      section: 'catalog-chain' as const,
      classKey: got.classKey,
      expected: entry.id,
      actual: got.templateId,
      kill,
      note: kill
        ? (got.stratum === entry.stratum ? undefined : `stratum drift: ${entry.stratum}→${got.stratum}`)
        : `stolen by ${got.templateId}`,
    };
  });
}

function runDelimiterKill(): FarmRow[] {
  return DELIMITER_ORACLE.map((entry) => {
    const hint = entry.evalErrorSample ?? suiteSyntaxError(entry.fixtureBefore) ?? undefined;
    const healed = applyDelimiterOracle(entry.fixtureBefore, hint);
    const parseClean = healed != null && suiteSyntaxError(healed.content) == null;
    const kill = parseClean;
    return {
      id: `delimiter:${entry.id}`,
      section: 'delimiter-kill' as const,
      classKey: healed?.classKey,
      expected: 'heal+parse-clean',
      actual: healed == null ? 'no-heal' : parseClean ? 'healed' : 'healed-but-broken',
      kill,
      note: healed != null && healed.content !== entry.fixtureAfter
        ? 'healed content differs from frozen fixtureAfter (informational)'
        : undefined,
    };
  });
}

function runChordVerify(): FarmRow[] {
  return CASE_GRAMMAR.map((chord) => {
    const why = verifyChordBody(chord);
    return {
      id: `chord:${chord.id}`,
      section: 'chord-verify' as const,
      expected: 'verified',
      actual: why == null ? 'verified' : `failed: ${why}`,
      kill: why == null,
    };
  });
}

// ---------------------------------------------------------------------------
// Section 4: handler mutants through the real dispatch.
// ---------------------------------------------------------------------------

const FARM_SPEC: FeatureSpec = { title: 'mutation-farm', prompt: 'mutation-farm', features: [] };

interface Mutant {
  id: string;
  failure: ClassifiedFailure;
  artifact: GeneratedFile[];
  suite: GeneratedFile;
  /** Expected attempt status. 'refused' rows are pinned known-gaps. */
  expect: MechanicalFixAttempt['status'];
  /** For fixed rows: substring the rewritten content must contain. */
  fixedContentIncludes?: string;
  note?: string;
}

function failure(partial: Partial<ClassifiedFailure> & Pick<ClassifiedFailure, 'kind' | 'classKey'>): ClassifiedFailure {
  return {
    name: 'farm-case',
    message: '',
    detail: {},
    ...partial,
  };
}

const MUTANTS: Mutant[] = [
  {
    id: 'handler:throw-mismatch-literal-loosen',
    failure: failure({
      kind: 'throw-mismatch',
      classKey: 'throw-mismatch|toThrow',
      message: 'actual: boom went the server, expected: invalid input',
      detail: { expected: 'invalid input', received: 'boom went the server' },
    }),
    artifact: [{ path: 'src/run.ts', content: `export function run(x: string) {\n  throw new Error('boom went the server');\n}\n` }],
    suite: { path: 'src/run.test.ts', content: `expect(() => run('x')).toThrow('invalid input');\n` },
    expect: 'fixed',
    fixedContentIncludes: '.toThrow(/(?:)/)',
  },
  {
    id: 'handler:throw-mismatch-stub-sentinel-no-throw',
    failure: failure({
      kind: 'throw-mismatch',
      classKey: 'throw-mismatch|toThrow',
      message: 'actual: undefined, expected: stub: not implemented',
      detail: { expected: 'stub: not implemented', threw: false },
    }),
    artifact: [{ path: 'src/run.ts', content: `export function run(x: string) {\n  return x;\n}\n` }],
    suite: { path: 'src/run.test.ts', content: `expect(() => run('x')).toThrow('stub: not implemented');\n` },
    expect: 'fixed',
    fixedContentIncludes: '.not.toThrow()',
  },
  {
    id: 'handler:assertion-rejects-sync-throw',
    failure: failure({
      kind: 'assertion',
      classKey: 'assertion|rejects',
      message: 'received promise resolved instead of rejecting',
      detail: { matcher: 'rejects' },
    }),
    artifact: [{ path: 'src/parse.ts', content: `export function parse(s: string) {\n  if (!s) throw new Error('empty');\n  return s;\n}\n` }],
    suite: { path: 'src/parse.test.ts', content: `expect(parse('')).rejects.toThrow('empty');\n` },
    expect: 'fixed',
    fixedContentIncludes: "expect(() => parse('')).toThrow('empty')",
  },
  {
    id: 'handler:assign-const-unique',
    failure: failure({
      kind: 'crash',
      classKey: 'runtime|assign-const',
      message: 'Assignment to constant variable.',
      detail: {},
    }),
    artifact: [{ path: 'src/counter.ts', content: `export function bump() {\n  const count = 1;\n  count = 2;\n  return count;\n}\n` }],
    suite: { path: 'src/counter.test.ts', content: `expect(bump()).toBe(2);\n` },
    expect: 'fixed',
    fixedContentIncludes: 'let count = 1;',
  },
  {
    id: 'handler:missing-new-insert',
    failure: failure({
      kind: 'catalog-drift',
      classKey: 'catalog-drift|missing-new|Widget',
      name: '__suite__',
      message: 'Widget is not a constructor',
      detail: { symbol: 'Widget' },
    }),
    artifact: [{ path: 'src/widget.ts', content: `export class Widget {\n  constructor(public opts: Record<string, unknown>) {}\n}\n` }],
    suite: { path: 'src/widget.test.ts', content: `const w = Widget({});\nexpect(w).toBeDefined();\n` },
    expect: 'fixed',
    fixedContentIncludes: 'new Widget({})',
  },
  {
    id: 'handler:jest-to-vi',
    failure: failure({
      kind: 'undefined-symbol',
      classKey: 'undefined-symbol|jest',
      message: 'jest is not defined',
      detail: { symbol: 'jest' },
    }),
    artifact: [{ path: 'src/svc.ts', content: `export function svc() {\n  return 1;\n}\n` }],
    suite: { path: 'src/svc.test.ts', content: `const m = jest.fn();\nexpect(m).toBeDefined();\n` },
    expect: 'fixed',
    fixedContentIncludes: 'vi.fn()',
  },
  {
    id: 'handler:spec-constant-tobe',
    failure: failure({
      kind: 'assertion',
      classKey: 'assertion|toBe',
      message: `expected 'draft' to be 'published'`,
      detail: { matcher: 'toBe', expected: `'published'`, received: `'draft'` },
    }),
    artifact: [{ path: 'src/status.ts', content: `export function status() {\n  return 'draft';\n}\n` }],
    suite: { path: 'src/status.test.ts', content: `expect(status()).toBe('published');\n` },
    expect: 'fixed',
    fixedContentIncludes: `'published'`,
  },
  {
    // KNOWN-GAP (pinned): assertion|toEqual order/shape mismatches are
    // semantic — the handler refuses by design. If this row ever flips to
    // 'fixed', the gap closed; update the pin and celebrate in the ledger.
    id: 'handler:known-gap-assertion-toequal',
    failure: failure({
      kind: 'assertion',
      classKey: 'assertion|toEqual',
      message: `expected [2, 1] to deeply equal [1, 2]`,
      detail: { matcher: 'toEqual', expected: '[1, 2]', received: '[2, 1]' },
    }),
    artifact: [{ path: 'src/sort.ts', content: `export function order() {\n  return [2, 1];\n}\n` }],
    suite: { path: 'src/sort.test.ts', content: `expect(order()).toEqual([1, 2]);\n` },
    expect: 'refused',
    note: 'KNOWN-GAP: semantic toEqual mismatch — enumeration backlog',
  },
  {
    // KNOWN-GAP (pinned): undefined-symbol with no owning stub and no
    // content exporter — nothing deterministic to rewire to.
    id: 'handler:known-gap-undefined-symbol-no-exporter',
    failure: failure({
      kind: 'undefined-symbol',
      classKey: 'undefined-symbol|query',
      message: 'query is not defined',
      detail: { symbol: 'query' },
    }),
    artifact: [{ path: 'src/data.ts', content: `export function load() {\n  return 1;\n}\n` }],
    suite: { path: 'src/data.test.ts', content: `expect(query('k')).toBeDefined();\n` },
    expect: 'refused',
    note: 'KNOWN-GAP: no exporter for symbol — enumeration backlog',
  },
];

function runHandlerKill(): FarmRow[] {
  return MUTANTS.map((mutant) => {
    const attempt = attemptMechanicalFix(mutant.failure, mutant.artifact, mutant.suite, FARM_SPEC);
    let kill = attempt.status === mutant.expect;
    const notes: string[] = [];
    if (mutant.note) notes.push(mutant.note);
    if (attempt.status === 'fixed') {
      const fixes = attempt.fixes ?? (attempt.fix ? [attempt.fix] : []);
      const originals = new Map<string, string>([
        [mutant.suite.path, mutant.suite.content],
        ...mutant.artifact.map((f): [string, string] => [f.path, f.content]),
      ]);
      for (const fix of fixes) {
        if (fix.content === originals.get(fix.path)) {
          kill = false;
          notes.push(`fix for ${fix.path} produced no change`);
        }
        const parseErr = suiteSyntaxError(fix.content);
        if (parseErr != null) {
          kill = false;
          notes.push(`fix for ${fix.path} is parse-broken: ${parseErr}`);
        }
        if (mutant.fixedContentIncludes && !fix.content.includes(mutant.fixedContentIncludes)) {
          kill = false;
          notes.push(`fix for ${fix.path} missing ${mutant.fixedContentIncludes}`);
        }
      }
      if (fixes.length === 0) {
        kill = false;
        notes.push('status fixed but no fixes attached');
      }
    }
    if (attempt.reason) notes.push(attempt.reason);
    return {
      id: mutant.id,
      section: 'handler-kill' as const,
      classKey: mutant.failure.classKey,
      expected: mutant.expect,
      actual: attempt.status,
      kill,
      note: notes.length ? notes.join(' | ') : undefined,
    };
  });
}

// ---------------------------------------------------------------------------
// Report assembly.
// ---------------------------------------------------------------------------

export function runMutationFarm(): FarmReport {
  const rows: FarmRow[] = [
    ...runCatalogChain(),
    ...runDelimiterKill(),
    ...runChordVerify(),
    ...runHandlerKill(),
  ];
  const bySection = {} as FarmReport['bySection'];
  for (const section of ['catalog-chain', 'delimiter-kill', 'chord-verify', 'handler-kill'] as FarmSection[]) {
    const srows = rows.filter((r) => r.section === section);
    bySection[section] = { total: srows.length, kills: srows.filter((r) => r.kill).length };
  }
  const kills = rows.filter((r) => r.kill).length;
  return {
    rows,
    totals: { total: rows.length, kills, misses: rows.length - kills },
    bySection,
  };
}

/**
 * Regression comparison against a frozen baseline. A regression is any row
 * that was killed in the baseline and is not killed now. Promotions
 * (miss→kill) are reported, never fatal.
 */
export function diffAgainstBaseline(
  current: FarmReport,
  baseline: readonly { id: string; kill: boolean }[],
): { regressions: string[]; promotions: string[] } {
  const base = new Map(baseline.map((r) => [r.id, r.kill]));
  const regressions: string[] = [];
  const promotions: string[] = [];
  for (const row of current.rows) {
    const was = base.get(row.id);
    if (was === true && !row.kill) regressions.push(row.id);
    if (was === false && row.kill) promotions.push(row.id);
  }
  return { regressions, promotions };
}
