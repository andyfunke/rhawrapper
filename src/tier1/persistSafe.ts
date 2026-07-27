/**
 * SET 41 — clone-safe run-record persistence + honest empty-log labels.
 *
 * chrome.runtime.sendMessage uses the structured-clone algorithm. One Map,
 * undefined hole, or cycle in the record aborts the whole persist. These
 * helpers JSON-round-trip (with Map/Set/cycle handling) so the SW always
 * receives a cloneable payload, and give the viewer a single honest string
 * when a finished/cancelled id has no stored record.
 */

/** Viewer / pipeline-log empty state for a finished id with no stored record. */
export const RUN_RECORD_MISSING =
  'run record missing (persist failed or never saved)';

/** Red pipeline line + SW notification body prefix. */
export function formatPersistFailed(reason: string): string {
  const r = (reason || 'unknown').trim() || 'unknown';
  return `persist failed: ${r}`;
}

/**
 * Produce a structured-clone-safe plain JSON value.
 * Maps → objects, Sets → arrays, cycles → null, bigints → strings.
 * undefined values are dropped by JSON.stringify (same as clone omit).
 */
export function cloneSafeForPersist<T>(value: T): T {
  const seen = new WeakSet<object>();
  return JSON.parse(JSON.stringify(value, (_key, v) => {
    if (typeof v === 'bigint') return String(v);
    if (v instanceof Map) return Object.fromEntries(v);
    if (v instanceof Set) return [...v];
    if (typeof v === 'object' && v !== null) {
      if (seen.has(v)) return null;
      seen.add(v);
    }
    return v;
  })) as T;
}

/**
 * Empty pipeline-log label — never "starting…" for a finished/cancelled id.
 * - running + empty → starting…
 * - not running + empty (current or missing prior) → RUN_RECORD_MISSING
 * - prior with empty saved events → "no events saved for this epoch"
 */
export function emptyPipelineLogLabel(opts: {
  isCurrent?: boolean;
  running?: boolean;
  recordMissing?: boolean;
}): string {
  if (opts.isCurrent) {
    return opts.running ? 'starting…' : RUN_RECORD_MISSING;
  }
  if (opts.recordMissing) return RUN_RECORD_MISSING;
  return 'no events saved for this epoch';
}
