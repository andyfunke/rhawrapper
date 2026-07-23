/**
 * The bounded-iteration primitive behind every gate in the pipeline.
 *
 * RHA is a design pattern, not a phase. Any gate that can fail must:
 *   1. repair inside a bounded unit (one file, one suite, one node),
 *   2. iterate while iteration makes progress,
 *   3. escalate — never regenerate — when it stalls.
 *
 * Progress is measured by the error signature: a pass that leaves the
 * identical signature `stallLimit` times in a row has stalled (the repairer
 * cannot see the fix). The pass ceiling is a backstop, not the mechanism —
 * bounded passes are cheap, so the ceiling is generous by default and a
 * weak model is welcome to spend many passes as long as each one moves.
 */

export interface ConvergeOutcome<E> {
  /** Remaining errors; empty means the gate converged. */
  errors: E[];
  passes: number;
  /** True when stopped for lack of progress rather than the ceiling. */
  stalled: boolean;
}

const DEFAULT_MAX_PASSES = Number(process.env.RHA_BOUNDED_MAX_PASSES || 20);
const DEFAULT_STALL_LIMIT = 2;
// Progress stall is deliberately looser than signature stall: a bounded
// repair may need a few tries on the same case. But if the BEST error count
// hasn't improved in this many passes, the loop is not converging — escalate.
// This is the fix for plateau-oscillation, which signature-identity misses
// entirely (a full resample changes the signature every pass while making no
// aggregate progress).
const DEFAULT_PROGRESS_STALL = Number(process.env.RHA_PROGRESS_STALL || 4);

export async function converge<E>(opts: {
  measure: () => E[] | Promise<E[]>;
  signature: (errs: E[]) => string;
  repair: (errs: E[], pass: number) => Promise<void>;
  maxPasses?: number;
  stallLimit?: number;
  /** Progress scalar, lower is better. Defaults to error count. */
  metric?: (errs: E[]) => number;
  /** Passes without a new best `metric` before declaring stall. */
  progressStall?: number;
}): Promise<ConvergeOutcome<E>> {
  const maxPasses = opts.maxPasses ?? DEFAULT_MAX_PASSES;
  const stallLimit = opts.stallLimit ?? DEFAULT_STALL_LIMIT;
  const progressStall = opts.progressStall ?? DEFAULT_PROGRESS_STALL;
  const metric = opts.metric ?? ((e: E[]) => e.length);

  let errors = await opts.measure();
  let lastSig = opts.signature(errors);
  let best = metric(errors);
  let sigRepeat = 0;
  let sinceImprovement = 0;
  let pass = 0;

  while (errors.length > 0 && pass < maxPasses) {
    pass++;
    await opts.repair(errors, pass);
    errors = await opts.measure();

    const sig = opts.signature(errors);
    sigRepeat = sig === lastSig ? sigRepeat + 1 : 0;
    lastSig = sig;

    const m = metric(errors);
    if (m < best) { best = m; sinceImprovement = 0; } else { sinceImprovement++; }

    // Stall on EITHER exact recurrence (fast) or lack of aggregate progress
    // (catches oscillation the signature check cannot see).
    if (sigRepeat >= stallLimit || sinceImprovement >= progressStall) {
      return { errors, passes: pass, stalled: true };
    }
  }
  return { errors, passes: pass, stalled: false };
}
