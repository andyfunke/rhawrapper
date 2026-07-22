/**
 * HTTP surface: REST + SSE. Serves the built web UI from web/dist.
 */
import express from 'express';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JobManager } from './jobs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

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

const manager = new JobManager();

app.get('/api/meta', (_req, res) => {
  const mock = process.env.MOCK_LLM === '1';
  res.json({
    mock,
    model: mock ? 'mock fixture (URL Shortener Library — prompt is ignored)' : (process.env.RHA_MODEL || 'claude-opus-4-8'),
  });
});

app.post('/api/jobs', (req, res) => {
  const prompt = String(req.body?.prompt ?? '').trim();
  if (!prompt) {
    res.status(400).json({ error: 'prompt is required' });
    return;
  }
  const state = manager.create(prompt);
  res.status(201).json(publicState(state));
});

app.get('/api/jobs', (_req, res) => {
  res.json(manager.list().map(publicState));
});

app.get('/api/jobs/:id', (req, res) => {
  const state = manager.get(req.params.id);
  if (!state) {
    res.status(404).json({ error: 'job not found' });
    return;
  }
  res.json(publicState(state));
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
