/**
 * RHA Provider Vault — background service worker
 *
 * Security model (exposed to user):
 *  1. Vault data encrypted at rest: AES-256-GCM
 *  2. Encryption key derived from user password: PBKDF2, 100 000 iterations, SHA-256
 *  3. Derived AES key is kept in SW memory AND mirrored to chrome.storage.session
 *     (memory-only; never disk; cleared when the browser closes). This survives
 *     MV3 service-worker restarts (~30s idle) so Save after form-fill still works.
 *     Explicit lock / idle alarm / browser restart clear it — password required again.
 *  4. API keys never sent to any external server; only to localhost or the
 *     provider's own endpoint (Claude → api.anthropic.com, etc.)
 *  5. Only origins listed in externally_connectable may send messages here
 *  6. Auto-lock after configurable idle (default 10 min) or on popup view-loss
 *  7. Request audit log (last 50 entries) stored alongside vault (plaintext
 *     metadata only — no keys, no prompt content)
 */

// NOTE: the service worker deliberately imports NOTHING heavy. Tier 1 jobs
// (pipeline + suite execution) run in the offscreen document, which lazily
// imports tier1.bundle.js and embeds the eval-sandbox page. A bad bundle can
// break Tier 1, but it can never take the vault down with it again.

const SESSION_KEY_STORE = 'vaultSessionAesRaw';

// ── Crypto helpers ────────────────────────────────────────────────────────────

async function deriveKey(password, salt) {
  const raw = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']
  );
  // extractable: true — required so we can exportKey into chrome.storage.session
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: new Uint8Array(salt), iterations: 100_000, hash: 'SHA-256' },
    raw,
    { name: 'AES-GCM', length: 256 },
    true,
    ['encrypt', 'decrypt']
  );
}

async function encryptVault(key, data) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    new TextEncoder().encode(JSON.stringify(data))
  );
  return { iv: Array.from(iv), ct: Array.from(new Uint8Array(ct)) };
}

async function decryptVault(key, { iv, ct }) {
  const plain = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: new Uint8Array(iv) },
    key,
    new Uint8Array(ct)
  );
  return JSON.parse(new TextDecoder().decode(plain));
}

// ── In-memory session state (+ chrome.storage.session mirror) ─────────────────

let sessionKey = null;   // CryptoKey | null — null = vault locked (after ensureSession)
let vault      = null;   // decrypted vault object | null

const LOCK_ALARM = 'vault-autolock';
/** Minutes of idle before lock; 0 = only on browser close. Default 30. */
let idleMinutes = 30;

async function loadPrefs() {
  const { vaultPrefs = {} } = await chrome.storage.sync.get('vaultPrefs');
  idleMinutes = Number.isFinite(vaultPrefs.idleMinutes) ? vaultPrefs.idleMinutes : 30;
}

function resetLockTimer() {
  chrome.alarms.clear(LOCK_ALARM);
  if (idleMinutes > 0) {
    chrome.alarms.create(LOCK_ALARM, { delayInMinutes: idleMinutes });
  }
}

async function persistSessionKey(key) {
  const raw = await crypto.subtle.exportKey('raw', key);
  await chrome.storage.session.set({ [SESSION_KEY_STORE]: Array.from(new Uint8Array(raw)) });
}

async function clearSessionStore() {
  try { await chrome.storage.session.remove(SESSION_KEY_STORE); } catch { /* ignore */ }
}

/**
 * Rehydrate sessionKey + vault after an MV3 service-worker restart.
 * Returns true if unlocked. Only reports locked when storage.session has no key.
 */
async function ensureSession() {
  if (sessionKey && vault) return true;
  let bytes;
  try {
    const r = await chrome.storage.session.get(SESSION_KEY_STORE);
    bytes = r[SESSION_KEY_STORE];
  } catch {
    return false;
  }
  if (!bytes || !bytes.length) return false;
  try {
    sessionKey = await crypto.subtle.importKey(
      'raw',
      new Uint8Array(bytes),
      { name: 'AES-GCM', length: 256 },
      true,
      ['encrypt', 'decrypt'],
    );
    const { vaultBlob } = await loadEncrypted();
    if (!vaultBlob) {
      await clearSessionStore();
      sessionKey = null;
      vault = null;
      return false;
    }
    vault = await decryptVault(sessionKey, vaultBlob);
    return true;
  } catch {
    await clearSessionStore();
    sessionKey = null;
    vault = null;
    return false;
  }
}

chrome.alarms.onAlarm.addListener(a => {
  if (a.name !== LOCK_ALARM) return;
  // Never lock while a job is running — check the offscreen runtime first;
  // an active pipeline defers the idle clock instead of being orphaned.
  void (async () => {
    try {
      const st = await forwardTier1({ action: 'tier1:status' });
      if (st?.running) { resetLockTimer(); return; }
    } catch { /* no offscreen — nothing running */ }
    sessionKey = null;
    vault = null;
    void clearSessionStore();
  })();
});

void (async () => {
  try {
    // Restrict session storage to extension contexts (not content scripts).
    await chrome.storage.session.setAccessLevel({ accessLevel: 'TRUSTED_CONTEXTS' });
  } catch { /* older Chromium — ignore */ }
  await loadPrefs();
})();

async function lockVault() {
  sessionKey = null;
  vault = null;
  chrome.alarms.clear(LOCK_ALARM);
  await clearSessionStore();
}

// ── Vault storage helpers ─────────────────────────────────────────────────────

async function loadEncrypted() {
  const r = await chrome.storage.local.get(['vaultBlob', 'vaultSalt', 'auditLog']);
  return r;
}

async function saveVault() {
  if (!sessionKey || !vault) return;
  const blob = await encryptVault(sessionKey, vault);
  const cur = await chrome.storage.local.get('vaultSalt');
  await chrome.storage.local.set({ vaultBlob: blob, vaultSalt: cur.vaultSalt });
}

async function appendAudit(entry) {
  const { auditLog = [] } = await chrome.storage.local.get('auditLog');
  auditLog.unshift({ ...entry, ts: new Date().toISOString() });
  await chrome.storage.local.set({ auditLog: auditLog.slice(0, 50) });
}

// ── Message handler ───────────────────────────────────────────────────────────

chrome.runtime.onMessageExternal.addListener((msg, sender, sendResponse) => {
  handle(msg, sender).then(sendResponse).catch(e => sendResponse({ error: e.message }));
  return true; // async
});

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  handle(msg, null).then(sendResponse).catch(e => sendResponse({ error: e.message }));
  return true;
});

async function handle(msg, sender) {
  // Rehydrate AES session across SW restarts before any vault op.
  // create/unlock set a new key; skip restore so a wrong-password unlock
  // cannot race with a stale session entry.
  if (msg.action !== 'vault:create' && msg.action !== 'vault:unlock') {
    await ensureSession();
  }

  switch (msg.action) {

    // ── Vault lifecycle ──────────────────────────────────────────────────────

    case 'vault:status': {
      const { vaultBlob } = await loadEncrypted();
      return { exists: !!vaultBlob, unlocked: !!(sessionKey && vault) };
    }

    case 'vault:create': {
      const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)));
      const key  = await deriveKey(msg.password, salt);
      const empty = { providers: [], activeProviderId: null };
      const blob  = await encryptVault(key, empty);
      await chrome.storage.local.set({ vaultSalt: salt, vaultBlob: blob });
      sessionKey = key;
      vault = empty;
      await persistSessionKey(key);
      resetLockTimer();
      return { ok: true };
    }

    case 'vault:unlock': {
      const { vaultBlob, vaultSalt } = await loadEncrypted();
      if (!vaultBlob) return { error: 'No vault found' };
      try {
        const key  = await deriveKey(msg.password, vaultSalt);
        const data = await decryptVault(key, vaultBlob);
        sessionKey = key;
        vault = data;
        await persistSessionKey(key);
        resetLockTimer();
        return { ok: true };
      } catch {
        return { error: 'Wrong password' };
      }
    }

    case 'vault:lock': {
      await lockVault();
      return { ok: true };
    }

    case 'vault:lock-view': {
      // Part Q1 — lock on popup view-loss only (not mid-flow).
      await lockVault();
      return { ok: true };
    }

    case 'prefs:updated': {
      await loadPrefs();
      if (sessionKey) resetLockTimer();
      return { ok: true, idleMinutes };
    }

    // ── Provider CRUD ────────────────────────────────────────────────────────

    case 'providers:list': {
      if (!vault) return { error: 'Vault locked' };
      resetLockTimer();
      return { providers: vault.providers.map(p => ({ ...p, apiKey: undefined })),
               activeProviderId: vault.activeProviderId };
    }

    case 'providers:save': {
      if (!vault) return { error: 'Vault locked' };
      resetLockTimer();
      const { provider } = msg;
      const idx = vault.providers.findIndex(p => p.id === provider.id);
      if (idx >= 0) vault.providers[idx] = provider;
      else          vault.providers.push(provider);
      await saveVault();
      return { ok: true };
    }

    case 'providers:delete': {
      if (!vault) return { error: 'Vault locked' };
      vault.providers = vault.providers.filter(p => p.id !== msg.id);
      if (vault.activeProviderId === msg.id) vault.activeProviderId = null;
      await saveVault();
      return { ok: true };
    }

    // ── Activate: push config to local RHA server ────────────────────────────

    case 'providers:verify': {
      // Direct endpoint probe for the web runtime's Test Connection — the
      // provider comes from the form, so no vault read is needed.
      try {
        await verifyProviderDirect(msg.provider || {});
        return { ok: true };
      } catch (e) {
        return { error: e.message };
      }
    }

    case 'providers:activate': {
      if (!vault) return { error: 'Vault locked' };
      resetLockTimer();
      const p = vault.providers.find(pr => pr.id === msg.id);
      if (!p) return { error: 'Provider not found' };

      // Web runtime (the default): there is no server to push config to —
      // rha.software is a static site and jobs run inside this extension
      // (Run tab) against the vault's active provider. But "active" must mean
      // VERIFIED: probe the provider endpoint before claiming anything.
      if ((msg.rhaMode || p.rhaMode || 'web') === 'web') {
        try {
          await verifyProviderDirect(p);
        } catch (e) {
          await appendAudit({ op: 'activate', provider: p.name, type: p.type, mode: 'web', ok: false, error: e.message });
          return { error: `Provider verification failed: ${e.message}` };
        }
        vault.activeProviderId = p.id;
        await saveVault();
        await appendAudit({ op: 'activate', provider: p.name, type: p.type, mode: 'web', ok: true });
        return { ok: true, mode: 'web' };
      }

      const payload = {
        type:          p.type,
        baseURL:       p.baseURL       || '',
        modelOverride: p.modelOverride || '',
        apiKey:        p.apiKey        || '',
        role:          msg.role || 'operator',
        index:         typeof msg.index === 'number' ? msg.index : 0,
      };

      const rhaUrl = msg.rhaUrl || 'http://localhost:4100';
      try {
        const res = await fetch(`${rhaUrl}/api/provider`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.error || `RHA server ${res.status}`);
        }
        vault.activeProviderId = p.id;
        await saveVault();
        await appendAudit({ op: 'activate', provider: p.name, type: p.type, role: payload.role });
        return { ok: true };
      } catch (e) {
        return { error: e.message };
      }
    }

    // ── LLM proxy (for future client-side use) ───────────────────────────────
    // Web pages send prompts here; extension adds the API key and calls the
    // provider directly. The API key never leaves the extension.

    case 'llm:call': {
      if (!vault) return { error: 'Vault locked' };
      resetLockTimer();
      const active = vault.providers.find(p => p.id === vault.activeProviderId);
      if (!active) return { error: 'No active provider' };

      const started = Date.now();
      let result;
      try {
        result = await proxyLlmCall(active, msg.payload);
        await appendAudit({ op: 'llm', provider: active.name, ms: Date.now() - started, ok: true });
      } catch (e) {
        await appendAudit({ op: 'llm', provider: active.name, ms: Date.now() - started, ok: false, error: e.message });
        return { error: e.message };
      }
      return { ok: true, result };
    }

    // ── Tier 1: full RHA pipeline in the extension, no local server ─────────
    // Corpus (prompts/gates/lessons) is served by rha.software; compute is the
    // user's own LLM via the active vault provider. Artifact = in-memory git
    // repo, exported as a zip. See src/tier1/ in the RHA Wrapper repo.

    // External-safe runtime snapshot for the web app (rha.software /app):
    // lets the site show the extension as the active runtime. Never returns
    // key material.
    case 'tier1:meta': {
      const activeP = vault?.providers.find(pr => pr.id === vault.activeProviderId) ?? null;
      return {
        unlocked: !!vault,
        active: activeP ? {
          name: activeP.name,
          type: activeP.type,
          model: activeP.modelOverride || (await resolveActiveModelCached(activeP)) || '',
          baseURL: activeP.type === 'openai-compat' ? (activeP.baseURL || '') : undefined,
          mode: activeP.rhaMode || 'web',
        } : null,
        ...(await forwardTier1({ action: 'tier1:status' })
          .then(s => ({ running: !!s?.running, hasResult: !!s?.hasResult }))
          .catch(() => ({ running: false, hasResult: false }))),
      };
    }

    case 'tier1:run': {
      if (!vault) return { error: 'Vault locked' };
      const active = vault.providers.find(p => p.id === vault.activeProviderId);
      if (!active) return { error: 'No active provider' };
      if (active.type !== 'openai-compat') {
        return { error: `Tier 1 currently runs on OpenAI-compatible providers (active provider is ${active.type})` };
      }
      const prompt = String(msg.payload?.prompt || '').trim();
      if (!prompt) return { error: 'Empty prompt' };
      resetLockTimer();
      // Continuation: subsequent prompts submit INTO a project — resolve the
      // prior run's delivered features as baseline context for the encoder.
      let lineage = {};
      if (msg.payload?.continueFrom) {
        const key = `tier1Run:${msg.payload.continueFrom}`;
        const rec = (await chrome.storage.local.get(key))[key];
        if (!rec) return { error: `Run ${msg.payload.continueFrom} not found — cannot continue it` };
        lineage = {
          projectId: rec.projectId || rec.id,
          parentId: rec.id,
          baseline: {
            prompt: rec.prompt || '',
            features: (rec.result?.spec?.features || []).map(f => ({
              id: f.id, name: f.name, description: f.description,
            })),
          },
        };
      }
      await appendAudit({ op: 'tier1', provider: active.name, ok: true });
      return forwardTier1({
        action: 'tier1:run',
        payload: {
          prompt,
          corpusBase: msg.payload?.corpusBase,
          ...lineage,
          provider: {
            baseURL: active.baseURL || '',
            apiKey: active.apiKey || '',
            model: active.modelOverride || '',
            resolvedModel: await resolveActiveModelCached(active),
          },
        },
      });
    }

    case 'tier1:status': {
      return forwardTier1({ action: 'tier1:status' });
    }

    // Run persistence lives HERE: offscreen documents have no chrome.storage.
    // The offscreen runtime posts the finished record via tier1:persist.

    // System notifications for pipeline stage switches and user-input moments —
    // fired from the SW (offscreen documents have no chrome.notifications).
    case 'tier1:notify': {
      try {
        await chrome.notifications.create('', {
          type: 'basic',
          iconUrl: 'icons/icon128.png',
          title: `RHA — ${msg.title || 'pipeline'}`,
          message: msg.message || '',
          silent: false,
        });
      } catch { /* notification failures must never affect the run */ }
      return { ok: true };
    }

    case 'tier1:persist': {
      const rec = msg.record;
      if (!rec?.id) return { error: 'no record' };
      const { tier1Runs = [] } = await chrome.storage.local.get('tier1Runs');
      const entry = {
        id: rec.id, ts: rec.ts, title: rec.title, problems: rec.problems, error: rec.error,
        prompt: rec.prompt, projectId: rec.projectId, parentId: rec.parentId, model: rec.model,
      };
      const next = [entry, ...tier1Runs.filter(r => r.id !== rec.id)].slice(0, 20);
      await chrome.storage.local.set({ tier1Runs: next, [`tier1Run:${rec.id}`]: rec });
      for (const r of tier1Runs) {
        if (!next.some(n => n.id === r.id)) await chrome.storage.local.remove(`tier1Run:${r.id}`);
      }
      return { ok: true };
    }

    case 'tier1:cancel': {
      return forwardTier1({ action: 'tier1:cancel' });
    }

    // ── Lessons substrate: classKey-keyed idioms persisted across runs ──────
    case 'lessons:all': {
      const { tier1Lessons = [] } = await chrome.storage.local.get('tier1Lessons');
      return { lessons: tier1Lessons };
    }

    case 'lessons:add': {
      const l = msg.lesson;
      if (!l?.classKey || !l?.idiom) return { error: 'malformed lesson' };
      const { tier1Lessons = [] } = await chrome.storage.local.get('tier1Lessons');
      const dup = tier1Lessons.some(x => x.classKey === l.classKey && x.idiom === l.idiom);
      if (!dup) {
        tier1Lessons.unshift(l);
        await chrome.storage.local.set({ tier1Lessons: tier1Lessons.slice(0, 200) });
      }
      return { ok: true, count: Math.min(tier1Lessons.length, 200) };
    }

    case 'tier1:runs': {
      const { tier1Runs = [] } = await chrome.storage.local.get('tier1Runs');
      return { runs: tier1Runs };
    }

    // Read-only: pipeline-log epoch hydration. Storage lives in the SW —
    // do NOT forward to offscreen (hydrate would clobber a live run).
    case 'tier1:record': {
      const runId = msg.runId;
      if (!runId) return { error: 'runId required' };
      const key = `tier1Run:${runId}`;
      const stored = await chrome.storage.local.get(key);
      const record = stored[key];
      if (!record) return { error: `Run ${runId} not found` };
      return {
        id: record.id,
        ts: record.ts,
        model: record.model ?? null,
        events: Array.isArray(record.events) ? record.events : [],
      };
    }

    case 'tier1:open': {
      const key = `tier1Run:${msg.runId}`;
      const stored = await chrome.storage.local.get(key);
      const record = stored[key];
      if (!record) return { error: `Run ${msg.runId} not found` };
      return forwardTier1({ action: 'tier1:hydrate', record });
    }

    case 'tier1:export': {
      const out = await forwardTier1({ action: 'tier1:export' });
      if (out?.error) return out;
      await chrome.downloads.download({
        url: `data:application/zip;base64,${out.b64}`,
        filename: out.name,
        saveAs: true,
      });
      return { ok: true, bytes: out.bytes };
    }

    // Raw artifact bytes for programmatic consumers (no download dialog):
    // the caller writes the repository wherever it wants it.
    case 'tier1:export-data': {
      return forwardTier1({ action: 'tier1:export' });
    }

    // Silent export: no dialog — the artifact lands in Downloads/rha-artifacts/
    // immediately. "Download" as a verb the user never has to conjugate.
    case 'tier1:export-silent': {
      const out = await forwardTier1({ action: 'tier1:export' });
      if (out?.error) return out;
      await chrome.downloads.download({
        url: `data:application/zip;base64,${out.b64}`,
        filename: `rha-artifacts/${out.name}`,
        saveAs: false,
        conflictAction: 'overwrite',
      });
      return { ok: true, name: out.name, bytes: out.bytes };
    }

    case 'audit:get': {
      const { auditLog = [] } = await chrome.storage.local.get('auditLog');
      return { log: auditLog };
    }

    case 'ext:meta': {
      return { version: chrome.runtime.getManifest().version, id: chrome.runtime.id };
    }

    // ── Folder sync (write-only into granted directory) ─────────────────────

    case 'deploy:status':
    case 'deploy:ensure':
    case 'deploy:write-file':
    case 'deploy:write-begin':
    case 'deploy:write-chunk':
    case 'deploy:write-end':
      return forwardDeploy(msg);

    default:
      return { error: `Unknown action: ${msg.action}` };
  }
}

const OFFSCREEN_URL = 'offscreen.html';

async function ensureOffscreen() {
  try {
    await chrome.offscreen.createDocument({
      url: OFFSCREEN_URL,
      reasons: ['BLOBS'],
      justification: 'Write deployable artifact files into the user-granted local folder via the File System Access API.',
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    if (!/already exists|Only a single offscreen/i.test(msg)) throw e;
  }
}

async function forwardDeploy(msg) {
  await ensureOffscreen();
  return chrome.runtime.sendMessage({ ...msg, target: 'offscreen-deploy' });
}

// Follow-the-loaded-model: resolve what the endpoint would ACTUALLY run
// right now (LM Studio's loaded model), cached briefly for the meta poll.
let modelCache = { key: '', value: '', ts: 0 };
async function resolveActiveModelCached(p) {
  if (p.type !== 'openai-compat') return p.modelOverride || '';
  if (p.modelOverride) return p.modelOverride; // explicit pin wins
  const base = (p.baseURL || 'http://localhost:1234/v1').replace(/\/$/, '');
  if (modelCache.key === base && Date.now() - modelCache.ts < 10_000) return modelCache.value;
  try {
    const res = await fetch(`${base}/models`, p.apiKey ? { headers: { Authorization: `Bearer ${p.apiKey}` } } : {});
    if (!res.ok) return '';
    const j = await res.json();
    const id = j?.data?.[0]?.id || '';
    modelCache = { key: base, value: id, ts: Date.now() };
    return id;
  } catch { return ''; }
}

async function forwardTier1(msg) {
  await ensureOffscreen();
  return chrome.runtime.sendMessage({ ...msg, target: 'offscreen-tier1' });
}

// ── Direct provider verification (web runtime) ───────────────────────────────
// Mirrors the local server's verifyOpenAiCompat/verifyClaude: an "active"
// provider is one that answered, not one that was merely saved.

async function verifyProviderDirect(p) {
  if (p.type === 'mock') return;
  if (p.type === 'openai-compat') {
    const base = (p.baseURL || 'http://localhost:1234/v1').replace(/\/$/, '');
    const headers = p.apiKey ? { Authorization: `Bearer ${p.apiKey}` } : {};
    let res;
    try {
      res = await fetch(`${base}/models`, { headers });
    } catch (e) {
      throw new Error(`cannot reach ${base} (${e.message}) — is the server running?`);
    }
    if (res.status === 401 || res.status === 403) throw new Error(`endpoint rejected the API key (HTTP ${res.status})`);
    if (!res.ok) throw new Error(`endpoint answered HTTP ${res.status}`);
    return;
  }
  if (p.type === 'claude') {
    if (!p.apiKey) throw new Error('no API key stored');
    let res;
    try {
      res = await fetch('https://api.anthropic.com/v1/models?limit=1', {
        headers: {
          'x-api-key': p.apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
      });
    } catch (e) {
      throw new Error(`cannot reach api.anthropic.com (${e.message})`);
    }
    if (res.status === 401 || res.status === 403) throw new Error('Anthropic rejected the API key');
    if (!res.ok) throw new Error(`Anthropic answered HTTP ${res.status}`);
    return;
  }
  throw new Error(`unknown provider type: ${p.type}`);
}

// ── LLM proxy implementation ─────────────────────────────────────────────────

async function proxyLlmCall(provider, payload) {
  if (provider.type === 'mock') {
    return { choices: [{ message: { content: '{"files":[]}' } }] };
  }

  if (provider.type === 'openai-compat') {
    const base = (provider.baseURL || 'http://localhost:1234/v1').replace(/\/$/, '');
    const headers = { 'Content-Type': 'application/json' };
    if (provider.apiKey) headers['Authorization'] = `Bearer ${provider.apiKey}`;
    const res = await fetch(`${base}/chat/completions`, {
      method: 'POST', headers, body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Provider ${res.status}`);
    return res.json();
  }

  if (provider.type === 'claude') {
    if (!provider.apiKey) throw new Error('No API key set for Claude provider');
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': provider.apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Anthropic ${res.status}`);
    return res.json();
  }

  throw new Error(`Unknown provider type: ${provider.type}`);
}
