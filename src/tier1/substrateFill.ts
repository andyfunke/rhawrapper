/**
 * SET 97 — exhaust deterministic case-body mechanisms before an LLM fill draw.
 * SET 119 — honor planner class-anchor tags (structural `export class`) and
 * invoke class anchors with `new` via methodAnchorBody.
 */
import type { FeatureNode, FeatureSpec, GeneratedFile } from '../core/types';
import { assembleTestFile } from '../core/irScaffold';
import type { IRCaseGen, IRImport } from '../core/irScaffold';
import { wireSuiteScaffoldImports } from './suiteScaffoldWire';
import type { PlannedCase } from './planSuite';
import { isClassExportSymbol } from './planSuite';
import { matchConsumableTemplate } from './reportEvidence';
import {
  MODEL_SCHEMA_CLADE,
  cladeFromPlannedFamily,
  classifyCaseClade,
  isMethodAnchorName,
  methodAnchorBody,
  rebindCladeBody,
} from './clades';
import { acceptCaseBody } from './substrate';
import type { SuiteRunner } from './testExec';

export type SubstrateFillMechanism =
  | 'matchConsumableTemplate'
  | 'rebindCladeBody'
  | 'methodAnchorBody';

export type SubstrateFillMechanismResult = 'empty' | 'vacuous' | 'red';

export interface SubstrateFillHit {
  body: string;
  mechanism: SubstrateFillMechanism;
  templateId?: string;
}

export interface SubstrateFillOpts {
  spec: FeatureSpec;
  feature: FeatureNode;
  caseGen: IRCaseGen & { symbol?: string };
  /** The original plan object supplies template matching's signature/license evidence. */
  plannedCase?: PlannedCase;
  stubs: GeneratedFile[];
  runSuite: SuiteRunner;
  imports: IRImport[];
  onMechanismResult?: (
    mechanism: SubstrateFillMechanism,
    result: SubstrateFillMechanismResult,
  ) => void;
}

/**
 * Returns a body only when deterministic substrate produced exactly one
 * non-crashing, red case against the stub artifact. Green candidates are
 * explicitly rejected as vacuous so they cannot suppress the LLM ladder.
 */
export async function substrateFillOne(
  opts: SubstrateFillOpts,
): Promise<SubstrateFillHit | null> {
  const {
    spec, feature, caseGen, plannedCase, stubs, runSuite, imports, onMechanismResult,
  } = opts;

  const tryMechanism = async (
    mechanism: SubstrateFillMechanism,
    body: string | null,
    templateId?: string,
  ): Promise<SubstrateFillHit | null> => {
    if (!body || !acceptCaseBody(body)) {
      onMechanismResult?.(mechanism, 'empty');
      return null;
    }
    const singleCase: IRCaseGen = { ...caseGen, body };
    const content = wireSuiteScaffoldImports(
      assembleTestFile(feature, imports, [singleCase]),
      feature.testFile,
      spec,
    ).content;
    try {
      const run = await runSuite(stubs, { path: feature.testFile, content });
      if (run.crashed || run.total !== 1) {
        onMechanismResult?.(mechanism, 'empty');
        return null;
      }
      if (run.failures.length !== 1) {
        onMechanismResult?.(mechanism, 'vacuous');
        return null;
      }
    } catch {
      onMechanismResult?.(mechanism, 'empty');
      return null;
    }
    onMechanismResult?.(mechanism, 'red');
    return { body, mechanism, ...(templateId ? { templateId } : {}) };
  };

  const template = plannedCase ? matchConsumableTemplate(plannedCase) : null;
  const templateBody = template && caseGen.symbol
    ? template.body.replace(/SYM/g, caseGen.symbol)
    : null;
  const templateHit = await tryMechanism(
    'matchConsumableTemplate',
    templateBody,
    template?.id,
  );
  if (templateHit) return templateHit;

  // SET 119 — plan-time class-anchor / cladeFamily tag wins over name regex.
  const taggedFamily = plannedCase?.cladeFamily;
  const clade = taggedFamily
    ? cladeFromPlannedFamily(taggedFamily, caseGen.symbol ?? caseGen.name)
    : classifyCaseClade({ ...caseGen, body: '' }, caseGen.symbol);
  const reboundHit = await tryMechanism(
    'rebindCladeBody',
    rebindCladeBody({ ...caseGen, body: '', clade }),
  );
  if (reboundHit) return reboundHit;

  // SET 119 — class-anchors are handled by rebindCladeBody (MODEL_SCHEMA
  // already emits `new`). methodAnchorBody is for verb-prefix methods;
  // when the method symbol is itself a class export, pass isClass so the
  // body uses `new` (otherwise "cannot be invoked without 'new'" → empty).
  const sym = caseGen.symbol ?? caseGen.name;
  const methodBody = isMethodAnchorName(caseGen.name)
    ? methodAnchorBody(sym, feature.description, {
      isClass: isClassExportSymbol(feature, sym),
    })
    : null;
  return tryMechanism('methodAnchorBody', methodBody);
}
