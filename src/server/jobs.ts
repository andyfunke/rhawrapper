/**
 * Job manager: one JobState per pipeline run, with the two human approval
 * gates in between the automated phases. Everything else is automatic.
 */
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { DebugSink, JobEvent, JobState, LlmClient, UsageSink } from '../core/types';
import { Substrate } from '../core/substrate';
import { runBuild, runEncodingAndIR } from '../core/pipeline';
import { applyRha } from '../core/rha';
import { MockLlm } from '../mock/mockLlm';
import type { Telemetry } from './telemetry';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

interface JobRecord {
  state: JobState;
  substrate: Substrate | null;
  listeners: Set<(ev: JobEvent) => void>;
  seq: number;
}

async function makeLlm(onUsage: UsageSink, onDebug?: DebugSink): Promise<LlmClient> {
  if (process.env.MOCK_LLM === '1') return new MockLlm(onUsage, onDebug);
  if (process.env.LOCAL_LLM === '1') {
    const { LocalLlmClient } = await import('../core/localLlm');
    return new LocalLlmClient(onUsage, onDebug);
  }
  const { ClaudeClient } = await import('../core/llm');
  return new ClaudeClient(onUsage, onDebug);
}

/** Phases where an LLM call may be in flight — not survivable across restarts. */
const ACTIVE_PHASES = new Set(['created', 'encoding', 'generating-ir', 'building', 'healing']);

export class JobManager {
  private jobs = new Map<string, JobRecord>();

  constructor(private telemetry?: Telemetry) {
    this.restore();
  }

  /**
   * Reload persisted jobs from workspaces/<id>/.supergit/job.json. Jobs that
   * were mid-phase when the server stopped are marked failed (their LLM call
   * died with the process); jobs at a gate or terminal state restore fully —
   * the substrate reopens from the on-disk ledger, so approvals still work.
   */
  private restore(): void {
    const root = path.join(ROOT, 'workspaces');
    if (!fs.existsSync(root)) return;
    for (const id of fs.readdirSync(root)) {
      const jobFile = path.join(root, id, '.supergit', 'job.json');
      if (!fs.existsSync(jobFile)) continue;
      try {
        const state = JSON.parse(fs.readFileSync(jobFile, 'utf8')) as JobState;
        state.workspaceDir = path.join(root, id); // tolerate a moved checkout
        state.llmUsage ??= []; // jobs persisted before metering existed
        if (ACTIVE_PHASES.has(state.phase)) {
          state.phase = 'failed';
          state.error = 'server restarted mid-phase; workspace and ledger preserved on disk';
        }
        let substrate: Substrate | null = null;
        try {
          substrate = Substrate.open(state.workspaceDir);
        } catch {
          /* no ledger yet */
        }
        const seq = state.events.length ? state.events[state.events.length - 1].seq : 0;
        this.jobs.set(state.id, { state, substrate, listeners: new Set(), seq });
      } catch {
        /* unreadable job.json — leave the workspace alone, skip */
      }
    }
  }

  private persist(rec: JobRecord): void {
    try {
      const dir = path.join(rec.state.workspaceDir, '.supergit');
      if (!fs.existsSync(dir)) return; // workspace not scaffolded yet
      fs.writeFileSync(path.join(dir, 'job.json'), JSON.stringify(rec.state, null, 2));
    } catch {
      /* persistence is best-effort; the run itself must not die on it */
    }
  }

  list(): JobState[] {
    return [...this.jobs.values()]
      .map(r => r.state)
      .sort((a, b) => {
        const ai = a.sortIndex ?? Number.MAX_SAFE_INTEGER;
        const bi = b.sortIndex ?? Number.MAX_SAFE_INTEGER;
        if (ai !== bi) return ai - bi;
        return b.createdAt.localeCompare(a.createdAt); // newest first among unsorted
      });
  }

  /** Delete one job and its workspace. Refused while an LLM call may be in flight. */
  delete(id: string): { ok: boolean; error?: string } {
    const rec = this.jobs.get(id);
    if (!rec) return { ok: false, error: 'job not found' };
    if (ACTIVE_PHASES.has(rec.state.phase)) {
      return { ok: false, error: `job is ${rec.state.phase} — wait for it to finish or fail` };
    }
    try {
      fs.rmSync(rec.state.workspaceDir, { recursive: true, force: true });
    } catch {
      /* workspace removal is best-effort; the record still goes */
    }
    this.jobs.delete(id);
    return { ok: true };
  }

  /** Clear all non-active jobs. Returns how many were deleted. */
  clearAll(): number {
    let n = 0;
    for (const id of [...this.jobs.keys()]) {
      if (this.delete(id).ok) n++;
    }
    return n;
  }

  rename(id: string, title: string): { ok: boolean; error?: string } {
    const rec = this.jobs.get(id);
    if (!rec) return { ok: false, error: 'job not found' };
    rec.state.title = title.trim().slice(0, 120);
    this.persist(rec);
    return { ok: true };
  }

  /** Persist a full manual ordering (drag-and-drop). Unknown ids are ignored. */
  reorder(ids: string[]): void {
    ids.forEach((id, i) => {
      const rec = this.jobs.get(id);
      if (!rec) return;
      rec.state.sortIndex = i;
      this.persist(rec);
    });
  }

  get(id: string): JobState | undefined {
    return this.jobs.get(id)?.state;
  }

  ledgerCsv(id: string): string | null {
    const rec = this.jobs.get(id);
    if (!rec?.substrate) return null;
    const rows = rec.substrate.allRows();
    const header = 'step,id,type,feature_id,parent_id,cause_id,edge_from,edge_to,artifact_path,bug_class,status,summary,ts';
    return [
      header,
      ...rows.map(r =>
        [r.step, r.id, r.type, r.featureId, r.parentId, r.causeId, r.edgeFrom, r.edgeTo, r.artifactPath, r.bugClass, r.status, JSON.stringify(r.summary), r.ts]
          .map(v => (v === null || v === undefined ? '' : String(v)))
          .join(','),
      ),
    ].join('\n');
  }

  subscribe(id: string, listener: (ev: JobEvent) => void): () => void {
    const rec = this.jobs.get(id);
    if (!rec) return () => {};
    rec.listeners.add(listener);
    return () => rec.listeners.delete(listener);
  }

  create(prompt: string, autopilot = false): JobState {
    const id = randomUUID().slice(0, 8);
    const state: JobState = {
      id,
      title: '',
      prompt,
      autopilot,
      phase: 'created',
      createdAt: new Date().toISOString(),
      workspaceDir: path.join(ROOT, 'workspaces', id),
      spec: null,
      manifest: null,
      buildResults: [],
      report: null,
      promptAssessment: null,
      irEscalations: [],
      gateRounds: 0,
      error: null,
      events: [],
      llmUsage: [],
    };
    const rec: JobRecord = { state, substrate: null, listeners: new Set(), seq: 0 };
    this.jobs.set(id, rec);
    this.telemetry?.recordRunStart();
    void this.runIrPhase(rec);
    return state;
  }

  private emitFor(rec: JobRecord) {
    return (kind: string, data: Record<string, unknown> = {}) => {
      const ev: JobEvent = { seq: ++rec.seq, ts: new Date().toISOString(), kind, data };
      rec.state.events.push(ev);
      for (const l of rec.listeners) l(ev);
      this.persist(rec);
    };
  }

  private usageSinkFor(rec: JobRecord): UsageSink {
    const emit = this.emitFor(rec);
    return record => {
      rec.state.llmUsage.push(record);
      emit('llm-usage', {
        op: record.op,
        featureId: record.featureId,
        inputTokens: record.inputTokens,
        outputTokens: record.outputTokens,
      });
    };
  }

  /**
   * Dense machine-readable LLM I/O trace → `<workspace>/.rha-debug.jsonl`
   * (one JSON object per call: exact prompts + raw response + metadata).
   * Best-effort — a debug-write failure must never break a run.
   */
  private debugSinkFor(rec: JobRecord): DebugSink {
    const file = path.join(rec.state.workspaceDir, '.rha-debug.jsonl');
    return entry => {
      try {
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.appendFileSync(file, JSON.stringify(entry) + '\n');
      } catch { /* debug log is best-effort */ }
    };
  }

  private async runIrPhase(rec: JobRecord, opts: { skipGate?: boolean; overrideBy?: 'human' | 'autopilot' } = {}): Promise<void> {
    const emit = this.emitFor(rec);
    try {
      const llm = await makeLlm(this.usageSinkFor(rec), this.debugSinkFor(rec));
      const { substrate } = await runEncodingAndIR(rec.state, llm, emit, opts);
      rec.substrate = substrate;
      if (rec.state.autopilot) this.autopilotAdvance(rec);
    } catch (e) {
      this.fail(rec, e);
    }
  }

  /**
   * Unsupervised E2E: convert each human hard-stop into a RECORDED autopilot
   * decision and keep going. The gates are not deleted — every bypass is a
   * ledger decision node, and escalations ride to the final report for
   * post-hoc human authentication. Supervised remains the default.
   */
  private autopilotAdvance(rec: JobRecord): void {
    const emit = this.emitFor(rec);
    const { state } = rec;
    if (state.phase === 'insufficient-input') {
      emit('autopilot', { gate: 'input', action: 'override' });
      state.error = null;
      state.promptAssessment = null;
      state.phase = 'created';
      // Pipeline records the override node on the reopened substrate (overrideBy).
      void this.runIrPhase(rec, { skipGate: true, overrideBy: 'autopilot' });
      return;
    }
    if (state.phase === 'awaiting-ir-approval') {
      emit('autopilot', { gate: 'ir', action: 'approve' });
      if (rec.substrate) {
        const n = rec.substrate.recordNode({
          type: 'decision', status: 'info',
          summary: `autopilot: IR contract auto-approved — unsupervised E2E (${rec.state.irEscalations.length} escalated feature(s) ride to the final report)`,
        });
        rec.substrate.commit(n, 'autopilot: IR auto-approved');
      }
      void this.runBuildPhase(rec);
    }
  }

  /**
   * Human operator levers on a blocked input gate:
   *  - reassess: re-run the gate (the judge resamples; borderline features
   *    may clear). This is "pushback" — the operator disagrees, look again.
   *  - override: skip the gate and proceed to build on manual authentication,
   *    recorded in the ledger. The economical final say, since the whole
   *    artifact is authenticated downstream anyway.
   */
  reassess(id: string): { ok: boolean; error?: string } {
    return this.rerunGate(id, { skipGate: false });
  }

  overrideGate(id: string): { ok: boolean; error?: string } {
    return this.rerunGate(id, { skipGate: true, overrideBy: 'human' });
  }

  private rerunGate(id: string, opts: { skipGate?: boolean; overrideBy?: 'human' | 'autopilot' }): { ok: boolean; error?: string } {
    const rec = this.jobs.get(id);
    if (!rec) return { ok: false, error: 'job not found' };
    if (rec.state.phase !== 'insufficient-input') {
      return { ok: false, error: `can only act on an insufficient-input job (is ${rec.state.phase})` };
    }
    if (!opts.skipGate) {
      const cap = Number(process.env.RHA_GATE_ROUNDS || 3);
      const next = (rec.state.gateRounds ?? 0) + 1;
      if (next > cap) {
        return {
          ok: false,
          error: 'input gate round cap reached — override, or revise the prompt text (a revised prompt resets the loop)',
        };
      }
      rec.state.gateRounds = next;
    }
    rec.state.error = null;
    rec.state.phase = 'created';
    void this.runIrPhase(rec, { ...opts, overrideBy: 'human' });
    return { ok: true };
  }

  approve(id: string, gate: 'ir' | 'build'): { ok: boolean; error?: string } {
    const rec = this.jobs.get(id);
    if (!rec) return { ok: false, error: 'job not found' };
    const { state } = rec;
    if (gate === 'ir') {
      if (state.phase !== 'awaiting-ir-approval') {
        return { ok: false, error: `cannot approve IR in phase ${state.phase}` };
      }
      void this.runBuildPhase(rec);
      return { ok: true };
    }
    if (state.phase !== 'awaiting-build-approval') {
      return { ok: false, error: `cannot approve build in phase ${state.phase}` };
    }
    void this.runRhaPhase(rec);
    return { ok: true };
  }

  private async runBuildPhase(rec: JobRecord): Promise<void> {
    const emit = this.emitFor(rec);
    try {
      const llm = await makeLlm(this.usageSinkFor(rec), this.debugSinkFor(rec));
      await runBuild(rec.state, rec.substrate!, llm, emit);
      if (rec.state.autopilot && rec.state.phase === 'awaiting-build-approval') {
        emit('autopilot', { gate: 'build', action: 'approve' });
        if (rec.substrate) {
          const failing = rec.state.buildResults.filter(r => r.failed > 0).length;
          const n = rec.substrate.recordNode({
            type: 'decision', status: 'info',
            summary: `autopilot: build auto-approved — unsupervised E2E (${failing} failing node(s) handed to RHA)`,
          });
          rec.substrate.commit(n, 'autopilot: build auto-approved');
        }
        void this.runRhaPhase(rec);
      }
    } catch (e) {
      this.fail(rec, e);
    }
  }

  private async runRhaPhase(rec: JobRecord): Promise<void> {
    const emit = this.emitFor(rec);
    try {
      const llm = await makeLlm(this.usageSinkFor(rec), this.debugSinkFor(rec));
      rec.state.phase = 'healing';
      emit('phase', { phase: 'healing' });
      const report = await applyRha(
        rec.state.workspaceDir,
        rec.state.spec!,
        rec.state.manifest!,
        rec.substrate!,
        llm,
        emit,
      );
      rec.state.report = report;
      rec.state.phase = report.failed === 0 ? 'complete' : 'failed';
      if (report.failed > 0) {
        rec.state.error = `RHA left ${report.failed} failing test(s) — escalated for review`;
      }
      this.telemetry?.recordRunEnd(report.failed === 0);
      emit('phase', { phase: rec.state.phase });
      emit('complete', { report: report as unknown as Record<string, unknown> });
    } catch (e) {
      this.fail(rec, e);
    }
  }

  private fail(rec: JobRecord, e: unknown): void {
    rec.state.phase = 'failed';
    rec.state.error = e instanceof Error ? e.message : String(e);
    this.telemetry?.recordRunEnd(false);
    this.emitFor(rec)('phase', { phase: 'failed', error: rec.state.error });
  }
}
