/**
 * SET 88 — LEGIBLE AGENT FAILURE (Andy, 2026-07-27, on a run where the watcher
 * retired 77 seconds in and every later draw went out with a digest-only union
 * page: "why in the fuck this happened").
 *
 * Three resident agents — the watcher, the observatory, the meta-watcher —
 * shared one copy-pasted failure handler with three defects:
 *
 *  1. `} catch { failures++ }` — the exception was never bound, so the run log
 *     could not say what threw. The agent died silently and the report said
 *     only "repeated failures". Fixing a cause you cannot name is guesswork.
 *  2. The comment said "two CONSECUTIVE failures"; the counter was never reset
 *     on success, so two throws an hour apart — with hundreds of good readings
 *     between them — retired the agent permanently.
 *  3. Retirement was permanent. A cold-model-load timeout in the first minute
 *     blinded the entire run, which is the same species of arbitrary gate that
 *     SET 78 removed ("It needs to be every single time").
 *
 * This module is the single implementation all three sites share, so the next
 * agent cannot inherit a fourth copy of the same bug.
 */

/** Ceiling on consecutive skipped triggers — an agent is never permanently dead. */
export const MAX_BACKOFF_SKIPS = 16;

export interface AgentHealth {
  /** Consecutive failures. Reset to 0 by any success. */
  consecutiveFailures: number;
  /** Triggers still to be skipped before the next attempt. */
  skipsRemaining: number;
  /** Message from the most recent failure — the thing the old code discarded. */
  lastError: string | null;
  /** Every failure this run, for the metrics strip. */
  totalFailures: number;
}

export function createAgentHealth(): AgentHealth {
  return { consecutiveFailures: 0, skipsRemaining: 0, lastError: null, totalFailures: 0 };
}

/**
 * Skips granted after `n` consecutive failures: 1, 2, 4, 8 … capped.
 * One failure grants none — a single blip retries immediately.
 */
export function backoffSkips(consecutiveFailures: number): number {
  if (consecutiveFailures < 2) return 0;
  return Math.min(MAX_BACKOFF_SKIPS, 2 ** (consecutiveFailures - 2));
}

/** Anything can be thrown; only a string can be read. */
export function errorMessage(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.replace(/\s+/g, ' ').trim().slice(0, 200) || 'unknown error';
}

/**
 * Consumes one skip if the agent is backing off. Returns true when this
 * trigger must be skipped — never true forever, since every call burns one.
 */
export function shouldSkip(h: AgentHealth): boolean {
  if (h.skipsRemaining <= 0) return false;
  h.skipsRemaining -= 1;
  return true;
}

/** Records a failure and arms the backoff. Returns the message for the log. */
export function noteFailure(h: AgentHealth, err: unknown): string {
  h.consecutiveFailures += 1;
  h.totalFailures += 1;
  h.lastError = errorMessage(err);
  h.skipsRemaining = backoffSkips(h.consecutiveFailures);
  return h.lastError;
}

/** A reading got through: the agent is healthy again, from scratch. */
export function noteSuccess(h: AgentHealth): void {
  h.consecutiveFailures = 0;
  h.skipsRemaining = 0;
}

/** The parenthetical every backoff event line carries. */
export function backoffDetail(h: AgentHealth): string {
  return `${h.consecutiveFailures} consecutive failure${h.consecutiveFailures === 1 ? '' : 's'}, `
    + `last: ${h.lastError ?? 'unknown error'} — retrying in ${h.skipsRemaining + 1} trigger`
    + `${h.skipsRemaining === 0 ? '' : 's'}`;
}
