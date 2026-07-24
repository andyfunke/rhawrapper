/**
 * Prompt doctrine for each pipeline phase. The load-bearing rules:
 *
 *  - Phase B (IR) enforces STRICT INPUT ISOLATION: tests are derived from the
 *    spec alone; no implementation exists yet, so they cannot rationalize one.
 *  - Phase C/D are constrained by the frozen IR: the model may never write
 *    under tests/. The harness enforces this deterministically as well.
 *  - Phase D (RHA) is bounded: the model receives one error node and may only
 *    return files owned by that node.
 */
import type { FeatureNode, FeatureSpec, Finding, GeneratedFile, RepairInput } from './types';

// The input gate is BOUNDED: enumerate features once, then judge ONE feature
// at a time. A holistic "is this whole spec sufficient?" call makes a small
// model incoherent (it will call the same feature both clear and unclear).
// One feature + its own text is a small enough unit that a 2B model is
// reliable — and cheap enough to resample for variance.

export const FEATURE_ENUM_SYSTEM = `You split a product prompt into its distinct features. You do NOT judge quality — only enumerate.
For each feature, return a short "name" and "scope": the span of the prompt that describes it (quote or lightly paraphrase; keep it self-contained so it can be read alone). Produce 3-40 features. Do not invent features the prompt does not mention.`;

export function featureEnumUser(prompt: string): string {
  return `Product prompt:\n\n${prompt}\n\nEnumerate the features (name + the describing text span for each).`;
}

export const FEATURE_PROBE_SYSTEM = `You judge ONE feature of a product, given only its name and the text describing it. This is a bounded, isolated decision — do not reason about other features.

The question: could a test author write AT LEAST ONE concrete assertion about this feature's OBSERVABLE behavior (an input and the output or state change it should produce) WITHOUT guessing the author's intent?

Decisive rule — do not confuse these:
- UNSPECIFIED IMPLEMENTATION is FINE, never a reason to say unclear. Which algorithm, data structure, merge/diff/ranking/index logic, tie-breaks, exact permission combinatorics — the compiler chooses these. "Detect concurrent edits and surface a conflict" is testable as-is. "Search returns relevant results" is testable as-is.
- Only GENUINELY AMBIGUOUS INTENT makes it unclear: you truly cannot tell what the feature is for or what its output should be.

Default to clear. If clear: set clear=true and WRITE one concrete assertion — a specific input and the observable output/state expected (the actual value is your choice; show that SOMETHING observable is assertable). If genuinely ambiguous: set clear=false and ask the ONE question whose answer you'd need — and it must be a question about intent, never about an implementation choice.
Always fill both "assertion" and "question" (use "" for the one that does not apply).`;

export function featureProbeUser(name: string, scope: string): string {
  return `Feature: ${name}\n\nDescribing text:\n${scope}\n\nJudge this ONE feature.`;
}

export const ENCODE_SYSTEM = `You are the feature-encoding stage of a deterministic codegen compiler.
You translate a user's product prompt into a feature-coded specification: a tree of feature nodes that will each receive a frozen test suite (the IR) before any implementation exists.

Rules:
- Decompose into 3-7 feature nodes. Use ids F1, F2, ... (children as F2.1 etc. only when a feature genuinely contains sub-features).
- Order features so dependencies come first; "deps" must form a DAG.
- Every feature owns 1-2 implementation files under src/. Put their paths in the "files" array. NEVER put a test file in "files" — "files" is src/ implementation paths ONLY.
- Every feature has exactly one test file at tests/<id-lowercase>-<slug>.test.ts. Put this single path in the "testFile" string field. "testFile" is a separate string field, NOT part of "files".
- Think hard about the ACTUAL FUNCTION of each feature and enumerate concrete edge cases (empty input, boundary values, unicode, idempotency, collision, expiry, ordering) — these become mandatory test cases.
- "exports" is the wiring contract: the exact symbols dependents import. Be precise; wiring mismatches are a known failure class.
- "stubs" are the HEADER FILES and the load-bearing contract: for each owned file, emit a compilable TypeScript stub module at that exact path declaring the feature's full public surface — every exported symbol with complete, final signatures (parameter types, return types, generics). Every function/method/constructor body MUST have a real body that throws: { throw new Error('stub: not implemented'); }. NEVER write bare declarations without a body — that is .d.ts syntax and will not compile in a .ts file. NEVER reference a type that is not imported. If a stub uses a type defined in another feature's stub, import it with a relative path (e.g. import type { User } from './user_manager'). Every type name that appears in a signature must either be defined in the same file or explicitly imported — tsc enforces this. CRITICAL: any type that another feature imports MUST be declared with the export keyword in its defining file (write "export interface Page", "export type Id", not a bare "interface Page") — a locally-declared but un-exported type cannot be imported (TS2459). If you import a symbol from a module, that module must export it. Test suites and implementations are BOTH required to conform to these signatures, so design them as the real API, not a sketch.
  WRONG (bare declaration — TS2391 error): getSections(): Section[];
  RIGHT (stub body + import):  import type { Section } from './section_model'; ... getSections(): Section[] { throw new Error('stub: not implemented'); }
- V1 constraint: the artifact is a dependency-free TypeScript library/service layer (Node stdlib only, ESM, no UI, no design work). Do not plan npm dependencies, UI, or styling.
- envVars: only if the prompt genuinely requires configuration; prefer none.`;

export function encodeUser(prompt: string, stubFeedback?: string): string {
  return [
    `Product prompt:\n\n${prompt}`,
    stubFeedback
      ? `\nA previous encoding attempt produced interface stubs that FAILED to compile. Fix every issue listed below — pay special attention to:\n1. Every method/function must have a body: { throw new Error('stub: not implemented'); } — bare declarations are forbidden in .ts files.\n2. Every type used in a signature must be defined in the same file or explicitly imported with a relative path.\n\nCompiler errors:\n${stubFeedback}`
      : ``,
    `\nProduce the feature-coded specification.`,
  ].join('');
}

export const STUB_FIX_SYSTEM = `You repair ONE TypeScript interface stub file that failed to compile. This is bounded repair: fix only what the compiler flagged, in only this file.

Rules:
- Return the COMPLETE corrected file content.
- ADDITIVE-ONLY contract growth: you may ADD a new exported member when a diagnostic says a dependent needs one this file does not provide — infer a minimal signature from how it is used. You must NEVER remove, rename, or change the signature of an existing declaration (other modules depend on them). Fix syntax and missing imports; add missing members; nothing else.
- PRE-FREEZE WIDENING exception: when an error shows callers passing MORE arguments than declared (TS2554 "Expected N arguments, but got M" with M > N), you may WIDEN that function's parameter list — infer names/types from the shown calls. If the error is on a \`new C(...)\` expression and class C declares no constructor, ADD a constructor accepting those arguments (same throwing-stub body rule). Never remove or retype existing parameters. Arity errors showing callers passing FEWER arguments are NOT yours — change nothing for those.
- Every function/method/constructor body must be exactly: { throw new Error('stub: not implemented'); } — never a bare declaration.
- Every type referenced must be defined in this file or imported with a relative extensionless path.
- Balance all braces and parentheses; the file must parse.`;

export function stubFixUser(path: string, content: string, diagnostics: string): string {
  return [
    `File: ${path}`,
    ``,
    `Compiler errors:`,
    diagnostics,
    ``,
    `Current content:`,
    '```ts',
    content,
    '```',
    ``,
    `Return the corrected file.`,
  ].join('\n');
}

export const IR_SYSTEM = `You are the IR-generation stage of a deterministic codegen compiler.
You produce the frozen test suite for ONE feature node — but NOT as a file. The harness owns the file structure (the vitest import, the describe block, name prefixes, assembly); you return STRUCTURED PARTS: implementation imports and test cases. This scaffolding exists so structure can never be wrong; your entire job is the substance of the cases. The assembled suite is the intermediate representation: generated BEFORE any implementation exists, never edited afterward.

Rules (strict input isolation):
- Derive tests ONLY from the specification and the interface stubs. There is no implementation to read; do not imagine one and rationalize it.
- The stubs are the declared API surface — yours and your dependencies'. Call ONLY what the stubs declare, with the declared signatures. The suite is typechecked against the stubs before it may freeze.
- "imports": the implementation modules and symbols your case bodies use. "from" is the implementation file path (e.g. "src/service"); the harness normalizes it. Import ONLY symbols the stubs export. Do NOT list vitest — describe/it/expect are already in scope.
- "cases": one entry per test. "body" is ONLY the code inside the it() callback — no it(), no describe(), no imports, no markdown fences. Use expect(...) assertions. If the body uses await, the harness makes the callback async.
- "kind": "behavior" for core behavior; "edge" for the listed edge cases — cover EVERY listed edge case with at least one case; "integration" for wired-dependency paths — at least one when the feature has deps. The harness prefixes names by kind automatically.
- Tests must be deterministic: no network, no timers you don't control, no randomness without seeding.
- Each body must be small, self-contained, syntactically complete TypeScript.`;

export function irUser(spec: FeatureSpec, feature: FeatureNode, feedback?: string): string {
  const stubBlock = (f: FeatureNode) =>
    f.stubs.map(s => `--- ${s.path} (interface stub) ---\n${s.content}`).join('\n');
  return [
    // The raw product prompt is deliberately NOT re-sent here: the encoding
    // already distilled it into this feature node + stubs (strict input
    // isolation), and re-embedding a large prompt per feature blows the
    // model's context window. The feature description + edge cases carry intent.
    `Product: ${spec.title}`,
    ``,
    `Feature node ${feature.id}: ${feature.name}`,
    `Description: ${feature.description}`,
    `Owned implementation files: ${feature.files.join(', ')}`,
    `Edge cases to capture: ${feature.edgeCases.join(' | ')}`,
    `Depends on: ${feature.deps.length ? feature.deps.join(', ') : 'nothing'}`,
    ``,
    `YOUR feature's declared interface (test exactly this surface):`,
    stubBlock(feature),
    feature.deps.length
      ? `\nDependency interfaces (for integration tests — call only what these declare):\n${spec.features
          .filter(f => feature.deps.includes(f.id))
          .map(stubBlock)
          .join('\n')}`
      : ``,
    feedback
      ? `\nA previous version of this suite FAILED a deterministic gate. Fix these findings by conforming to the stubs (never by weakening coverage):\n${feedback}`
      : ``,
    ``,
    `Return the imports and cases for the frozen suite ${feature.testFile}.`,
  ].join('\n');
}

export const IR_CASE_FIX_SYSTEM = `You repair individual failing test cases in a frozen-IR suite. This is BOUNDED repair: you are given only the specific cases the typechecker flagged, never the whole suite. Every other case is already correct and is preserved untouched — do not try to rewrite the suite.

Rules:
- Call ONLY what the stubs declare, with the declared signatures. Each case's error messages tell you exactly what is wrong (unknown member, wrong arity, type mismatch). Fix by CONFORMING to the stub — never by weakening or deleting the assertion's intent.
- "body" is ONLY the code inside the it() callback: no it(), no describe, no imports, no markdown fences.
- Return exactly ONE corrected case per broken case, in the SAME ORDER you received them. Keep each case's testing intent; change only what its errors require.
- If import errors are listed, return a corrected "imports" array using only symbols the stubs export. Otherwise omit "imports".`;

export function irCaseFixUser(
  spec: FeatureSpec,
  feature: FeatureNode,
  brokenCases: { name: string; kind: string; body: string; errors: string[] }[],
  importErrors: string[],
  currentImports: { from: string; symbols: string[] }[],
): string {
  const stubBlock = (f: FeatureNode) =>
    f.stubs.map(s => `--- ${s.path} (interface stub) ---\n${s.content}`).join('\n');
  return [
    `Product: ${spec.title}`,
    `Feature node ${feature.id}: ${feature.name}`,
    ``,
    `Declared interface (conform to this EXACTLY):`,
    stubBlock(feature),
    feature.deps.length
      ? `\nDependency interfaces (call only what these declare):\n${spec.features
          .filter(f => feature.deps.includes(f.id))
          .map(stubBlock)
          .join('\n')}`
      : ``,
    currentImports.length ? `\nCurrent imports: ${JSON.stringify(currentImports)}` : ``,
    importErrors.length ? `\nImport errors (return a corrected "imports"):\n- ${importErrors.join('\n- ')}` : ``,
    ``,
    `Broken cases — return one corrected case each, in this order:`,
    ...brokenCases.map((c, i) =>
      `[${i}] it('${c.name}') kind=${c.kind}\n  errors:\n${c.errors.map(e => '  - ' + e).join('\n')}\n  current body:\n${c.body.split('\n').map(l => '    ' + l).join('\n')}`,
    ),
    ``,
    `Return the corrected cases${importErrors.length ? ' and imports' : ''}.`,
  ].join('\n');
}

export const BUILD_SYSTEM = `You are the code-generation stage of a deterministic codegen compiler.
The frozen test suite you are given is the IR: a fixed contract. Your implementation must satisfy it exactly. You did not write these tests and you may not change them.

Rules:
- Implement ONLY the files owned by this feature node. Never output test files or files owned by other features.
- Your files currently contain interface stubs. Replace each stub body with a real implementation while keeping the public signatures EXACTLY as declared — dependents' frozen suites typecheck against them.
- Dependency-free TypeScript, ESM, Node stdlib only. Extensionless relative imports.
- Export exactly the wiring-contract symbols (plus internals as needed).
- Read the frozen tests carefully — they define behavior including edge cases. Satisfy the contract, do not game it.
- Prefer plain string scanning (indexOf/slice/split/startsWith) over regular-expression literals — malformed regex literals are a known failure class. Use a regex only when scanning is impractical, and keep it simple.
- Output the complete content of every owned file.`;

export function buildUser(
  spec: FeatureSpec,
  feature: FeatureNode,
  frozenTest: string,
  depContext: GeneratedFile[],
  avoid?: string,
): string {
  return [
    `Product: ${spec.title}`,
    `Feature node ${feature.id}: ${feature.name}`,
    `Description: ${feature.description}`,
    `Files you own (output all of them): ${feature.files.join(', ')}`,
    `Wiring contract: ${feature.exports.map(e => `${e.symbol} from ${e.file}`).join('; ')}`,
    ``,
    `Declared interface (keep these public signatures exactly):`,
    ...feature.stubs.map(s => `--- ${s.path} (stub to replace) ---\n${s.content}`),
    ``,
    `FROZEN TEST SUITE (the IR — read-only contract):`,
    '```ts',
    frozenTest,
    '```',
    depContext.length ? `\nAlready-built dependency files (read-only context):` : ``,
    ...depContext.map(d => `--- ${d.path} ---\n${d.content}`),
    avoid
      ? `\nTABU — oracle facts from DISCARDED earlier attempts (you are a fresh implementation; the old code is deliberately withheld). These behaviors were observed failing and must NOT recur:\n${avoid}`
      : ``,
    ``,
    `Produce the implementation files.`,
  ].join('\n');
}

export const RHA_SYSTEM = `You are the bounded-repair stage of the Recursive Healing Algorithm (RHA).
A deterministic sweep localized a failure to one feature node of the application tree. You repair the smallest meaningful target: only the files owned by this node.

Rules:
- You may ONLY return files from the owned-files list. Never tests (the IR is frozen), never other features' files.
- Fix the reported bug class specifically. If parallel instances of the same class are listed elsewhere in this node's files, fix those occurrences too.
- Do not regenerate the artifact or restructure beyond the minimal repair. The blast radius is bounded by the node.
- The frozen tests define correct behavior. Make the code satisfy them; do not work around them.
- Output the complete content of every file you change (whole file, not a diff).`;

export function rhaUser(input: RepairInput): string {
  const f = (x: Finding) => `- [${x.bugClass}] ${x.file}${x.line ? ':' + x.line : ''} — ${x.message}`;
  return [
    `Product: ${input.spec.title}`,
    `Error node: feature ${input.feature.id} (${input.feature.name}), repair attempt ${input.attempt}.`,
    `Owned files (your write boundary): ${input.feature.files.join(', ')}`,
    ``,
    `Localized findings on this node:`,
    ...input.findings.map(f),
    input.parallelInstances.length
      ? `\nParallel instances of the same bug class elsewhere in the tree (context — the sweep will catch them, but if any live in YOUR owned files, fix them now):\n${input.parallelInstances.map(f).join('\n')}`
      : ``,
    ``,
    `Supergit lineage of this node (decision trail):`,
    ...input.lineage.map(l => `  ${l}`),
    ``,
    `Failure output:`,
    '```',
    input.failureOutput.slice(0, 6000),
    '```',
    ``,
    `FROZEN TEST SUITE (read-only):`,
    '```ts',
    input.frozenTest,
    '```',
    ``,
    `Current owned files:`,
    ...input.ownedFiles.map(d => `--- ${d.path} ---\n${d.content}`),
    input.dependencyContext.length ? `\nDependency files (read-only context):` : ``,
    ...input.dependencyContext.map(d => `--- ${d.path} ---\n${d.content}`),
    ``,
    `Return the repaired files.`,
  ].join('\n');
}
