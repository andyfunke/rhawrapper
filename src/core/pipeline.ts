/**
 * Pipeline orchestration.
 *
 * Phase A  encoding            prompt -> feature-coded spec (tree of nodes)
 * Phase B  IR generation       per-feature frozen test suites (the IR)
 *          [gate 1: user approves the IR artifact]
 * Phase C  build+authenticate  per-feature implementation, each feature's
 *                              suite runs immediately (real-time auth)
 *          [gate 2: user approves the build]
 * Phase D  RHA                 automatic — see rha.ts
 *
 * Every phase writes typed nodes to the supergit ledger and commits with
 * node trailers. The artifact is never wholly regenerated: Phase C and D can
 * only write inside a feature node's ownership boundary, enforced here — not
 * by prompt discipline.
 */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import type {
  FeatureNode,
  FeatureSpec,
  GeneratedFile,
  IRManifest,
  IRTestCase,
  JobState,
  LlmClient,
} from './types';
import { Substrate } from './substrate';
import { runTsc, runVitest, scaffoldWorkspace, sha256, toFeatureResult } from './sandbox';

export type Emit = (kind: string, data?: Record<string, unknown>) => void;

/** Max concurrent LLM calls during fan-out phases. */
export function concurrency(): number {
  const n = Number(process.env.RHA_CONCURRENCY || 4);
  return Number.isInteger(n) && n > 0 ? n : 4;
}

/**
 * Run `fn` over `items` with at most `limit` in flight. Results keep the
 * input order, so ledger recording stays deterministic even though the
 * network calls overlap.
 */
export async function mapLimit<T, R>(
  items: T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      results[i] = await fn(items[i]);
    }
  });
  await Promise.all(workers);
  return results;
}

// ---------------------------------------------------------------------------
// Feature-tree utilities
// ---------------------------------------------------------------------------

export function topoOrder(features: FeatureNode[]): FeatureNode[] {
  const byId = new Map(features.map(f => [f.id, f]));
  const seen = new Set<string>();
  const out: FeatureNode[] = [];
  const visit = (f: FeatureNode, stack: Set<string>) => {
    if (seen.has(f.id)) return;
    if (stack.has(f.id)) throw new Error(`dependency cycle involving ${f.id}`);
    stack.add(f.id);
    for (const d of f.deps) {
      const dep = byId.get(d);
      if (!dep) throw new Error(`${f.id} depends on unknown feature ${d}`);
      visit(dep, stack);
    }
    stack.delete(f.id);
    seen.add(f.id);
    out.push(f);
  };
  for (const f of features) visit(f, new Set());
  return out;
}

/** Dependency depth: 0 for leaves, 1 + max(dep depths) otherwise. */
export function depthOf(features: FeatureNode[]): Map<string, number> {
  const byId = new Map(features.map(f => [f.id, f]));
  const memo = new Map<string, number>();
  const depth = (id: string): number => {
    if (memo.has(id)) return memo.get(id)!;
    const f = byId.get(id)!;
    const d = f.deps.length === 0 ? 0 : 1 + Math.max(...f.deps.map(depth));
    memo.set(id, d);
    return d;
  };
  for (const f of features) depth(f.id);
  return memo;
}

/** Features that directly depend on `id` — the parent-recheck set. */
export function dependentsOf(id: string, features: FeatureNode[]): FeatureNode[] {
  return features.filter(f => f.deps.includes(id));
}

function normalizePath(p: string): string {
  return p.replace(/\\/g, '/').replace(/^\.\//, '');
}

/**
 * Deterministic write-boundary enforcement: a generation/repair step for a
 * feature may only produce files that feature owns, and never anything under
 * tests/ (the IR is frozen). Returns the list of violations.
 */
export function boundaryViolations(files: GeneratedFile[], feature: FeatureNode): string[] {
  const owned = new Set(feature.files.map(normalizePath));
  const violations: string[] = [];
  for (const f of files) {
    const p = normalizePath(f.path);
    if (p.startsWith('tests/') || p.includes('/tests/')) {
      violations.push(`${p}: writes into the frozen IR (tests/)`);
    } else if (!owned.has(p)) {
      violations.push(`${p}: outside the ownership boundary of ${feature.id} (${[...owned].join(', ')})`);
    }
  }
  return violations;
}

export function readFiles(dir: string, rels: string[]): GeneratedFile[] {
  const out: GeneratedFile[] = [];
  for (const rel of rels) {
    const abs = path.join(dir, rel);
    if (fs.existsSync(abs)) out.push({ path: rel, content: fs.readFileSync(abs, 'utf8') });
  }
  return out;
}

export function writeFiles(dir: string, files: GeneratedFile[]): void {
  for (const f of files) {
    const abs = path.join(dir, f.path);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, f.content);
  }
}

// ---------------------------------------------------------------------------
// Spec validation (Phase A gate)
// ---------------------------------------------------------------------------

export function validateSpec(spec: FeatureSpec): string[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  for (const f of spec.features) {
    if (ids.has(f.id)) problems.push(`duplicate feature id ${f.id}`);
    ids.add(f.id);
  }
  for (const f of spec.features) {
    for (const d of f.deps) if (!ids.has(d)) problems.push(`${f.id} depends on unknown ${d}`);
    if (f.files.length === 0) problems.push(`${f.id} owns no implementation files`);
    for (const file of f.files) {
      if (!normalizePath(file).startsWith('src/')) problems.push(`${f.id}: file ${file} must live under src/`);
    }
    if (!normalizePath(f.testFile).startsWith('tests/')) problems.push(`${f.id}: test file must live under tests/`);
    if (f.edgeCases.length === 0) problems.push(`${f.id} has no edge cases — the IR would be thin`);
    // header files: every owned file needs a stub at that exact path
    const stubPaths = new Set(f.stubs.map(s => normalizePath(s.path)));
    for (const file of f.files) {
      if (!stubPaths.has(normalizePath(file))) problems.push(`${f.id}: no interface stub for owned file ${file}`);
    }
    for (const s of f.stubs) {
      if (!f.files.map(normalizePath).includes(normalizePath(s.path))) {
        problems.push(`${f.id}: stub ${s.path} is not an owned file`);
      }
    }
  }
  // ownership must be disjoint
  const owner = new Map<string, string>();
  for (const f of spec.features) {
    for (const file of f.files) {
      const p = normalizePath(file);
      if (owner.has(p)) problems.push(`file ${p} owned by both ${owner.get(p)} and ${f.id}`);
      owner.set(p, f.id);
    }
  }
  try {
    topoOrder(spec.features);
  } catch (e) {
    problems.push((e as Error).message);
  }
  return problems;
}

// ---------------------------------------------------------------------------
// IR validation (Phase B gate)
// ---------------------------------------------------------------------------

export function validateTestFile(content: string): string[] {
  const problems: string[] = [];
  if (!/from ['"]vitest['"]/.test(content)) problems.push('does not import from vitest');
  if (!/\bdescribe\s*\(/.test(content)) problems.push('has no describe block');
  if (!/\bit\s*\(/.test(content)) problems.push('has no test cases');
  const out = ts.transpileModule(content, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
    reportDiagnostics: true,
  });
  for (const d of out.diagnostics ?? []) {
    problems.push(`syntax: ${ts.flattenDiagnosticMessageText(d.messageText, ' ')}`);
  }
  return problems;
}

export function extractCases(featureId: string, content: string): IRTestCase[] {
  const cases: IRTestCase[] = [];
  const re = /\bit\s*\(\s*(['"`])((?:\\.|(?!\1).)*)\1/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(content)) !== null) {
    const name = m[2];
    const kind = name.startsWith('edge:') ? 'edge' : name.startsWith('integration:') ? 'integration' : 'behavior';
    cases.push({ featureId, name, kind });
  }
  return cases;
}

// ---------------------------------------------------------------------------
// Phases A + B
// ---------------------------------------------------------------------------

export async function runEncodingAndIR(
  job: JobState,
  llm: LlmClient,
  emit: Emit,
): Promise<{ substrate: Substrate }> {
  job.phase = 'encoding';
  emit('phase', { phase: job.phase });

  fs.mkdirSync(job.workspaceDir, { recursive: true });
  scaffoldWorkspace(job.workspaceDir, job.title || 'artifact');
  const substrate = Substrate.init(job.workspaceDir);

  const decisionA = substrate.recordNode({
    type: 'decision',
    status: 'info',
    summary: `encode prompt into feature-coded spec`,
  });

  const spec = await llm.encodeFeatures(job.prompt);
  const problems = validateSpec(spec);
  if (problems.length) throw new Error(`feature spec failed validation:\n- ${problems.join('\n- ')}`);
  job.spec = spec;
  job.title = spec.title;

  // spec nodes + forward dependency pointers
  const specNode = new Map<string, string>();
  for (const f of topoOrder(spec.features)) {
    const parentSpec = f.parentId ? specNode.get(f.parentId) ?? decisionA : decisionA;
    const id = substrate.recordNode({
      type: 'spec',
      featureId: f.id,
      parentId: parentSpec,
      causeId: decisionA,
      status: 'info',
      summary: `${f.id} ${f.name}: ${f.description.slice(0, 120)}`,
    });
    specNode.set(f.id, id);
    emit('feature-encoded', { featureId: f.id, name: f.name });
  }
  for (const f of spec.features) {
    for (const d of f.deps) {
      substrate.recordEdge(specNode.get(d)!, specNode.get(f.id)!, `${d} is depended on by ${f.id}`);
    }
  }
  fs.writeFileSync(
    path.join(job.workspaceDir, '.supergit', 'spec.json'),
    JSON.stringify(spec, null, 2),
  );
  substrate.commit(decisionA, `spec: feature-coded specification (${spec.features.length} nodes)`);

  // ---- Header files: emit interface stubs and gate them alone -------------
  for (const f of spec.features) writeFiles(job.workspaceDir, f.stubs);
  const stubDiags = runTsc(job.workspaceDir);
  if (stubDiags.length) {
    throw new Error(
      `interface stubs failed to compile (encoding error):\n- ${stubDiags
        .map(d => `${d.file}:${d.line} TS${d.code}: ${d.message}`)
        .join('\n- ')}`,
    );
  }
  const stubNode = substrate.recordNode({
    type: 'decision',
    status: 'pass',
    summary: `interface stubs emitted and compile clean (${spec.features.reduce((n, f) => n + f.stubs.length, 0)} header files)`,
  });
  substrate.commit(stubNode, 'spec: interface stubs (header files)');
  emit('stubs-ready', { files: spec.features.flatMap(f => f.stubs.map(s => s.path)) });

  // ---- Phase B: IR generation --------------------------------------------
  job.phase = 'generating-ir';
  emit('phase', { phase: job.phase });

  const cases: IRTestCase[] = [];
  const freezeHashes: Record<string, string> = {};

  // Suites are independent by construction (strict input isolation: each is
  // derived from the spec alone), so generation fans out. Only the network
  // calls overlap — validation runs per task, and everything that touches
  // the ledger or git happens in the serial pass below, in topo order.
  const generated = await mapLimit(topoOrder(spec.features), concurrency(), async f => {
    let content = await llm.generateTests(spec, f);
    let problems = validateTestFile(content);
    if (problems.length) {
      // one deterministic retry, then hard-fail: a broken IR must never freeze
      content = await llm.generateTests(spec, f);
      problems = validateTestFile(content);
      if (problems.length) {
        throw new Error(`IR for ${f.id} failed the deterministic gate:\n- ${problems.join('\n- ')}`);
      }
    }
    emit('ir-generated', { featureId: f.id });
    return { f, content };
  });

  // ---- Cross-suite consistency gate ---------------------------------------
  // All suites + all stubs typecheck together BEFORE anything freezes. A
  // suite that calls beyond a declared interface fails here — at gate 1 —
  // instead of surfacing as an unhealable integration failure after build.
  for (const { f, content } of generated) {
    writeFiles(job.workspaceDir, [{ path: f.testFile, content }]);
  }
  let gateDiags = runTsc(job.workspaceDir);
  if (gateDiags.length) {
    const byTestFile = new Map<string, string[]>();
    for (const d of gateDiags) {
      const file = d.file.replace(/\\/g, '/');
      if (!byTestFile.has(file)) byTestFile.set(file, []);
      byTestFile.get(file)!.push(`${file}:${d.line} TS${d.code}: ${d.message}`);
    }
    emit('consistency-gate', { pass: false, findings: gateDiags.length, files: [...byTestFile.keys()] });
    // one feedback retry per offending suite, then hard fail
    for (const entry of generated) {
      const msgs = byTestFile.get(entry.f.testFile.replace(/\\/g, '/'));
      if (!msgs) continue;
      const content = await llm.generateTests(spec, entry.f, msgs.join('\n'));
      const problems = validateTestFile(content);
      if (problems.length) {
        throw new Error(`IR retry for ${entry.f.id} failed the deterministic gate:\n- ${problems.join('\n- ')}`);
      }
      entry.content = content;
      writeFiles(job.workspaceDir, [{ path: entry.f.testFile, content }]);
    }
    gateDiags = runTsc(job.workspaceDir);
    if (gateDiags.length) {
      throw new Error(
        `cross-suite consistency gate failed after retry — the IR would be internally inconsistent:\n- ${gateDiags
          .map(d => `${d.file}:${d.line} TS${d.code}: ${d.message}`)
          .join('\n- ')}`,
      );
    }
  }
  const gateNode = substrate.recordNode({
    type: 'decision',
    status: 'pass',
    summary: 'cross-suite consistency gate: all suites typecheck against the interface stubs',
  });
  substrate.commit(gateNode, 'ir: cross-suite consistency gate passed');
  emit('consistency-gate', { pass: true });

  for (const { f, content } of generated) {
    const fCases = extractCases(f.id, content);
    cases.push(...fCases);
    freezeHashes[f.testFile] = sha256(content);
    const testNode = substrate.recordNode({
      type: 'test',
      featureId: f.id,
      parentId: specNode.get(f.id),
      causeId: specNode.get(f.id),
      artifactPath: f.testFile,
      status: 'info',
      summary: `IR suite for ${f.id}: ${fCases.length} cases (${fCases.filter(c => c.kind === 'edge').length} edge)`,
    });
    substrate.commit(testNode, `ir(${f.id}): freeze candidate test suite`);
    emit('ir-feature', { featureId: f.id, cases: fCases.length, edge: fCases.filter(c => c.kind === 'edge').length });
  }

  const manifest: IRManifest = {
    version: 1,
    title: spec.title,
    prompt: spec.prompt,
    features: spec.features,
    cases,
    freezeHashes,
    frozenAt: null,
  };
  job.manifest = manifest;
  fs.writeFileSync(
    path.join(job.workspaceDir, '.supergit', 'ir-manifest.json'),
    JSON.stringify(manifest, null, 2),
  );
  const irDone = substrate.recordNode({
    type: 'decision',
    status: 'info',
    summary: `IR artifact complete: ${cases.length} cases across ${spec.features.length} features — awaiting approval`,
  });
  substrate.commit(irDone, 'ir: manifest complete, awaiting approval');

  job.phase = 'awaiting-ir-approval';
  emit('phase', { phase: job.phase });
  return { substrate };
}

// ---------------------------------------------------------------------------
// Freeze + Phase C
// ---------------------------------------------------------------------------

export function verifyFreeze(dir: string, manifest: IRManifest): void {
  for (const [file, hash] of Object.entries(manifest.freezeHashes)) {
    const abs = path.join(dir, file);
    const actual = fs.existsSync(abs) ? sha256(fs.readFileSync(abs, 'utf8')) : '(missing)';
    if (actual !== hash) {
      throw new Error(`frozen IR tampered: ${file} hash mismatch — refusing to proceed`);
    }
  }
}

export async function runBuild(
  job: JobState,
  substrate: Substrate,
  llm: LlmClient,
  emit: Emit,
): Promise<void> {
  const spec = job.spec!;
  const manifest = job.manifest!;

  manifest.frozenAt = new Date().toISOString();
  fs.writeFileSync(
    path.join(job.workspaceDir, '.supergit', 'ir-manifest.json'),
    JSON.stringify(manifest, null, 2),
  );
  const freezeNode = substrate.recordNode({
    type: 'decision',
    status: 'info',
    summary: 'IR approved and frozen — deterministic contract assigned to development',
  });
  substrate.commit(freezeNode, 'ir: frozen (user approved)');

  job.phase = 'building';
  emit('phase', { phase: job.phase });
  job.buildResults = [];

  // Group features by dependency depth: everything in a level is mutually
  // independent, so implementation generation fans out within a level while
  // levels themselves run in order (a dependent always finds its deps'
  // files on disk). Writes, ledger nodes, commits and authentication stay
  // serial per level, in topo order, for a deterministic record.
  const depth = depthOf(spec.features);
  const levels: FeatureNode[][] = [];
  for (const f of topoOrder(spec.features)) {
    const d = depth.get(f.id)!;
    (levels[d] ??= []).push(f);
  }

  for (const level of levels) {
    if (!level) continue;
    verifyFreeze(job.workspaceDir, manifest);

    const generated = await mapLimit(level, concurrency(), async f => {
      const frozenTest = fs.readFileSync(path.join(job.workspaceDir, f.testFile), 'utf8');
      const depFiles = f.deps.flatMap(d => spec.features.find(x => x.id === d)!.files);
      const depContext = readFiles(job.workspaceDir, depFiles);

      emit('build-feature', { featureId: f.id, name: f.name });
      let files = await llm.generateImplementation(spec, f, frozenTest, depContext);
      let violations = boundaryViolations(files, f);
      if (violations.length) {
        files = await llm.generateImplementation(spec, f, frozenTest, depContext);
        violations = boundaryViolations(files, f);
        if (violations.length) {
          throw new Error(`build for ${f.id} violated the write boundary:\n- ${violations.join('\n- ')}`);
        }
      }
      return { f, files };
    });

    for (const { f, files } of generated) {
    await new Promise<void>(r => setImmediate(r)); // let SSE flush between features
    writeFiles(job.workspaceDir, files);

    const testNode = substrate.latest('test', f.id);
    const codeNode = substrate.recordNode({
      type: 'code',
      featureId: f.id,
      parentId: testNode?.id ?? null,
      causeId: testNode?.id ?? null,
      artifactPath: f.files.join(';'),
      status: 'info',
      summary: `implementation of ${f.id} ${f.name} (${files.length} files)`,
    });
    substrate.commit(codeNode, `feat(${f.id}): implement ${f.name}`);

    // real-time authentication against the frozen corpus
    const run = runVitest(job.workspaceDir, [f.testFile]);
    const result = toFeatureResult(f.id, run);
    job.buildResults.push(result);
    substrate.recordNode({
      type: 'result',
      featureId: f.id,
      parentId: codeNode,
      causeId: codeNode,
      status: run.failed === 0 && run.passed > 0 ? 'pass' : 'fail',
      summary: `authentication: ${run.passed} passed, ${run.failed} failed`,
    });
    emit('auth-result', {
      featureId: f.id,
      passed: result.passed,
      failed: result.failed,
      failures: result.failures.slice(0, 5),
    });
    }
  }

  job.phase = 'awaiting-build-approval';
  emit('phase', { phase: job.phase });
}
