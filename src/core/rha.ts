/**
 * Recursive Healing Algorithm (L2).
 *
 * On failure: locate the failing subsystem (bind findings to feature nodes
 * through the ownership index), pick the smallest meaningful repair target
 * (the upstream-most failing node in the dependency tree), apply a bounded
 * fix (write boundary = the node's owned files, enforced deterministically),
 * rerun the affected check, then rerun the parent checks the change could
 * have touched (the node's dependents, read from the supergit forward
 * pointers). A failure surfaced at the parent level becomes its own error
 * node and triggers its own bounded repair — the recursion is bidirectional
 * and moves through the software like a diagnostic tree.
 *
 * The oracle is two-layered:
 *   - the standing taxonomy of mechanical bug classes (deterministic
 *     detectors, run globally each sweep — localization AND generalization)
 *   - the frozen IR (idiosyncratic behavior failures)
 *
 * The artifact is never wholly regenerated: there is no code path here that
 * can write outside one node's ownership set.
 */
import fs from 'node:fs';
import path from 'node:path';
import type {
  Finding,
  IRManifest,
  FeatureSpec,
  JobReport,
  LlmClient,
  RepairEpisode,
} from './types';
import { Substrate } from './substrate';
import { runVitest } from './sandbox';
import { sweepTaxonomy } from './taxonomy';
import { boundaryViolations, dependentsOf, depthOf, readFiles, verifyFreeze, writeFiles } from './pipeline';
import type { Emit } from './pipeline';

const MAX_EPISODES = 12;
const MAX_ATTEMPTS_PER_NODE = 2;

/** Yield to the event loop so queued SSE writes flush between blocking runs. */
const tick = () => new Promise<void>(r => setImmediate(r));

/** Mechanical classes outrank the generic test-failure when choosing focus. */
const CLASS_PRIORITY: Finding['bugClass'][] = [
  'syntax',
  'unresolved-import',
  'undefined-symbol',
  'unwired-export',
  'test-orphan',
  'type-mismatch',
  'env-var-unset',
  'todo-stub',
  'test-failure',
];

export interface Sweep {
  findings: Finding[];
  byFeature: Map<string, Finding[]>;
  totalPassed: number;
  totalFailed: number;
  failureOutput: string;
}

/** One full verification pass: taxonomy detectors + the entire frozen IR. */
export function fullSweep(dir: string, manifest: IRManifest): Sweep {
  const findings: Finding[] = [...sweepTaxonomy(dir, manifest)];
  const run = runVitest(dir);
  const testFileOwner = new Map(manifest.features.map(f => [normalize(f.testFile), f.id]));
  for (const fail of run.failures) {
    findings.push({
      bugClass: 'test-failure',
      file: normalize(fail.file),
      line: null,
      message: fail.message,
      featureId: testFileOwner.get(normalize(fail.file)) ?? null,
      testName: fail.name,
    });
  }
  const byFeature = new Map<string, Finding[]>();
  for (const f of findings) {
    const key = f.featureId ?? '(unbound)';
    if (!byFeature.has(key)) byFeature.set(key, []);
    byFeature.get(key)!.push(f);
  }
  const failureOutput = findings
    .map(f => `[${f.bugClass}] ${f.file}${f.line ? ':' + f.line : ''}${f.testName ? ' (' + f.testName + ')' : ''} ${f.message}`)
    .join('\n');
  return { findings, byFeature, totalPassed: run.passed, totalFailed: run.failed, failureOutput };
}

function normalize(p: string): string {
  return p.replace(/\\/g, '/').replace(/^\.\//, '');
}

function dominantClass(findings: Finding[]): Finding['bugClass'] {
  for (const c of CLASS_PRIORITY) if (findings.some(f => f.bugClass === c)) return c;
  return 'test-failure';
}

export async function applyRha(
  dir: string,
  spec: FeatureSpec,
  manifest: IRManifest,
  substrate: Substrate,
  llm: LlmClient,
  emit: Emit,
): Promise<JobReport> {
  const episodes: RepairEpisode[] = [];
  const filesTouched = new Set<string>();
  const depth = depthOf(spec.features);
  const attemptsByFeature = new Map<string, number>();

  for (let episode = 1; episode <= MAX_EPISODES; episode++) {
    await tick();
    verifyFreeze(dir, manifest);
    const sweep = fullSweep(dir, manifest);
    emit('rha-sweep', {
      episode,
      findings: sweep.findings.length,
      failed: sweep.totalFailed,
      passed: sweep.totalPassed,
      classes: [...new Set(sweep.findings.map(f => f.bugClass))],
    });
    if (sweep.findings.length === 0) break;

    // Smallest meaningful repair target: the upstream-most failing node —
    // healing it may clear findings inherited by everything downstream.
    const failingIds = [...sweep.byFeature.keys()].filter(k => k !== '(unbound)');
    if (failingIds.length === 0) {
      // Findings exist but bind to no node (should not happen with a valid
      // ownership index). Record and stop rather than thrash.
      substrate.recordNode({
        type: 'error',
        bugClass: 'test-failure',
        status: 'open',
        summary: `unbound findings: ${sweep.findings.length} — manual review required`,
      });
      break;
    }
    failingIds.sort((a, b) => (depth.get(a) ?? 0) - (depth.get(b) ?? 0));
    const targetId = failingIds[0];
    const feature = spec.features.find(f => f.id === targetId)!;
    const findings = sweep.byFeature.get(targetId)!;
    const bugClass = dominantClass(findings);
    const attempt = (attemptsByFeature.get(targetId) ?? 0) + 1;
    attemptsByFeature.set(targetId, attempt);

    if (attempt > MAX_ATTEMPTS_PER_NODE) {
      // Bounded repair could not converge on this node. Record the
      // escalation decision and stop — never fall back to regeneration.
      const esc = substrate.recordNode({
        type: 'decision',
        featureId: targetId,
        status: 'fail',
        summary: `escalation: ${targetId} not healed after ${MAX_ATTEMPTS_PER_NODE} bounded attempts — surfacing to user`,
      });
      substrate.commit(esc, `rha(${targetId}): escalate after ${MAX_ATTEMPTS_PER_NODE} attempts`);
      episodes.push({
        episode, featureId: targetId, bugClass, attempt,
        outcome: 'failed', parentRecheck: 'n/a',
        summary: 'did not converge within the bounded-attempt budget',
      });
      break;
    }

    // --- error node: localized via ownership, generalized via same-class
    // --- instances elsewhere in the tree
    const causeNode = substrate.latest('repair', targetId) ?? substrate.latest('result', targetId) ?? substrate.latest('code', targetId);
    const errorNode = substrate.recordNode({
      type: 'error',
      featureId: targetId,
      parentId: substrate.latest('code', targetId)?.id ?? null,
      causeId: causeNode?.id ?? null,
      bugClass,
      status: 'open',
      summary: `${findings.length} finding(s), dominant class ${bugClass}: ${findings[0].message.slice(0, 140)}`,
    });
    const parallelInstances = sweep.findings.filter(
      f => f.bugClass === bugClass && f.featureId !== targetId,
    );
    emit('rha-episode', {
      episode, featureId: targetId, bugClass, attempt,
      findings: findings.length, parallel: parallelInstances.length,
    });

    // --- bounded repair
    let repaired = await llm.repair({
      spec,
      feature,
      findings,
      parallelInstances,
      frozenTest: fs.readFileSync(path.join(dir, feature.testFile), 'utf8'),
      ownedFiles: readFiles(dir, feature.files),
      dependencyContext: readFiles(dir, feature.deps.flatMap(d => spec.features.find(x => x.id === d)!.files)),
      failureOutput: sweep.failureOutput,
      attempt,
      lineage: substrate.lineage(errorNode),
    });
    let violations = boundaryViolations(repaired, feature);
    if (violations.length) {
      substrate.recordNode({
        type: 'decision',
        featureId: targetId,
        causeId: errorNode,
        status: 'fail',
        summary: `repair rejected — write-boundary violation: ${violations[0]}`,
      });
      episodes.push({
        episode, featureId: targetId, bugClass, attempt,
        outcome: 'failed', parentRecheck: 'n/a',
        summary: `repair rejected (boundary): ${violations.join('; ')}`,
      });
      continue; // next episode re-sweeps; attempt counter already advanced
    }
    writeFiles(dir, repaired);
    for (const f of repaired) filesTouched.add(normalize(f.path));
    const repairNode = substrate.recordNode({
      type: 'repair',
      featureId: targetId,
      parentId: errorNode,
      causeId: errorNode,
      bugClass,
      artifactPath: repaired.map(f => f.path).join(';'),
      status: 'info',
      summary: `bounded repair attempt ${attempt} on ${targetId} (${repaired.length} file(s))`,
    });
    substrate.commit(repairNode, `rha(${targetId}): bounded repair for ${bugClass} (attempt ${attempt})`);

    // --- local re-verification: the affected check only
    const local = runVitest(dir, [feature.testFile]);
    const localTaxonomy = sweepTaxonomy(dir, manifest).filter(f => f.featureId === targetId);
    const localOk = local.failed === 0 && local.passed > 0 && localTaxonomy.length === 0;
    substrate.recordNode({
      type: 'result',
      featureId: targetId,
      parentId: repairNode,
      causeId: repairNode,
      status: localOk ? 'pass' : 'fail',
      summary: `local recheck: tests ${local.passed}/${local.passed + local.failed}, detectors ${localTaxonomy.length} finding(s)`,
    });

    if (!localOk) {
      emit('rha-repair', { episode, featureId: targetId, outcome: 'still-failing', attempt });
      episodes.push({
        episode, featureId: targetId, bugClass, attempt,
        outcome: 'failed', parentRecheck: 'n/a',
        summary: `local recheck still failing (${local.failed} test failures, ${localTaxonomy.length} detector findings)`,
      });
      continue;
    }

    // --- parent re-verification: rerun every dependent's suite. A failure
    // --- here surfaces as its own error node in the next sweep — that IS the
    // --- parent-failure-triggered recursion.
    const dependents = dependentsOf(targetId, spec.features);
    let parentRecheck: RepairEpisode['parentRecheck'] = 'n/a';
    if (dependents.length) {
      const parentRun = runVitest(dir, dependents.map(d => d.testFile));
      parentRecheck = parentRun.failed === 0 ? 'pass' : 'fail';
      substrate.recordNode({
        type: 'result',
        featureId: targetId,
        causeId: repairNode,
        status: parentRecheck,
        summary: `parent recheck (${dependents.map(d => d.id).join(', ')}): ${parentRun.passed} passed, ${parentRun.failed} failed`,
      });
      for (const d of dependents) {
        substrate.recordEdge(repairNode, substrate.latest('code', d.id)?.id ?? d.id,
          `repair of ${targetId} is in the blast radius of ${d.id}`);
      }
    }

    attemptsByFeature.set(targetId, 0); // healed — reset the budget
    emit('rha-repair', { episode, featureId: targetId, outcome: 'healed', attempt, parentRecheck });
    episodes.push({
      episode, featureId: targetId, bugClass, attempt,
      outcome: 'healed', parentRecheck,
      summary: `healed ${bugClass} on ${targetId}; parent recheck ${parentRecheck}`,
    });
  }

  // --- final proof: the whole frozen corpus
  const finalRun = runVitest(dir);
  const done = substrate.recordNode({
    type: 'result',
    status: finalRun.failed === 0 && finalRun.passed > 0 ? 'pass' : 'fail',
    summary: `RHA complete: ${finalRun.passed} passed, ${finalRun.failed} failed across the frozen corpus`,
  });
  substrate.commit(done, `rha: complete (${finalRun.passed} passed, ${finalRun.failed} failed)`);

  return {
    totalTests: finalRun.passed + finalRun.failed,
    passed: finalRun.passed,
    failed: finalRun.failed,
    episodes,
    filesTouchedByRha: [...filesTouched],
    wholeArtifactRegenerated: false,
    ledgerRows: substrate.allRows().length,
    commits: substrate.commitCount,
  };
}
