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
import { chooseInvariants } from './grammar';
import { parseExportSignature } from './planSuite';
import { CASE_GRAMMAR } from './caseGrammar.generated';
import {
  instantiateChordBody,
  lookupChord,
  type ChordLiteralFamily,
  type ChordPolarity,
  type ChordQuery,
  type ChordSubjectShape,
} from './caseGrammarChords';

export type SubstrateFillMechanism =
  | 'caseGrammarChord'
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

  // Case-grammar chords FIRST: the frozen, gen-time-verified table. One
  // query per grammar invariant (priority order from chooseInvariants);
  // first born-red chord wins. Holes bind to literal fallbacks — derivation
  // stays open, but the skeleton is always grammar-conformant by construction.
  //
  // ADMISSION GATE (fill-time, distinct from gen-time verification): only
  // chords whose assertions are TRUE BY CONSTRUCTION may fire — the pure
  // relation invariants (existence/bound, determinism, idempotence,
  // referential-integrity). Two exclusions, both doctrinal:
  //   1. EXPECT/EXPECT2/KEY/ADVANCE holes — fallback fills are placeholders
  //      with no semantic grounding; post-build they mint permanently-red
  //      assertions RHA cannot heal (toEqual('abc') on a numeric function).
  //      Those chords await evidence-bound hole fills (spec constants, stub
  //      return types).
  //   2. negative polarity — not.toThrow('') / toThrow('') against throwing
  //      stubs is red for STUB reasons, not spec reasons (SET 73c throw-
  //      camouflage: the '' arg may be exactly the invalid input the case
  //      rejects; the red carries no information and pre-empts the anchor
  //      path). Relation assertions survive both worlds by construction.
  const sym = caseGen.symbol ?? caseGen.name;
  for (const query of buildChordQueries(feature, caseGen, plannedCase)) {
    const found = lookupChord(CASE_GRAMMAR, query);
    if (!found) continue;
    if (found.chord.polarity !== 'positive'
      || !found.chord.holes.every((h) => h === 'ARGS' || h === 'ARGS2')) {
      // Gate-skipped chords must be VISIBLE: report as empty so
      // substrateFillEmptyMechanisms reflects "chord candidate existed but
      // was inadmissible" — otherwise a silent skip looks like no table hit.
      onMechanismResult?.('caseGrammarChord', 'empty');
      continue;
    }
    const chordBody = instantiateChordBody(found.chord, sym);
    const chordHit = await tryMechanism(
      'caseGrammarChord',
      chordBody,
      found.degraded.length ? `${found.chord.id} (${found.degraded.join(', ')})` : found.chord.id,
    );
    if (chordHit) return chordHit;
  }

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
  const methodBody = isMethodAnchorName(caseGen.name)
    ? methodAnchorBody(sym, feature.description, {
      isClass: isClassExportSymbol(feature, sym),
    })
    : null;
  return tryMechanism('methodAnchorBody', methodBody);
}

// ---------------------------------------------------------------------------
// Chord query construction — planned case → grammar axes. All heuristics are
// deterministic name/signature reads; the LLM supplies permutations, never
// validity (doctrine 2).
// ---------------------------------------------------------------------------

function literalFamilyFromText(text: string): ChordLiteralFamily {
  const t = text.toLowerCase();
  if (/empty|zero|max|min|limit|bound|edge|overflow|negative/.test(t)) return 'boundary';
  if (/unicode|utf|emoji|non.?ascii|accent/.test(t)) return 'unicode';
  if (/array|object|list|struct|nested|record|map/.test(t)) return 'structural';
  return 'typical';
}

function polarityFromText(text: string): ChordPolarity {
  return /invalid|reject|throw|error|fail|refuse|deny/.test(text.toLowerCase())
    ? 'negative'
    : 'positive';
}

function subjectShapeFor(
  feature: FeatureNode,
  symbol: string,
  sigArity: number | null,
  isAsync: boolean,
): ChordSubjectShape {
  if (isClassExportSymbol(feature, symbol)) return 'class-ctor';
  if (isAsync) return 'async-unary';
  switch (sigArity) {
    case 0: return 'fn-nullary';
    case 2: return 'fn-binary';
    case 3: return 'fn-ternary';
    default: return 'fn-unary';
  }
}

/**
 * One query per grammar invariant in chooseInvariants priority order.
 * rate-window always maps to the staged clock-injected chord family.
 */
export function buildChordQueries(
  feature: FeatureNode,
  caseGen: { name: string; kind?: string; symbol?: string },
  plannedCase?: { license?: string; signature?: { params: unknown[]; returnType: string } | null },
): ChordQuery[] {
  const symbol = caseGen.symbol ?? caseGen.name;
  const license = plannedCase?.license ?? '';
  const invariants = chooseInvariants({
    name: caseGen.name,
    kind: caseGen.kind ?? 'behavior',
    license,
  });
  const sig = plannedCase?.signature ?? parseExportSignature(feature, symbol);
  const arity = sig ? sig.params.length : null;
  const isAsync = sig != null && /^Promise\b/.test(sig.returnType);
  const family = literalFamilyFromText(`${caseGen.name} ${license}`);
  const polarity = polarityFromText(`${caseGen.name} ${license}`);

  return invariants.map((invariant) => {
    if (invariant === 'rate-window') {
      return {
        invariant,
        subjectShape: 'clock-injected' as const,
        literalFamily: family,
        polarity: 'positive' as const,
        spinePreference: ['staged' as const],
      };
    }
    const negativeInvariant = invariant === 'rejection' || invariant === 'error-contract';
    return {
      invariant,
      subjectShape: subjectShapeFor(feature, symbol, arity, isAsync),
      literalFamily: family,
      polarity: negativeInvariant ? ('negative' as const) : polarity,
    };
  });
}
