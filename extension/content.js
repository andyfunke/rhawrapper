/**
 * Injects Provider Vault identity into pages this extension can see so the
 * RHA Wrapper app can detect install / version mismatch.
 * Content scripts are isolated from page JS — use a data attribute + postMessage.
 */
(() => {
  const version = chrome.runtime.getManifest().version;
  const payload = { version, source: 'rha-provider-vault' };
  try {
    document.documentElement.dataset.rhaExt = JSON.stringify({ version });
  } catch { /* document not ready */ }
  const post = () => {
    try { window.postMessage({ ...payload, type: 'rha-ext-meta' }, '*'); } catch { /* ignore */ }
  };
  post();
  // Re-post after load in case the SPA mounted late and missed the first message.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', post, { once: true });
  }
})();
