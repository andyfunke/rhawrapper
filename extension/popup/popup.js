/**
 * RHA Provider Vault — popup UI logic
 * All vault operations go through the background service worker via chrome.runtime.sendMessage.
 */

const bg = msg => new Promise((res, rej) =>
  chrome.runtime.sendMessage(msg, r => {
    if (chrome.runtime.lastError) return rej(new Error(chrome.runtime.lastError.message));
    if (r?.error) return rej(new Error(r.error));
    res(r);
  })
);

// If any vault op fails because Chrome killed the service worker, go back to
// the lock screen so the user can re-enter their password.
async function safeBg(msg) {
  try {
    return await bg(msg);
  } catch (e) {
    if (e.message.includes('locked') || e.message.includes('Vault') || e.message.includes('context')) {
      show('screen-lock');
      document.getElementById('pw-error').textContent = 'Session expired — please unlock again.';
      document.getElementById('pw-error').style.display = '';
      throw e;
    }
    throw e;
  }
}

// ── Screen routing ─────────────────────────────────────────────────────────────

function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function showTab(name) {
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  document.querySelectorAll('.tab-content').forEach(c => {
    c.style.display = c.id === `tab-${name}` ? 'flex' : 'none';
  });
  if (name === 'audit') loadAudit();
}

// ── Init ──────────────────────────────────────────────────────────────────────

async function init() {
  const { exists, unlocked } = await bg({ action: 'vault:status' });
  if (!exists) {
    showCreateVault();
  } else if (unlocked) {
    show('screen-main');
    await loadProviders();
  } else {
    show('screen-lock');
    document.getElementById('lock-title').textContent = 'Unlock Vault';
    document.getElementById('lock-desc').textContent = 'Enter your vault password to access your provider keys.';
    document.getElementById('lock-icon').textContent = '🔒';
    document.getElementById('create-vault-link').style.display = '';
  }
}

function showCreateVault() {
  show('screen-create');
  document.getElementById('create-vault-link').style.display = 'none';
}

// ── Lock screen ───────────────────────────────────────────────────────────────

document.getElementById('pw-submit').addEventListener('click', async () => {
  const pw = document.getElementById('pw-input').value;
  const err = document.getElementById('pw-error');
  try {
    await bg({ action: 'vault:unlock', password: pw });
    document.getElementById('pw-input').value = '';
    err.style.display = 'none';
    show('screen-main');
    await loadProviders();
  } catch (e) {
    err.textContent = e.message;
    err.style.display = '';
  }
});

document.getElementById('pw-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('pw-submit').click();
});

document.getElementById('create-vault-link').addEventListener('click', showCreateVault);

// ── Create vault ──────────────────────────────────────────────────────────────

document.getElementById('back-to-unlock').addEventListener('click', () => show('screen-lock'));

document.getElementById('create-submit').addEventListener('click', async () => {
  const pw1 = document.getElementById('new-pw').value;
  const pw2 = document.getElementById('new-pw2').value;
  const err = document.getElementById('create-error');
  if (pw1.length < 8) { err.textContent = 'Password must be at least 8 characters'; err.style.display = ''; return; }
  if (pw1 !== pw2)    { err.textContent = 'Passwords do not match'; err.style.display = ''; return; }
  try {
    await bg({ action: 'vault:create', password: pw1 });
    document.getElementById('new-pw').value = '';
    document.getElementById('new-pw2').value = '';
    err.style.display = 'none';
    show('screen-main');
    await loadProviders();
  } catch (e) {
    err.textContent = e.message; err.style.display = '';
  }
});

// ── Main screen tabs ──────────────────────────────────────────────────────────

document.querySelectorAll('.tab').forEach(t =>
  t.addEventListener('click', () => showTab(t.dataset.tab))
);

document.getElementById('lock-btn').addEventListener('click', async () => {
  await bg({ action: 'vault:lock' });
  show('screen-lock');
});

// ── Provider list ─────────────────────────────────────────────────────────────

let providers = [];
let activeProviderId = null;

async function loadProviders() {
  const r = await safeBg({ action: 'providers:list' });
  providers = r.providers || [];
  activeProviderId = r.activeProviderId;
  renderList();
}

const TYPE_LABEL = {
  'openai-compat': 'OpenAI-Compatible',
  'claude':        'Anthropic Claude',
  'mock':          'Mock (fixture)',
};

/** Preset fills type + baseURL + model placeholder; fields stay editable. */
const PRESETS = {
  claude: {
    label: 'Claude (Anthropic)',
    type: 'claude',
    baseURL: '',
    modelOverride: 'claude-opus-4-8',
    needsKey: true,
  },
  openai: {
    label: 'OpenAI',
    type: 'openai-compat',
    baseURL: 'https://api.openai.com/v1',
    modelOverride: 'gpt-5',
    needsKey: true,
  },
  gemini: {
    label: 'Gemini (Google)',
    type: 'openai-compat',
    baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/',
    modelOverride: 'gemini-2.5-pro',
    needsKey: true,
  },
  openrouter: {
    label: 'OpenRouter',
    type: 'openai-compat',
    baseURL: 'https://openrouter.ai/api/v1',
    modelOverride: '',
    needsKey: true,
  },
  local: {
    label: 'Local (LM Studio / Ollama)',
    type: 'openai-compat',
    baseURL: 'http://localhost:1234/v1',
    modelOverride: '',
    needsKey: false,
  },
};

function applyPreset(key) {
  const p = PRESETS[key];
  if (!p) return;
  document.getElementById('f-type').value = p.type;
  document.getElementById('f-baseurl').value = p.baseURL;
  document.getElementById('f-model').value = p.modelOverride;
  document.getElementById('f-model').placeholder = p.modelOverride || 'auto';
  if (!document.getElementById('f-name').value.trim()) {
    document.getElementById('f-name').value = p.label;
  }
  updateFieldVisibility(p.type, { forceNoKey: !p.needsKey });
}

document.getElementById('f-preset').addEventListener('change', e => {
  const key = e.target.value;
  if (key) applyPreset(key);
});

function renderList() {
  const el = document.getElementById('provider-list');
  if (!providers.length) {
    el.innerHTML = '<div class="empty">No providers yet. Add one below.</div>';
    return;
  }
  el.innerHTML = providers.map(p => `
    <div class="provider-item" data-id="${p.id}">
      <div class="dot ${p.id === activeProviderId ? 'active' : ''}"></div>
      <div>
        <div class="pname">${esc(p.name)}</div>
        <div class="ptype">${TYPE_LABEL[p.type] || p.type}${p.baseURL ? ' · ' + esc(p.baseURL) : ''}</div>
      </div>
      ${p.id === activeProviderId ? '<span class="badge ok">active</span>' : ''}
    </div>
  `).join('');
  el.querySelectorAll('.provider-item').forEach(row =>
    row.addEventListener('click', () => openEdit(providers.find(p => p.id === row.dataset.id)))
  );
}

// ── Add provider ──────────────────────────────────────────────────────────────

document.getElementById('add-provider-btn').addEventListener('click', () => {
  openEdit({
    id: crypto.randomUUID(),
    name: '',
    type: 'openai-compat',
    baseURL: 'http://localhost:1234/v1',
    modelOverride: '',
    rhaUrl: 'http://localhost:4100',
    apiKey: '',
    _isNew: true,
  });
});

// ── Edit / detail view ────────────────────────────────────────────────────────

let currentProvider = null;

function openEdit(p) {
  currentProvider = { ...p };
  document.getElementById('view-list').style.display = 'none';
  const ev = document.getElementById('view-edit');
  ev.style.display = 'flex';

  document.getElementById('edit-title').textContent = p._isNew ? 'New Provider' : p.name;
  document.getElementById('f-preset').value = '';
  document.getElementById('f-name').value        = p.name        || '';
  document.getElementById('f-type').value        = p.type        || 'openai-compat';
  document.getElementById('f-baseurl').value     = p.baseURL     || 'http://localhost:1234/v1';
  document.getElementById('f-model').value       = p.modelOverride || '';
  document.getElementById('f-rhaurl').value      = p.rhaUrl      || 'http://localhost:4100';
  document.getElementById('f-apikey').value      = '';
  document.getElementById('edit-error').style.display = 'none';

  const hasKey = !!p.apiKey;
  const ks = document.getElementById('key-status');
  ks.textContent = hasKey ? '✓ Key stored in vault' : '⬡ No key stored';
  ks.className = `key-status ${hasKey ? 'has-key' : 'no-key'}`;

  updateFieldVisibility(p.type);

  const ind = document.getElementById('active-indicator');
  if (p.id === activeProviderId) {
    ind.innerHTML = '<div class="status-active">✓ Currently active</div>';
    ind.style.display = '';
  } else { ind.style.display = 'none'; }

  document.getElementById('activate-btn').textContent =
    p.id === activeProviderId ? 'Active ✓' : 'Set Active';
}

document.getElementById('f-type').addEventListener('change', e => {
  document.getElementById('f-preset').value = '';
  updateFieldVisibility(e.target.value);
});

function updateFieldVisibility(type, opts = {}) {
  document.getElementById('field-baseurl').style.display = type === 'openai-compat' ? '' : 'none';
  document.getElementById('field-model').style.display   = type === 'mock'           ? 'none' : '';
  const hideKey = type === 'mock' || opts.forceNoKey;
  document.getElementById('field-apikey').style.display  = hideKey ? 'none' : '';
}

document.getElementById('back-btn').addEventListener('click', backToList);

function backToList() {
  document.getElementById('view-edit').style.display = 'none';
  document.getElementById('view-list').style.display = 'flex';
  currentProvider = null;
}

document.getElementById('save-key-btn').addEventListener('click', () => {
  const key = document.getElementById('f-apikey').value.trim();
  if (!key) return;
  if (currentProvider) currentProvider.apiKey = key;
  const ks = document.getElementById('key-status');
  ks.textContent = '✓ Key stored in vault (save to persist)';
  ks.className = 'key-status has-key';
  document.getElementById('f-apikey').value = '';
});

document.getElementById('save-btn').addEventListener('click', saveProvider);
document.getElementById('activate-btn').addEventListener('click', activateProvider);

document.getElementById('delete-btn').addEventListener('click', async () => {
  if (!currentProvider || currentProvider._isNew) { backToList(); return; }
  if (!confirm(`Delete "${currentProvider.name}"?`)) return;
  try {
    await safeBg({ action: 'providers:delete', id: currentProvider.id });
    await loadProviders();
    backToList();
  } catch (e) { showEditError(e.message); }
});

async function saveProvider() {
  const p = buildProviderFromForm();
  if (!p.name) { showEditError('Name is required'); return; }
  try {
    await safeBg({ action: 'providers:save', provider: p });
    await loadProviders();
    currentProvider = { ...p };
    document.getElementById('edit-title').textContent = p.name;
    document.getElementById('edit-error').style.display = 'none';
  } catch (e) { showEditError(e.message); }
}

async function activateProvider() {
  const p = buildProviderFromForm();
  if (!p.name) { showEditError('Name is required'); return; }
  try {
    await safeBg({ action: 'providers:save', provider: p });
    await safeBg({ action: 'providers:activate', id: p.id, rhaUrl: p.rhaUrl || 'http://localhost:4100' });
    activeProviderId = p.id;
    await loadProviders();
    document.getElementById('activate-btn').textContent = 'Active ✓';
    const ind = document.getElementById('active-indicator');
    ind.innerHTML = '<div class="status-active">✓ Provider activated — RHA server updated</div>';
    ind.style.display = '';
    document.getElementById('edit-error').style.display = 'none';
  } catch (e) { showEditError(e.message); }
}

function buildProviderFromForm() {
  const keyInput = document.getElementById('f-apikey').value.trim();
  return {
    ...currentProvider,
    _isNew: undefined,
    name:          document.getElementById('f-name').value.trim(),
    type:          document.getElementById('f-type').value,
    baseURL:       document.getElementById('f-baseurl').value.trim(),
    modelOverride: document.getElementById('f-model').value.trim(),
    rhaUrl:        document.getElementById('f-rhaurl').value.trim(),
    apiKey:        keyInput || currentProvider?.apiKey || '',
  };
}

function showEditError(msg) {
  const e = document.getElementById('edit-error');
  e.textContent = msg; e.style.display = '';
}

// ── Audit log ─────────────────────────────────────────────────────────────────

async function loadAudit() {
  const { log } = await safeBg({ action: 'audit:get' });
  const el = document.getElementById('audit-log');
  if (!log.length) { el.innerHTML = '<div class="empty">No operations yet.</div>'; return; }
  el.innerHTML = log.map(e => `
    <div class="audit-entry">
      <span class="audit-ts">${new Date(e.ts).toLocaleTimeString()}</span>
      <span class="audit-op">${esc(e.op)}</span>
      <span>${esc(e.provider || '')}</span>
      ${e.ok !== undefined
        ? `<span class="${e.ok ? 'audit-ok' : 'audit-fail'}">${e.ok ? '✓' : '✗'}</span>`
        : ''}
      ${e.ms ? `<span style="color:var(--dim);margin-left:auto">${e.ms}ms</span>` : ''}
    </div>
  `).join('');
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function esc(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ── Boot ──────────────────────────────────────────────────────────────────────
init();
