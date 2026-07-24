/**
 * Secret admin panel.
 *
 * Two independent gates:
 *   1. The URL slug (ADMIN_SLUG) — the panel is mounted at /<slug>/ and is
 *      un-discoverable without it. Unknown paths 404 like any other.
 *   2. A password (ADMIN_PASSWORD), checked with a timing-safe comparison,
 *      exchanged for a short-lived in-memory bearer token.
 *
 * If either env var is unset, one is generated at boot and printed to the
 * server console so the self-hoster (and only they) learns it.
 *
 * The panel shows telemetry counters and lets the owner replace the bundled
 * Chrome extension with a new .zip. It exposes nothing else.
 */
import { randomBytes, timingSafeEqual } from 'node:crypto';
import express, { type Request, type Response, type Router } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import type { Telemetry } from './telemetry';

export interface AdminConfig {
  slug: string;
  password: string;
  /** Path where an uploaded override zip is stored (takes precedence over the folder). */
  extensionOverridePath: string;
}

/** Resolve slug/password from env, generating + logging any that are missing. */
export function resolveAdminConfig(dataDir: string): AdminConfig {
  let slug = process.env.ADMIN_SLUG?.trim();
  let password = process.env.ADMIN_PASSWORD?.trim();
  const generated: string[] = [];
  if (!slug) { slug = randomBytes(6).toString('hex'); generated.push(`ADMIN_SLUG=${slug}`); }
  if (!password) { password = randomBytes(9).toString('base64url'); generated.push(`ADMIN_PASSWORD=${password}`); }
  if (generated.length) {
    // eslint-disable-next-line no-console
    console.log(`\n  ⚑ admin panel: /${slug}   (set these in .env to persist)\n     ${generated.join('\n     ')}\n`);
  } else {
    // eslint-disable-next-line no-console
    console.log(`  ⚑ admin panel mounted at /${slug}`);
  }
  return { slug, password, extensionOverridePath: path.join(dataDir, 'extension-override.zip') };
}

function timingSafeEqualStr(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

export function createAdminRouter(cfg: AdminConfig, telemetry: Telemetry): Router {
  const router = express.Router();

  // token -> expiry(ms). In-memory only: tokens die with the process.
  const tokens = new Map<string, number>();
  const TTL = 2 * 60 * 60 * 1000;
  const now = () => Date.now();
  const issue = (): string => {
    const t = randomBytes(24).toString('hex');
    tokens.set(t, now() + TTL);
    return t;
  };
  const valid = (t: string | undefined): boolean => {
    if (!t) return false;
    const exp = tokens.get(t);
    if (!exp) return false;
    if (exp < now()) { tokens.delete(t); return false; }
    return true;
  };
  const requireAuth = (req: Request, res: Response, next: () => void) => {
    const h = req.headers.authorization || '';
    const t = h.startsWith('Bearer ') ? h.slice(7) : '';
    if (!valid(t)) { res.status(401).json({ error: 'unauthorized' }); return; }
    next();
  };

  router.get('/', (_req, res) => {
    res.type('html').send(ADMIN_HTML.replace('__SLUG__', cfg.slug));
  });

  router.post('/auth', express.json(), (req, res) => {
    const password = String(req.body?.password ?? '');
    if (!timingSafeEqualStr(password, cfg.password)) {
      res.status(401).json({ error: 'incorrect password' });
      return;
    }
    res.json({ token: issue() });
  });

  router.get('/telemetry', requireAuth, (_req, res) => {
    res.json(telemetry.snapshot());
  });

  // Replace the served extension with an uploaded zip. Raw body, zip only.
  router.post('/extension', requireAuth, express.raw({ type: 'application/zip', limit: '25mb' }), (req, res) => {
    const buf = req.body as Buffer;
    if (!Buffer.isBuffer(buf) || buf.length < 4 || buf[0] !== 0x50 || buf[1] !== 0x4b) {
      res.status(400).json({ error: 'not a .zip file (bad magic bytes)' });
      return;
    }
    try {
      fs.mkdirSync(path.dirname(cfg.extensionOverridePath), { recursive: true });
      fs.writeFileSync(cfg.extensionOverridePath, buf);
    } catch (e) {
      res.status(500).json({ error: `write failed: ${e instanceof Error ? e.message : String(e)}` });
      return;
    }
    res.json({ ok: true, bytes: buf.length });
  });

  router.delete('/extension', requireAuth, (_req, res) => {
    try { fs.rmSync(cfg.extensionOverridePath, { force: true }); } catch { /* ignore */ }
    res.json({ ok: true });
  });

  return router;
}

/**
 * User-facing telemetry page at a stable path (/admin). Shows the same six
 * counters + daily trend as the owner panel, with no auth and no distribution
 * controls. Per-instance local numbers only — the instance owner's own data.
 */
export function createUserAdminRouter(telemetry: Telemetry): Router {
  const router = express.Router();
  router.get('/', (_req, res) => {
    res.type('html').send(USER_ADMIN_HTML);
  });
  router.get('/telemetry', (_req, res) => {
    res.json(telemetry.snapshot());
  });
  return router;
}

const USER_ADMIN_HTML = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" type="image/svg+xml" href="/logo.svg">
<title>RHA Wrapper · admin</title>
<style>
  @font-face { font-family:"Trajan Pro"; font-weight:400 700; font-style:normal; font-display:swap; src:url("/fonts/TrajanPro3-Semibold.otf") format("opentype"); }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root { --bg:#08060f; --panel:#130f1e; --line:#2b2440; --ink:#e8e2f7; --dim:#9990b3; --accent:#b14dff; --frost:#5fd7ee; --ok:#3fb96f; --bad:#e5604c; --warn:#d9a441;
    --font-body:"Trajan Pro","Trajan","Copperplate",serif; --font-display:var(--font-body); }
  body { background:var(--bg); color:var(--ink); font:14px/1.6 var(--font-body); }
  b, strong, h1 { font-weight:700; }
  .wrap { max-width:760px; margin:0 auto; padding:40px 24px; }
  .brand { display:flex; align-items:center; gap:10px; text-decoration:none; margin-bottom:2px; }
  .brand img { filter: drop-shadow(0 0 6px rgba(177,77,255,0.5)); }
  h1 { font-size:18px; letter-spacing:1px; font-family:var(--font-display); color:var(--ink); } h1 span { color:var(--frost); }
  .sub { color:var(--dim); font-size:12px; margin:4px 0 28px; }
  .grid { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin:20px 0; }
  .metric { background:var(--panel); border:1px solid var(--line); border-radius:8px; padding:16px; text-align:center; }
  .metric b { display:block; font-size:26px; font-variant-numeric:tabular-nums; }
  .metric span { color:var(--dim); font-size:11px; }
  .metric.ratio b { color:var(--ok); }
  .sec { font-size:13px; letter-spacing:.4px; margin:28px 0 10px; color:var(--dim); }
  table { width:100%; border-collapse:collapse; font-size:12px; }
  th,td { text-align:right; padding:5px 8px; border-bottom:1px solid var(--line); font-variant-numeric:tabular-nums; }
  th:first-child,td:first-child { text-align:left; }
  th { color:var(--dim); font-weight:500; }
  a { color:var(--accent); }
</style></head><body>
<div class="wrap">
  <a class="brand" href="/" title="RHA Wrapper — home"><img src="/logo.svg" alt="RHA Wrapper" width="34" height="34"><h1>RHA<span>Wrapper</span> · admin</h1></a>
  <div class="sub">this instance's telemetry — <a href="/privacy.html">privacy</a> · <a href="/">back to app</a></div>
  <div class="grid" id="metrics"></div>
  <div class="sec">success / failure</div>
  <div class="grid" style="grid-template-columns:repeat(3,1fr)" id="ratiorow"></div>
  <div class="sec">daily (last 14 days)</div>
  <div style="overflow-x:auto"><table id="daily"></table></div>
</div>
<script>
const LABEL = { hits:'human hits', botHits:'bot hits', pluginDownloads:'plugin downloads', runsExecuted:'runs executed', runsSucceeded:'runs succeeded', runsFailed:'runs failed' };
async function load() {
  const t = await fetch('/admin/telemetry').then(r => r.json());
  const top = ['hits','botHits','pluginDownloads','runsExecuted'];
  document.getElementById('metrics').innerHTML = top.map(k =>
    '<div class="metric"><b>'+(t.totals[k]||0).toLocaleString()+'</b><span>'+LABEL[k]+'</span></div>').join('');
  const s = t.totals.runsSucceeded||0, f = t.totals.runsFailed||0, tot = s+f;
  const pct = tot ? Math.round(s/tot*100) : 0;
  document.getElementById('ratiorow').innerHTML =
    '<div class="metric"><b>'+s+'</b><span>succeeded</span></div>' +
    '<div class="metric"><b>'+f+'</b><span>failed</span></div>' +
    '<div class="metric ratio"><b>'+pct+'%</b><span>success rate ('+tot+' finished)</span></div>';
  const days = Object.keys(t.daily).sort().slice(-14).reverse();
  const cols = t.keys;
  document.getElementById('daily').innerHTML =
    '<thead><tr><th>day</th>'+cols.map(c=>'<th>'+c.replace('Hits','').replace('runs','').replace('plugin','plug.')+'</th>').join('')+'</tr></thead>' +
    '<tbody>'+days.map(d=>'<tr><td>'+d+'</td>'+cols.map(c=>'<td>'+(t.daily[d][c]||0)+'</td>').join('')+'</tr>').join('')+'</tbody>';
}
load().catch(e => { document.getElementById('metrics').innerHTML = '<p style="color:var(--bad)">'+e.message+'</p>'; });
</script>
</body></html>`;

// Self-contained admin page — same design tokens as the app.
const ADMIN_HTML = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" type="image/svg+xml" href="/logo.svg">
<title>RHA · admin</title>
<style>
  @font-face { font-family:"Trajan Pro"; font-weight:400 700; font-style:normal; font-display:swap; src:url("/fonts/TrajanPro3-Semibold.otf") format("opentype"); }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root { --bg:#08060f; --panel:#130f1e; --line:#2b2440; --ink:#e8e2f7; --dim:#9990b3; --accent:#b14dff; --violet:#b14dff; --frost:#5fd7ee; --ok:#3fb96f; --bad:#e5604c; --warn:#d9a441;
    /* Archaic Latin, one font. REVERT: --font-body to "SF Mono",ui-monospace,Menlo,monospace */
    --font-body:"Trajan Pro","Trajan","Copperplate",serif; --font-display:var(--font-body); }
  body { background:var(--bg); color:var(--ink); font:14px/1.6 var(--font-body); }
  b, strong, h1 { font-weight:700; } em, i { font-style:italic; }
  .wrap { max-width:760px; margin:0 auto; padding:40px 24px; }
  .brand { display:flex; align-items:center; gap:10px; text-decoration:none; margin-bottom:2px; }
  .brand img { filter: drop-shadow(0 0 6px rgba(177,77,255,0.5)); }
  h1 { font-size:18px; letter-spacing:1px; font-family:var(--font-display); color:var(--ink); } h1 span { color:var(--frost); }
  .sub { color:var(--dim); font-size:12px; margin:4px 0 28px; }
  .card { background:var(--panel); border:1px solid var(--line); border-radius:8px; padding:18px; }
  input { background:var(--bg); color:var(--ink); border:1px solid var(--line); border-radius:6px; padding:9px 11px; font:inherit; width:100%; }
  input:focus { outline:none; border-color:var(--accent); }
  button { font:inherit; cursor:pointer; background:var(--accent); color:#fff; border:0; border-radius:6px; padding:9px 16px; font-weight:600; }
  button.ghost { background:none; border:1px solid var(--line); color:var(--ink); font-weight:400; }
  button.danger { background:none; border:1px solid var(--bad); color:var(--bad); font-weight:400; }
  .err { color:var(--bad); font-size:12px; margin-top:10px; min-height:16px; }
  .grid { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin:20px 0; }
  .metric { background:var(--panel); border:1px solid var(--line); border-radius:8px; padding:16px; text-align:center; }
  .metric b { display:block; font-size:26px; font-variant-numeric:tabular-nums; }
  .metric span { color:var(--dim); font-size:11px; }
  .metric.ratio b { color:var(--ok); }
  .sec { font-size:13px; letter-spacing:.4px; margin:28px 0 10px; color:var(--dim); }
  table { width:100%; border-collapse:collapse; font-size:12px; }
  th,td { text-align:right; padding:5px 8px; border-bottom:1px solid var(--line); font-variant-numeric:tabular-nums; }
  th:first-child,td:first-child { text-align:left; }
  th { color:var(--dim); font-weight:500; }
  .row { display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
  .hidden { display:none; }
  .note { color:var(--dim); font-size:11.5px; margin-top:8px; }
  a { color:var(--accent); }
</style></head><body>
<div class="wrap">
  <a class="brand" href="/landing.html" title="RHA — home"><img src="/logo.svg" alt="RHA" width="34" height="34"><h1>RHA<span>·</span>admin</h1></a>
  <div class="sub">telemetry &amp; distribution — <a href="/privacy.html" target="_blank">privacy policy</a></div>

  <div id="login" class="card">
    <div class="row"><input id="pw" type="password" placeholder="admin password" autofocus>
    <button id="go">Unlock</button></div>
    <div id="loginerr" class="err"></div>
  </div>

  <div id="panel" class="hidden">
    <div class="grid" id="metrics"></div>
    <div class="sec">success / failure</div>
    <div class="grid" style="grid-template-columns:repeat(3,1fr)" id="ratiorow"></div>

    <div class="sec">daily (last 14 days)</div>
    <div style="overflow-x:auto"><table id="daily"></table></div>

    <div class="sec">chrome extension distribution</div>
    <div class="card">
      <div class="row">
        <input id="zip" type="file" accept=".zip,application/zip">
        <button id="upload" class="ghost">Replace plugin</button>
        <button id="revert" class="danger">Revert to bundled</button>
      </div>
      <div class="note">Replaces the .zip served at <code>/api/extension.zip</code>. Must be a valid Chrome extension folder zipped at its root (manifest.json at top level).</div>
      <div id="extmsg" class="err"></div>
    </div>
  </div>
</div>
<script>
const BASE = '/__SLUG__';
let token = '';
const $ = id => document.getElementById(id);
async function api(pathname, opts={}) {
  const r = await fetch(BASE + pathname, opts);
  if (!r.ok) throw new Error((await r.json().catch(()=>({}))).error || ('HTTP '+r.status));
  return r.headers.get('content-type')?.includes('json') ? r.json() : r;
}
const LABEL = { hits:'human hits', botHits:'bot hits', pluginDownloads:'plugin downloads', runsExecuted:'runs executed', runsSucceeded:'runs succeeded', runsFailed:'runs failed' };

$('go').onclick = async () => {
  $('loginerr').textContent = '';
  try {
    const r = await api('/auth', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ password: $('pw').value }) });
    token = r.token;
    $('login').classList.add('hidden');
    $('panel').classList.remove('hidden');
    load();
  } catch (e) { $('loginerr').textContent = e.message; }
};
$('pw').addEventListener('keydown', e => { if (e.key==='Enter') $('go').click(); });

async function load() {
  const t = await api('/telemetry', { headers:{ Authorization:'Bearer '+token } });
  const top = ['hits','botHits','pluginDownloads','runsExecuted'];
  $('metrics').innerHTML = top.map(k =>
    '<div class="metric"><b>'+(t.totals[k]||0).toLocaleString()+'</b><span>'+LABEL[k]+'</span></div>').join('');
  const s = t.totals.runsSucceeded||0, f = t.totals.runsFailed||0, tot = s+f;
  const pct = tot ? Math.round(s/tot*100) : 0;
  $('ratiorow').innerHTML =
    '<div class="metric"><b>'+s+'</b><span>succeeded</span></div>' +
    '<div class="metric"><b>'+f+'</b><span>failed</span></div>' +
    '<div class="metric ratio"><b>'+pct+'%</b><span>success rate ('+tot+' finished)</span></div>';
  const days = Object.keys(t.daily).sort().slice(-14).reverse();
  const cols = t.keys;
  $('daily').innerHTML =
    '<thead><tr><th>day</th>'+cols.map(c=>'<th>'+c.replace('Hits','').replace('runs','').replace('plugin','plug.')+'</th>').join('')+'</tr></thead>' +
    '<tbody>'+days.map(d=>'<tr><td>'+d+'</td>'+cols.map(c=>'<td>'+(t.daily[d][c]||0)+'</td>').join('')+'</tr>').join('')+'</tbody>';
}

$('upload').onclick = async () => {
  $('extmsg').textContent = '';
  const file = $('zip').files[0];
  if (!file) { $('extmsg').textContent = 'choose a .zip first'; return; }
  try {
    const buf = await file.arrayBuffer();
    const r = await api('/extension', { method:'POST', headers:{ Authorization:'Bearer '+token, 'Content-Type':'application/zip' }, body: buf });
    $('extmsg').style.color = 'var(--ok)';
    $('extmsg').textContent = 'replaced — '+r.bytes.toLocaleString()+' bytes now served';
  } catch (e) { $('extmsg').style.color = 'var(--bad)'; $('extmsg').textContent = e.message; }
};
$('revert').onclick = async () => {
  $('extmsg').textContent = '';
  try {
    await api('/extension', { method:'DELETE', headers:{ Authorization:'Bearer '+token } });
    $('extmsg').style.color = 'var(--warn)';
    $('extmsg').textContent = 'reverted to the bundled extension';
  } catch (e) { $('extmsg').style.color = 'var(--bad)'; $('extmsg').textContent = e.message; }
};
</script>
</body></html>`;
