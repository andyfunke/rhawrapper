/**
 * SET 2b/2c — apply verified templates; leave holes for per-case model fill.
 * SET 31d — planner half: model-schema (*Model) + uses-dep structural clades
 * are substrate-templated without edge-text licenses.
 */
import type { IRCaseGen } from '../core/irScaffold';
import { TESTGEN_TEMPLATES } from './testgenOracle.generated';
import type { TestgenTemplate } from './testgenOracle.generated';
import type { PlannedCase, SuitePlan } from './planSuite';
import { acceptCaseBody } from './substrate';
import { cladeFromTemplate, plannedCladeFamily } from './clades';

export interface TemplatedFill {
  cases: IRCaseGen[];
  templated: number;
  holes: PlannedCase[];
  events: string[];
}

function typesMatch(sigTypes: string[], wanted: string[]): boolean {
  if (sigTypes.length !== wanted.length) return false;
  return sigTypes.every((t, i) => {
    const a = t.replace(/\s+/g, '');
    const b = wanted[i]!.replace(/\s+/g, '');
    return a === b || a.startsWith(b) || b.startsWith(a);
  });
}

/**
 * Licensing rule (SET 2b): a template applies only when its property is
 * declared in the feature's edge-case text, and only to the EDGE case that
 * carries that text — never to a behavior/export case (those are model-filled
 * so they can assert real intendedness).
 *
 * SET 31d structural licenses (`model-schema`, `uses-dep`) are handled in
 * matchTemplate before this runs — they do not require edge text.
 */
function licensed(t: TestgenTemplate, planned: PlannedCase, _edgeTexts: string[]): boolean {
  if (t.license === 'export') return false; // bare export is not a property license
  if (t.license === 'model-schema' || t.license === 'uses-dep') return false; // structural path only
  if (planned.kind !== 'edge' && planned.source !== 'edge') return false;
  const needle = t.license.toLowerCase();
  return planned.license.toLowerCase().includes(needle);
}

function matchStructuralClade(planned: PlannedCase): TestgenTemplate | null {
  const family = plannedCladeFamily(planned);
  if (family !== 'model-schema' && family !== 'uses-dep') return null;
  return TESTGEN_TEMPLATES.find(t => t.family === family) ?? null;
}

export function matchTemplate(
  planned: PlannedCase,
  edgeTexts: string[],
): TestgenTemplate | null {
  // SET 31d planner half — structural clades beat edge licensing.
  const structural = matchStructuralClade(planned);
  if (structural) return structural;

  if (planned.kind === 'integration') return null;
  for (const t of TESTGEN_TEMPLATES) {
    if (!licensed(t, planned, edgeTexts)) continue;
    if (planned.kind === 'behavior' && planned.signature) {
      const sig = planned.signature;
      if (sig.params.length !== t.paramCount) continue;
      if (!typesMatch(sig.params.map(p => p.type), t.paramTypes)) continue;
      if (!sig.returnType.replace(/\s+/g, '').startsWith(t.returnType.replace(/\s+/g, ''))) continue;
      return t;
    }
    if (planned.kind === 'edge' && licensed(t, planned, edgeTexts) && t.license !== 'export') {
      // Edge templates still need a symbol + compatible sig from the feature's first export.
      if (planned.symbol && planned.signature) {
        const sig = planned.signature;
        if (sig.params.length === t.paramCount
          && typesMatch(sig.params.map(p => p.type), t.paramTypes)) {
          return t;
        }
      }
    }
  }
  return null;
}

/**
 * Fill planned cases from the verified template bank. Unfilled cases become
 * holes for fixTestCases (SET 2c). Bodies that don't parse are rejected.
 *
 * Signature stays `(plan, edgeTexts)` so runner.ts call sites keep working.
 * Optional 3rd arg is reserved/additive and currently unused.
 */
export function applyTemplates(
  plan: SuitePlan,
  edgeTexts: string[],
  _opts?: { featureId?: string },
): TemplatedFill {
  const cases: IRCaseGen[] = [];
  const holes: PlannedCase[] = [];
  const events: string[] = [];
  let templated = 0;
  for (const p of plan.cases) {
    const t = matchTemplate(p, edgeTexts);
    if (t && p.symbol) {
      const body = t.body.replace(/SYM/g, p.symbol);
      if (acceptCaseBody(body)) {
        cases.push({
          name: p.name, kind: p.kind, body,
          clade: cladeFromTemplate(t, p.symbol),
        });
        templated++;
        events.push(`templated ${p.name} via ${t.id}`);
        continue;
      }
    }
    holes.push(p);
  }
  return { cases, templated, holes, events };
}
