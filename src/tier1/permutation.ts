/**
 * SET 3a — permutation-select rung. K candidates of a bounded unit at
 * decorrelated temps; the ALGORITHM picks by mechanical fitness.
 */
export const PERMUTATION_TEMPS = [0.3, 0.7, 1.0] as const;

export interface PermutationCandidate<T> {
  value: T;
  temp: number;
  /** Higher is better. */
  score: number;
  /** Secondary: lower findings / errors wins ties after score. */
  findings: number;
  label?: string;
}

export interface PermutationResult<T> {
  picked: PermutationCandidate<T>;
  candidates: PermutationCandidate<T>[];
}

/**
 * Select among K scored candidates: highest score, then fewest findings,
 * then lowest temperature.
 */
export function selectPermutation<T>(
  candidates: PermutationCandidate<T>[],
): PermutationResult<T> {
  if (!candidates.length) throw new Error('permutation-select: no candidates');
  const ranked = [...candidates].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.findings !== b.findings) return a.findings - b.findings;
    return a.temp - b.temp;
  });
  return { picked: ranked[0]!, candidates };
}

export function permutationEvent(r: PermutationResult<unknown>): string {
  const passLabel = r.picked.label ?? `${r.picked.score}`;
  return `permutation-select: ${r.candidates.length} candidates, picked t=${r.picked.temp} (${passLabel})`;
}

/** SET 35c — all-worse batch: keep incumbent, pass still counts toward stall. */
export function incumbentKeptEvent(pass: number): string {
  return `pass ${pass}: no improvement — incumbent kept`;
}

/**
 * SET 35c — true when the picked candidate is strictly better than the
 * incumbent fitness (pass count / score). Equal or worse → keep incumbent.
 */
export function isStrictImprovement(pickedScore: number, incumbentScore: number): boolean {
  return pickedScore > incumbentScore;
}
