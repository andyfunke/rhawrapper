/**
 * Sandboxed suite executor. This page is listed under manifest "sandbox" so
 * dynamic code evaluation is legal here (it is forbidden in every other
 * extension context). It holds no privileges: no chrome.* APIs, no vault —
 * it receives a self-contained test program string, runs it, and posts the
 * results back to the embedding offscreen document.
 */
window.addEventListener('message', async (ev) => {
  const d = ev.data;
  if (!d || d.type !== 'rha-run-suite' || !d.id || typeof d.program !== 'string') return;
  let result;
  try {
    delete globalThis.__RHA_RUN__;
    // eslint-disable-next-line no-new-func
    new Function(d.program)();
    result = typeof globalThis.__RHA_RUN__ === 'function'
      ? await globalThis.__RHA_RUN__()
      : { total: 0, failures: [], crashed: 'program did not define __RHA_RUN__' };
  } catch (e) {
    result = { total: 0, failures: [], crashed: e instanceof Error ? e.message : String(e) };
  } finally {
    delete globalThis.__RHA_RUN__;
  }
  ev.source.postMessage({ type: 'rha-run-result', id: d.id, result }, '*');
});
