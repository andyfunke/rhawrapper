import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

// --- API types (mirrors src/core/types.ts, trimmed to what the UI renders) --

interface FeatureNode {
  id: string;
  name: string;
  description: string;
  deps: string[];
  files: string[];
  testFile: string;
  edgeCases: string[];
  exports: { file: string; symbol: string }[];
}

interface IRCase { featureId: string; name: string; kind: string }

interface Escalation {
  featureId: string;
  featureName: string;
  bugClass: string;
  attempts: number;
  findings: { bugClass: string; file: string; line: number | null; message: string; testName?: string }[];
  frozenContractFindings: boolean;
  suspectedContractSkew: { withFeatures: string[]; evidence: string } | null;
  ledgerTrail: string[];
  recommendation: string;
}

interface LlmCall {
  op: 'encode' | 'ir' | 'build' | 'repair';
  featureId: string | null;
  model: string;
  ms: number;
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
}

interface Job {
  id: string;
  title: string;
  prompt: string;
  phase: string;
  createdAt: string;
  workspaceDir: string;
  spec: { title: string; features: FeatureNode[] } | null;
  manifest: { cases: IRCase[]; frozenAt: string | null } | null;
  buildResults: { featureId: string; passed: number; failed: number; failures: { name: string; message: string }[] }[];
  report: {
    totalTests: number; passed: number; failed: number;
    episodes: { episode: number; featureId: string; bugClass: string; attempt: number; outcome: string; parentRecheck: string; summary: string }[];
    filesTouchedByRha: string[];
    ledgerRows: number; commits: number;
    escalations: Escalation[];
  } | null;
  error: string | null;
  llmUsage: LlmCall[];
}

// Opus 4.8 list pricing per token; only applied when the call's model matches.
const OPUS48 = { in: 5 / 1e6, out: 25 / 1e6, cacheRead: 0.5 / 1e6, cacheWrite: 6.25 / 1e6 };

function usageTotals(calls: LlmCall[]) {
  const t = { calls: calls.length, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, cost: 0, priced: 0 };
  for (const c of calls) {
    t.input += c.inputTokens; t.output += c.outputTokens;
    t.cacheRead += c.cacheReadTokens; t.cacheWrite += c.cacheWriteTokens;
    if (c.model.startsWith('claude-opus-4-8')) {
      t.priced++;
      t.cost += c.inputTokens * OPUS48.in + c.outputTokens * OPUS48.out
        + c.cacheReadTokens * OPUS48.cacheRead + c.cacheWriteTokens * OPUS48.cacheWrite;
    }
  }
  return t;
}

function fmtTokens(n: number): string {
  return n >= 1000 ? (n / 1000).toFixed(n >= 100_000 ? 0 : 1) + 'k' : String(n);
}

interface JobEvent { seq: number; ts: string; kind: string; data: Record<string, unknown> }

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, { headers: { 'Content-Type': 'application/json' }, ...init });
  if (!res.ok) throw new Error((await res.json().catch(() => ({})) as any).error ?? `HTTP ${res.status}`);
  return res.json() as Promise<T>;
}

// ---------------------------------------------------------------------------

const PHASE_STEP: Record<string, number> = {
  created: 1, encoding: 1, 'generating-ir': 1, 'awaiting-ir-approval': 1,
  building: 2, 'awaiting-build-approval': 2,
  healing: 3, complete: 4, failed: 4,
};

interface Meta { mock: boolean; model: string }

export function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [busy, setBusy] = useState(false);
  const [meta, setMeta] = useState<Meta | null>(null);

  useEffect(() => { void api<Meta>('/api/meta').then(setMeta).catch(() => {}); }, []);

  const refresh = useCallback(async () => {
    setJobs(await api<Job[]>('/api/jobs'));
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  // Polling fallback: the sandbox runners are synchronous child processes, so
  // SSE can flush late during heavy phases — a slow poll keeps the UI honest.
  useEffect(() => {
    const t = setInterval(() => void refresh(), 2500);
    return () => clearInterval(t);
  }, [refresh]);

  const active = jobs.find(j => j.id === activeId) ?? null;

  const createJob = async () => {
    if (!prompt.trim()) return;
    setBusy(true);
    try {
      const job = await api<Job>('/api/jobs', { method: 'POST', body: JSON.stringify({ prompt }) });
      setPrompt('');
      await refresh();
      setActiveId(job.id);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="shell">
      <aside className="side">
        <h1>RHA<span>Wrapper</span></h1>
        <p className="tag">prompt → frozen IR → build → RHA. Deterministically verified.</p>
        {meta?.mock && (
          <div className="mockbadge">
            MOCK LLM — your prompt is ignored; every job runs the built-in fixture
            (URL Shortener Library with 3 injected bugs). Start the
            <code> rha-wrapper-live</code> server for real generation.
          </div>
        )}
        {meta && !meta.mock && <div className="livebadge">live · {meta.model}</div>}
        <textarea
          value={prompt}
          placeholder="Describe the artifact. V1 builds logic, not design — e.g. 'A URL shortener library with TTL and hit stats.'"
          onChange={e => setPrompt(e.target.value)}
        />
        <button className="primary" disabled={busy || !prompt.trim()} onClick={() => void createJob()}>
          {busy ? 'Encoding…' : 'Compile'}
        </button>
        <div className="joblist">
          {jobs.map(j => (
            <button key={j.id} className={'jobitem' + (j.id === activeId ? ' active' : '')} onClick={() => setActiveId(j.id)}>
              <strong>{j.title || j.prompt.slice(0, 40)}</strong>
              <em className={'phase p-' + j.phase}>{phaseLabel(j.phase)}</em>
            </button>
          ))}
        </div>
      </aside>
      <main className="main">
        {active ? <JobView job={active} onChange={refresh} /> : <Empty />}
      </main>
    </div>
  );
}

function Empty() {
  return (
    <div className="empty">
      <h2>No job selected</h2>
      <ol>
        <li><b>1 · IR contract</b> — the prompt is feature-coded and each node receives a frozen test suite before any code exists. You approve the contract.</li>
        <li><b>2 · Build &amp; authenticate</b> — each feature is generated against its frozen suite and verified in real time. You approve the build.</li>
        <li><b>3 · Applying RHA</b> — algorithmic and idiosyncratic bugs are localized to tree nodes and repaired inside their boundaries. Fully automatic.</li>
      </ol>
    </div>
  );
}

function phaseLabel(p: string): string {
  return ({
    created: 'starting', encoding: 'encoding features', 'generating-ir': 'generating IR',
    'awaiting-ir-approval': 'IR ready — review', building: 'building',
    'awaiting-build-approval': 'build ready — review', healing: 'applying RHA',
    complete: 'complete', failed: 'failed',
  } as Record<string, string>)[p] ?? p;
}

function JobView({ job, onChange }: { job: Job; onChange: () => Promise<void> }) {
  const [events, setEvents] = useState<JobEvent[]>([]);
  const esRef = useRef<EventSource | null>(null);

  useEffect(() => {
    setEvents([]);
    const es = new EventSource(`/api/jobs/${job.id}/events`);
    esRef.current = es;
    es.onmessage = m => {
      const ev = JSON.parse(m.data) as JobEvent;
      setEvents(prev => (prev.some(p => p.seq === ev.seq) ? prev : [...prev, ev]));
      if (ev.kind === 'phase' || ev.kind === 'auth-result' || ev.kind === 'complete') void onChange();
    };
    return () => es.close();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [job.id]);

  const step = PHASE_STEP[job.phase] ?? 1;
  const approve = async (gate: 'ir' | 'build') => {
    await api(`/api/jobs/${job.id}/approve`, { method: 'POST', body: JSON.stringify({ gate }) });
    await onChange();
  };

  return (
    <div>
      <header className="jobhead">
        <h2>{job.title || 'Untitled artifact'}</h2>
        <code className="jid">{job.id}</code>
        <TokenMeter calls={job.llmUsage ?? []} />
      </header>
      <Stepper step={step} phase={job.phase} />
      {job.error && <div className="error">✕ {job.error}</div>}

      {step === 1 && <IrStage job={job} events={events} onApprove={() => void approve('ir')} />}
      {step === 2 && <BuildStage job={job} events={events} onApprove={() => void approve('build')} />}
      {step === 3 && <HealingStage events={events} />}
      {step === 4 && job.report && <ReportStage job={job} />}
    </div>
  );
}

function Stepper({ step, phase }: { step: number; phase: string }) {
  const items = ['IR contract', 'Build & authenticate', 'Applying RHA', 'Complete'];
  return (
    <div className="stepper">
      {items.map((label, i) => {
        const n = i + 1;
        const cls = n < step ? 'done' : n === step ? (phase === 'failed' ? 'fail' : 'now') : 'todo';
        return (
          <div key={label} className={'step ' + cls}>
            <span className="dot">{n < step ? '✓' : n}</span> {label}
          </div>
        );
      })}
    </div>
  );
}

// --- Stage 1: IR contract ----------------------------------------------------

function IrStage({ job, events, onApprove }: { job: Job; events: JobEvent[]; onApprove: () => void }) {
  const waiting = job.phase !== 'awaiting-ir-approval';
  const caseCount = (fid: string) => job.manifest?.cases.filter(c => c.featureId === fid) ?? [];
  return (
    <section>
      {waiting ? (
        <Working label={phaseLabel(job.phase)} events={events} />
      ) : (
        <>
          <p className="stagenote">
            The prompt was encoded into {job.spec?.features.length} feature nodes; each received a frozen test
            suite derived from the spec alone — no implementation exists yet. Approving assigns this contract
            to development. The suites below become read-only.
          </p>
          <div className="cards">
            {job.spec?.features.map(f => {
              const cases = caseCount(f.id);
              return (
                <div className="card" key={f.id}>
                  <div className="cardhead">
                    <b>{f.id}</b> {f.name}
                    {f.deps.length > 0 && <span className="deps">⇠ {f.deps.join(', ')}</span>}
                  </div>
                  <p>{f.description}</p>
                  <div className="meta">
                    <span>{cases.length} cases</span>
                    <span>{cases.filter(c => c.kind === 'edge').length} edge</span>
                    <span>{cases.filter(c => c.kind === 'integration').length} integration</span>
                    <code>{f.testFile}</code>
                  </div>
                  {cases.length > 0 && (
                    <details>
                      <summary>test cases</summary>
                      <ul>{cases.map(c => <li key={c.name}><i className={'k-' + c.kind}>{c.kind}</i> {c.name}</li>)}</ul>
                    </details>
                  )}
                </div>
              );
            })}
          </div>
          <button className="primary big" onClick={onApprove}>Approve IR contract → build</button>
        </>
      )}
    </section>
  );
}

// --- Stage 2: build + real-time authentication -------------------------------

function BuildStage({ job, events, onApprove }: { job: Job; events: JobEvent[]; onApprove: () => void }) {
  const building = job.phase === 'building';
  const rows = useMemo(() => {
    const byId = new Map(job.buildResults.map(r => [r.featureId, r]));
    return (job.spec?.features ?? []).map(f => ({ feature: f, result: byId.get(f.id) ?? null }));
  }, [job]);
  const inFlight = [...events].reverse().find(e => e.kind === 'build-feature');
  return (
    <section>
      <p className="stagenote">
        Each feature is generated against its frozen suite and authenticated immediately. Failures are
        recorded as error nodes in the supergit ledger — RHA will sweep them after approval.
      </p>
      <table className="authtable">
        <thead><tr><th>node</th><th>feature</th><th>authentication</th></tr></thead>
        <tbody>
          {rows.map(({ feature, result }) => (
            <tr key={feature.id}>
              <td><b>{feature.id}</b></td>
              <td>{feature.name}</td>
              <td>
                {result ? (
                  result.failed === 0 && result.passed > 0
                    ? <span className="ok">✓ {result.passed}/{result.passed} passed</span>
                    : <span className="bad">✕ {result.failed} failing · {result.passed} passing</span>
                ) : building && inFlight?.data.featureId === feature.id
                  ? <span className="spin">generating…</span>
                  : <span className="dim">queued</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {job.phase === 'awaiting-build-approval' && (
        <button className="primary big" onClick={onApprove}>Approve → apply RHA</button>
      )}
    </section>
  );
}

// --- Stage 3: RHA (automatic; the user just sees loading) --------------------

function HealingStage({ events }: { events: JobEvent[] }) {
  const last = [...events].reverse().find(e => e.kind === 'rha-repair' || e.kind === 'rha-sweep' || e.kind === 'rha-episode');
  const sub = last?.kind === 'rha-repair'
    ? `node ${last.data.featureId} ${last.data.outcome === 'healed' ? 'healed' : 'repairing'}`
    : last?.kind === 'rha-episode'
      ? `localizing ${last.data.bugClass} on ${last.data.featureId}`
      : last?.kind === 'rha-sweep'
        ? `sweep ${last.data.episode}: ${last.data.findings} finding(s)`
        : 'sweeping';
  return (
    <section className="healing">
      <div className="spinner" />
      <h3>Applying RHA…</h3>
      <p className="dim">{sub}</p>
    </section>
  );
}

// --- Stage 4: report ----------------------------------------------------------

function ReportStage({ job }: { job: Job }) {
  const r = job.report!;
  const green = r.failed === 0;
  return (
    <section>
      <div className={'verdict ' + (green ? 'ok' : 'bad')}>
        {green
          ? <>✓ Artifact complete — {r.passed}/{r.totalTests} frozen tests passing</>
          : <>✕ {r.failed} of {r.totalTests} tests still failing (escalated)</>}
      </div>
      <div className="statgrid">
        <div><b>{r.episodes.length}</b><span>repair episodes</span></div>
        <div><b>{r.filesTouchedByRha.length}</b><span>files touched by RHA</span></div>
        <div><b>{r.ledgerRows}</b><span>ledger nodes</span></div>
        <div><b>{r.commits}</b><span>supergit commits</span></div>
      </div>
      {r.episodes.length > 0 && (
        <table className="authtable">
          <thead><tr><th>#</th><th>node</th><th>bug class</th><th>outcome</th><th>parent recheck</th></tr></thead>
          <tbody>
            {r.episodes.map(e => (
              <tr key={e.episode + e.featureId + e.attempt}>
                <td>{e.episode}</td>
                <td><b>{e.featureId}</b></td>
                <td><code>{e.bugClass}</code></td>
                <td>{e.outcome === 'healed' ? <span className="ok">healed</span> : <span className="bad">{e.outcome}</span>}</td>
                <td>{e.parentRecheck}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <EscalationReport escalations={r.escalations ?? []} />
      <MetricsPanel calls={job.llmUsage ?? []} />
      <p className="stagenote">
        Artifact: <code>{job.workspaceDir}</code> — a git repo whose commits carry supergit node trailers.
        {' '}<a href={`/api/jobs/${job.id}/artifact.zip`}>Download the artifact (.zip — code, frozen tests, ledger, git history)</a>
        {' '}· <a href={`/api/jobs/${job.id}/ledger`} target="_blank" rel="noreferrer">decision ledger (CSV)</a>.
        The artifact was never wholly regenerated: modifications were bounded to
        {' '}{r.filesTouchedByRha.length > 0 ? r.filesTouchedByRha.join(', ') : 'no files (built clean)'}.
      </p>
    </section>
  );
}

function TokenMeter({ calls }: { calls: LlmCall[] }) {
  if (!calls.length) return null;
  const t = usageTotals(calls);
  return (
    <span className="tokenmeter" title="LLM expenditure for this job (live)">
      {t.calls} calls · {fmtTokens(t.input)} in / {fmtTokens(t.output)} out
      {t.priced > 0 && <> · ~${t.cost.toFixed(2)}</>}
    </span>
  );
}

function MetricsPanel({ calls }: { calls: LlmCall[] }) {
  if (!calls.length) return null;
  const ops: LlmCall['op'][] = ['encode', 'ir', 'build', 'repair'];
  const t = usageTotals(calls);
  return (
    <>
      <h3 className="sechead">Token expenditure</h3>
      <table className="authtable">
        <thead><tr><th>phase</th><th>calls</th><th>input</th><th>output</th><th>time</th><th>est. cost</th></tr></thead>
        <tbody>
          {ops.map(op => {
            const sub = calls.filter(c => c.op === op);
            if (!sub.length) return null;
            const s = usageTotals(sub);
            const ms = sub.reduce((n, c) => n + c.ms, 0);
            return (
              <tr key={op}>
                <td><code>{op}</code></td>
                <td>{s.calls}</td>
                <td>{fmtTokens(s.input)}</td>
                <td>{fmtTokens(s.output)}</td>
                <td>{(ms / 1000).toFixed(0)}s</td>
                <td>{s.priced ? '$' + s.cost.toFixed(2) : '—'}</td>
              </tr>
            );
          })}
          <tr className="totalrow">
            <td>total</td>
            <td>{t.calls}</td>
            <td>{fmtTokens(t.input)}</td>
            <td>{fmtTokens(t.output)}</td>
            <td>{(calls.reduce((n, c) => n + c.ms, 0) / 1000).toFixed(0)}s</td>
            <td>{t.priced ? '$' + t.cost.toFixed(2) : '—'}</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

function EscalationReport({ escalations }: { escalations: Escalation[] }) {
  if (!escalations.length) return null;
  return (
    <>
      <h3 className="sechead">Escalation report — surfaced for your judgment</h3>
      <p className="stagenote">
        RHA stopped without healing these nodes. Nothing was regenerated and the frozen IR was not
        modified; each entry explains why bounded repair could not proceed and what to do.
        This report is also in the artifact export as <code>.supergit/escalation.md</code>.
      </p>
      {escalations.map(e => (
        <div className="card esc" key={e.featureId}>
          <div className="cardhead">
            <b>{e.featureId}</b> {e.featureName}
            <span className="deps"><code>{e.bugClass}</code> · {e.attempts} repair attempt{e.attempts === 1 ? '' : 's'}</span>
          </div>
          {e.suspectedContractSkew && (
            <p className="skew">
              ⚠ suspected contract skew with {e.suspectedContractSkew.withFeatures.join(', ')} —
              “{e.suspectedContractSkew.evidence.slice(0, 160)}”
            </p>
          )}
          <p className="rec">{e.recommendation}</p>
          <details>
            <summary>{e.findings.length} finding(s)</summary>
            <ul>
              {e.findings.slice(0, 12).map((f, i) => (
                <li key={i}><i className="k-edge">{f.bugClass}</i> <code>{f.file}{f.line ? ':' + f.line : ''}</code> {f.testName ? `(${f.testName}) ` : ''}{f.message.split('\n')[0].slice(0, 140)}</li>
              ))}
            </ul>
          </details>
          {e.ledgerTrail.length > 0 && (
            <details>
              <summary>ledger trail</summary>
              <ul>{e.ledgerTrail.map((l, i) => <li key={i}><code>{l}</code></li>)}</ul>
            </details>
          )}
        </div>
      ))}
    </>
  );
}

function Working({ label, events }: { label: string; events: JobEvent[] }) {
  const recent = events.slice(-4).reverse();
  return (
    <div className="healing">
      <div className="spinner" />
      <h3>{label}…</h3>
      {recent.map(e => <p key={e.seq} className="dim small">{e.kind} {JSON.stringify(e.data).slice(0, 90)}</p>)}
    </div>
  );
}
