/**
 * SET 3b — clade tree. Template-born cases carry their family; model bodies
 * get a deterministic post-hoc classification; unmatched → freeform.
 */
import type { IRCaseGen, IRClade } from '../core/irScaffold';
import type { TestgenTemplate } from './testgenOracle.generated';

const FAMILY_BRANCH: Record<string, IRClade['branch']> = {
  roundtrip: 'algebraic',
  idempotency: 'algebraic',
  determinism: 'algebraic',
  involution: 'algebraic',
  commutativity: 'algebraic',
  'throws-on-invalid': 'contract',
  'rejects-empty': 'contract',
  'null-safety': 'contract',
  'crud-lifecycle': 'state',
  expiry: 'state',
  'collision-uniqueness': 'state',
  ordering: 'state',
  'empty-input': 'representation',
  'boundary-values': 'representation',
  unicode: 'representation',
};

export function cladeFromTemplate(t: TestgenTemplate, symbol: string): IRClade {
  return {
    branch: t.branch,
    family: t.family,
    bindings: { symbol },
  };
}

/** Post-hoc classification of a model-authored body. */
export function classifyCaseClade(c: IRCaseGen, symbol?: string): IRClade {
  const body = c.body;
  const name = `${c.name} ${c.kind}`.toLowerCase();
  const bind: Record<string, string> = symbol ? { symbol } : {};

  if (/decode\s*\(\s*encode|encode\s*\(\s*decode|SYM\s*\(\s*SYM/.test(body)
    || /round.?trip/.test(name)) {
    return { branch: 'algebraic', family: 'roundtrip', bindings: bind };
  }
  if (/\.toThrow\s*\(/.test(body) && /invalid|reject|throw/.test(name)) {
    return { branch: 'contract', family: 'throws-on-invalid', bindings: bind };
  }
  if (/\.toThrow\s*\(/.test(body) && /empty|''|""/.test(body + name)) {
    return { branch: 'contract', family: 'rejects-empty', bindings: bind };
  }
  if (/null|undefined/.test(name) && /\.toThrow|\.toBeNull|\.toBeUndefined/.test(body)) {
    return { branch: 'contract', family: 'null-safety', bindings: bind };
  }
  if (/expir|ttl|clock/.test(name)) {
    return { branch: 'state', family: 'expiry', bindings: bind };
  }
  if (/unique|collision|duplicate/.test(name)) {
    return { branch: 'state', family: 'collision-uniqueness', bindings: bind };
  }
  if (/order|sort|lexicograph/.test(name)) {
    return { branch: 'state', family: 'ordering', bindings: bind };
  }
  if (/empty/.test(name)) {
    return { branch: 'representation', family: 'empty-input', bindings: bind };
  }
  if (/boundary|zero|negative|max/.test(name)) {
    return { branch: 'representation', family: 'boundary-values', bindings: bind };
  }
  if (/unicode|emoji|utf/.test(name)) {
    return { branch: 'representation', family: 'unicode', bindings: bind };
  }
  if (FAMILY_BRANCH[c.clade?.family ?? '']) {
    return c.clade!;
  }
  return { branch: 'freeform', family: 'freeform', bindings: bind };
}

/**
 * SET 3b rebind — for a schema'd failing case, produce a fresh body candidate
 * from the clade family before any model call. Returns null for freeform.
 */
export function rebindCladeBody(c: IRCaseGen): string | null {
  const clade = c.clade ?? classifyCaseClade(c);
  const sym = clade.bindings.symbol || 'fn';
  switch (clade.family) {
    case 'rejects-empty':
      return `expect(() => ${sym}('')).toThrow();`;
    case 'roundtrip':
      return `expect(${sym}(${sym}('abc'))).toBe(${sym}('abc'));`;
    case 'determinism':
      return `expect(${sym}(1, 2)).toBe(${sym}(1, 2));`;
    case 'throws-on-invalid':
      return `expect(() => ${sym}(null as unknown as string)).toThrow();`;
    case 'empty-input':
      return `expect(() => ${sym}('')).toThrow();`;
    default:
      return null; // freeform / unrebindable — model path
  }
}

export function cladeRatio(cases: IRCaseGen[]): { schemad: number; freeform: number } {
  let schemad = 0;
  let freeform = 0;
  for (const c of cases) {
    const cl = c.clade ?? classifyCaseClade(c);
    if (cl.branch === 'freeform') freeform++;
    else schemad++;
  }
  return { schemad, freeform };
}
