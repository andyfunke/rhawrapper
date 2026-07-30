/**
 * SET 122 step 5 — first async-CPU prototype.
 *
 * Fire a read-only shape-match classification the moment a finding is
 * recorded; join only when L1-vs-L2 routing needs the answer. No
 * artifactState writes, no corpse-cache writes (A4 / SET 118 safety).
 */
import type { ClassifiedFailure } from './substrate';

export type ShapeMatchKind =
  | 'throw-mismatch|stub-sentinel-no-throw'
  | 'throw-mismatch|literal-mismatch'
  | 'none';

export interface ShapeMatchResult {
  classKey: string;
  kind: ShapeMatchKind;
  /** True when an L1 mechanical handler is known for this shape. */
  l1Eligible: boolean;
}

/** Synchronous classifier — pure CPU, no I/O. */
export function classifyShapeMatch(failure: ClassifiedFailure): ShapeMatchResult {
  if (failure.classKey !== 'throw-mismatch|toThrow') {
    return { classKey: failure.classKey, kind: 'none', l1Eligible: false };
  }
  const expected = (failure.detail.expected ?? '').trim();
  const received = (failure.detail.received ?? '').trim();
  const gotNone = !received
    || received === 'undefined'
    || failure.detail.threw === false
    || /\(did not throw\)|actual:\s*undefined/i.test(failure.message);

  if (
    gotNone
    && (/\bstub\b/i.test(expected) || /\bnot\s+implemented\b/i.test(expected))
  ) {
    return {
      classKey: failure.classKey,
      kind: 'throw-mismatch|stub-sentinel-no-throw',
      l1Eligible: true,
    };
  }
  if (expected && received && expected !== received && !gotNone) {
    return {
      classKey: failure.classKey,
      kind: 'throw-mismatch|literal-mismatch',
      l1Eligible: true,
    };
  }
  return { classKey: failure.classKey, kind: 'none', l1Eligible: false };
}

/**
 * Fire-and-join handle: schedule classification immediately; await later.
 * Uses a microtask so the repair loop can continue recording findings.
 */
export function fireShapeMatch(failure: ClassifiedFailure): Promise<ShapeMatchResult> {
  return Promise.resolve().then(() => classifyShapeMatch(failure));
}

/** Join a previously fired match (or classify inline if no handle). */
export async function joinShapeMatch(
  handle: Promise<ShapeMatchResult> | null | undefined,
  failure: ClassifiedFailure,
): Promise<ShapeMatchResult> {
  if (handle) return handle;
  return classifyShapeMatch(failure);
}
