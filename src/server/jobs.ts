/**
 * Job manager: one JobState per pipeline run, with the two human approval
 * gates in between the automated phases. Everything else is automatic.
 */
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { JobEvent, JobState, LlmClient, UsageSink } from '../core/types';
import { Substrate } from '../core/substrate';
import { runBuild, runEncodingAndIR } from '../core/pipeline';
import { applyRha } from '../core/rha';
import { MockLlm } from '../mock/mockLlm';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

interface JobRecord {
  state: JobState;
  substrate: Substrate | null;
  listeners: Set<(ev: JobEvent) => void>;
  seq: number;
}

async function makeLlm(onUsage: UsageSink): Promise<LlmClient> {
  if (process.env.MOCK_LLM === '1') return new MockLlm(onUsage);
  const { ClaudeClient } = await import('../core/llm');
  return new ClaudeClient(onUsage);
}

/** Phases where an LLM call may be in flight — not survivable across restarts. */
const ACTIVE_PHASES = new Set(['created', 'encoding', 'generating-ir', 'building', 'healing']);

export class JobManager {
  private jobs = new Map<string, JobRecord>();

  constructor() {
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
    return [...this.jobs.values()].map(r => r.state);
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

  create(prompt: string): JobState {
    const id = randomUUID().slice(0, 8);
    const state: JobState = {
      id,
      title: '',
      prompt,
      phase: 'created',
      createdAt: new Date().toISOString(),
      workspaceDir: path.join(ROOT, 'workspaces', id),
      spec: null,
      manifest: null,
      buildResults: [],
      report: null,
      error: null,
      events: [],
      llmUsage: [],
    };
    const rec: JobRecord = { state, substrate: null, listeners: new Set(), seq: 0 };
    this.jobs.set(id, rec);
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

  private async runIrPhase(rec: JobRecord): Promise<void> {
    const emit = this.emitFor(rec);
    try {
      const llm = await makeLlm(this.usageSinkFor(rec));
      const { substrate } = await runEncodingAndIR(rec.state, llm, emit);
      rec.substrate = substrate;
    } catch (e) {
      this.fail(rec, e);
    }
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
      const llm = await makeLlm(this.usageSinkFor(rec));
      await runBuild(rec.state, rec.substrate!, llm, emit);
    } catch (e) {
      this.fail(rec, e);
    }
  }

  private async runRhaPhase(rec: JobRecord): Promise<void> {
    const emit = this.emitFor(rec);
    try {
      const llm = await makeLlm(this.usageSinkFor(rec));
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
      emit('phase', { phase: rec.state.phase });
      emit('complete', { report: report as unknown as Record<string, unknown> });
    } catch (e) {
      this.fail(rec, e);
    }
  }

  private fail(rec: JobRecord, e: unknown): void {
    rec.state.phase = 'failed';
    rec.state.error = e instanceof Error ? e.message : String(e);
    this.emitFor(rec)('phase', { phase: 'failed', error: rec.state.error });
  }
}
