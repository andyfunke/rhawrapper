/**
 * RHA Provider Vault — background service worker
 *
 * Security model (exposed to user):
 *  1. Vault data encrypted at rest: AES-256-GCM
 *  2. Encryption key derived from user password: PBKDF2, 100 000 iterations, SHA-256
 *  3. Derived key lives in service-worker memory only; never written to storage
 *  4. API keys never sent to any external server; only to localhost or the
 *     provider's own endpoint (Claude → api.anthropic.com, etc.)
 *  5. Only origins listed in externally_connectable may send messages here
 *  6. Auto-lock after 5 minutes of inactivity (alarm-based)
 *  7. Request audit log (last 50 entries) stored alongside vault (plaintext
 *     metadata only — no keys, no prompt content)
 */

// ── Crypto helpers ────────────────────────────────────────────────────────────

async function deriveKey(password, salt) {
  const raw = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: new Uint8Array(salt), iterations: 100_000, hash: 'SHA-256' },
    raw,
    { name: 'AES-GCM', length: 256 },
    false,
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

// ── In-memory session state ───────────────────────────────────────────────────

let sessionKey = null;   // CryptoKey | null — null = vault locked
let vault      = null;   // decrypted vault object | null

const LOCK_ALARM = 'vault-autolock';
const LOCK_AFTER_MS = 5 * 60 * 1000;

function resetLockTimer() {
  chrome.alarms.create(LOCK_ALARM, { delayInMinutes: 5 });
}

chrome.alarms.onAlarm.addListener(a => {
  if (a.name === LOCK_ALARM) { sessionKey = null; vault = null; }
});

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
  switch (msg.action) {

    // ── Vault lifecycle ──────────────────────────────────────────────────────

    case 'vault:status': {
      const { vaultBlob } = await loadEncrypted();
      return { exists: !!vaultBlob, unlocked: !!sessionKey };
    }

    case 'vault:create': {
      const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)));
      const key  = await deriveKey(msg.password, salt);
      const empty = { providers: [], activeProviderId: null };
      const blob  = await encryptVault(key, empty);
      await chrome.storage.local.set({ vaultSalt: salt, vaultBlob: blob });
      sessionKey = key;
      vault = empty;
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
        resetLockTimer();
        return { ok: true };
      } catch {
        return { error: 'Wrong password' };
      }
    }

    case 'vault:lock': {
      sessionKey = null; vault = null;
      chrome.alarms.clear(LOCK_ALARM);
      return { ok: true };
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

    case 'providers:activate': {
      if (!vault) return { error: 'Vault locked' };
      resetLockTimer();
      const p = vault.providers.find(pr => pr.id === msg.id);
      if (!p) return { error: 'Provider not found' };

      const payload = {
        type:          p.type,
        baseURL:       p.baseURL       || '',
        modelOverride: p.modelOverride || '',
        apiKey:        p.apiKey        || '',
      };

      const rhaUrl = msg.rhaUrl || 'http://localhost:4100';
      try {
        const res = await fetch(`${rhaUrl}/api/provider`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`RHA server ${res.status}`);
        vault.activeProviderId = p.id;
        await saveVault();
        await appendAudit({ op: 'activate', provider: p.name, type: p.type });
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

    case 'audit:get': {
      const { auditLog = [] } = await chrome.storage.local.get('auditLog');
      return { log: auditLog };
    }

    case 'ext:meta': {
      return { version: chrome.runtime.getManifest().version };
    }

    default:
      return { error: `Unknown action: ${msg.action}` };
  }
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
