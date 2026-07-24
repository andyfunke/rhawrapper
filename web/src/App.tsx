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
  op: 'encode' | 'ir' | 'build' | 'repair' | 'fixStub';
  featureId: string | null;
  model: string;
  ms: number;
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
}

interface PromptAssessment {
  sufficient: boolean;
  featuresIdentified: string[];
  deficiencies: { aspect: string; issue: string; question: string }[];
  suggestedRewrite: string;
}

interface Job {
  id: string;
  title: string;
  prompt: string;
  phase: string;
  createdAt: string;
  sortIndex?: number;
  autopilot?: boolean;
  workspaceDir: string;
  promptAssessment: PromptAssessment | null;
  irEscalations: { featureId: string; featureName: string; diagnostics: string[] }[];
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

const NOTIFY_KEY = 'rha-notify-jobs';
const NOTIFY_PHASES = new Set([
  'complete', 'failed', 'insufficient-input',
  'awaiting-ir-approval', 'awaiting-build-approval',
]);

function readNotifyMap(): Record<string, true> {
  try {
    const raw = localStorage.getItem(NOTIFY_KEY);
    return raw ? JSON.parse(raw) as Record<string, true> : {};
  } catch { return {}; }
}
function isNotifyEnabled(id: string): boolean {
  return !!readNotifyMap()[id];
}
function setNotifyEnabled(id: string, on: boolean): void {
  const m = readNotifyMap();
  if (on) m[id] = true; else delete m[id];
  localStorage.setItem(NOTIFY_KEY, JSON.stringify(m));
}
function notifyBody(j: Job): string {
  if (j.phase === 'complete' && j.report) {
    return `complete — ${j.report.passed}/${j.report.totalTests} passing`;
  }
  if (j.phase === 'failed') return `failed${j.error ? ` — ${j.error.slice(0, 120)}` : ''}`;
  if (j.phase === 'insufficient-input') {
    const n = j.promptAssessment?.deficiencies.length ?? 0;
    return `insufficient-input — ${n} deficienc${n === 1 ? 'y' : 'ies'}`;
  }
  if (j.phase === 'awaiting-ir-approval') return 'awaiting IR approval';
  if (j.phase === 'awaiting-build-approval') return 'awaiting build approval';
  return j.phase;
}

/** Display title used in the list (title if set, else first line / 40 chars of prompt). */
function jobDisplayTitle(j: Job): string {
  if (j.title.trim()) return j.title.trim();
  const first = j.prompt.split(/\r?\n/).find(l => l.trim()) ?? j.prompt;
  return first.trim().slice(0, 40);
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

function fmtEta(ms: number): string | undefined {
  const s = Math.round(ms / 1000);
  if (s < 15) return undefined;
  if (s < 60) return `~${s}s`;
  return `~${Math.ceil(s / 60)}m`;
}

function computeProgress(
  job: Job,
  events: JobEvent[],
): { overall: number; byFeature: Map<string, number>; eta?: string } {
  const features = job.spec?.features ?? [];
  const N = features.length;
  const phase = job.phase;

  if (phase === 'complete' || phase === 'failed' || phase === 'insufficient-input') {
    return { overall: 100, byFeature: new Map(features.map(f => [f.id, 100])) };
  }
  if (N === 0 || phase === 'created' || phase === 'encoding') {
    return { overall: 2, byFeature: new Map() };
  }

  const irDone = new Set(
    events.filter(e => e.kind === 'ir-generated').map(e => e.data.featureId as string),
  );
  const builtDone = new Set(
    events.filter(e => e.kind === 'auth-result').map(e => e.data.featureId as string),
  );
  const rhaHealed = new Set(
    events
      .filter(e => e.kind === 'rha-repair' && e.data.outcome === 'healed')
      .map(e => e.data.featureId as string),
  );

  // Per-feature pipeline stages: 0 → 33 (IR) → 67 (built) → 100 (healed/done)
  const byFeature = new Map<string, number>();
  for (const f of features) {
    let fp = 0;
    if (irDone.has(f.id)) fp = 33;
    if (builtDone.has(f.id)) fp = 67;
    if (rhaHealed.has(f.id)) fp = 100;
    byFeature.set(f.id, fp);
  }

  // Overall: encode 0–5 %, IR 5–35 %, gate 35–37 %, build 37–75 %, heal 75–95 %
  let overall = 0;
  if (phase === 'encoding') {
    overall = events.some(e => e.kind === 'stubs-ready') ? 4 : 2;
  } else if (phase === 'generating-ir') {
    overall = 5 + (irDone.size / N) * 30;
  } else if (phase === 'awaiting-ir-approval') {
    overall = 35;
  } else if (phase === 'building') {
    overall = 37 + (builtDone.size / N) * 38;
  } else if (phase === 'awaiting-build-approval') {
    overall = 75;
  } else if (phase === 'healing') {
    const failingN = Math.max((job.buildResults ?? []).filter(r => r.failed > 0).length, 1);
    const sweepCount = events.filter(e => e.kind === 'rha-sweep').length;
    const healFrac = Math.max(rhaHealed.size / failingN, Math.min(sweepCount / 4, 0.85));
    overall = 75 + Math.min(healFrac, 0.95) * 20;
  }

  // Self-correcting ETA: once first features finish a phase, extrapolate the rest
  let eta: string | undefined;
  const now = Date.now();
  if (phase === 'generating-ir' && irDone.size > 0 && irDone.size < N) {
    const startEv = [...events].reverse().find(e => e.kind === 'phase' && e.data.phase === 'generating-ir');
    if (startEv) {
      const avg = (now - new Date(startEv.ts).getTime()) / irDone.size;
      eta = fmtEta(avg * (N - irDone.size));
    }
  } else if (phase === 'building' && builtDone.size > 0 && builtDone.size < N) {
    const startEv = [...events].reverse().find(e => e.kind === 'phase' && e.data.phase === 'building');
    if (startEv) {
      const avg = (now - new Date(startEv.ts).getTime()) / builtDone.size;
      eta = fmtEta(avg * (N - builtDone.size));
    }
  }

  return { overall, byFeature, eta };
}

function OverallBar({ pct, eta, phase }: { pct: number; eta?: string; phase: string }) {
  const clamped = Math.max(0, Math.min(100, pct));
  const fillCls = phase === 'complete' ? 'progressfill done'
    : phase === 'failed' ? 'progressfill fail'
    : phase === 'insufficient-input' ? 'progressfill gate'
    : 'progressfill';
  return (
    <div className="progresswrap">
      <div className="progresstrack">
        <div className={fillCls} style={{ width: `${clamped}%` }} />
      </div>
      <span className="progresspct">
        {Math.round(clamped)}%
        {eta && <span className="progresseta"> · {eta} left</span>}
      </span>
    </div>
  );
}

function fmtTime(iso: string): string {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function elapsedStr(startIso: string, endMs: number): string {
  const s = Math.max(0, Math.floor((endMs - new Date(startIso).getTime()) / 1000));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  return `${m}m${(s % 60).toString().padStart(2, '0')}s`;
}

function relTime(startIso: string, evIso: string): string {
  return elapsedStr(startIso, new Date(evIso).getTime());
}

function useElapsed(startIso: string, running: boolean, lastEventTs?: string): string {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [running]);
  // For finished jobs use the last event's timestamp so we show run duration, not time-since.
  const endMs = !running && lastEventTs ? new Date(lastEventTs).getTime() : now;
  return elapsedStr(startIso, endMs);
}

const TERMINAL = new Set(['complete', 'failed', 'insufficient-input']);

function fmtEvent(ev: JobEvent): { label: string; tone?: 'ok' | 'bad' | 'warn' | 'accent' } {
  const d = ev.data;
  switch (ev.kind) {
    case 'phase': return { label: `→ ${phaseLabel(d.phase as string)}`, tone: 'accent' };
    case 'prompt-gate-enum': return { label: `input gate: enumerated ${d.features} feature(s) to probe`, tone: 'accent' };
    case 'prompt-gate-probe': return (d.clear as boolean)
      ? { label: `  probe ✓ ${d.feature}`, tone: 'ok' }
      : { label: `  probe ✗ ${d.feature} — intent unclear`, tone: 'warn' };
    case 'prompt-gate': return (d.sufficient as boolean)
      ? { label: `input gate ✓ — ${d.features} feature(s) demarcated`, tone: 'ok' }
      : { label: `input gate: ${d.deficiencies} feature(s) left intent ambiguous — surfaced to author`, tone: 'warn' };
    case 'gate-override': return { label: 'input gate: human operator override — proceeding on manual authentication', tone: 'accent' };
    case 'autopilot': return {
      label: `⚡ autopilot: ${d.gate === 'input' ? 'input gate overridden' : d.gate === 'ir' ? 'IR contract auto-approved' : 'build auto-approved'} — continuing unsupervised (recorded in ledger)`,
      tone: 'accent',
    };
    case 'rha-fresh-take': return { label: `⟳ entropy reset ${d.featureId}: ${d.width} fresh draw(s) from the frozen contract (baseline ${d.baseline} failing)`, tone: 'warn' };
    case 'ir-fresh-take': return { label: `⟳ entropy reset ${d.featureId}: ${d.width} fresh suite draw(s) (baseline ${d.baseline} findings)`, tone: 'warn' };
    case 'ir-fresh-take-kept': return { label: `⟳ fresh draw kept for ${d.featureId}: ${d.baseline}→${d.now} findings`, tone: 'ok' };
    case 'ir-escalated': return { label: `⚠ IR escalated ${d.featureId} — suite could not conform to the stubs (${d.findings} findings); excluded, run continues`, tone: 'warn' };
    case 'ir-escalations': return { label: `IR: ${d.count} feature(s) escalated and excluded — rest frozen`, tone: 'warn' };
    case 'encoding-retry': return { label: `⚠ re-encoding (${d.reason}, ${d.findings} issues)`, tone: 'warn' };
    case 'stub-repair': return { label: `⚠ stub repair pass ${d.pass}: fixing ${(d.files as string[]).length} file(s) (${d.findings} errors)`, tone: 'warn' };
    case 'fixStub': {
      const noop = d.noop ? ' · NO-OP' : '';
      return { label: `fixStub ${d.path}: ${d.beforeLen}→${d.afterLen} chars${noop}`, tone: d.noop ? 'warn' : 'accent' };
    }
    case 'ir-repair': return { label: `⚠ IR repair ${d.featureId} pass ${d.pass} (${d.findings} findings)`, tone: 'warn' };
    case 'feature-encoded': return { label: `encoded ${d.featureId} · ${d.name as string}` };
    case 'stubs-ready': return { label: `interface stubs compiled (${(d.files as string[]).length} files)`, tone: 'ok' };
    case 'ir-generated': return { label: `IR generated: ${d.featureId}` };
    case 'consistency-gate': return (d.pass as boolean)
      ? { label: 'cross-suite consistency gate ✓', tone: 'ok' }
      : { label: `cross-suite gate ✗ — ${d.findings} findings in ${(d.files as string[]).length} file(s)`, tone: 'bad' };
    case 'ir-feature': return { label: `${d.featureId}: ${d.cases} cases  (${d.edge} edge)` };
    case 'build-feature': return { label: `building ${d.featureId} · ${d.name as string}` };
    case 'auth-result': return {
      label: Number(d.failed) === 0
        ? `${d.featureId}: ${d.passed}/${d.passed} passed ✓`
        : `${d.featureId}: ${d.failed} failed · ${d.passed} passing ✕`,
      tone: Number(d.failed) === 0 ? 'ok' : 'bad',
    };
    case 'rha-sweep': return { label: `RHA sweep #${d.episode}: ${d.findings} finding(s)` };
    case 'rha-episode': return { label: `localizing ${d.bugClass} on ${d.featureId}` };
    case 'rha-repair': return {
      label: `repair ${d.featureId}: ${d.outcome}`,
      tone: d.outcome === 'healed' ? 'ok' : 'bad',
    };
    case 'complete': {
      const r = d.report as { totalTests: number; passed: number; failed: number } | undefined;
      if (!r) return { label: 'complete', tone: 'ok' };
      return r.failed === 0
        ? { label: `complete — ${r.passed}/${r.totalTests} tests passing ✓`, tone: 'ok' }
        : { label: `complete — ${r.failed}/${r.totalTests} tests failing (escalated)`, tone: 'bad' };
    }
    case 'llm-usage': {
      const ms = d.ms as number | undefined;
      const t = ms != null && !isNaN(ms) ? ` · ${(ms / 1000).toFixed(1)}s` : '';
      return { label: `LLM ${d.op}${d.featureId ? ' · ' + d.featureId : ''}: ${fmtTokens(d.inputTokens as number)} in / ${fmtTokens(d.outputTokens as number)} out${t}` };
    }
    default: return { label: `${ev.kind}${Object.keys(d).length ? ' · ' + JSON.stringify(d).slice(0, 70) : ''}` };
  }
}

function ShareButton() {
  const [copied, setCopied] = useState(false);
  const share = 'RHA Wrapper reduces token consumption and increases the accuracy of autonomous looping agents using any frontier or local LLM. https://rha.software';
  const copy = () => {
    void navigator.clipboard.writeText(share).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };
  return (
    <button className="sharebtn" onClick={copy} title="Copy a one-line pitch + link to share">
      {copied ? '✓ copied to clipboard' : '↗ share RHA Wrapper'}
    </button>
  );
}

function EventLog({ events, startTs, defaultOpen }: { events: JobEvent[]; startTs: string; defaultOpen?: boolean }) {
  const bodyRef = useRef<HTMLDivElement | null>(null);
  // Audit log follows the tail: pin to the newest event as the run streams.
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [events.length]);
  if (!events.length) return null;
  return (
    <details className="eventlog" open={defaultOpen}>
      <summary>{events.length} pipeline events — full audit log</summary>
      <div className="logbody" ref={bodyRef}>
        {events.map(ev => {
          const { label, tone } = fmtEvent(ev);
          return (
            <div key={ev.seq} className={`logrow tone-${tone ?? 'neutral'}`}>
              <span className="logts">{relTime(startTs, ev.ts)}</span>
              <span className="loglabel">{label}</span>
            </div>
          );
        })}
      </div>
    </details>
  );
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
  healing: 3, complete: 4, failed: 4, 'insufficient-input': 1,
};

interface Meta { mock: boolean; local?: boolean; model: string; version?: string; legacy?: boolean }
interface ExtMeta { version: string; hash: string }

declare global {
  interface Window {
    __RHA_EXT__?: { version?: string; hash?: string };
  }
}

function cmpSemver(a: string, b: string): number {
  const pa = a.split('.').map(n => parseInt(n, 10) || 0);
  const pb = b.split('.').map(n => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const x = pa[i] ?? 0;
    const y = pb[i] ?? 0;
    if (x < y) return -1;
    if (x > y) return 1;
  }
  return 0;
}

function readInstalledExt(): { version: string; hash?: string } | null {
  const w = window.__RHA_EXT__;
  if (w?.version) return { version: w.version, hash: w.hash };
  const raw = document.documentElement.dataset.rhaExt;
  if (raw) {
    try {
      const j = JSON.parse(raw) as { version?: string; hash?: string };
      if (j.version) return { version: j.version, hash: j.hash };
    } catch { /* ignore */ }
  }
  return null;
}

type ExtStatus = 'unknown' | 'absent' | 'match' | 'mismatch' | 'corrupted';

export function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [busy, setBusy] = useState(false);
  const [autopilot, setAutopilot] = useState(false);
  const [notifyNew, setNotifyNew] = useState(false);
  const [notifyDenied, setNotifyDenied] = useState(false);
  const [meta, setMeta] = useState<Meta | null>(null);
  const [extStatus, setExtStatus] = useState<ExtStatus>('unknown');
  const [extBannerDismissed, setExtBannerDismissed] = useState(false);
  const notifiedRef = useRef(new Set<string>()); // `${jobId}:${phase}`

  useEffect(() => { void api<Meta>('/api/meta').then(setMeta).catch(() => {}); }, []);

  // Extension mismatch: compare shipped meta vs injected signal from content script.
  useEffect(() => {
    let cancelled = false;
    let shipped: ExtMeta | null = null;
    let sawInstalled = false;

    const evaluate = (allowAbsent: boolean) => {
      if (!shipped || cancelled) return;
      const installed = readInstalledExt();
      if (!installed) {
        if (allowAbsent && !sawInstalled) setExtStatus('absent');
        return;
      }
      sawInstalled = true;
      if (installed.hash && shipped.hash && installed.hash !== shipped.hash) {
        setExtStatus('corrupted');
        return;
      }
      if (installed.version === shipped.version) {
        setExtStatus('match');
        return;
      }
      setExtStatus(cmpSemver(installed.version, shipped.version) < 0 ? 'mismatch' : 'match');
    };

    void api<ExtMeta>('/api/extension/meta')
      .then(m => { shipped = m; evaluate(false); })
      .catch(() => { if (!cancelled) setExtStatus('absent'); });

    const onMsg = (ev: MessageEvent) => {
      const d = ev.data as { type?: string; source?: string; version?: string; hash?: string } | null;
      if (!d || d.type !== 'rha-ext-meta' || d.source !== 'rha-provider-vault' || !d.version) return;
      window.__RHA_EXT__ = { version: d.version, hash: d.hash };
      evaluate(false);
    };
    window.addEventListener('message', onMsg);

    evaluate(false);
    const t0 = Date.now();
    const poll = setInterval(() => {
      const timedOut = Date.now() - t0 > 2500;
      evaluate(timedOut);
      if (timedOut) clearInterval(poll);
    }, 400);

    return () => {
      cancelled = true;
      window.removeEventListener('message', onMsg);
      clearInterval(poll);
    };
  }, []);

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

  // Browser notifications for opted-in jobs (terminal + gate phases), only when tab is hidden.
  useEffect(() => {
    if (!document.hidden) return;
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    for (const j of jobs) {
      if (!isNotifyEnabled(j.id)) continue;
      if (!NOTIFY_PHASES.has(j.phase)) continue;
      const key = `${j.id}:${j.phase}`;
      if (notifiedRef.current.has(key)) continue;
      notifiedRef.current.add(key);
      try {
        new Notification(`RHA Wrapper — ${jobDisplayTitle(j)}`, {
          body: notifyBody(j),
          tag: key,
        });
      } catch { /* ignore */ }
    }
  }, [jobs]);

  const active = jobs.find(j => j.id === activeId) ?? null;

  const onNotifyNewChange = async (on: boolean) => {
    setNotifyDenied(false);
    if (!on) { setNotifyNew(false); return; }
    if (typeof Notification === 'undefined') {
      setNotifyDenied(true);
      setNotifyNew(false);
      return;
    }
    let perm = Notification.permission;
    if (perm === 'default') perm = await Notification.requestPermission();
    if (perm !== 'granted') {
      setNotifyDenied(true);
      setNotifyNew(false);
      return;
    }
    setNotifyNew(true);
  };

  const createJob = async () => {
    if (!prompt.trim()) return;
    setBusy(true);
    try {
      const job = await api<Job>('/api/jobs', { method: 'POST', body: JSON.stringify({ prompt, autopilot }) });
      if (notifyNew) setNotifyEnabled(job.id, true);
      setPrompt('');
      await refresh();
      setActiveId(job.id);
    } finally {
      setBusy(false);
    }
  };

  const showExtBanner = !extBannerDismissed && (extStatus === 'absent' || extStatus === 'mismatch' || extStatus === 'corrupted');

  return (
    <div className="shell">
      <aside className="side">
        <a className="brand" href="/landing.html" title="RHA Wrapper — about">
          <img className="brandmark" src="/logo.svg" alt="RHA Wrapper" width="42" height="42" />
          <h1>
            RHA<span>Wrapper</span>
            {meta?.legacy ? <>{' '}<em className="legacy">Legacy</em></> : null}
          </h1>
        </a>
        <p className="tag">prompt → frozen IR → build → RHA. Deterministically verified.</p>
        {showExtBanner && (
          <div className="extbanner" role="status">
            <span>
              {extStatus === 'corrupted'
                ? 'Provider Vault extension looks corrupted — '
                : extStatus === 'mismatch'
                  ? 'A newer Provider Vault extension is available — '
                  : 'Provider Vault extension not detected — '}
              <a href="/api/extension.zip" download>Download</a>
              {' '}→ then reload it at chrome://extensions.
            </span>
            <button type="button" className="extbanner-x" aria-label="Dismiss" onClick={() => setExtBannerDismissed(true)}>×</button>
          </div>
        )}
        {meta?.mock && (
          <div className="mockbadge">
            MOCK LLM — your prompt is ignored; every job runs the built-in fixture
            (URL Shortener Library with 3 injected bugs). Start the
            <code> rha-wrapper-live</code> server for real generation.
          </div>
        )}
        {meta && !meta.mock && !meta.local && <div className="livebadge">live · {meta.model}</div>}
        {meta?.local && <div className="localbadge">local · {meta.model}</div>}
        <textarea
          value={prompt}
          placeholder="Paste your feature spec (author it in your LLM of choice — ChatGPT, Claude, …). One feature per line: observable behavior + edge cases. V1 builds logic, not design."
          onChange={e => setPrompt(e.target.value)}
        />
        <label className="autochk" title="No hard stops: input gate, IR approval and build approval become recorded ledger decisions; escalations ride to the final report for post-hoc authentication.">
          <input type="checkbox" checked={autopilot} onChange={e => setAutopilot(e.target.checked)} />
          ⚡ Unsupervised E2E — no approval gates
        </label>
        <label className="autochk" title="OS notification when this run hits a gate or finishes — only while this tab is in the background.">
          <input
            type="checkbox"
            checked={notifyNew}
            onChange={e => void onNotifyNewChange(e.target.checked)}
          />
          🔔 Browser notifications
        </label>
        {notifyDenied && (
          <p className="notifydeny dim small">Notifications blocked in this browser — enable them in site settings to use this.</p>
        )}
        <button className="primary" disabled={busy || !prompt.trim()} onClick={() => void createJob()}>
          {busy ? 'Encoding…' : 'Compile'}
        </button>
        <ExtensionGuide />
        <JobList
          jobs={jobs}
          activeId={activeId}
          onSelect={setActiveId}
          onChanged={refresh}
        />
        <ShareButton />
        <div className="footlinks">
          <a href="/landing.html">about</a>
          <span>·</span>
          <a href="/privacy.html">privacy</a>
          <span>·</span>
          <a href="/admin">admin</a>
          <span>·</span>
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
          {meta?.version ? <><span>·</span><span className="footver">{meta.version}</span></> : null}
        </div>
      </aside>
      <main className="main">
        {active ? <JobView job={active} onChange={refresh} /> : <Empty />}
      </main>
    </div>
  );
}

type SortMode = 'manual' | 'recent-desc' | 'recent-asc' | 'outcome-desc' | 'outcome-asc';

const LIST_PREFS_KEY = 'rha-joblist-prefs';
const SORT_OPTIONS: { value: SortMode; label: string }[] = [
  { value: 'manual', label: 'Manual' },
  { value: 'recent-desc', label: 'Recent ↓' },
  { value: 'recent-asc', label: 'Recent ↑' },
  { value: 'outcome-desc', label: 'Outcome ↓' },
  { value: 'outcome-asc', label: 'Outcome ↑' },
];

/** Split a boolean search query into required (+) and negated (−) terms; supports "quoted phrases". */
function parseSearchQuery(q: string): { need: string[]; not: string[] } {
  const need: string[] = [];
  const not: string[] = [];
  const re = /"([^"]+)"|(\S+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(q)) !== null) {
    const raw = (m[1] ?? m[2]).trim();
    if (!raw) continue;
    if (raw.startsWith('-') && raw.length > 1) not.push(raw.slice(1).toLowerCase());
    else need.push(raw.toLowerCase());
  }
  return { need, not };
}

function jobMatchesQuery(j: Job, q: string): boolean {
  if (!q.trim()) return true;
  const hay = `${j.title} ${j.prompt} ${j.id}`.toLowerCase();
  const { need, not } = parseSearchQuery(q);
  return need.every(t => hay.includes(t)) && not.every(t => !hay.includes(t));
}

/** True when a search term hits the rendered title (not only the body). */
function titleHit(j: Job, q: string): boolean {
  if (!q.trim()) return true;
  const title = jobDisplayTitle(j).toLowerCase();
  const { need } = parseSearchQuery(q);
  if (!need.length) return true;
  return need.every(t => title.includes(t));
}

/** Higher = better outcome for Outcome ↓. */
function outcomeRank(phase: string): number {
  switch (phase) {
    case 'complete': return 6;
    case 'awaiting-ir-approval':
    case 'awaiting-build-approval': return 5;
    case 'healing':
    case 'building': return 4;
    case 'generating-ir':
    case 'encoding':
    case 'created': return 3;
    case 'insufficient-input': return 2;
    case 'failed': return 1;
    default: return 0;
  }
}

function loadListPrefs(): { query: string; sort: SortMode } {
  try {
    const raw = localStorage.getItem(LIST_PREFS_KEY);
    if (!raw) return { query: '', sort: 'manual' };
    const p = JSON.parse(raw) as { query?: string; sort?: string };
    const sort = SORT_OPTIONS.some(o => o.value === p.sort) ? (p.sort as SortMode) : 'manual';
    return { query: typeof p.query === 'string' ? p.query : '', sort };
  } catch {
    return { query: '', sort: 'manual' };
  }
}

function JobList({ jobs, activeId, onSelect, onChanged }: {
  jobs: Job[];
  activeId: string | null;
  onSelect: (id: string | null) => void;
  onChanged: () => Promise<void>;
}) {
  const prefs0 = loadListPrefs();
  const [renaming, setRenaming] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState(prefs0.query);
  const [sort, setSort] = useState<SortMode>(prefs0.sort);
  const dragId = useRef<string | null>(null);

  useEffect(() => {
    localStorage.setItem(LIST_PREFS_KEY, JSON.stringify({ query, sort }));
  }, [query, sort]);

  const visible = useMemo(() => {
    const matched = jobs.filter(j => jobMatchesQuery(j, query));
    const byRecent = (a: Job, b: Job) => +new Date(b.createdAt) - +new Date(a.createdAt);
    const byManual = (a: Job, b: Job) =>
      (a.sortIndex ?? Number.MAX_SAFE_INTEGER) - (b.sortIndex ?? Number.MAX_SAFE_INTEGER)
      || byRecent(a, b);
    const byOutcomeDesc = (a: Job, b: Job) =>
      outcomeRank(b.phase) - outcomeRank(a.phase) || byRecent(a, b);
    const byOutcomeAsc = (a: Job, b: Job) =>
      outcomeRank(a.phase) - outcomeRank(b.phase) || byRecent(a, b);

    let cmp = byManual;
    if (sort === 'recent-desc') cmp = byRecent;
    else if (sort === 'recent-asc') cmp = (a, b) => -byRecent(a, b);
    else if (sort === 'outcome-desc') cmp = byOutcomeDesc;
    else if (sort === 'outcome-asc') cmp = byOutcomeAsc;

    // Title hits rank above body-only hits; within a tier, fall through to sort.
    return matched.slice().sort((a, b) => {
      const ta = titleHit(a, query) ? 1 : 0;
      const tb = titleHit(b, query) ? 1 : 0;
      if (tb !== ta) return tb - ta;
      return cmp(a, b);
    });
  }, [jobs, query, sort]);

  const del = async (j: Job) => {
    if (!confirm(`Delete "${jobDisplayTitle(j)}" and its workspace?`)) return;
    try {
      await api(`/api/jobs/${j.id}`, { method: 'DELETE' });
      if (activeId === j.id) onSelect(null);
      await onChanged();
    } catch (e) {
      alert(e instanceof Error ? e.message : String(e));
    }
  };

  const clearAll = async () => {
    if (!confirm(`Delete all ${jobs.length} runs and their workspaces? Active runs are kept.`)) return;
    await api('/api/jobs', { method: 'DELETE' });
    onSelect(null);
    await onChanged();
  };

  const commitRename = async (id: string) => {
    const title = draft.trim();
    setRenaming(null);
    if (!title) return;
    await api(`/api/jobs/${id}`, { method: 'PATCH', body: JSON.stringify({ title }) });
    await onChanged();
  };

  const dropOn = async (targetId: string) => {
    if (sort !== 'manual') return;
    const src = dragId.current;
    dragId.current = null;
    if (!src || src === targetId) return;
    // Reorder against the full saved list (search never mutates sortIndex).
    const ids = jobs
      .slice()
      .sort((a, b) => (a.sortIndex ?? Number.MAX_SAFE_INTEGER) - (b.sortIndex ?? Number.MAX_SAFE_INTEGER)
        || +new Date(b.createdAt) - +new Date(a.createdAt))
      .map(j => j.id);
    const from = ids.indexOf(src);
    const to = ids.indexOf(targetId);
    if (from < 0 || to < 0) return;
    ids.splice(to, 0, ...ids.splice(from, 1));
    await api('/api/jobs/order', { method: 'PUT', body: JSON.stringify({ ids }) });
    await onChanged();
  };

  const manual = sort === 'manual';

  return (
    <>
      <div className="listcontrols">
        <input
          className="jobsearch"
          type="search"
          value={query}
          placeholder='Search runs — wiki -failed "multi word"'
          onChange={e => setQuery(e.target.value)}
        />
        <select
          className="jobsort"
          value={sort}
          title="Sort runs"
          onChange={e => setSort(e.target.value as SortMode)}
        >
          {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
      {jobs.length > 0 && (
        <div className="listtools">
          <span className="dim small">
            {visible.length}/{jobs.length} run{jobs.length === 1 ? '' : 's'}
            {manual ? ' · drag to reorder' : ''} · double-click to rename
          </span>
          <button className="clearall" onClick={() => void clearAll()}>clear all</button>
        </div>
      )}
      <div className="joblist">
        {visible.map(j => (
          <div
            key={j.id}
            className={'jobitem' + (j.id === activeId ? ' active' : '')}
            draggable={manual && renaming !== j.id}
            onDragStart={() => { if (manual) dragId.current = j.id; }}
            onDragOver={e => { if (manual) e.preventDefault(); }}
            onDrop={() => void dropOn(j.id)}
            onClick={() => onSelect(j.id)}
          >
            {renaming === j.id ? (
              <input
                className="renamebox"
                value={draft}
                autoFocus
                onChange={e => setDraft(e.target.value)}
                onBlur={() => void commitRename(j.id)}
                onKeyDown={e => {
                  if (e.key === 'Enter') void commitRename(j.id);
                  if (e.key === 'Escape') setRenaming(null);
                }}
                onClick={e => e.stopPropagation()}
              />
            ) : (
              <strong
                onDoubleClick={e => {
                  e.stopPropagation();
                  setRenaming(j.id);
                  setDraft(j.title || j.prompt.slice(0, 40));
                }}
              >
                {jobDisplayTitle(j)}
              </strong>
            )}
            <div className="jobitem-foot">
              <em className={'phase p-' + j.phase}>{phaseLabel(j.phase)}</em>
              <span className="jobts">{fmtTime(j.createdAt)}</span>
              <button
                className="jobdel"
                title="Delete this run and its workspace"
                onClick={e => { e.stopPropagation(); void del(j); }}
              >×</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function CopyChip({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    void navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };
  return (
    <button className="copychip" onClick={copy} title={`Click to copy ${text} — paste it into Chrome's address bar (Chrome blocks direct links to its own pages)`}>
      {label ?? text} {copied ? '✓ copied' : '⧉'}
    </button>
  );
}

function ExtensionGuide() {
  return (
    <details className="extguide">
      <summary>🔐 Setup — install the extension FIRST</summary>
      <p className="extnote">
        The Provider Vault extension holds your keys (encrypted) and points this app at your model.
        Install it before compiling anything.
      </p>
      <ol className="extsteps">
        <li>
          <a href="/api/extension.zip" download>Download the extension (.zip)</a> and extract it
          somewhere permanent (Chrome loads it from that folder).
        </li>
        <li>
          Open <CopyChip text="chrome://extensions" /> in a new tab (click to copy, then paste —
          Chrome blocks direct links to its own pages).
        </li>
        <li>
          Enable <b>Developer mode</b> — the top-right switch at{' '}
          <CopyChip text="chrome://extensions" />.
        </li>
        <li>Click <b>Load unpacked</b> and select the extracted folder.</li>
        <li>Pin the RHA Wrapper icon, open it, and create your vault (password ≥ 8 chars).</li>
        <li>
          Add a provider: your Anthropic API key for Claude, or your LM&nbsp;Studio / Ollama URL
          (e.g. <code>http://localhost:1234/v1</code>) for a local model. Keys are AES-256-GCM
          encrypted on your machine and never leave it except to the provider you configured.
        </li>
        <li>Hit <b>Set Active</b> — this server hot-reloads onto that provider.</li>
        <li>
          Now compile: paste an <b>already-defined feature spec</b> into the box above — author it
          with your LLM of choice (ChatGPT, Claude, …), one feature per line with observable
          behavior and edge cases. You don&apos;t describe an idea here; you paste a spec.
        </li>
      </ol>
    </details>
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
    complete: 'complete', failed: 'failed', 'insufficient-input': 'input insufficient — revise',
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
  const running = !TERMINAL.has(job.phase);
  const lastEventTs = events.length ? events[events.length - 1].ts : undefined;
  const elapsed = useElapsed(job.createdAt, running, lastEventTs);
  const { overall, byFeature, eta } = computeProgress(job, events);
  const approve = async (gate: 'ir' | 'build') => {
    await api(`/api/jobs/${job.id}/approve`, { method: 'POST', body: JSON.stringify({ gate }) });
    await onChange();
  };

  return (
    <div>
      <header className="jobhead">
        <h2>{job.title || 'Untitled artifact'}</h2>
        <code className="jid">{job.id}</code>
        <span className="elapsed">{fmtTime(job.createdAt)} · {elapsed}</span>
        {job.autopilot && <span className="autobadge" title="Unsupervised E2E — gates auto-approved, decisions recorded in the ledger">⚡ unsupervised</span>}
        <TokenMeter calls={job.llmUsage ?? []} />
      </header>
      <Stepper step={step} phase={job.phase} />
      <OverallBar pct={overall} eta={eta} phase={job.phase} />
      {job.error && <div className="error">✕ {job.error}</div>}

      {job.phase === 'insufficient-input' && job.promptAssessment && (
        <InputGateStage assessment={job.promptAssessment} prompt={job.prompt} jobId={job.id} onChange={onChange} />
      )}
      {job.irEscalations?.length > 0 && <IrEscalations items={job.irEscalations} />}
      {job.phase !== 'insufficient-input' && step === 1 && <IrStage job={job} events={events} byFeature={byFeature} onApprove={() => void approve('ir')} />}
      {step === 2 && <BuildStage job={job} events={events} byFeature={byFeature} onApprove={() => void approve('build')} />}
      {step === 3 && <HealingStage events={events} />}
      {step === 4 && job.report && <ReportStage job={job} />}

      <EventLog events={events} startTs={job.createdAt} defaultOpen={TERMINAL.has(job.phase)} />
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

// --- IR-level escalations (partial success) ----------------------------------

function IrEscalations({ items }: { items: { featureId: string; featureName: string; diagnostics: string[] }[] }) {
  return (
    <div className="iresc">
      <h3 className="sechead">⚠ {items.length} feature(s) escalated at the IR gate — the rest of the run proceeded</h3>
      <p className="stagenote">
        These features&apos; test suites could not be made to conform to the interface stubs within the
        bounded budget. Because suites are independent given the frozen stubs, each was excluded
        individually and the remaining features were frozen and built — one stuck feature no longer
        fails the whole job. Each is recorded in the ledger.
      </p>
      {items.map(e => (
        <div className="card gap" key={e.featureId}>
          <div className="cardhead"><b>{e.featureId}</b> {e.featureName}</div>
          <details>
            <summary>{e.diagnostics.length} finding(s)</summary>
            <ul>{e.diagnostics.slice(0, 12).map((d, i) => <li key={i}><code>{d}</code></li>)}</ul>
          </details>
        </div>
      ))}
    </div>
  );
}

// --- Phase 0 outcome: input gate ----------------------------------------------

function buildResolverQuery(prompt: string, assessment: PromptAssessment): string {
  const decisions = assessment.deficiencies
    .map((d, i) => `${i + 1}. ${d.aspect}\n   ${d.question}`)
    .join('\n');
  return [
    `I'm feeding a specification into a test-first code generator. It compiles a spec into frozen tests, then implementations. It needs every feature to have OBSERVABLE, TESTABLE behavior (inputs, outputs, state changes, edge cases) — but it does NOT need implementation internals; it picks algorithms and data structures itself. It paused because a few features left the *intent* ambiguous, listed below.`,
    ``,
    `Please make concrete, sensible product decisions for every open question — do NOT ask me anything back, decide for me — and return ONE complete, self-contained specification I can paste straight back in. For each feature, state what it DOES in observable terms and the key edge cases. Do not prescribe specific algorithms; describe behavior a test could assert.`,
    ``,
    `=== MY ORIGINAL SPEC ===`,
    prompt.trim(),
    ``,
    `=== FEATURES ALREADY CLEAR (keep these) ===`,
    assessment.featuresIdentified.map(f => `- ${f}`).join('\n') || '(none listed)',
    ``,
    `=== OPEN DECISIONS TO RESOLVE (decide each, then fold into the spec) ===`,
    decisions || '(none)',
    ``,
    `=== RETURN ===`,
    `The full revised specification only — a numbered list of features, each "Feature N: <name> — <observable behavior + concrete decisions + edge cases>". No preamble, no questions.`,
  ].join('\n');
}

function InputGateStage({ assessment, prompt, jobId, onChange }: {
  assessment: PromptAssessment; prompt: string; jobId: string; onChange: () => Promise<void>;
}) {
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState<'reassess' | 'override' | null>(null);
  const query = buildResolverQuery(prompt, assessment);
  const copy = () => {
    void navigator.clipboard.writeText(query).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };
  const reassess = async () => {
    setBusy('reassess');
    try { await api(`/api/jobs/${jobId}/reassess`, { method: 'POST' }); await onChange(); }
    catch (e) { alert(e instanceof Error ? e.message : String(e)); } finally { setBusy(null); }
  };
  const override = async () => {
    if (!confirm(`Override the gate and build anyway? You are authenticating that these ${assessment.deficiencies.length} flagged feature(s) are acceptable. The decision is recorded in the ledger.`)) return;
    setBusy('override');
    try { await api(`/api/jobs/${jobId}/override`, { method: 'POST' }); await onChange(); }
    catch (e) { alert(e instanceof Error ? e.message : String(e)); } finally { setBusy(null); }
  };
  return (
    <section>
      <div className="verdict gate">
        ⚠ Input insufficient — this is an analysis, not a failure
      </div>
      <p className="stagenote">
        RHA compiles feature-demarcated specifications; it does not synthesize natural language into
        procedures. Convergence criteria are human-defined and exist at the feature level. The gate
        found intent it would have to guess — but you don&apos;t have to answer these yourself.
        No tokens were spent building on a guess.
      </p>
      <div className="gatelevers">
        <button className="primary" disabled={busy !== null} onClick={() => void reassess()}>
          {busy === 'reassess' ? 'Re-evaluating…' : '↻ Re-evaluate (push back — resample the judge)'}
        </button>
        <button className="ghostbtn" disabled={busy !== null} onClick={() => void override()}>
          {busy === 'override' ? 'Overriding…' : '⏵ Override & build anyway'}
        </button>
      </div>
      <p className="stagenote small">
        <b>Re-evaluate</b> reruns the per-feature judge (it resamples — borderline features may clear).
        <b> Override</b> proceeds to build on your authentication; the decision is recorded in the ledger.
        Or clarify below and recompile.
      </p>
      {assessment.featuresIdentified.length > 0 && (
        <>
          <h3 className="sechead">Features already demarcated clearly</h3>
          <ul className="gatelist ok-list">
            {assessment.featuresIdentified.map((f, i) => <li key={i}>✓ {f}</li>)}
          </ul>
        </>
      )}
      <h3 className="sechead">Open decisions — the human layer</h3>
      {assessment.deficiencies.map((d, i) => (
        <div className="card gap" key={i}>
          <div className="cardhead"><b>{d.aspect}</b></div>
          <p>{d.issue}</p>
          <p className="gatequestion">? {d.question}</p>
        </div>
      ))}
      <h3 className="sechead">Don&apos;t know the answers? Hand them to any LLM.</h3>
      <p className="stagenote">
        Copy the query below, paste it into Claude, ChatGPT, or whatever model you have open. It will
        resolve every open decision into concrete product choices and hand back a complete spec —
        paste that into the prompt box on the left and hit Compile.
      </p>
      <div className="queryhead">
        <button className="primary" onClick={copy}>{copied ? '✓ copied' : '⧉ Copy the query for your LLM'}</button>
      </div>
      <pre className="rewrite">{query}</pre>
    </section>
  );
}

// --- Stage 1: IR contract ----------------------------------------------------

function IrStage({ job, events, byFeature, onApprove }: { job: Job; events: JobEvent[]; byFeature: Map<string, number>; onApprove: () => void }) {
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
              const fp = byFeature.get(f.id) ?? 0;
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
                  <div className="featprog"><div className="featprogfill" style={{ width: `${fp}%` }} /></div>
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

function BuildStage({ job, events, byFeature, onApprove }: { job: Job; events: JobEvent[]; byFeature: Map<string, number>; onApprove: () => void }) {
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
        <thead><tr><th>node</th><th>feature</th><th>progress</th><th>authentication</th></tr></thead>
        <tbody>
          {rows.map(({ feature, result }) => {
            const total = result ? result.passed + result.failed : 0;
            const testPct = total > 0 ? (result!.passed / total) * 100 : 0;
            const pipelinePct = byFeature.get(feature.id) ?? 0;
            const barPct = result ? testPct : (building && inFlight?.data.featureId === feature.id ? 15 : pipelinePct);
            const barColor = result
              ? (result.failed === 0 ? 'var(--ok)' : 'var(--bad)')
              : 'var(--accent)';
            return (
              <tr key={feature.id}>
                <td><b>{feature.id}</b></td>
                <td>{feature.name}</td>
                <td className="progcell">
                  <div className="minibar"><div style={{ width: `${barPct}%`, background: barColor }} /></div>
                  <span className="minipct">{Math.round(barPct)}%</span>
                </td>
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
            );
          })}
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
      <div className="downloads">
        <a className="dlcard" href={`/api/jobs/${job.id}/artifact.zip`}>
          <span className="dlicon">⤓</span>
          <span className="dltext"><b>Artifact</b><small>.zip · code, frozen tests, ledger, git history</small></span>
        </a>
        <a className="dlcard" href={`/api/jobs/${job.id}/ledger`} target="_blank" rel="noreferrer">
          <span className="dlicon">⤓</span>
          <span className="dltext"><b>Decision ledger</b><small>.csv · every supergit node</small></span>
        </a>
        <a className="dlcard" href={`/api/jobs/${job.id}/debug.jsonl`} target="_blank" rel="noreferrer">
          <span className="dlicon">⤓</span>
          <span className="dltext"><b>LLM I/O trace</b><small>.jsonl · exact prompts + raw responses</small></span>
        </a>
      </div>
      <p className="stagenote">
        Artifact lives at <code>{job.workspaceDir}</code>. Never wholly regenerated —
        modifications were bounded to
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
  const ops: LlmCall['op'][] = ['encode', 'ir', 'build', 'repair', 'fixStub'];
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
  const last = events.length ? fmtEvent(events[events.length - 1]).label : null;
  return (
    <div className="healing">
      <div className="spinner" />
      <h3>{label}…</h3>
      {last && <p className="dim small">{last}</p>}
    </div>
  );
}
