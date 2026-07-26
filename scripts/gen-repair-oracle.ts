/**
 * SET 16c — repair oracle. Each runtime classKey family ships with a fixture
 * failure message that must classify into the entry's pattern, plus an
 * enumerated handling hint the LLM applies as secondary oracle.
 *
 *   Run:  npx tsx scripts/gen-repair-oracle.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { classifyFailure } from '../src/tier1/substrate';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'src', 'tier1', 'repairOracle.generated.ts');

export interface RepairOracleSpec {
  id: string;
  classKeyPattern: string;
  category: 'mechanical' | 'semantic';
  route: 'impl' | 'ir';
  hint: string;
  /** Fixture failure message — must classify to a classKey matching the pattern. */
  fixtureName: string;
  fixtureMessage: string;
}

const SPEC: RepairOracleSpec[] = [
  {
    id: 'undefined-symbol',
    classKeyPattern: '^undefined-symbol\\|',
    category: 'mechanical',
    route: 'impl',
    hint: [
      'undefined-symbol playbook (apply in order):',
      '1) check export/import wiring — is the symbol exported from the owning module and imported by the caller?',
      '2) verify signature arity and name spelling against the stub',
      '3) add null-guards only if the contract allows undefined inputs',
      '4) implement the missing export if the stub declares it but the body was omitted',
    ].join(' '),
    fixtureName: 't',
    fixtureMessage: 'slugify is not defined',
  },
  {
    id: 'is-not-a-function',
    classKeyPattern: '^is-not-a-function\\|',
    category: 'semantic',
    route: 'impl',
    hint: [
      'is-not-a-function playbook (apply in order):',
      '1) confirm the binding is a function export (not a value/object) matching the stub',
      '2) check import { name } vs default/namespace mismatch',
      '3) verify call arity and that the callee is not shadowed by a non-function',
      '4) restore the function export if it was replaced by a constant',
    ].join(' '),
    fixtureName: 't',
    fixtureMessage: 'parse is not a function',
  },
  {
    id: 'nullread',
    classKeyPattern: '^runtime\\|nullread\\|',
    category: 'semantic',
    route: 'impl',
    hint: [
      'nullread playbook (apply in order):',
      '1) identify which receiver is null/undefined at the property access',
      '2) add a guard or early return matching the frozen contract',
      '3) ensure upstream builders initialize the object before use',
      '4) do not weaken tests — make the implementation satisfy them',
    ].join(' '),
    fixtureName: 't',
    fixtureMessage: "Cannot read properties of null (reading 'id')",
  },
  {
    id: 'assertion',
    classKeyPattern: '^assertion\\|',
    category: 'semantic',
    route: 'impl',
    hint: [
      'assertion playbook (apply in order):',
      '1) compare actual vs expected from the failure message',
      '2) check operator direction, off-by-one, and type coercion',
      '3) align return shape with the stub and frozen expect()',
      '4) prefer fixing implementation; IR surgery only after persistent multi-pass failure',
    ].join(' '),
    fixtureName: 't',
    fixtureMessage: 'expect(...).toBe failed — actual: 1, expected: 5',
  },
  {
    id: 'regex-literal',
    classKeyPattern: '^regex-literal\\|',
    category: 'mechanical',
    route: 'impl',
    hint: [
      'regex-literal playbook (apply in order):',
      '1) locate the Invalid regular expression site (attributed file)',
      '2) close unterminated /…/ literals and escape intentional slashes',
      '3) prefer mechanical close-slash when the line has an odd unescaped / count',
      '4) if the offender is the suite, route to IR-side case surgery',
    ].join(' '),
    fixtureName: '__suite__',
    fixtureMessage: 'Invalid regular expression: missing /',
  },
  {
    id: 'throw-mismatch',
    classKeyPattern: '^throw-mismatch\\|',
    category: 'semantic',
    route: 'impl',
    hint: [
      'throw-mismatch playbook (apply in order):',
      '1) read whether the test expects throw vs not.toThrow',
      '2) throw on the exact contract edge (empty/null/invalid) named by the case',
      '3) match error type/message only when the frozen suite asserts them',
      '4) do not swallow errors the suite requires',
    ].join(' '),
    fixtureName: 't',
    fixtureMessage: 'expect(...).toThrow failed — actual: (fn)',
  },
];

function verify(t: RepairOracleSpec): void {
  const cls = classifyFailure(t.fixtureName, t.fixtureMessage);
  const re = new RegExp(t.classKeyPattern);
  if (!re.test(cls.classKey)) {
    throw new Error(
      `${t.id}: fixture classified as ${cls.classKey}, does not match /${t.classKeyPattern}/`,
    );
  }
  if (!t.hint.trim()) throw new Error(`${t.id}: empty hint`);
  if (t.hint.length < 40) throw new Error(`${t.id}: hint too short`);
}

function main() {
  const failures: string[] = [];
  for (const t of SPEC) {
    try { verify(t); }
    catch (e) { failures.push(e instanceof Error ? e.message : String(e)); }
  }
  if (failures.length) {
    console.error('repair oracle verification FAILED:\n' + failures.join('\n'));
    process.exit(1);
  }
  const rows = SPEC.map(t => ({
    id: t.id,
    classKeyPattern: t.classKeyPattern,
    category: t.category,
    route: t.route,
    hint: t.hint,
  }));
  const src = `/** AUTO-GENERATED by scripts/gen-repair-oracle.ts — DO NOT EDIT. */
export interface RepairOracleEntry {
  id: string;
  classKeyPattern: string;
  category: 'mechanical' | 'semantic';
  route: 'impl' | 'ir';
  hint: string;
}

export const REPAIR_ORACLE: RepairOracleEntry[] = ${JSON.stringify(rows, null, 2)};

/** Match a classified classKey to the first oracle entry, or null. */
export function lookupRepairOracle(classKey: string | undefined | null): RepairOracleEntry | null {
  if (!classKey) return null;
  for (const e of REPAIR_ORACLE) {
    if (new RegExp(e.classKeyPattern).test(classKey)) return e;
  }
  return null;
}

/**
 * SET 16d — hint text for repair/permutation prompts.
 * Classified failures always get their entry; unknown classes state no-handler.
 */
export function formatRepairOracleHint(classKey: string | undefined | null): string {
  const e = lookupRepairOracle(classKey);
  if (!e) {
    return 'Repair oracle: no-handler — no enumerated strategy for this classKey; enumerate candidates bounded by the frozen contract.';
  }
  return \`Repair oracle [\${e.id} | \${e.category}/\${e.route}]: \${e.hint}\`;
}
`;
  fs.writeFileSync(OUT, src);
  console.log(`froze ${rows.length} verified repair-oracle entries → ${OUT}`);
}

void main();
