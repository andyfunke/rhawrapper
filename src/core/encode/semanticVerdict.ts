import type { EncodeFindingKind } from './types';

export interface SemanticVerdictFinding {
  id: string;
  kind: EncodeFindingKind;
  message: string;
  sourceAtomIds: string[];
  affectedCandidateIds: string[];
  evidence: string[];
  /** Concrete input or scenario which falsifies the assembled specification. */
  counterexample: string;
  /** Grammar-owned fields the constructor is allowed to reopen. */
  repairSlots: string[];
}

export interface StructuredSemanticVerdict {
  decision: 'approve' | 'reject';
  findings: SemanticVerdictFinding[];
  checkedSourceAtomIds: string[];
  checkedCandidateIds: string[];
  summary: string;
}

export interface SemanticVerdictContext {
  sourceAtomIds: string[];
  candidateIds: string[];
  /** When supplied, findings may reopen only these exact grammar slots. */
  allowedRepairSlots?: string[];
  maxFindings?: number;
  maxItemsPerField?: number;
  maxStringLength?: number;
}

export interface SemanticVerdictValidation {
  ok: boolean;
  verdict: StructuredSemanticVerdict | null;
  problems: string[];
}

const FINDING_KINDS = new Set<EncodeFindingKind>([
  'omission',
  'invention',
  'contradiction',
  'wrong-boundary',
  'wrong-dependency',
  'unobservable-contract',
  'invalid-grammar',
  'unsupported-capability',
  'unprovenanced-field',
  'assembly-drift',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function unexpectedKeys(
  value: Record<string, unknown>,
  allowed: readonly string[],
  path: string,
): string[] {
  const set = new Set(allowed);
  return Object.keys(value)
    .filter(key => !set.has(key))
    .sort()
    .map(key => `${path} contains unsupported field ${key}`);
}

function exactSetProblems(
  raw: unknown,
  expected: readonly string[],
  path: string,
  maxItems: number,
): string[] {
  if (!Array.isArray(raw)) return [`${path} must be an array`];
  const problems: string[] = [];
  if (raw.length > maxItems) problems.push(`${path} exceeds ${maxItems} items`);
  if (raw.some(value => typeof value !== 'string' || !value.trim())) {
    problems.push(`${path} must contain non-empty strings`);
    return problems;
  }
  const values = raw as string[];
  if (new Set(values).size !== values.length) problems.push(`${path} contains duplicates`);
  const actual = [...new Set(values)].sort();
  const wanted = [...new Set(expected)].sort();
  if (actual.length !== wanted.length || actual.some((value, i) => value !== wanted[i])) {
    problems.push(`${path} must exactly cover the evaluator input`);
  }
  return problems;
}

function boundedString(
  raw: unknown,
  path: string,
  maxLength: number,
  problems: string[],
): raw is string {
  if (typeof raw !== 'string' || !raw.trim()) {
    problems.push(`${path} must be a non-empty string`);
    return false;
  }
  if (raw.length > maxLength) {
    problems.push(`${path} exceeds ${maxLength} characters`);
    return false;
  }
  return true;
}

function boundedStringArray(
  raw: unknown,
  path: string,
  maxItems: number,
  maxLength: number,
  problems: string[],
): raw is string[] {
  if (!Array.isArray(raw)) {
    problems.push(`${path} must be an array`);
    return false;
  }
  if (raw.length > maxItems) problems.push(`${path} exceeds ${maxItems} items`);
  let valid = true;
  raw.forEach((value, index) => {
    if (!boundedString(value, `${path}[${index}]`, maxLength, problems)) valid = false;
  });
  if (raw.every(value => typeof value === 'string')) {
    if (new Set(raw).size !== raw.length) problems.push(`${path} contains duplicates`);
  }
  return valid;
}

/**
 * Evidence gate for the independent terminal semantic evaluator.
 *
 * This accepts data only: no rewritten spec, waived compiler gate, invented
 * source id, or unbounded prose can cross the boundary.
 */
export function validateStructuredSemanticVerdict(
  raw: unknown,
  context: SemanticVerdictContext,
): SemanticVerdictValidation {
  const problems: string[] = [];
  const maxFindings = context.maxFindings ?? 24;
  const maxItems = Math.max(
    context.maxItemsPerField ?? 24,
    context.sourceAtomIds.length,
    context.candidateIds.length,
  );
  const maxString = context.maxStringLength ?? 1_200;
  if (!isRecord(raw)) {
    return { ok: false, verdict: null, problems: ['verdict must be an object'] };
  }
  problems.push(...unexpectedKeys(raw, [
    'decision',
    'findings',
    'checkedSourceAtomIds',
    'checkedCandidateIds',
    'summary',
  ], 'verdict'));

  if (raw.decision !== 'approve' && raw.decision !== 'reject') {
    problems.push('decision must be approve or reject');
  }
  boundedString(raw.summary, 'summary', maxString, problems);
  problems.push(...exactSetProblems(
    raw.checkedSourceAtomIds,
    context.sourceAtomIds,
    'checkedSourceAtomIds',
    maxItems,
  ));
  problems.push(...exactSetProblems(
    raw.checkedCandidateIds,
    context.candidateIds,
    'checkedCandidateIds',
    maxItems,
  ));

  if (!Array.isArray(raw.findings)) {
    problems.push('findings must be an array');
  } else {
    if (raw.findings.length > maxFindings) {
      problems.push(`findings exceeds ${maxFindings} items`);
    }
    if (raw.decision === 'approve' && raw.findings.length > 0) {
      problems.push('approve verdict must contain no findings');
    }
    if (raw.decision === 'reject' && raw.findings.length === 0) {
      problems.push('reject verdict must contain at least one grounded finding');
    }

    const sourceIds = new Set(context.sourceAtomIds);
    const candidateIds = new Set(context.candidateIds);
    const allowedRepairSlots = context.allowedRepairSlots
      ? new Set(context.allowedRepairSlots)
      : null;
    const findingIds = new Set<string>();

    raw.findings.forEach((finding, index) => {
      const path = `findings[${index}]`;
      if (!isRecord(finding)) {
        problems.push(`${path} must be an object`);
        return;
      }
      problems.push(...unexpectedKeys(finding, [
        'id',
        'kind',
        'message',
        'sourceAtomIds',
        'affectedCandidateIds',
        'evidence',
        'counterexample',
        'repairSlots',
      ], path));
      if (boundedString(finding.id, `${path}.id`, 160, problems)) {
        if (findingIds.has(finding.id)) problems.push(`${path}.id must be unique`);
        findingIds.add(finding.id);
      }
      if (typeof finding.kind !== 'string' || !FINDING_KINDS.has(finding.kind as EncodeFindingKind)) {
        problems.push(`${path}.kind is not an encode finding kind`);
      }
      boundedString(finding.message, `${path}.message`, maxString, problems);
      boundedString(finding.counterexample, `${path}.counterexample`, maxString, problems);

      if (boundedStringArray(
        finding.sourceAtomIds,
        `${path}.sourceAtomIds`,
        maxItems,
        160,
        problems,
      )) {
        if (finding.sourceAtomIds.length === 0) {
          problems.push(`${path}.sourceAtomIds must ground the rejection`);
        }
        for (const id of finding.sourceAtomIds) {
          if (!sourceIds.has(id)) problems.push(`${path}.sourceAtomIds cites unknown ${id}`);
        }
      }
      if (boundedStringArray(
        finding.affectedCandidateIds,
        `${path}.affectedCandidateIds`,
        maxItems,
        160,
        problems,
      )) {
        if (finding.affectedCandidateIds.length === 0) {
          problems.push(`${path}.affectedCandidateIds must localize the rejection`);
        }
        for (const id of finding.affectedCandidateIds) {
          if (!candidateIds.has(id)) {
            problems.push(`${path}.affectedCandidateIds cites unknown ${id}`);
          }
        }
      }
      if (boundedStringArray(
        finding.evidence,
        `${path}.evidence`,
        maxItems,
        maxString,
        problems,
      ) && finding.evidence.length === 0) {
        problems.push(`${path}.evidence must be non-empty`);
      }
      if (boundedStringArray(
        finding.repairSlots,
        `${path}.repairSlots`,
        maxItems,
        240,
        problems,
      )) {
        if (finding.repairSlots.length === 0) {
          problems.push(`${path}.repairSlots must be non-empty`);
        }
        if (allowedRepairSlots) {
          for (const slot of finding.repairSlots) {
            if (!allowedRepairSlots.has(slot)) {
              problems.push(`${path}.repairSlots cannot reopen ${slot}`);
            }
          }
        }
      }
    });
  }

  if (problems.length > 0) return { ok: false, verdict: null, problems };
  return {
    ok: true,
    verdict: structuredClone(raw) as unknown as StructuredSemanticVerdict,
    problems: [],
  };
}
