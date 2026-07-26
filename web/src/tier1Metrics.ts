/**
 * SET 14 — Tier 1 metrics display helpers (web).
 * Keep in lockstep with src/tier1/metricsHelpers.ts (tested there).
 */

/** Format elapsed seconds as H:MM:SS (hours unpadded, minutes/seconds zero-padded). */
export function formatHms(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

/** Σ passesPerFeature — the only authoritative cycle total (SET 14a). */
export function derivePassesTotal(passesPerFeature?: Record<string, number> | null): number {
  if (!passesPerFeature || typeof passesPerFeature !== 'object') return 0;
  let sum = 0;
  for (const n of Object.values(passesPerFeature)) sum += Number(n) || 0;
  return sum;
}

/**
 * Normalize substrate "0 tokens" phrasing so the log always shows `(0 tok)`.
 * LLM call annotations from offscreen already use the `(N→ / M← tok)` form.
 */
export function displayPipelineMessage(message: string): string {
  if (/\(\s*0\s*tok\s*\)/i.test(message)) return message;
  if (/\b0\s*tokens?\b/i.test(message)) {
    return message.replace(/\b0\s*tokens?\b/i, '(0 tok)');
  }
  return message;
}

/** Cycles for the card: prefer Σ ppf, else passesTotal. */
export function cyclesFromMetrics(m: {
  passesTotal?: number;
  passesPerFeature?: Record<string, number>;
} | null | undefined): number {
  if (!m) return 0;
  if (m.passesPerFeature && Object.keys(m.passesPerFeature).length > 0) {
    return derivePassesTotal(m.passesPerFeature);
  }
  return Number(m.passesTotal) || 0;
}
