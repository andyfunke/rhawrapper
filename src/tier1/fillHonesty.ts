/**
 * SET 28b — fill-attempt honesty. Every fill attempt must log the cases it
 * targets, and every drop message must state the TRUE attempt count — never
 * claim retries that didn't happen.
 */

/** `fill batch: targets ["A", "B"]` — emitted BEFORE a batch is drawn, so a
 * dropped case always has at least one attempt event naming it, even if
 * every draw in the batch subsequently throws. */
export function formatFillBatchTargets(names: string[], suffix?: string): string {
  const list = names.map(n => `"${n}"`).join(', ');
  return `fill batch: targets [${list}]${suffix ? ` (${suffix})` : ''}`;
}

/**
 * `attempts` = number of individual model draws that targeted this case name
 * (one per permutation-temp candidate, across every batch/redraw it appeared
 * in). `batchDraws` = number of distinct batch-draw events that targeted it.
 * Zero attempts means the case never even reached a draw — a materially
 * different (and more honest) failure than "tried and failed".
 */
export function formatFillDropMessage(name: string, attempts: number, batchDraws: number): string {
  if (attempts <= 0) {
    return `planned case "${name}" never drawn — dropped (plan exceeded fill budget)`;
  }
  return `planned case "${name}" unfilled after ${attempts} attempt${attempts === 1 ? '' : 's'} `
    + `(${batchDraws} batch draw${batchDraws === 1 ? '' : 's'}) — dropped (coverage reduced)`;
}
