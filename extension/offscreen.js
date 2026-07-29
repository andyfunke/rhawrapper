/**
 * Offscreen document — holds FSA writes (permission prompts need a document).
 */
import {
  loadDeployHandle,
  ensureWritePermission,
  writeRelativeFile,
  base64ToBytes,
  sha256Hex,
  assertSafeRelPath,
} from './deployFs.js';

/** path → { chunks: (Uint8Array|null)[], total, sha256 } */
const pending = new Map();

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (!msg || msg.target !== 'offscreen-deploy') return;
  handle(msg).then(sendResponse).catch(e => sendResponse({ ok: false, error: e.message }));
  return true;
});

// ── Tier 1 job runtime ───────────────────────────────────────────────────────
// The full pipeline (encode → IR → build → authenticate → RHA) executes HERE,
// not in the service worker: this document survives SW restarts, may import
// the heavy bundle lazily, and embeds the sandboxed page where the frozen
// suites actually execute. The SW only forwards messages and holds the vault.

let tier1Mod = null;
const tier1 = {
  running: false, id: null, prompt: null, model: null, projectId: null, parentId: null,
  events: [], result: null, error: null, corpus: null, metrics: null,
  mode: 'rha', cost: null, baseURL: null, counterfactual: null,
  startedAt: null, monoFloor: null, usage: null, liveMetrics: null,
  cancelRequested: false,
  /** SET 22d — token-ceiling pause (issuance stopped; state intact). */
  paused: false,
  pauseWaiters: [],
  /** SET 68 — judgment gate: evidence card + operator decision handoff. */
  judgmentCard: null,
  resumeDecision: null,
};

/**
 * Persistence lives in the SERVICE WORKER: offscreen documents have no
 * chrome.storage access (restricted API surface — discovered the hard way).
 * On completion the full record is handed to the SW; tier1:hydrate restores
 * a saved run into this document for viewing/export.
 *
 * SET 41 — never silently drop the run record. sendMessage uses structured
 * clone; one Map/cycle/undefined-hostile field used to throw inside an empty
 * catch and the log vanished. Always JSON-round-trip first; on failure emit
 * a red `persist failed:` line + SW notify, then retry once.
 *
 * SET 51 — register at start, checkpoint every 25 events / 30s with SW ACK,
 * finalize at end. Last-resort header-only fallback never wipes prior events.
 */

const CHECKPOINT_EVERY_N = 25;
const CHECKPOINT_EVERY_MS = 30_000;

const persistCtl = {
  lastAckAt: 0,
  lastAckEventCount: -1,
  lastAckPayload: null,
  lastError: null,
  inFlight: false,
  timer: null,
  /** SET 51b — step trace on the record (not pipeline events — avoids recursion). */
  trace: [],
};

/** SET 41b — structured-clone-safe plain JSON (Maps/Sets/cycles/bigints).
 *
 * SET 89 §11.5 Gap E — the DefectRegistry / ActionLedger snapshots that
 * ride on `result.defectRegistry` and `result.actionLedger` are plain
 * JSON already (arrays of literal shapes, no Errors, no Maps), so this
 * generic path preserves them through the sanitize + persist + rehydrate
 * cycle without special handling. Verified by
 * `tests/tier1-set89-action-ledger.test.ts` export round-trip. If a new
 * ledger field ever adds a non-plain type (Set, Map, Error), extend the
 * `errShape` normalization in actionLedger.ts / defectRegistry.ts —
 * this replacer is intentionally kept generic.
 */
function cloneSafeForPersist(value) {
  const seen = new WeakSet();
  return JSON.parse(JSON.stringify(value, (_key, v) => {
    if (typeof v === 'bigint') return String(v);
    if (v instanceof Map) return Object.fromEntries(v);
    if (v instanceof Set) return [...v];
    if (v instanceof Error) {
      return { name: v.name, message: v.message, stack: v.stack };
    }
    if (typeof v === 'object' && v !== null) {
      if (seen.has(v)) return null;
      seen.add(v);
    }
    return v;
  }));
}

function persistDebug(step, detail) {
  const msg = detail ? `persist:${step} — ${detail}` : `persist:${step}`;
  persistCtl.trace.push({ ts: new Date().toISOString(), step, detail: detail || null, msg });
  // Cap so a long run's checkpoints stay small.
  if (persistCtl.trace.length > 40) persistCtl.trace.splice(0, persistCtl.trace.length - 40);
}

function buildRunRecord(opts = {}) {
  // SET 47g — projectId must survive cloneSafe + persist (root = run id).
  const projectId = tier1.projectId || tier1.id || null;
  const kind = opts.kind || 'final';
  const now = new Date().toISOString();
  const status = opts.status
    || (kind === 'final'
      ? (tier1.cancelRequested ? 'cancelled' : tier1.error ? 'failed' : 'complete')
      : 'running');
  const finalized = kind === 'final' && status !== 'interrupted';
  const base = {
    id: tier1.id,
    ts: now,
    startedAt: tier1.startedAt,
    title: tier1.result?.spec?.title
      || (status === 'running' ? '(running)' : '(failed run)'),
    problems: tier1.result?.problems?.length ?? null,
    error: tier1.error,
    // Production-queue lineage: the user's raw prompt, and which project /
    // prior run this submission extends.
    prompt: tier1.prompt,
    model: tier1.model,
    mode: tier1.mode || 'rha',
    projectId,
    parentId: tier1.parentId,
    events: tier1.events,
    corpus: tier1.corpus,
    contractVersion: tier1.contractVersion || tier1.result?.contractVersion || null,
    // SET 59a — checkpoints carry LIVE metrics (same merge as tier1:status);
    // final records keep the finished runner metrics. Without this, a viewer
    // following checkpoints sees "no metrics captured" until the very end.
    metrics: (status === 'running')
      ? applyMonotonic({
        ...(tier1.liveMetrics ?? {}),
        ...aggregateUsage(tier1.usage ?? []),
        model: tier1.model,
        mode: tier1.mode,
        startedAt: tier1.startedAt,
        live: true,
      })
      : tier1.metrics,
    cost: tier1.cost,
    counterfactual: tier1.counterfactual,
    status,
    running: status === 'running',
    finalized,
    checkpointAt: kind === 'final' ? null : now,
    checkpointEventCount: tier1.events.length,
    persistDebug: persistCtl.trace.slice(-12),
  };
  // Keep checkpoint payloads smaller: omit full result until finalize.
  if (kind === 'final') base.result = tier1.result;
  else base.result = null;
  return base;
}

async function sendPersist(record) {
  persistDebug('serialize', `events=${Array.isArray(record.events) ? record.events.length : 0} status=${record.status || '?'}`);
  const safe = cloneSafeForPersist(record);
  persistDebug('sanitize', `bytes≈${JSON.stringify(safe).length}`);
  const t0 = Date.now();
  let resp;
  try {
    resp = await chrome.runtime.sendMessage({ action: 'tier1:persist', record: safe });
  } catch (e) {
    const reason = e instanceof Error ? e.message : String(e);
    persistDebug('sendMessage', `FAILED ${reason}`);
    throw e;
  }
  persistDebug('sendMessage', `${Date.now() - t0}ms`);
  if (resp?.error) {
    persistDebug('ack', `FAILED ${resp.error}`);
    throw new Error(resp.error);
  }
  if (resp?.ok !== true || resp?.ack !== true || resp?.id !== record.id) {
    persistDebug('ack', 'FAILED missing ok/ack/id');
    throw new Error('ACK missing ok/ack/id');
  }
  persistDebug('ack', `id=${resp.id} events=${resp.eventCount ?? '?'} readback=${resp.readbackEventCount ?? '?'}`);
  persistCtl.lastAckAt = Date.now();
  persistCtl.lastAckEventCount = typeof resp.eventCount === 'number'
    ? resp.eventCount
    : (Array.isArray(record.events) ? record.events.length : 0);
  persistCtl.lastAckPayload = safe;
  persistCtl.lastError = null;
  return resp;
}

async function persistCheckpoint(kind = 'checkpoint') {
  if (!tier1.id || persistCtl.inFlight) return;
  persistCtl.inFlight = true;
  try {
    const record = buildRunRecord({ kind, status: 'running' });
    await sendPersist(record);
  } catch (e) {
    persistCtl.lastError = e instanceof Error ? e.message : String(e);
    // Checkpoints are best-effort; finalize/fallback will surface loudly.
  } finally {
    persistCtl.inFlight = false;
  }
}

function maybeCheckpoint() {
  if (!tier1.id || !tier1.running) return;
  const n = tier1.events.length;
  const dueByCount = n - persistCtl.lastAckEventCount >= CHECKPOINT_EVERY_N;
  const dueByTime = persistCtl.lastAckAt > 0
    && (Date.now() - persistCtl.lastAckAt) >= CHECKPOINT_EVERY_MS
    && n > persistCtl.lastAckEventCount;
  if (dueByCount || dueByTime) void persistCheckpoint('checkpoint');
}

function startCheckpointTimer() {
  stopCheckpointTimer();
  persistCtl.timer = setInterval(() => { maybeCheckpoint(); }, CHECKPOINT_EVERY_MS);
}

function stopCheckpointTimer() {
  if (persistCtl.timer) { clearInterval(persistCtl.timer); persistCtl.timer = null; }
}

async function buildHeaderFallback(status, error) {
  let promptHash = null;
  try {
    if (tier1.prompt) promptHash = (await sha256Hex(new TextEncoder().encode(tier1.prompt))).slice(0, 8);
  } catch { /* ignore */ }
  return {
    id: tier1.id,
    ts: new Date().toISOString(),
    startedAt: tier1.startedAt,
    model: tier1.model,
    mode: tier1.mode || 'rha',
    projectId: tier1.projectId || tier1.id || null,
    parentId: tier1.parentId,
    // SET 103 — preserve raw prompt alongside hash (no reverse lookup exists).
    prompt: tier1.prompt ?? null,
    promptHash,
    status: status || 'interrupted',
    error: error || tier1.error || persistCtl.lastError || 'persist failed',
    title: '(persist fallback)',
    events: [],
    result: null,
    finalized: false,
    running: false,
    fallback: true,
    checkpointAt: new Date().toISOString(),
  };
}

/** SET 41a / 51 — loud finalize with ACK retry from last checkpoint, then header fallback. */
async function persistRunLoud() {
  if (!tier1.id) return;
  stopCheckpointTimer();
  const tryFinal = async () => {
    const record = buildRunRecord({ kind: 'final' });
    await sendPersist(record);
  };
  try {
    await tryFinal();
    return;
  } catch (e1) {
    const reason1 = e1 instanceof Error ? e1.message : String(e1);
    persistCtl.lastError = reason1;
    pushProviderEvent(`persist failed: ${reason1}`);
    notifyViaServiceWorker('Persist failed — retrying from checkpoint', reason1.slice(0, 120));
    try {
      // Retry from last ACK'd checkpoint snapshot when available (51b),
      // else rebuild final once more (still clone-sanitized).
      if (persistCtl.lastAckPayload) {
        const retry = cloneSafeForPersist({
          ...persistCtl.lastAckPayload,
          ...buildRunRecord({ kind: 'final' }),
          // Prefer the longer of checkpoint vs current events.
          events: (tier1.events.length >= (persistCtl.lastAckPayload.events?.length || 0))
            ? tier1.events
            : persistCtl.lastAckPayload.events,
        });
        await sendPersist(retry);
      } else {
        await tryFinal();
      }
      return;
    } catch (e2) {
      const reason2 = e2 instanceof Error ? e2.message : String(e2);
      persistCtl.lastError = reason2;
      pushProviderEvent(`persist failed: ${reason2}`);
      // SET 51c — header-only last resort (SW merges; does not wipe events).
      try {
        const fb = await buildHeaderFallback(
          tier1.cancelRequested ? 'cancelled' : 'interrupted',
          reason2,
        );
        await sendPersist(fb);
        pushProviderEvent('persist:fallback — header-only record saved');
      } catch (e3) {
        const reason3 = e3 instanceof Error ? e3.message : String(e3);
        pushProviderEvent(`persist failed: ${reason3}`);
        notifyViaServiceWorker('Persist failed — run log may be lost', reason3.slice(0, 120));
      }
    }
  }
}

/** SET 9 — attach cost estimate from OpenRouter feed (SW-cached). */
async function attachCostEstimate() {
  const m = tier1.metrics;
  if (!m || (m.tokensIn == null && m.tokensOut == null)) {
    tier1.cost = null;
    return;
  }
  try {
    const feed = await chrome.runtime.sendMessage({ action: 'pricing:table' });
    if (!feed || feed.unavailable) {
      tier1.cost = null;
      return;
    }
    const mod = await tier1Module();
    if (!mod.buildRunCostSnapshot) {
      tier1.cost = null;
      return;
    }
    tier1.cost = mod.buildRunCostSnapshot({
      modelId: tier1.model || '',
      tokensIn: m.tokensIn || 0,
      tokensOut: m.tokensOut || 0,
      feed,
      baseURL: tier1.baseURL || undefined,
    });
  } catch {
    tier1.cost = null;
  }
}

async function tier1Module() {
  if (!tier1Mod) tier1Mod = await import('./tier1.bundle.js');
  return tier1Mod;
}

/** Execute one built test program inside the sandboxed page. */
function sandboxRun(program) {
  return new Promise((resolve) => {
    const frame = document.getElementById('rha-sandbox');
    const id = crypto.randomUUID();
    const timer = setTimeout(() => {
      window.removeEventListener('message', onMsg);
      resolve({ total: 0, failures: [], crashed: 'suite execution timed out (60s)' });
    }, 60_000);
    const onMsg = (ev) => {
      const d = ev.data;
      if (!d || d.type !== 'rha-run-result' || d.id !== id) return;
      clearTimeout(timer);
      window.removeEventListener('message', onMsg);
      resolve(d.result);
    };
    window.addEventListener('message', onMsg);
    frame.contentWindow.postMessage({ type: 'rha-run-suite', id, program }, '*');
  });
}

/**
 * SET 40a — construct-only parse probe in the sandbox (CSP allows eval there).
 * Returns null on success, crash message on SyntaxError, or GATE_UNAVAILABLE.
 */
function sandboxParseProbe(program) {
  return new Promise((resolve) => {
    const frame = document.getElementById('rha-sandbox');
    if (!frame?.contentWindow) {
      resolve('GATE_UNAVAILABLE');
      return;
    }
    const id = crypto.randomUUID();
    const timer = setTimeout(() => {
      window.removeEventListener('message', onMsg);
      resolve('GATE_UNAVAILABLE');
    }, 15_000);
    const onMsg = (ev) => {
      const d = ev.data;
      if (!d || d.type !== 'rha-parse-result' || d.id !== id) return;
      clearTimeout(timer);
      window.removeEventListener('message', onMsg);
      resolve(d.error == null ? null : String(d.error));
    };
    window.addEventListener('message', onMsg);
    frame.contentWindow.postMessage({ type: 'rha-parse-probe', id, program }, '*');
  });
}

/**
 * SET 47a — module-eval probe in the sandbox (CSP allows eval there).
 * Returns null on clean load, crash message, or GATE_UNAVAILABLE.
 */
function sandboxModuleProbe(program) {
  return new Promise((resolve) => {
    const frame = document.getElementById('rha-sandbox');
    if (!frame?.contentWindow) {
      resolve('GATE_UNAVAILABLE');
      return;
    }
    const id = crypto.randomUUID();
    const timer = setTimeout(() => {
      window.removeEventListener('message', onMsg);
      resolve('GATE_UNAVAILABLE');
    }, 15_000);
    const onMsg = (ev) => {
      const d = ev.data;
      if (!d || d.type !== 'rha-module-result' || d.id !== id) return;
      clearTimeout(timer);
      window.removeEventListener('message', onMsg);
      resolve(d.error == null ? null : String(d.error));
    };
    window.addEventListener('message', onMsg);
    frame.contentWindow.postMessage({ type: 'rha-module-probe', id, program }, '*');
  });
}

let heartbeatTimer = null;
function startHeartbeat() {
  stopHeartbeat();
  // SET 22a — heartbeat no longer editorializes ("slow model"). Quiet-time
  // diagnosis lives in LocalLlmClient (probe host → busy/idle/unreachable).
  // This tick only notes silence if the provider watch has not spoken.
  heartbeatTimer = setInterval(() => {
    if (!tier1.running || !tier1.events.length) return;
    const last = tier1.events[tier1.events.length - 1];
    const quietMs = Date.now() - new Date(last.ts).getTime();
    if (quietMs > 90_000) {
      const m = last.message || '';
      if (/provider desync|still generating|provider unreachable|provider connection lost|provider recovered|provider degraded|^hang:|stage-transition spacing/i.test(m)) {
        return; // LocalLlmClient already reported honestly
      }
      tier1.events.push({
        ts: new Date().toISOString(),
        phase: last.phase,
        featureId: last.featureId,
        message: `⏳ still working — awaiting LLM (${Math.round(quietMs / 60000)}m quiet)`,
      });
    }
  }, 90_000);
}
function stopHeartbeat() {
  if (heartbeatTimer) { clearInterval(heartbeatTimer); heartbeatTimer = null; }
}

/** Σ passesPerFeature — authoritative cycle total (SET 14a). */
function derivePassesTotal(passesPerFeature) {
  if (!passesPerFeature || typeof passesPerFeature !== 'object') return 0;
  let sum = 0;
  for (const n of Object.values(passesPerFeature)) sum += Number(n) || 0;
  return sum;
}

/**
 * SET 14a — within a run, cycles/tokens/calls never decrease.
 * Returns merged metrics and updates tier1.monoFloor.
 */
function applyMonotonic(metrics) {
  if (!metrics) return metrics;
  const prev = tier1.monoFloor || {};
  const ppf = metrics.passesPerFeature;
  const derived = ppf && Object.keys(ppf).length > 0
    ? derivePassesTotal(ppf)
    : (Number(metrics.passesTotal) || 0);
  const floor = {
    passesTotal: Math.max(Number(prev.passesTotal) || 0, derived),
    tokensIn: Math.max(Number(prev.tokensIn) || 0, Number(metrics.tokensIn) || 0),
    tokensOut: Math.max(Number(prev.tokensOut) || 0, Number(metrics.tokensOut) || 0),
    llmCalls: Math.max(Number(prev.llmCalls) || 0, Number(metrics.llmCalls) || 0),
  };
  tier1.monoFloor = floor;
  return { ...metrics, ...floor };
}

/** Map LocalLlmClient op → pipeline phase for usage log lines. */
function phaseForOp(op) {
  if (op === 'encode' || op === 'probe') return 'encode';
  if (op === 'ir' || op === 'plan' || op === 'fill') return 'ir';
  if (op === 'build') return 'build';
  if (op === 'repair' || op === 'permute') return 'rha';
  return tier1.events.length ? tier1.events[tier1.events.length - 1].phase : 'build';
}

function fmtTok(n) {
  return (Number(n) || 0).toLocaleString('en-US');
}

/**
 * SET 28a — every call carries its OWN fully-formatted log line (stage,
 * purpose, candidate position, temp, attempt, tokens) built at the source of
 * truth (the client, which knows the real token counts). Push it as its own
 * event — never search for "the most recent event" to annotate. That
 * heuristic was the token-drift bug: a call's tokens could land on an
 * unrelated adjacent line (e.g. a 0-token superbuffer/substrate line).
 */
function onLlmUsage(usage, u) {
  usage.push(u);
  tier1.events.push({
    ts: u.ts || new Date().toISOString(),
    phase: phaseForOp(u.op),
    featureId: u.featureId ?? null,
    message: u.logLine || `llm call — ${u.op}: (${fmtTok(u.inputTokens)}→ / ${fmtTok(u.outputTokens)}← tok)`,
  });
  maybeCheckpoint();
}

function pushProviderEvent(message) {
  const last = tier1.events[tier1.events.length - 1];
  tier1.events.push({
    ts: new Date().toISOString(),
    phase: last?.phase || 'build',
    featureId: last?.featureId ?? null,
    message,
  });
}

/**
 * SET 29c — the SW notification path used to fail with an empty catch. Its
 * `tier1:notify` response now always reports what happened; surface that
 * into the pipeline event log so a blocked/misconfigured OS notification
 * shows up in the run instead of vanishing.
 */
// SET 67b — burst dedupe: identical notifications within 3s collapse to one
// (run d9752e89: ~46% of all log events were notify bookkeeping).
const notifyDedup = { key: '', at: 0 };
function notifyViaServiceWorker(title, message) {
  const key = `${title} ${message || ''}`;
  const now = Date.now();
  if (key === notifyDedup.key && now - notifyDedup.at < 3000) return;
  notifyDedup.key = key;
  notifyDedup.at = now;
  void chrome.runtime.sendMessage({ action: 'tier1:notify', title, message })
    .then(r => { if (r?.log) pushProviderEvent(r.log); })
    .catch(e => pushProviderEvent(`notify(sw): FAILED ${e instanceof Error ? e.message : String(e)}`));
}

function awaitTier1Resume() {
  if (!tier1.paused) return Promise.resolve();
  return new Promise(resolve => {
    tier1.pauseWaiters.push(resolve);
  });
}

async function tier1Run(payload) {
  const {
    prompt, corpusBase, provider, projectId, parentId, baseline,
    priorDroppedCaseNames, priorParsePoisonIncidents,
  } = payload;
  const mode = payload.mode === 'vanilla' || payload.mode === 'referee' ? payload.mode : 'rha';
  // SET 59b — HIL approval gates (site-initiated runs opt in explicitly;
  // popup runs stay straight-through so an unattended run can never hang).
  const supervised = payload.supervised === true;
  tier1.running = true;
  tier1.id = crypto.randomUUID().slice(0, 8);
  tier1.startedAt = new Date().toISOString();
  tier1.monoFloor = null;
  // SET 24a — a finished run's metrics must never leak into the next run's
  // display while it's still spinning up (see selectTier1StatusMetrics in
  // src/tier1/metricsHelpers.ts for the read-side half of this contract).
  tier1.metrics = null;
  tier1.liveMetrics = null;
  tier1.usage = [];
  tier1.prompt = prompt;
  tier1.model = provider.model || provider.resolvedModel || provider.baseURL || null;
  tier1.baseURL = provider.baseURL || null;
  tier1.mode = mode;
  tier1.cost = null;
  tier1.counterfactual = null;
  tier1.projectId = projectId || tier1.id; // root run founds the project
  tier1.parentId = parentId || null;
  tier1.events = [];
  tier1.result = null;
  tier1.error = null;
  tier1.cancelRequested = false;
  tier1.paused = false;
  tier1.pausedGate = null;
  tier1.pauseWaiters = [];
  persistCtl.lastAckAt = 0;
  persistCtl.lastAckEventCount = -1;
  persistCtl.lastAckPayload = null;
  persistCtl.lastError = null;
  persistCtl.inFlight = false;
  persistCtl.trace = [];
  startHeartbeat();
  startCheckpointTimer();
  // SET 51a — register the record in storage BEFORE any LLM work so a crash
  // can never leave "epoch counted, zero record".
  await persistCheckpoint('start');
  // Continuation: re-encode with the delivered baseline as context so the
  // new spec KEEPS every shipped feature and adds the new requirements.
  // RAW user prompt stays in tier1.prompt (silence); contract is appended
  // only onto the encode-facing string (SET 4a — recency wins).
  const userPrompt = baseline
    ? [
        baseline.prompt,
        '',
        'The product above is ALREADY DELIVERED with these features:',
        ...baseline.features.map(f => `- ${f.id} ${f.name}: ${f.description}`),
        '',
        'EXTEND the product: keep every delivered feature and add the following new requirements:',
        prompt,
      ].join('\n')
    : prompt;
  try {
    const mod = await tier1Module();
    // SET 40a / 47a — route parse + module probes through the sandbox
    // (offscreen CSP forbids new Function).
    if (typeof mod.setProgramParseProbe === 'function') {
      mod.setProgramParseProbe(sandboxParseProbe);
    }
    if (typeof mod.setModuleEvalProbe === 'function') {
      mod.setModuleEvalProbe(sandboxModuleProbe);
    }
    const usage = [];
    tier1.usage = usage;
    tier1.liveMetrics = null;
    const llm = new mod.LocalLlmClient(u => onLlmUsage(usage, u), undefined, {
      baseURL: provider.baseURL,
      apiKey: provider.apiKey || undefined,
      model: provider.model || undefined,
      onProviderEvent: pushProviderEvent,
      isCancelled: () => !!tier1.cancelRequested,
      isPaused: () => !!tier1.paused,
      onPause: () => { tier1.paused = true; },
      awaitResume: awaitTier1Resume,
    });
    let lastPhase = '';
    const notifyPhase = (e) => {
      tier1.events.push(e);
      if (e.phase !== lastPhase) {
        lastPhase = e.phase;
        const labels = {
          encode: 'Encoding — feature-coding the prompt',
          gate: 'Spec gate',
          ir: 'Freezing IR — test suites before code',
          build: mode === 'vanilla' ? 'Vanilla — single draw' : 'Building implementations',
          auth: 'Authenticating — executing frozen suites',
          rha: 'RHA — bounded repair',
          done: 'Pipeline complete',
        };
        notifyViaServiceWorker(labels[e.phase] || e.phase, e.message.slice(0, 120));
      }
      maybeCheckpoint();
    };

    if (mode === 'vanilla') {
      // SET 13 — no harness contract, no plan/gates/repair; one LLM call.
      tier1.contractVersion = null;
      tier1.corpus = { mode: 'vanilla' };
      tier1.result = await mod.runVanillaJob({
        prompt: userPrompt,
        llm,
        runSuite: async (files, test) => sandboxRun(mod.buildTestProgram(files, test)),
        isCancelled: () => !!tier1.cancelRequested,
        onMetrics: (m) => { tier1.liveMetrics = m; },
        onEvent: notifyPhase,
      });
      tier1.counterfactual = tier1.result?.counterfactual || null;
      tier1.metrics = applyMonotonic({
        ...(tier1.result?.metrics ?? {}),
        ...aggregateUsage(usage),
        model: tier1.model,
        mode: 'vanilla',
        startedAt: tier1.startedAt,
      });
    } else {
      let gates;
      let contract = mod.HARNESS_CONTRACT_SYSTEM;
      let appVersion = 'offline';
      // Substrate lessons: corpus-published + locally distilled, matched into
      // repair prompts by classKey inside the runner.
      let lessons = [];
      try {
        const corpus = await mod.fetchCorpus(corpusBase || mod.DEFAULT_CORPUS_BASE);
        tier1.corpus = { appVersion: corpus.manifest.appVersion, generatedAt: corpus.manifest.generatedAt };
        appVersion = corpus.manifest.appVersion || appVersion;
        if (corpus.prompts?.harnessContract) contract = corpus.prompts.harnessContract;
        for (const l of corpus.lessons ?? []) {
          lessons.push({ classKey: l.classKey, idiom: l.idiom, resolution: l.resolution, ts: l.ts || '' });
        }
        const d = corpus.gates?.defaults ?? {};
        gates = {
          gateRounds: d.gateRounds,
          stallLimit: d.stallLimit,
          progressStall: d.progressStall,
          // Corpus ceiling applies, capped: a popup-hosted run shouldn't grind
          // a 20-pass ceiling per feature by default.
          maxPasses: Math.min(Number(d.maxPasses) || 8, 10),
        };
      } catch (e) {
        tier1.corpus = { offline: true, error: e.message };
        // SET 64b — starvation must be LOUD: a corpus-less run fights without
        // templates or lessons, and the operator deserves to know at second 0.
        tier1.events.push({
          ts: new Date().toISOString(), phase: 'encode', featureId: null,
          message: `corpus unavailable — substrate-starved run (templates/lessons absent): ${e.message}`,
        });
      }
      try {
        const local = await chrome.runtime.sendMessage({ action: 'lessons:all' });
        lessons = [...lessons, ...(local?.lessons ?? [])];
      } catch { /* SW asleep — corpus lessons still apply */ }
      const contractHash = await sha256Hex(new TextEncoder().encode(contract));
      const contractVersion = `${appVersion}+${contractHash.slice(0, 16)}`;
      tier1.contractVersion = contractVersion;
      const encodePrompt = mod.composeEncodePrompt
        ? mod.composeEncodePrompt(userPrompt, contract)
        : [userPrompt, contract].join('\n\n');
      // SET 64 — metasupercache: load prior epochs' corpse hashes from the SW
      // (offscreen has no chrome.storage), batch candidate records back.
      let metaCorpseHashes = [];
      try {
        const loaded = await chrome.runtime.sendMessage({ action: 'tier1:metaSb-load' });
        if (Array.isArray(loaded?.corpseHashes)) metaCorpseHashes = loaded.corpseHashes;
      } catch { /* SW asleep — run proceeds without the cross-run cache */ }
      // SET 85 — the observatory corpus: load prior observations, collect new
      // ones, save the merged append-only set at the end of the run.
      let priorObservations = [];
      try {
        const loaded = await chrome.runtime.sendMessage({ action: 'tier1:observations-load' });
        if (Array.isArray(loaded?.observations)) priorObservations = loaded.observations;
      } catch { /* SW asleep — the run simply starts a fresh corpus */ }
      const observationsSeen = [];
      const metaSbPending = [];
      let metaSbRefusedOnce = false;
      const flushMetaSb = async () => {
        if (!metaSbPending.length) return;
        const batch = metaSbPending.splice(0);
        try {
          const res = await chrome.runtime.sendMessage({
            action: 'tier1:metaSb-append', runId: tier1.id, records: batch,
          });
          if (res?.refused && !metaSbRefusedOnce) {
            metaSbRefusedOnce = true;
            tier1.events.push({
              ts: new Date().toISOString(), phase: 'rha', featureId: null,
              message: `metaSb write refused: ${res.bytes} bytes exceeds cap (state kept)`,
            });
          }
        } catch { /* SW asleep — records dropped, run unaffected */ }
      };
      tier1.result = await mod.runTier1Job({
        prompt: userPrompt,
        encodePrompt,
        contractVersion,
        rawPrompt: prompt,
        llm,
        gates,
        runSuite: async (files, test) => sandboxRun(mod.buildTestProgram(files, test)),
        isCancelled: () => !!tier1.cancelRequested,
        // SET 59b — approval gates: pause + notify, resume via tier1:resume.
        onPhaseGate: async (gate) => {
          if (!supervised || tier1.cancelRequested) return;
          const label = gate === 'ir-contract'
            ? 'IR contract frozen — awaiting your approval before build'
            : 'Build complete — approve to authenticate & repair';
          tier1.paused = true;
          tier1.pausedGate = gate;
          tier1.events.push({
            ts: new Date().toISOString(),
            phase: gate === 'ir-contract' ? 'ir' : 'build',
            featureId: null,
            message: `gate: ${label}`,
          });
          notifyViaServiceWorker('Approval required', label);
          maybeCheckpoint();
          await awaitTier1Resume();
          tier1.pausedGate = null;
        },
        onMetrics: (m) => { tier1.liveMetrics = m; },
        lessons,
        // SET 37g / 38c — continue-project lineage from SW.
        priorDroppedCaseNames: Array.isArray(priorDroppedCaseNames) ? priorDroppedCaseNames : [],
        priorParsePoisonIncidents: Number(priorParsePoisonIncidents) || 0,
        onLesson: (l) => {
          void chrome.runtime.sendMessage({ action: 'lessons:add', lesson: l }).catch(() => {});
        },
        // SET 17 — clade-promotion proposals (never auto-admitted).
        onCladeCandidate: (proposal) => {
          void chrome.runtime.sendMessage({ action: 'clade-candidates:add', proposal }).catch(() => {});
        },
        // SET 64 — cross-run candidate memory (corpse cache in, records out).
        metaSb: { corpseHashes: metaCorpseHashes },
        onMetaCandidate: (rec) => {
          metaSbPending.push(rec);
          if (metaSbPending.length >= 10) void flushMetaSb();
        },
        observations: priorObservations,
        onObservation: (o) => { observationsSeen.push(o); },
        // SET 68 — judgment gates. Supervised: pause on the evidence card and
        // await the operator's decision (license). Unsupervised (⚡ opt-out):
        // ONE fresh decoupled LLM ruling over the identical card, parsed
        // deterministically — unparseable → drop (fail-safe). Rulings never
        // bypass the runner's mechanical validators.
        onJudgment: async (evidence) => {
          if (tier1.cancelRequested) return null;
          if (supervised) {
            tier1.paused = true;
            tier1.pausedGate = 'judgment';
            tier1.judgmentCard = evidence;
            tier1.events.push({
              ts: new Date().toISOString(), phase: 'rha', featureId: evidence.featureId,
              message: `gate: judgment required — case "${evidence.caseName}" awaits your ruling`,
            });
            notifyViaServiceWorker('Judgment required', `case "${evidence.caseName}" — amend / direct / drop`);
            maybeCheckpoint();
            await awaitTier1Resume();
            tier1.pausedGate = null;
            tier1.judgmentCard = null;
            const d = tier1.resumeDecision;
            tier1.resumeDecision = null;
            if (!d || !['amend', 'direct', 'drop'].includes(d.action)) return null;
            return { caseName: evidence.caseName, action: d.action, intentText: d.intentText, source: 'operator' };
          }
          try {
            if (typeof llm.judgeRuling !== 'function') return null;
            const raw = await llm.judgeRuling(mod.formatJudgmentPrompt(evidence));
            const parsed = mod.parseLlmRuling(raw);
            if (!parsed) return { caseName: evidence.caseName, action: 'drop', source: 'llm' };
            return { caseName: evidence.caseName, ...parsed, source: 'llm' };
          } catch {
            return { caseName: evidence.caseName, action: 'drop', source: 'llm' };
          }
        },
        onEvent: notifyPhase,
      });
      await flushMetaSb();
      if (observationsSeen.length) {
        try {
          await chrome.runtime.sendMessage({
            action: 'tier1:observations-save', observations: observationsSeen,
          });
        } catch { /* SW asleep — corpus keeps its prior state */ }
      }
      tier1.metrics = applyMonotonic({
        ...(tier1.result?.metrics ?? {}),
        ...aggregateUsage(usage),
        model: tier1.model,
        mode: 'rha',
        startedAt: tier1.startedAt,
      });
    }
    await attachCostEstimate();
    // SET 22c — surface degradation warns onto the run problem list.
    if (llm.providerProblems?.length && tier1.result) {
      tier1.result.problems = [...(tier1.result.problems || []), ...llm.providerProblems];
    }
  } catch (e) {
    tier1.error = e instanceof Error ? e.message : String(e);
  } finally {
    tier1.running = false;
    tier1.paused = false;
    tier1.judgmentCard = null;
    tier1.resumeDecision = null;
    const waiters = tier1.pauseWaiters.splice(0);
    for (const w of waiters) w();
    stopHeartbeat();
    // The user is now "prompted": export/continue on success, act on failure.
    const n = tier1.result?.problems?.length ?? 0;
    notifyViaServiceWorker(
      tier1.error ? 'Run failed — action needed'
        : n ? `Run complete — ${n} unresolved problem${n === 1 ? '' : 's'}`
        : 'Run complete — artifact ready',
      tier1.error
        ? tier1.error.slice(0, 120)
        : `${tier1.result?.spec?.title ?? ''} — download or continue the project in the app.`,
    );
    await persistRunLoud();
  }
}

/** Tokens total + per pipeline stage + per-call max/avg from usage records. */
function aggregateUsage(usage) {
  const perStage = {};
  let tokensIn = 0, tokensOut = 0;
  let maxIn = 0, maxOut = 0;
  let minIn = null, minOut = null;
  for (const u of usage) {
    const tin = u.inputTokens || 0;
    const tout = u.outputTokens || 0;
    tokensIn += tin;
    tokensOut += tout;
    if (tin > maxIn) maxIn = tin;
    if (tout > maxOut) maxOut = tout;
    if (minIn == null || tin < minIn) minIn = tin;
    if (minOut == null || tout < minOut) minOut = tout;
    const s = perStage[u.op] ?? (perStage[u.op] = { calls: 0, tokensIn: 0, tokensOut: 0 });
    s.calls += 1;
    s.tokensIn += tin;
    s.tokensOut += tout;
  }
  const n = usage.length;
  return {
    llmCalls: n, tokensIn, tokensOut, perStage,
    maxIn: n ? maxIn : 0,
    maxOut: n ? maxOut : 0,
    minIn: n ? (minIn ?? 0) : 0,
    minOut: n ? (minOut ?? 0) : 0,
    avgIn: n ? Math.round(tokensIn / n) : 0,
    avgOut: n ? Math.round(tokensOut / n) : 0,
    // Modular per-agent split: a web run has ONE operator today; the array
    // shape is the contract multi-agent rosters fill in later.
    agents: [{
      id: 'operator',
      label: tier1.model || 'operator',
      calls: n,
      tokensIn, tokensOut, perStage,
    }],
  };
}

async function tier1Handle(msg) {
  switch (msg.action) {
    case 'tier1:run': {
      if (tier1.running) return { error: 'A Tier 1 job is already running' };
      void tier1Run(msg.payload); // fire and forget; poll tier1:status
      return { ok: true };
    }
    case 'tier1:cancel': {
      if (!tier1.running) return { error: 'No job is running' };
      tier1.cancelRequested = true;
      // Cancel also clears pause so awaitResume waiters unblock into cancel.
      if (tier1.paused) {
        tier1.paused = false;
        const waiters = tier1.pauseWaiters.splice(0);
        for (const w of waiters) w();
      }
      tier1.events.push({
        ts: new Date().toISOString(), phase: 'done', featureId: null,
        message: '🛑 cancel requested — stopping after the current draw completes',
      });
      return { ok: true };
    }

    case 'tier1:resume': {
      if (!tier1.running) return { error: 'No job is running' };
      if (!tier1.paused) return { ok: true, paused: false };
      // SET 68 — a judgment-gate resume carries the operator's decision.
      if (msg.decision && typeof msg.decision === 'object') {
        tier1.resumeDecision = {
          caseName: String(msg.decision.caseName ?? ''),
          action: String(msg.decision.action ?? ''),
          intentText: msg.decision.intentText ? String(msg.decision.intentText) : undefined,
        };
      }
      tier1.paused = false;
      tier1.pausedGate = null;
      const waiters = tier1.pauseWaiters.splice(0);
      for (const w of waiters) w();
      tier1.events.push({
        ts: new Date().toISOString(), phase: 'done', featureId: null,
        message: 'run resumed — token issuance continuing',
      });
      return { ok: true, paused: false };
    }

    case 'tier1:hydrate': {
      if (tier1.running) return { error: 'A job is running — wait for it to finish' };
      const r = msg.record;
      if (!r?.id) return { error: 'empty record' };
      tier1.id = r.id;
      tier1.startedAt = r.startedAt || r.events?.[0]?.ts || r.ts || null;
      tier1.monoFloor = null;
      tier1.prompt = r.prompt || null;
      tier1.model = r.model || null;
      tier1.mode = r.mode || 'rha';
      tier1.metrics = r.metrics || null;
      tier1.cost = r.cost || null;
      tier1.counterfactual = r.counterfactual || r.result?.counterfactual || null;
      tier1.projectId = r.projectId || r.id;
      tier1.parentId = r.parentId || null;
      tier1.events = r.events || [];
      tier1.corpus = r.corpus || null;
      tier1.contractVersion = r.contractVersion || r.result?.contractVersion || null;
      tier1.result = r.result || null;
      tier1.error = r.error || null;
      tier1.running = false;
      return { ok: true, id: r.id };
    }

    case 'tier1:status': {
      // SET 24a — mirrors selectTier1StatusMetrics (src/tier1/metricsHelpers.ts):
      // while running, ALWAYS derive live metrics from liveMetrics+usage — never
      // prefer tier1.metrics, which can still hold a PRIOR run's finished result
      // for the brief window between tier1Run() starting and its first onMetrics.
      let metrics;
      if (tier1.running) {
        // Merge runner snapshot + usage; monoFloor prevents mid-run dips.
        metrics = applyMonotonic({
          ...(tier1.liveMetrics ?? {}),
          ...aggregateUsage(tier1.usage ?? []),
          model: tier1.model,
          mode: tier1.mode,
          startedAt: tier1.startedAt,
          live: true,
        });
      } else {
        metrics = tier1.metrics;
      }
      return {
        running: tier1.running,
        paused: !!tier1.paused,
        pausedGate: tier1.pausedGate || null,
        judgmentCard: tier1.judgmentCard || null,
        id: tier1.id,
        startedAt: tier1.startedAt,
        prompt: tier1.prompt,
        model: tier1.model,
        mode: tier1.mode || 'rha',
        metrics,
        cost: tier1.cost,
        counterfactual: tier1.counterfactual,
        // SET 47g — always bind projectId (root founds project = run id).
        projectId: tier1.projectId || tier1.id || null,
        corpus: tier1.corpus,
        contractVersion: tier1.contractVersion || tier1.result?.contractVersion || null,
        // SET 47d — running vault version from the extension that owns this doc.
        // SET 59a — getManifest is NOT a function in every Chromium fork's
        // offscreen context (Comet). One unguarded call here killed the whole
        // status response — and tier1:live with it — on every poll.
        vaultVersion: (typeof chrome?.runtime?.getManifest === 'function'
          ? chrome.runtime.getManifest().version
          : null),
        // Full history — the log is the audit trail; never window it.
        events: tier1.events,
        totalEvents: tier1.events.length,
        error: tier1.error,
        hasResult: !!tier1.result,
        summary: tier1.result ? {
          title: tier1.result.spec.title,
          features: tier1.result.spec.features.length,
          suites: tier1.result.frozenTests.length,
          problems: tier1.result.problems,
        } : null,
      };
    }
    case 'tier1:export': {
      if (!tier1.result) return { error: 'No completed Tier 1 job to export' };
      const mod = await tier1Module();
      const zip = await mod.buildRepoZip(tier1.result);
      let b64 = '';
      for (let i = 0; i < zip.length; i += 0x8000) {
        b64 += String.fromCharCode(...zip.subarray(i, i + 0x8000));
      }
      const name = (tier1.result.spec.title || 'rha-artifact')
        .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      return { ok: true, b64: btoa(b64), name: `${name}.zip`, bytes: zip.length };
    }
    default:
      return { error: `Unknown tier1 action: ${msg.action}` };
  }
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (!msg || msg.target !== 'offscreen-tier1') return;
  tier1Handle(msg).then(sendResponse).catch(e => sendResponse({ error: e.message }));
  return true;
});

async function handle(msg) {
  switch (msg.action) {
    case 'deploy:status': {
      const handle = await loadDeployHandle();
      if (!handle) return { ok: true, hasHandle: false, folderName: null, granted: false };
      const perm = await handle.queryPermission({ mode: 'readwrite' });
      return {
        ok: true,
        hasHandle: true,
        folderName: handle.name,
        granted: perm === 'granted',
      };
    }

    case 'deploy:ensure': {
      const handle = await loadDeployHandle();
      await ensureWritePermission(handle);
      return { ok: true, folderName: handle.name };
    }

    case 'deploy:write-file': {
      assertSafeRelPath(msg.path);
      const handle = await loadDeployHandle();
      await ensureWritePermission(handle);
      const bytes = base64ToBytes(msg.dataBase64);
      if (msg.sha256) {
        const actual = await sha256Hex(bytes);
        if (actual !== msg.sha256) throw new Error(`sha256 mismatch for ${msg.path}`);
      }
      await writeRelativeFile(handle, msg.path, bytes);
      return { ok: true, path: msg.path, bytes: bytes.length };
    }

    case 'deploy:write-begin': {
      assertSafeRelPath(msg.path);
      const total = Number(msg.totalChunks);
      if (!Number.isInteger(total) || total < 1 || total > 10_000) {
        throw new Error('invalid totalChunks');
      }
      pending.set(msg.path, {
        chunks: Array.from({ length: total }, () => null),
        sha256: msg.sha256 || null,
        totalBytes: Number(msg.totalBytes) || 0,
      });
      return { ok: true };
    }

    case 'deploy:write-chunk': {
      assertSafeRelPath(msg.path);
      const entry = pending.get(msg.path);
      if (!entry) throw new Error(`no pending write for ${msg.path}`);
      const idx = Number(msg.index);
      if (!Number.isInteger(idx) || idx < 0 || idx >= entry.chunks.length) {
        throw new Error('bad chunk index');
      }
      entry.chunks[idx] = base64ToBytes(msg.dataBase64);
      return { ok: true };
    }

    case 'deploy:write-end': {
      assertSafeRelPath(msg.path);
      const entry = pending.get(msg.path);
      if (!entry) throw new Error(`no pending write for ${msg.path}`);
      if (entry.chunks.some(c => !c)) throw new Error(`incomplete chunks for ${msg.path}`);
      const totalLen = entry.chunks.reduce((n, c) => n + c.length, 0);
      const bytes = new Uint8Array(totalLen);
      let offset = 0;
      for (const c of entry.chunks) {
        bytes.set(c, offset);
        offset += c.length;
      }
      pending.delete(msg.path);
      const expect = msg.sha256 || entry.sha256;
      if (expect) {
        const actual = await sha256Hex(bytes);
        if (actual !== expect) throw new Error(`sha256 mismatch for ${msg.path}`);
      }
      const handle = await loadDeployHandle();
      await ensureWritePermission(handle);
      await writeRelativeFile(handle, msg.path, bytes);
      return { ok: true, path: msg.path, bytes: bytes.length };
    }

    default:
      return { error: `unknown offscreen action: ${msg.action}` };
  }
}
