/**
 * HTTP surface: REST + SSE. Serves the built web UI from web/dist.
 */
import express from 'express';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JobManager } from './jobs';
import { Telemetry } from './telemetry';
import { createAdminRouter, createUserAdminRouter, resolveAdminConfig } from './admin';
import {
  isLegacyInstall,
  latestRelease,
  readReleaseFile,
  versionPayload,
} from './update';
import { VERSION } from '../version';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const DATA_DIR = path.join(ROOT, 'data');

// Load .env if present (ANTHROPIC_API_KEY, RHA_MODEL, ...). Values already in
// the environment win.
try {
  process.loadEnvFile(path.join(ROOT, '.env'));
} catch {
  /* no .env — fine; the SDK also resolves `ant auth login` profiles */
}

const PORT = Number(process.env.PORT || 4100);

const app = express();
app.use(express.json({ limit: '1mb' }));

// Allow Chrome extensions and localhost origins to reach the API.
app.use((req, res, next) => {
  const origin = req.headers.origin || '';
  if (origin.startsWith('chrome-extension://') || origin.startsWith('http://localhost') || origin.startsWith('http://127.0.0.1')) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,PUT,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') { res.sendStatus(204); return; }
  next();
});

const telemetry = new Telemetry(DATA_DIR);
const manager = new JobManager(telemetry);

// Count page views only — never assets, API calls, or the admin panel. The
// User-Agent is read here, used to classify human vs bot, and discarded; only
// the resulting +1 is kept. No IP, path, or identifier is recorded.
const adminCfg = resolveAdminConfig(DATA_DIR);
app.use((req, res, next) => {
  if (
    req.method === 'GET' &&
    !req.path.startsWith(`/${adminCfg.slug}`) &&
    !req.path.startsWith('/admin') &&
    (req.path === '/' || req.path.endsWith('.html'))
  ) {
    telemetry.recordHit(req.headers['user-agent']);
  }
  next();
});

// User-facing telemetry (stable path) + owner admin (secret slug).
app.use('/admin', createUserAdminRouter(telemetry));
// The owner admin panel: mounted at its secret slug, before the SPA catch-all.
app.use(`/${adminCfg.slug}`, createAdminRouter(adminCfg, telemetry, { root: ROOT, dataDir: DATA_DIR }));

app.get('/api/meta', async (_req, res) => {
  const mock = process.env.MOCK_LLM === '1';
  const local = process.env.LOCAL_LLM === '1';
  const localUrl = (process.env.LOCAL_LLM_URL || 'http://localhost:1234/v1').replace(/\/$/, '');

  let model: string;
  if (mock) {
    model = 'mock fixture (URL Shortener Library — prompt is ignored)';
  } else if (local) {
    try {
      const r = await fetch(`${localUrl}/models`);
      const j = await r.json() as { data: { id: string }[] };
      model = j.data?.[0]?.id ?? 'unknown';
    } catch {
      model = 'unreachable';
    }
    model = `${model} @ ${localUrl}`;
  } else {
    model = process.env.RHA_MODEL || 'claude-opus-4-8';
  }

  res.json({
    mock,
    local,
    model,
    version: VERSION,
    legacy: isLegacyInstall(ROOT),
  });
});

app.get('/api/version', (_req, res) => {
  res.json(versionPayload(ROOT, DATA_DIR));
});

app.get('/api/update/latest', (req, res) => {
  const payload = versionPayload(ROOT, DATA_DIR);
  if (!payload.approved) {
    res.status(204).end();
    return;
  }
  const latest = latestRelease(ROOT);
  if (!latest) {
    res.status(204).end();
    return;
  }
  const base = `${req.protocol}://${req.get('host')}`;
  res.json({
    version: latest.version,
    url: `${base}/api/update/artifact/${encodeURIComponent(latest.version)}`,
    hash: latest.hash,
  });
});

app.get('/api/update/artifact/:version', (req, res) => {
  const version = String(req.params.version || '');
  const entry = readReleaseFile(ROOT).history.find(h => h.version === version);
  if (!entry) {
    res.status(404).json({ error: 'unknown release' });
    return;
  }
  const file = path.join(ROOT, entry.artifact);
  if (!fs.existsSync(file)) {
    res.status(404).json({ error: 'artifact missing on this instance' });
    return;
  }
  res.download(file, `rha-wrapper-${entry.version}.zip`);
});

/**
 * Hot-reload provider config pushed from the Chrome extension.
 * Updates process.env in-memory — no restart, no .env rewrite.
 * API key sent only over localhost; never logged or forwarded externally.
 */
app.post('/api/provider', (req, res) => {
  const { type, baseURL, modelOverride, apiKey } = req.body ?? {};

  // Clear all provider flags first so no stale config leaks across switches.
  delete process.env.MOCK_LLM;
  delete process.env.LOCAL_LLM;
  delete process.env.LOCAL_LLM_URL;
  delete process.env.LOCAL_LLM_MODEL;
  delete process.env.LLM_API_KEY;
  delete process.env.RHA_MODEL;

  switch (type) {
    case 'claude':
      if (apiKey)        process.env.ANTHROPIC_API_KEY = apiKey;
      if (modelOverride) process.env.RHA_MODEL         = modelOverride;
      break;
    case 'openai-compat':
      // OpenAI, Gemini (OpenAI-compat endpoint), OpenRouter, LM Studio, Ollama —
      // one client, distinguished only by base URL + key + model.
      process.env.LOCAL_LLM = '1';
      if (baseURL)       process.env.LOCAL_LLM_URL   = baseURL;
      if (modelOverride) process.env.LOCAL_LLM_MODEL = modelOverride;
      if (apiKey)        process.env.LLM_API_KEY     = apiKey;
      break;
    case 'mock':
      process.env.MOCK_LLM = '1';
      break;
    default:
      res.status(400).json({ error: `Unknown type: ${type}` });
      return;
  }

  res.json({ ok: true, type });
});

/** Deterministic fingerprint of the bundled (or override) extension for mismatch UI. */
function hashExtensionTree(dir: string): string {
  const files: string[] = [];
  const walk = (d: string) => {
    for (const name of fs.readdirSync(d).sort()) {
      if (name === '.DS_Store' || name === 'node_modules') continue;
      const p = path.join(d, name);
      const st = fs.statSync(p);
      if (st.isDirectory()) walk(p);
      else files.push(p);
    }
  };
  walk(dir);
  const h = createHash('sha256');
  for (const f of files) {
    const rel = path.relative(dir, f).split(path.sep).join('/');
    h.update(rel);
    h.update('\0');
    h.update(fs.readFileSync(f));
    h.update('\0');
  }
  return h.digest('hex');
}

function resolveExtensionMeta(): { version: string; hash: string } | null {
  const override = path.join(DATA_DIR, 'extension-override.zip');
  if (fs.existsSync(override)) {
    try {
      const raw = execFileSync('unzip', ['-p', override, 'manifest.json'], { timeout: 10_000 });
      const version = String((JSON.parse(raw.toString('utf8')) as { version?: string }).version ?? '');
      const hash = createHash('sha256').update(fs.readFileSync(override)).digest('hex');
      return { version, hash };
    } catch {
      /* fall through to bundled */
    }
  }
  const src = path.join(ROOT, 'extension');
  const manifestPath = path.join(src, 'manifest.json');
  if (!fs.existsSync(manifestPath)) return null;
  const version = String((JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as { version?: string }).version ?? '');
  return { version, hash: hashExtensionTree(src) };
}

const extensionMeta = resolveExtensionMeta();

app.get('/api/extension/meta', (_req, res) => {
  if (!extensionMeta) {
    res.status(404).json({ error: 'extension not bundled with this build' });
    return;
  }
  res.json(extensionMeta);
});

// Ship the Provider Vault Chrome extension with the app: the user downloads
// the zip here, extracts it, and loads it unpacked at chrome://extensions.
// An admin-uploaded override (data/extension-override.zip) takes precedence
// over the bundled folder, so the plugin can be updated without a redeploy.
app.get('/api/extension.zip', (_req, res) => {
  telemetry.recordDownload();
  const override = path.join(DATA_DIR, 'extension-override.zip');
  if (fs.existsSync(override)) {
    res.download(override, 'rha-provider-vault.zip');
    return;
  }
  const src = path.join(ROOT, 'extension');
  if (!fs.existsSync(src)) {
    res.status(404).json({ error: 'extension not bundled with this build' });
    return;
  }
  const out = path.join(os.tmpdir(), `rha-extension-${Date.now()}.zip`);
  try {
    execFileSync('zip', ['-qr', out, '.', '-x', 'node_modules/*', '-x', '.DS_Store'], {
      cwd: src,
      timeout: 30_000,
    });
  } catch (e) {
    res.status(500).json({ error: `zip failed: ${e instanceof Error ? e.message : String(e)}` });
    return;
  }
  res.download(out, 'rha-provider-vault.zip', () => {
    try { fs.unlinkSync(out); } catch { /* ignore */ }
  });
});

// The app serves ITSELF: a self-hosting bundle of this instance's own source
// plus one-click launchers (run.command / run.sh / run.bat) and the prebuilt
// web UI. Download → extract → double-click → your own instance, with its own
// copy of this endpoint. Node 20+ is the single prerequisite.
app.get('/api/app.zip', (_req, res) => {
  telemetry.recordDownload();
  const out = path.join(os.tmpdir(), `rha-app-${Date.now()}.zip`);
  try {
    execFileSync('zip', [
      '-qr', out, '.',
      '-x', 'node_modules/*', '-x', '*/node_modules/*',
      '-x', '.git/*', '-x', 'workspaces/*', '-x', 'data/*',
      '-x', '.env', '-x', '*.log', '-x', '.DS_Store', '-x', '*/.DS_Store',
    ], { cwd: ROOT, timeout: 120_000 });
  } catch (e) {
    res.status(500).json({ error: `zip failed: ${e instanceof Error ? e.message : String(e)}` });
    return;
  }
  res.download(out, 'rha-wrapper-selfhost.zip', () => {
    try { fs.unlinkSync(out); } catch { /* ignore */ }
  });
});

app.post('/api/jobs', (req, res) => {
  const prompt = String(req.body?.prompt ?? '').trim();
  if (!prompt) {
    res.status(400).json({ error: 'prompt is required' });
    return;
  }
  const state = manager.create(prompt, Boolean(req.body?.autopilot));
  res.status(201).json(publicState(state));
});

app.get('/api/jobs', (_req, res) => {
  res.json(manager.list().map(publicState));
});

// History management: clear all (non-active) jobs.
app.delete('/api/jobs', (_req, res) => {
  res.json({ ok: true, deleted: manager.clearAll() });
});

app.delete('/api/jobs/:id', (req, res) => {
  const out = manager.delete(req.params.id);
  if (!out.ok) {
    res.status(out.error === 'job not found' ? 404 : 409).json({ error: out.error });
    return;
  }
  res.json({ ok: true });
});

app.patch('/api/jobs/:id', (req, res) => {
  const title = String(req.body?.title ?? '').trim();
  if (!title) {
    res.status(400).json({ error: 'title is required' });
    return;
  }
  const out = manager.rename(req.params.id, title);
  if (!out.ok) {
    res.status(404).json({ error: out.error });
    return;
  }
  res.json({ ok: true });
});

app.put('/api/jobs/order', (req, res) => {
  const ids = req.body?.ids;
  if (!Array.isArray(ids) || !ids.every(x => typeof x === 'string')) {
    res.status(400).json({ error: 'ids must be an array of job ids' });
    return;
  }
  manager.reorder(ids);
  res.json({ ok: true });
});

app.get('/api/jobs/:id', (req, res) => {
  const state = manager.get(req.params.id);
  if (!state) {
    res.status(404).json({ error: 'job not found' });
    return;
  }
  res.json(publicState(state));
});

// Input-gate operator levers: re-evaluate (resample the judge) or override
// (proceed on manual authentication). Both act only on a blocked gate.
app.post('/api/jobs/:id/reassess', (req, res) => {
  const out = manager.reassess(req.params.id);
  if (!out.ok) {
    res.status(out.error === 'job not found' ? 404 : 409).json({ error: out.error });
    return;
  }
  res.json({ ok: true });
});

app.post('/api/jobs/:id/override', (req, res) => {
  const out = manager.overrideGate(req.params.id);
  if (!out.ok) {
    res.status(out.error === 'job not found' ? 404 : 409).json({ error: out.error });
    return;
  }
  res.json({ ok: true });
});

app.post('/api/jobs/:id/approve', (req, res) => {
  const gate = req.body?.gate;
  if (gate !== 'ir' && gate !== 'build') {
    res.status(400).json({ error: 'gate must be "ir" or "build"' });
    return;
  }
  const out = manager.approve(req.params.id, gate);
  if (!out.ok) {
    res.status(409).json({ error: out.error });
    return;
  }
  res.json({ ok: true });
});

app.get('/api/jobs/:id/ledger', (req, res) => {
  const csv = manager.ledgerCsv(req.params.id);
  if (csv === null) {
    res.status(404).json({ error: 'no ledger for this job yet' });
    return;
  }
  res.type('text/csv').send(csv);
});

// Dense machine-readable LLM I/O trace (JSONL): exact prompts + raw responses
// for every call in the run. Separate from the human audit log.
app.get('/api/jobs/:id/debug.jsonl', (req, res) => {
  const state = manager.get(req.params.id);
  const file = state && path.join(state.workspaceDir, '.rha-debug.jsonl');
  if (!file || !fs.existsSync(file)) {
    res.status(404).json({ error: 'no debug trace for this job yet' });
    return;
  }
  res.type('application/x-ndjson').download(file, `rha-debug-${state!.id}.jsonl`);
});

// Export the artifact: the full workspace including tests, .supergit and the
// git history (the supergit substrate travels with the code). node_modules
// (vitest cache) is excluded.
app.get('/api/jobs/:id/artifact.zip', (req, res) => {
  const state = manager.get(req.params.id);
  if (!state || !fs.existsSync(state.workspaceDir)) {
    res.status(404).json({ error: 'no workspace for this job' });
    return;
  }
  const out = path.join(os.tmpdir(), `rha-artifact-${state.id}-${Date.now()}.zip`);
  try {
    execFileSync('zip', ['-qr', out, '.', '-x', 'node_modules/*'], {
      cwd: state.workspaceDir,
      timeout: 60_000,
    });
  } catch (e) {
    res.status(500).json({ error: `zip failed: ${e instanceof Error ? e.message : String(e)}` });
    return;
  }
  const nice = (state.title || 'artifact').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  res.download(out, `${nice || 'artifact'}-${state.id}.zip`, () => {
    try { fs.unlinkSync(out); } catch { /* ignore */ }
  });
});

app.get('/api/jobs/:id/events', (req, res) => {
  const state = manager.get(req.params.id);
  if (!state) {
    res.status(404).json({ error: 'job not found' });
    return;
  }
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  const send = (ev: unknown) => res.write(`data: ${JSON.stringify(ev)}\n\n`);
  for (const ev of state.events) send(ev); // replay history
  const unsubscribe = manager.subscribe(req.params.id, send);
  const heartbeat = setInterval(() => res.write(': hb\n\n'), 15_000);
  req.on('close', () => {
    clearInterval(heartbeat);
    unsubscribe();
  });
});

// Strip server-internal fields and cap event replay in list payloads.
function publicState(state: ReturnType<JobManager['get']> & object) {
  const { events, ...rest } = state as any;
  return { ...rest, eventCount: events.length };
}

// --- static web UI ---------------------------------------------------------
const webDist = path.join(ROOT, 'web', 'dist');
if (fs.existsSync(webDist)) {
  app.use(express.static(webDist));
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api/')) {
      res.sendFile(path.join(webDist, 'index.html'));
    } else {
      next();
    }
  });
}

app.listen(PORT, () => {
  const mode = process.env.MOCK_LLM === '1' ? 'MOCK' : 'LIVE';
  // eslint-disable-next-line no-console
  console.log(`rha-wrapper listening on http://localhost:${PORT} [${mode} llm, model ${process.env.RHA_MODEL || 'claude-opus-4-8'}]`);
});
