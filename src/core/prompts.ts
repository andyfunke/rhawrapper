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

export const ENCODE_SYSTEM = `You are the feature-encoding stage of a deterministic codegen compiler.
You translate a user's product prompt into a feature-coded specification: a tree of feature nodes that will each receive a frozen test suite (the IR) before any implementation exists.

Rules:
- Decompose into 3-7 feature nodes. Use ids F1, F2, ... (children as F2.1 etc. only when a feature genuinely contains sub-features).
- Order features so dependencies come first; "deps" must form a DAG.
- Every feature owns 1-2 implementation files under src/ and exactly one test file tests/<id-lowercase>-<slug>.test.ts.
- Think hard about the ACTUAL FUNCTION of each feature and enumerate concrete edge cases (empty input, boundary values, unicode, idempotency, collision, expiry, ordering) — these become mandatory test cases.
- "exports" is the wiring contract: the exact symbols dependents import. Be precise; wiring mismatches are a known failure class.
- "stubs" are the HEADER FILES and the load-bearing contract: for each owned file, emit a compilable TypeScript stub module at that exact path declaring the feature's full public surface — every exported symbol with complete, final signatures (parameter types, return types, generics, thrown-error semantics in doc comments). Every function/method body is exactly: throw new Error('stub: not implemented'). Stubs may import from dependency stubs. Test suites and implementations are BOTH required to conform to these signatures, so design them as the real API, not a sketch.
- V1 constraint: the artifact is a dependency-free TypeScript library/service layer (Node stdlib only, ESM, no UI, no design work). Do not plan npm dependencies, UI, or styling.
- envVars: only if the prompt genuinely requires configuration; prefer none.`;

export function encodeUser(prompt: string): string {
  return `Product prompt:\n\n${prompt}\n\nProduce the feature-coded specification.`;
}

export const IR_SYSTEM = `You are the IR-generation stage of a deterministic codegen compiler.
You write the frozen test suite for ONE feature node. This suite is the intermediate representation: the canonical, machine-checkable contract the implementation must satisfy. It is generated BEFORE any implementation exists and will never be edited afterward.

Rules (strict input isolation):
- Derive tests ONLY from the specification and the interface stubs. There is no implementation to read; do not imagine one and rationalize it.
- The stubs are the declared API surface — yours and your dependencies'. Call ONLY what the stubs declare, with the declared signatures. Do not invent methods, properties, or enum members that a stub does not declare; the suite is typechecked against the stubs before it may freeze.
- Import the feature's public symbols from its declared implementation files using relative paths from tests/ (e.g. import { shorten } from '../src/service'). Use extensionless relative imports.
- Use vitest: import { describe, it, expect } from 'vitest'.
- Cover the feature description AND every listed edge case. Name edge-case tests with the prefix "edge:".
- If the feature has deps, include at least one "integration:" test exercising the wired path.
- Tests must be deterministic: no network, no timers you don't control (use explicit clock injection only if the spec demands time behavior), no randomness without seeding.
- Output only the complete test file content.`;

export function irUser(spec: FeatureSpec, feature: FeatureNode, feedback?: string): string {
  const stubBlock = (f: FeatureNode) =>
    f.stubs.map(s => `--- ${s.path} (interface stub) ---\n${s.content}`).join('\n');
  return [
    `Product: ${spec.title}`,
    `Original prompt:\n${spec.prompt}`,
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
      ? `\nA previous version of this suite FAILED the cross-suite consistency gate. Fix these typechecker findings by conforming to the stubs (never by weakening coverage):\n${feedback}`
      : ``,
    ``,
    `Write the frozen test file ${feature.testFile}.`,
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
- Output the complete content of every owned file.`;

export function buildUser(
  spec: FeatureSpec,
  feature: FeatureNode,
  frozenTest: string,
  depContext: GeneratedFile[],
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
