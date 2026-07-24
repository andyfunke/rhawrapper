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
  FeatureProbe,
  FeatureSpec,
  GeneratedFile,
  IRManifest,
  IRTestCase,
  JobState,
  LlmClient,
  PromptAssessment,
} from './types';
import { converge } from './bounded';
import { deterministicFix, formatForRepair, routeTarget } from './diagnostics';
import { assembleTestFile, assembleWithMap } from './irScaffold';
import type { IRParts } from './irScaffold';
import { Substrate } from './substrate';
import { runTsc, runVitest, scaffoldWorkspace, sha256, toFeatureResult } from './sandbox';
import type { TscDiagnostic } from './sandbox';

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
 * Collapse duplicate stub paths into one entry (concatenated content).
 * Invariant: ONE stub entry per path — see T2 / validateSpec duplicate check.
 */
export function mergeStubsByPath(stubs: GeneratedFile[]): GeneratedFile[] {
  const byPath = new Map<string, GeneratedFile>();
  for (const s of stubs) {
    const p = normalizePath(s.path);
    const prev = byPath.get(p);
    byPath.set(p, prev ? { path: s.path, content: `${prev.content.trimEnd()}\n\n${s.content}` } : s);
  }
  return [...byPath.values()];
}

/** Resolve an IR import module to a workspace stub path (`src/foo.ts`). */
function stubPathFromImport(from: string): string {
  let m = normalizePath(from).replace(/\.ts$/, '');
  if (m.startsWith('../')) m = m.replace(/^(\.\.\/)+/, '');
  return m.endsWith('.ts') ? m : `${m}.ts`;
}

function findStubExact(stubs: GeneratedFile[], p: string): GeneratedFile | undefined {
  const key = normalizePath(p);
  const matches = stubs.filter(s => normalizePath(s.path) === key);
  if (matches.length > 1) throw new Error(`stub invariant violated: ${matches.length} stubs for ${key}`);
  return matches[0];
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

/** LLM stub repair with before/after lengths — makes no-op widenings visible in one event. */
async function applyFixStub(
  llm: LlmClient,
  emit: Emit,
  stub: GeneratedFile,
  diagnostics: string,
): Promise<boolean> {
  const before = stub.content;
  const beforeLen = before.length;
  const next = await llm.fixStub(stub.path, stub.content, diagnostics);
  emit('fixStub', {
    path: stub.path,
    beforeLen,
    afterLen: next.length,
    noop: next === before,
  });
  stub.content = next;
  return next !== before;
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
    const seenStubPaths = new Set<string>();
    for (const s of f.stubs) {
      const p = normalizePath(s.path);
      if (seenStubPaths.has(p)) {
        problems.push(`${f.id}: duplicate stub for ${p} — ONE file must have ONE stub entry; merge all of the file's types/classes into a single stub content, each type imported or defined in-file`);
      }
      seenStubPaths.add(p);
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
  opts: { skipGate?: boolean; overrideBy?: 'human' | 'autopilot' } = {},
): Promise<{ substrate: Substrate }> {
  job.phase = 'encoding';
  emit('phase', { phase: job.phase });

  fs.mkdirSync(job.workspaceDir, { recursive: true });
  scaffoldWorkspace(job.workspaceDir, job.title || 'artifact');
  // Gate re-entry (reassess / override / autopilot) re-invokes this phase on an
  // EXISTING workspace. init() truncates the append-only ledger and commits a
  // second genesis — destroying the record of prior gate rounds. Reopen when a
  // ledger exists; initialize only on first entry.
  const substrate = fs.existsSync(path.join(job.workspaceDir, '.supergit', 'ledger.csv'))
    ? Substrate.open(job.workspaceDir)
    : Substrate.init(job.workspaceDir);

  // ---- Phase 0: the input gate (BOUNDED, per-feature) ---------------------
  // Deficient input is a legitimate terminal OUTCOME, not a retry trigger. But
  // the JUDGMENT itself is bounded: rather than one holistic "is this spec
  // sufficient?" call (which makes a small model incoherent — the same feature
  // came back both clear and deficient), we enumerate features once, then run
  // an isolated verdict per feature on its own text. Each probe is small
  // enough that a 2B model is reliable, and cheap enough to RESAMPLE: a
  // genuinely-clear feature that occasionally misfires is rescued by another
  // draw; a genuinely-ambiguous one keeps asking → honest deficiency. No
  // stronger model — bound the spot and loop the weak one.
  //
  // The gate is a HARD block, but rounds are MONOTONIC (cleared features are
  // cached across reassess) and BOUNDED (RHA_GATE_ROUNDS at the job level,
  // matching the per-feature probe bound). The human operator holds the
  // levers: re-evaluate (resample uncleared features), clarify (new compile
  // with revised prompt — resets the round counter), or override (skipGate)
  // — proceeding on operator authentication, recorded in the ledger. Since
  // the whole artifact is authenticated downstream anyway, the operator's
  // spot-check is the economical final say.
  if (opts.skipGate) {
    const ov = substrate.recordNode({
      type: 'decision',
      status: 'info',
      summary: opts.overrideBy === 'autopilot'
        ? 'input gate: AUTOPILOT override — unsupervised E2E, recorded for post-hoc human authentication'
        : 'input gate: human operator override — proceeding past the gate on manual authentication',
    });
    substrate.commit(ov, 'input gate: human override (operator authenticated)');
    emit('gate-override', {});
    job.promptAssessment = null;
  } else {
  const PROBES = Number(process.env.RHA_GATE_PROBES || 3);
  // Judge the ARTIFACT, not the model's opinion. A weak model asked "is this
  // clear?" in isolation leans "unclear" (it lost the surrounding context) and
  // over-flags. But a weak model asked to WRITE one assertion usually can when
  // the feature really is testable — and genuinely can't only when it isn't.
  // So a feature is clear iff the probe produced a concrete assertion; its
  // self-reported `clear` bool is ignored. This is the scaffolding principle
  // applied to judgment: check a produced artifact, not a fuzzy verdict.
  const NON_ASSERTION = /\b(cannot|can't|unclear|unknown|unspecified|undefined|ambiguous|depends|need(s)? more|not enough|insufficient|n\/a|to be determined|tbd)\b/i;
  const isAssertion = (a: string) => {
    const s = a.trim();
    return s.length >= 15 && !NON_ASSERTION.test(s);
  };
  const normKey = (name: string, scope: string) =>
    `${name} ${scope}`.toLowerCase().replace(/\s+/g, ' ').trim();
  const productCtx = job.prompt.trim().replace(/\s+/g, ' ').slice(0, 240);
  const rawCandidates = await llm.enumerateFeatures(job.prompt);
  // Dedupe by normalized name — first occurrence wins (duplicate enum draws
  // otherwise re-probe the same feature N times per round).
  const seenNames = new Set<string>();
  const candidates = rawCandidates.filter(c => {
    const k = c.name.toLowerCase().replace(/\s+/g, ' ').trim();
    if (seenNames.has(k)) return false;
    seenNames.add(k);
    return true;
  });
  emit('prompt-gate-enum', { features: candidates.length, enumerated: rawCandidates.length });

  const prior = new Map(
    (job.promptAssessment?.verdicts ?? [])
      .filter(v => v.clear)
      .map(v => [normKey(v.name, v.scope), v] as const),
  );

  const verdicts = await mapLimit(candidates, concurrency(), async c => {
    const key = normKey(c.name, c.scope);
    const cached = prior.get(key);
    if (cached) {
      emit('prompt-gate-probe', { feature: c.name, clear: true, cached: true });
      return {
        c,
        clear: true,
        probe: { clear: true, assertion: cached.assertion, question: '' } as FeatureProbe,
      };
    }
    // Enrich the isolated span with a sliver of product context so the model
    // isn't judging a bare fragment.
    const enriched = { name: c.name, scope: `Product context: ${productCtx}\n\nFeature: ${c.name}\nText: ${c.scope}` };
    let clearProbe: FeatureProbe | null = null;
    let lastProbe: FeatureProbe | null = null;
    for (let t = 0; t < PROBES && !clearProbe; t++) {
      const p = await llm.probeFeature(enriched);
      lastProbe = p;
      if (isAssertion(p.assertion)) clearProbe = p;
    }
    const probe = clearProbe ?? lastProbe ?? { clear: false, assertion: '', question: '' };
    emit('prompt-gate-probe', { feature: c.name, clear: clearProbe !== null, cached: false });
    return { c, clear: clearProbe !== null, probe };
  });

  const deficiencies = verdicts
    .filter(v => !v.clear)
    .map(v => ({
      aspect: v.c.name,
      issue: `No observable assertion could be derived for "${v.c.name}" across ${PROBES} bounded probes without guessing intent.`,
      question: v.probe.question.trim() ||
        `What is the observable behavior of "${v.c.name}" — what input produces what output or state change?`,
    }));
  if (candidates.length === 0) {
    deficiencies.push({
      aspect: 'no features',
      issue: 'The prompt did not resolve into any distinct features.',
      question: 'What are the concrete features this product should have?',
    });
  }

  const assessment: PromptAssessment = {
    sufficient: deficiencies.length === 0,
    featuresIdentified: verdicts.filter(v => v.clear).map(v => v.c.name),
    deficiencies,
    suggestedRewrite: deficiencies.length === 0
      ? ''
      : verdicts
          .map(v => v.clear
            ? `Feature: ${v.c.name} — ${v.probe.assertion}`
            : `Feature: ${v.c.name} — [DECIDE: ${v.probe.question.trim() || 'clarify the observable behavior'}]`)
          .join('\n'),
    verdicts: verdicts.map(v => ({
      name: v.c.name,
      scope: v.c.scope,
      clear: v.clear,
      assertion: v.probe.assertion,
    })),
  };
  emit('prompt-gate', {
    sufficient: assessment.sufficient,
    features: assessment.featuresIdentified.length,
    deficiencies: assessment.deficiencies.length,
  });
  if (!assessment.sufficient) {
    job.promptAssessment = assessment;
    const gate = substrate.recordNode({
      type: 'decision',
      status: 'fail',
      summary: `input gate: prompt is not feature-demarcated (${assessment.deficiencies.length} deficiencies) — surfacing to author, no synthesis attempted`,
    });
    substrate.commit(gate, 'input gate: insufficient demarcation — analysis recorded');
    job.phase = 'insufficient-input';
    emit('phase', { phase: job.phase });
    return { substrate };
  }
  } // end input gate

  const decisionA = substrate.recordNode({
    type: 'decision',
    status: 'info',
    summary: `encode prompt into feature-coded spec`,
  });

  let spec = await llm.encodeFeatures(job.prompt);
  // Sanitize: test paths must never appear in files[] (model sometimes adds them).
  const sanitizeSpec = (s: FeatureSpec) => {
    for (const f of s.features) {
      f.files = f.files.filter(p => !normalizePath(p).startsWith('tests/'));
    }
  };
  sanitizeSpec(spec);

  // Spec gate: the bounded unit here is unavoidably the whole spec (one JSON
  // generation), so the ceiling is tighter — but iteration is still driven by
  // feedback and stopped by stall, not an arbitrary single retry.
  const specOutcome = await converge<string>({
    measure: () => validateSpec(spec),
    signature: ps => ps.join('|'),
    maxPasses: 5,
    repair: async (ps, pass) => {
      emit('encoding-retry', { reason: 'spec-validation', pass, findings: ps.length });
      spec = await llm.encodeFeatures(
        job.prompt,
        `Spec validation failed:\n- ${ps.join('\n- ')}\n\nKey rule: "files" must ONLY contain src/ paths. Test file path goes ONLY in "testFile".`,
      );
      sanitizeSpec(spec);
    },
  });
  if (specOutcome.errors.length) {
    throw new Error(
      `spec gate ${specOutcome.stalled ? 'stalled' : 'hit the pass ceiling'} after ${specOutcome.passes} attempt(s) — escalating:\n- ${specOutcome.errors.join('\n- ')}`,
    );
  }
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
  // Bounded convergence: repair ONLY the files tsc flags, iterate while each
  // pass makes progress, escalate on stall. The spec is never re-encoded —
  // whole-artifact regeneration is the failure mode this architecture exists
  // to prevent, at every gate, not just after build.
  // Invariant: ONE stub entry per path. The spec gate flags duplicates (T2.1),
  // but repair is stochastic — merge deterministically so a duplicate draw can
  // never put two writers on one file. Merged content may re-trip the stub gate
  // (duplicate imports); that gate then has a SINGLE stub object per path to
  // repair, which is the case it handles correctly.
  for (const f of spec.features) {
    f.stubs = mergeStubsByPath(f.stubs);
  }
  for (const f of spec.features) writeFiles(job.workspaceDir, f.stubs);
  const findStub = (p: string) => findStubExact(spec.features.flatMap(f => f.stubs), p);
  // The diagnostic oracle drives repair (see core/diagnostics.ts): each error
  // is quicksorted into a cell that knows WHERE it is fixed (route), WHETHER
  // it is mechanical (deterministicFix, zero tokens), and the class-scoped
  // HINT that bounds the LLM otherwise. TS2459 is now one row of that table,
  // not a special case bolted onto this loop.
  const stubOutcome = await converge<TscDiagnostic>({
    measure: () => runTsc(job.workspaceDir),
    signature: ds => ds.map(d => `${normalizePath(d.file)}:${d.line}:${d.code}`).sort().join('|'),
    repair: async (ds, pass) => {
      // 1) Deterministic pass: apply every fix the compiler already told us,
      //    no LLM. A file touched here is left for the next converge iteration
      //    to re-measure, so an LLM edit can't clobber a mechanical one.
      const fixedFiles = new Set<string>();
      for (const d of ds) {
        const target = routeTarget(d).file;
        const stub = findStub(target);
        if (!stub) continue;
        const next = deterministicFix(d, stub.content);
        if (next && next !== stub.content) {
          stub.content = next;
          writeFiles(job.workspaceDir, [stub]);
          fixedFiles.add(normalizePath(target));
        }
      }

      // 2) Route the rest to their fix site and LLM-repair with scoped hints.
      const byFile = new Map<string, TscDiagnostic[]>();
      for (const d of ds) {
        const target = routeTarget(d).file;
        if (fixedFiles.has(normalizePath(target))) continue;
        if (!byFile.has(target)) byFile.set(target, []);
        byFile.get(target)!.push(d);
      }
      emit('stub-repair', { pass, files: [...byFile.keys()], findings: ds.length, deterministic: fixedFiles.size });
      for (const [file, diags] of byFile) {
        const stub = findStub(file);
        if (!stub) continue;
        await applyFixStub(llm, emit, stub, diags.map(formatForRepair).join('\n'));
        writeFiles(job.workspaceDir, [stub]);
      }
    },
  });
  if (stubOutcome.errors.length) {
    throw new Error(
      `stub gate ${stubOutcome.stalled ? 'stalled (no progress)' : 'hit the pass ceiling'} after ${stubOutcome.passes} bounded pass(es) — escalating:\n- ${stubOutcome.errors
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
  fs.writeFileSync(
    path.join(job.workspaceDir, '.supergit', 'spec.json'),
    JSON.stringify(spec, null, 2),
  );

  // ---- Phase B: IR generation --------------------------------------------
  job.phase = 'generating-ir';
  emit('phase', { phase: job.phase });

  const cases: IRTestCase[] = [];
  const freezeHashes: Record<string, string> = {};

  // Features whose IR cannot be made to converge escalate individually — the
  // rest of the run proceeds. Suites are independent given the frozen stubs,
  // so one unfixable feature no longer kills the whole job.
  const irEscalations: { featureId: string; featureName: string; diagnostics: string[] }[] = [];

  // Suites are independent by construction (strict input isolation: each is
  // derived from the spec alone), so generation fans out. Only the network
  // calls overlap — validation runs per task, and everything that touches
  // the ledger or git happens in the serial pass below, in topo order.
  type GenOk = { f: FeatureNode; content: string; parts: IRParts | undefined };
  const genResults = await mapLimit(topoOrder(spec.features), concurrency(), async (f): Promise<GenOk | { f: FeatureNode; escalated: string[] }> => {
    let { content, parts } = await llm.generateTests(spec, f);
    // Bounded unit: this ONE feature's suite. Regenerate with the gate's
    // findings as feedback while passes make progress; a broken IR must never
    // freeze, so stall = escalate THIS feature (not the whole job).
    const irOutcome = await converge<string>({
      measure: () => validateTestFile(content),
      signature: ps => ps.join('|'),
      repair: async (ps, pass) => {
        emit('ir-repair', { featureId: f.id, pass, findings: ps.length });
        const r = await llm.generateTests(spec, f, `Deterministic gate findings on the previous attempt:\n- ${ps.join('\n- ')}`);
        content = r.content;
        parts = r.parts;
      },
    });
    if (irOutcome.errors.length) {
      emit('ir-escalated', { featureId: f.id, findings: irOutcome.errors.length });
      return { f, escalated: irOutcome.errors };
    }
    emit('ir-generated', { featureId: f.id });
    return { f, content, parts };
  });
  const generated: GenOk[] = [];
  for (const r of genResults) {
    if ('escalated' in r) irEscalations.push({ featureId: r.f.id, featureName: r.f.name, diagnostics: r.escalated });
    else generated.push(r);
  }

  // ---- Cross-suite consistency gate ---------------------------------------
  // All suites + all stubs typecheck together BEFORE anything freezes. A
  // suite that calls beyond a declared interface fails here — at gate 1 —
  // instead of surfacing as an unhealable integration failure after build.
  for (const { f, content } of generated) {
    writeFiles(job.workspaceDir, [{ path: f.testFile, content }]);
  }
  // Bounded convergence, RHA doctrine at the IR level. The failure this
  // replaces: regenerating a whole suite per pass resamples ~N fresh errors
  // for every N it clears, so the count plateaus and coupled features never
  // converge. Here the unit is the failing CASE — repair only the cases tsc
  // flags, preserve every passing case byte-for-byte, and RATCHET (revert any
  // file a pass made worse). That makes the error count monotonically
  // non-increasing, so progress-stall means genuinely stuck, not oscillating.
  const testFileToEntry = new Map(generated.map(e => [normalizePath(e.f.testFile), e]));
  const fmtDiag = (d: TscDiagnostic) => `${normalizePath(d.file)}:${d.line} TS${d.code}: ${d.message}`;
  const excerptAround = (content: string, line: number, radius = 6) =>
    content.split('\n').slice(Math.max(0, line - 1 - radius), line + radius).join('\n');
  // Per-suite escalation loop: run the bounded gate; if it cannot clear,
  // escalate the WORST surviving suite and re-run on the rest with a fresh
  // budget. Removing one hopeless suite lets the independent others converge.
  // Stub-file dead basins (NO-OP patch or syntax-hard revert) are benched for
  // the rest of this gate so a corrupted widening cannot thrash forever.
  const SYNTAX_CODES = new Set([1002, 1003, 1005, 1109, 1128, 1131, 1155, 1183, 1434]);
  const exhaustedStubs = new Set<string>(); // stub path -> fixStub was a NO-OP or got reverted; stop patching it this gate
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const gateOutcome = await converge<TscDiagnostic>({
    measure: () => runTsc(job.workspaceDir),
    signature: ds => ds.map(d => `${normalizePath(d.file)}:${d.line}:${d.code}`).sort().join('|'),
    metric: ds => ds.length,
    repair: async (ds, pass) => {
      const touchedThisPass = new Set<string>();
      const byFile = new Map<string, TscDiagnostic[]>();
      for (const d of ds) {
        const key = normalizePath(d.file);
        if (!byFile.has(key)) byFile.set(key, []);
        byFile.get(key)!.push(d);
      }
      emit('consistency-gate', { pass: false, findings: ds.length, files: [...byFile.keys()], repairPass: pass });

      // Snapshot each failing test file for the ratchet, then per-case repair.
      const snapshots = new Map<string, { parts: IRParts | undefined; content: string }>();
      const stubSnapshots = new Map<string, string>(); // path -> pre-pass content (T4 ratchet)
      for (const [key, diags] of byFile) {
        const entry = testFileToEntry.get(key);
        if (!entry) continue; // a stub file — handled below
        snapshots.set(key, { parts: entry.parts ? structuredClone(entry.parts) : undefined, content: entry.content });

        if (!entry.parts) {
          // No structured parts (mock fixtures): fall back to whole-suite regen.
          const r = await llm.generateTests(spec, entry.f, diags.map(fmtDiag).join('\n'));
          if (!validateTestFile(r.content).length) {
            entry.content = r.content;
            entry.parts = r.parts;
            writeFiles(job.workspaceDir, [{ path: entry.f.testFile, content: r.content }]);
          }
          continue;
        }

        // Missing-member errors are REPORTED by the suite but OWNED by the
        // contract (the cross-module lie the oracle's route column encodes).
        // Pre-freeze, growth is safe: ADD the member the suite needs. TS2305
        // names its definer module; TS2304 (bare name) belongs to THIS
        // feature's own stubs — the suite calls something nobody exports.
        const missing = diags.filter(d => d.code === 2305 || d.code === 2304);
        for (const d of missing) {
          const targetPath = d.code === 2305 ? routeTarget(d).file : null;
          const stubs = targetPath
            ? spec.features.flatMap(f => f.stubs).filter(s => normalizePath(s.path) === targetPath)
            : entry.f.stubs;
          for (const stub of stubs) {
            const p = normalizePath(stub.path);
            if (exhaustedStubs.has(p) || touchedThisPass.has(p)) continue;
            stubSnapshots.set(p, stub.content); // T4 ratchet
            const changed = await applyFixStub(
              llm,
              emit,
              stub,
              `A dependent TEST suite needs a member this contract does not provide — ADD it (pre-freeze, additive-only):\n`
              + fmtDiag(d)
              + `\n\nUsage context (calling lines only, suite ${entry.f.testFile}):\n`
              + excerptAround(entry.content, d.line),
            );
            touchedThisPass.add(p);
            if (!changed) exhaustedStubs.add(p);
            writeFiles(job.workspaceDir, [stub]);
          }
        }

        // Arity: only "got MORE than declared" is contract-side (TS2554 with
        // M > N). TS2555 ("expected at least N, got M") is a caller defect and
        // stays test-side. Widen ONLY the stub that declares the called symbol,
        // with the calling LINES as context — not the whole suite.
        const arity = diags.filter(d => {
          if (d.code !== 2554) return false;
          const m = /Expected (\d+) arguments?, but got (\d+)/.exec(d.message);
          return !!(m && Number(m[2]) > Number(m[1]));
        });
        if (arity.length) {
          const line = entry.content.split('\n')[arity[0].line - 1] ?? '';
          const ctor = /new\s+([A-Z]\w*)\s*\(/.exec(line)?.[1]; // missing-constructor case
          const sym = ctor ?? /(?:^|[^\w.])(\w+)\s*\(/.exec(line)?.[1];
          const imp = sym && entry.parts?.imports.find(i => i.symbols.includes(sym));
          const target = imp ? stubPathFromImport(imp.from) : null;
          const stubs = target
            ? entry.f.stubs.filter(s => normalizePath(s.path) === target)
            : entry.f.stubs; // unresolved symbol: last-resort fan-out, logged
          if (!target) emit('stub-repair', { pass, files: ['<unresolved arity target>'], findings: arity.length, deterministic: 0 });
          for (const stub of stubs) {
            const p = normalizePath(stub.path);
            if (exhaustedStubs.has(p) || touchedThisPass.has(p)) continue;
            stubSnapshots.set(p, stub.content); // for P2c
            const changed = await applyFixStub(
              llm,
              emit,
              stub,
              `Dependent TESTS call this contract with more arguments than declared — WIDEN (pre-freeze):\n`
              + arity.map(fmtDiag).join('\n')
              + (ctor ? `\nThe error is on \`new ${ctor}(...)\` and the stub declares no constructor — ADD one.` : '')
              + `\n\nCalling lines (suite ${entry.f.testFile}):\n` + excerptAround(entry.content, arity[0].line),
            );
            touchedThisPass.add(p);
            if (!changed) exhaustedStubs.add(p);
            writeFiles(job.workspaceDir, [stub]);
          }
          // do NOT continue past the file's other errors — fall through on testSide
        }

        const contractOwned = new Set([...missing, ...arity].map(fmtDiag));
        const testSide = diags.filter(d => !contractOwned.has(fmtDiag(d)));
        if (!testSide.length) continue; // everything routed to stubs

        // Map each remaining diagnostic line to the case (or import block) that owns it.
        const map = assembleWithMap(entry.f, entry.parts.imports, entry.parts.cases);
        const caseErrors = new Map<number, string[]>();
        const importErrors: string[] = [];
        for (const d of testSide) {
          const cr = map.caseRanges.find(r => d.line >= r.start && d.line <= r.end);
          if (cr) {
            if (!caseErrors.has(cr.index)) caseErrors.set(cr.index, []);
            caseErrors.get(cr.index)!.push(fmtDiag(d));
          } else {
            importErrors.push(fmtDiag(d)); // import block or structural line
          }
        }
        const brokenIdx = [...caseErrors.keys()];
        if (!brokenIdx.length && !importErrors.length) continue;

        const brokenCases = brokenIdx.map(i => ({
          name: entry.parts!.cases[i].name,
          kind: entry.parts!.cases[i].kind,
          body: entry.parts!.cases[i].body,
          errors: caseErrors.get(i)!,
        }));
        // Swarm best-of-N (verify, don't vote): fire RHA_SWARM_WIDTH candidates
        // and keep the first whose reassembly clears the cheap deterministic
        // verifier (validateTestFile). Width 1 = single call, identical to
        // before. Wider helps a weak model; a stronger model needs width ~1.
        const swarmWidth = Math.max(1, Number(process.env.RHA_SWARM_WIDTH || 1));
        const candidates = swarmWidth === 1
          ? [await llm.fixTestCases(spec, entry.f, brokenCases, importErrors, entry.parts.imports)]
          : await mapLimit(Array.from({ length: swarmWidth }, (_, i) => i), concurrency(), () =>
              llm.fixTestCases(spec, entry.f, brokenCases, importErrors, entry.parts!.imports));
        let fix = candidates[0];
        for (const cand of candidates) {
          const trialCases = entry.parts!.cases.slice();
          brokenIdx.forEach((idx, i) => { const nc = cand.cases[i]; if (nc) trialCases[idx] = { name: nc.name, kind: nc.kind, body: nc.body }; });
          const trialImports = (importErrors.length && cand.imports?.length) ? cand.imports : entry.parts!.imports;
          if (!validateTestFile(assembleTestFile(entry.f, trialImports, trialCases)).length) { fix = cand; break; }
        }
        // Splice corrected cases back by position (returned in brokenIdx order).
        brokenIdx.forEach((idx, i) => {
          const nc = fix.cases[i];
          if (nc) entry.parts!.cases[idx] = { name: nc.name, kind: nc.kind, body: nc.body };
        });
        if (importErrors.length && fix.imports?.length) entry.parts!.imports = fix.imports;

        const reassembled = assembleTestFile(entry.f, entry.parts.imports, entry.parts.cases);
        if (validateTestFile(reassembled).length) {
          entry.parts = snapshots.get(key)!.parts; // structural regression → revert parts
          continue;
        }
        entry.content = reassembled;
        writeFiles(job.workspaceDir, [{ path: entry.f.testFile, content: reassembled }]);
      }

      // Stub files implicated here get the same oracle treatment: try the
      // deterministic fix first (zero tokens), then a hint-scoped fixStub (which
      // may now GROW the contract additively — bidirectional repair). Process
      // in dependency order — root stubs first — so an upstream contract that
      // grows is on disk before dependents are re-measured next pass.
      const stubDepth = depthOf(spec.features);
      const ownerDepth = (p: string) => {
        const owner = spec.features.find(f => f.stubs.some(s => normalizePath(s.path) === p));
        return owner ? (stubDepth.get(owner.id) ?? 0) : 0;
      };
      const stubKeys = [...byFile.keys()].filter(k => k.startsWith('src/')).sort((a, b) => ownerDepth(a) - ownerDepth(b));
      for (const key of stubKeys) {
        const diags = byFile.get(key)!;
        const stub = findStubExact(spec.features.flatMap(f => f.stubs), key);
        if (!stub) continue;
        if (!stubSnapshots.has(key)) stubSnapshots.set(key, stub.content);
        let handled = false;
        for (const d of diags) {
          const next = deterministicFix(d, stub.content);
          if (next && next !== stub.content) { stub.content = next; handled = true; }
        }
        if (handled) { writeFiles(job.workspaceDir, [stub]); continue; }
        if (exhaustedStubs.has(key) || touchedThisPass.has(key)) continue;
        const changed = await applyFixStub(llm, emit, stub, diags.map(formatForRepair).join('\n'));
        touchedThisPass.add(key);
        if (!changed) exhaustedStubs.add(key);
        writeFiles(job.workspaceDir, [stub]);
      }

      // Ratchet: re-typecheck; revert any test file whose error count grew.
      const after = runTsc(job.workspaceDir);
      const afterCount = new Map<string, number>();
      for (const d of after) {
        const key = normalizePath(d.file);
        afterCount.set(key, (afterCount.get(key) ?? 0) + 1);
      }
      for (const [key, snap] of snapshots) {
        const grew = (afterCount.get(key) ?? 0) > (byFile.get(key)?.length ?? 0);
        if (!grew) continue;
        const entry = testFileToEntry.get(key)!;
        entry.parts = snap.parts;
        entry.content = snap.content;
        writeFiles(job.workspaceDir, [{ path: entry.f.testFile, content: snap.content }]);
      }
      // Per-stub, syntax-hard ratchet: a repair may grow a contract additively but
      // must NEVER make a stub unparseable or raise its own error count. Revert and
      // bench any stub that did — this is what stops the 569→569 corruption thrash.
      const afterByFile = new Map<string, number>();
      const afterSyntax = new Set<string>();
      for (const d of after) {
        const k = normalizePath(d.file);
        afterByFile.set(k, (afterByFile.get(k) ?? 0) + 1);
        if (SYNTAX_CODES.has(d.code)) afterSyntax.add(k);
      }
      for (const [p, content] of stubSnapshots) {
        const stub = findStubExact(spec.features.flatMap(f => f.stubs), p);
        if (!stub || stub.content === content) continue;
        const grew = (afterByFile.get(p) ?? 0) > (byFile.get(p)?.length ?? 0);
        if (afterSyntax.has(p) || grew) {
          stub.content = content;             // restore last-parseable contract
          writeFiles(job.workspaceDir, [stub]);
          exhaustedStubs.add(p);
        }
      }
      stubSnapshots.clear();
    },
    });
    if (!gateOutcome.errors.length) break; // survivors all typecheck against the stubs

    const byFile = new Map<string, TscDiagnostic[]>();
    for (const d of gateOutcome.errors) {
      const key = normalizePath(d.file);
      if (!byFile.has(key)) byFile.set(key, []);
      byFile.get(key)!.push(d);
    }
    // Dependency-aware escalation: give up on LEAVES first, fight hardest for
    // the ROOT. A root's contract is the shared cause of its dependents'
    // failures (and bidirectional stub-growth may still rescue it), so escalate
    // the DEEPEST failing suite first; tie-break by most residual errors.
    const escDepth = depthOf(spec.features);
    let worst: GenOk | null = null;
    let worstDiags: TscDiagnostic[] = [];
    let worstDepth = -1;
    for (const [key, entry] of testFileToEntry) {
      const arr = byFile.get(key) ?? [];
      if (!arr.length) continue;
      const dep = escDepth.get(entry.f.id) ?? 0;
      if (dep > worstDepth || (dep === worstDepth && arr.length > worstDiags.length)) {
        worst = entry; worstDiags = arr; worstDepth = dep;
      }
    }
    if (!worst) {
      // Residual errors live in STUB files — no suite owns them. DROP the owning
      // feature(s) like an IR escalation; do not sink the healthy features.
      const owners = new Set<string>();
      for (const d of gateOutcome.errors) {
        const p = normalizePath(d.file);
        const owner = spec.features.find(f => f.stubs.some(s => normalizePath(s.path) === p));
        if (owner) owners.add(owner.id);
      }
      if (!owners.size) {
        throw new Error(`cross-suite gate: residual errors in no known file:\n- ${gateOutcome.errors.map(fmtDiag).join('\n- ')}`);
      }
      let dropped = 0;
      for (const fid of owners) {
        const gi = generated.findIndex(g => g.f.id === fid);
        if (gi < 0) continue;
        const g = generated[gi];
        const fdiags = gateOutcome.errors.filter(d =>
          spec.features.find(f => f.stubs.some(s => normalizePath(s.path) === normalizePath(d.file)))?.id === fid);
        irEscalations.push({ featureId: g.f.id, featureName: g.f.name, diagnostics: fdiags.map(fmtDiag) });
        emit('ir-escalated', { featureId: g.f.id, findings: fdiags.length });
        const escNode = substrate.recordNode({
          type: 'decision',
          featureId: g.f.id,
          status: 'fail',
          summary: `IR escalated: ${g.f.id} suite could not typecheck against the stubs (${fdiags.length} findings) — excluded from freeze, run continues`,
        });
        substrate.commit(escNode, `ir(${g.f.id}): escalated — suite not frozen`);
        try { fs.rmSync(path.join(job.workspaceDir, g.f.testFile), { force: true }); } catch { /* ignore */ }
        // Drop the residual stub files too — otherwise the next measure still
        // sees stub-level errors, re-enters !worst, and finds no suite left to
        // drop (infinite continue / hard throw). Dependents that imported them
        // surface as suite-side missing-module errors and escalate normally.
        for (const d of fdiags) {
          const p = normalizePath(d.file);
          if (!p.startsWith('src/')) continue;
          try { fs.rmSync(path.join(job.workspaceDir, p), { force: true }); } catch { /* ignore */ }
        }
        testFileToEntry.delete(normalizePath(g.f.testFile));
        generated.splice(gi, 1);
        dropped++;
      }
      if (!dropped) {
        throw new Error(
          `cross-suite gate: residual stub errors for already-escalated features:\n- ${gateOutcome.errors.map(fmtDiag).join('\n- ')}`,
        );
      }
      if (!generated.length) throw new Error('every feature escalated — no suite could be frozen against the stubs');
      continue; // re-run the gate without the dropped feature(s)
    }

    // ENTROPY RESET at the IR gate (same anti-anchoring as RHA build-repair).
    // The per-case repair kept editing the SAME broken suite — correlated draws
    // that plateau (the 30,30,30 grind). Before escalating, take FRESH whole-
    // suite draws from the frozen contract ALONE (spec + stubs, no broken cases
    // in context) — a swarm — and keep the one the verifier says conforms best.
    // Grinding one basin ⇒ branch. Only escalate if fresh draws can't beat it.
    {
      const wkey = normalizePath(worst.f.testFile);
      const width = Math.max(1, Number(process.env.RHA_SWARM_WIDTH || 3));
      const suiteFindings = () => runTsc(job.workspaceDir).filter(x => normalizePath(x.file) === wkey).length;
      const baseline = worstDiags.length;
      const snapContent = worst.content;
      const snapParts = worst.parts ? structuredClone(worst.parts) : undefined;
      emit('ir-fresh-take', { featureId: worst.f.id, width, baseline });
      // Temperature ladder: decorrelate the fresh draws so they don't all
      // sample the wrong basin the anchored suite was stuck in.
      const IR_TEMPS = [0.5, 0.8, 1.0];
      const draws = await mapLimit(Array.from({ length: width }, (_, i) => i), concurrency(), (i: number) =>
        llm.generateTests(spec, worst!.f, undefined, { temperature: IR_TEMPS[i % IR_TEMPS.length] }));
      let bestContent: string | null = null;
      let bestParts: IRParts | undefined;
      let bestFindings = baseline;
      for (const r of draws) {
        if (validateTestFile(r.content).length) continue; // structurally invalid → skip
        writeFiles(job.workspaceDir, [{ path: worst.f.testFile, content: r.content }]);
        const fc = suiteFindings();
        if (fc < bestFindings) { bestFindings = fc; bestContent = r.content; bestParts = r.parts; }
        if (fc === 0) break;
      }
      if (bestContent && bestFindings < baseline) {
        worst.content = bestContent;
        worst.parts = bestParts;
        writeFiles(job.workspaceDir, [{ path: worst.f.testFile, content: bestContent }]);
        emit('ir-fresh-take-kept', { featureId: worst.f.id, baseline, now: bestFindings });
        continue; // re-run the gate with the fresher suite instead of escalating
      }
      worst.content = snapContent; // fresh draws did not beat the anchored suite — restore and escalate
      worst.parts = snapParts;
      writeFiles(job.workspaceDir, [{ path: worst.f.testFile, content: snapContent }]);
    }

    irEscalations.push({ featureId: worst.f.id, featureName: worst.f.name, diagnostics: worstDiags.map(fmtDiag) });
    emit('ir-escalated', { featureId: worst.f.id, findings: worstDiags.length });
    const escNode = substrate.recordNode({
      type: 'decision',
      featureId: worst.f.id,
      status: 'fail',
      summary: `IR escalated: ${worst.f.id} suite could not typecheck against the stubs (${worstDiags.length} findings) — excluded from freeze, run continues`,
    });
    substrate.commit(escNode, `ir(${worst.f.id}): escalated — suite not frozen`);
    try { fs.rmSync(path.join(job.workspaceDir, worst.f.testFile), { force: true }); } catch { /* ignore */ }
    testFileToEntry.delete(normalizePath(worst.f.testFile));
    const gi = generated.indexOf(worst);
    if (gi >= 0) generated.splice(gi, 1);
    if (generated.length === 0) {
      throw new Error('every feature\'s IR escalated — no suite could be frozen against the stubs');
    }
  }
  const gateNode = substrate.recordNode({
    type: 'decision',
    status: 'pass',
    summary: 'cross-suite consistency gate: all suites typecheck against the interface stubs',
  });
  substrate.commit(gateNode, 'ir: cross-suite consistency gate passed');
  emit('consistency-gate', { pass: true });
  fs.writeFileSync(
    path.join(job.workspaceDir, '.supergit', 'spec.json'),
    JSON.stringify(spec, null, 2),
  );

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

  // The manifest carries only the SURVIVING features — the ones with a frozen,
  // stub-conformant suite. Escalated features are excluded from freeze/build.
  const survivors = generated.map(e => e.f);
  const manifest: IRManifest = {
    version: 1,
    title: spec.title,
    prompt: spec.prompt,
    features: survivors,
    cases,
    freezeHashes,
    frozenAt: null,
  };
  job.manifest = manifest;
  job.irEscalations = irEscalations;
  fs.writeFileSync(
    path.join(job.workspaceDir, '.supergit', 'ir-manifest.json'),
    JSON.stringify(manifest, null, 2),
  );
  const irDone = substrate.recordNode({
    type: 'decision',
    status: irEscalations.length ? 'fail' : 'info',
    summary: `IR artifact complete: ${cases.length} cases across ${survivors.length} features`
      + (irEscalations.length ? ` — ${irEscalations.length} feature(s) escalated and excluded` : '')
      + ` — awaiting approval`,
  });
  substrate.commit(irDone, 'ir: manifest complete, awaiting approval');
  if (irEscalations.length) emit('ir-escalations', { count: irEscalations.length, features: irEscalations.map(e => e.featureId) });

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
  // Only build features that have a frozen suite in the manifest — IR-escalated
  // features are excluded. Depth/topo are computed over the FULL spec graph so
  // ordering stays correct even when an escalated feature sits in the DAG.
  const built = new Set(manifest.features.map(f => f.id));
  const depth = depthOf(spec.features);
  const levels: FeatureNode[][] = [];
  for (const f of topoOrder(spec.features)) {
    if (!built.has(f.id)) continue;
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
