/**
 * Case-grammar chord enumeration — the stenotype layer.
 *
 * A chord is one verified case-body skeleton: invariant × spine (position) ×
 * subject shape × literal family × polarity. The axes are orthogonal
 * primitives; the table is their bounded cross-product under compatibility
 * rules. Every chord ships with ⟨HOLE⟩ markers — derivation stays OPEN
 * (holes are bound at fill time from stub signatures and spec constants);
 * nothing here is a pre-baked body.
 *
 * Position is a first-class axis:
 *   direct — the assertion carries the call inline (invariant at the end);
 *   bound  — setup binds the result, assertion reads the binding (middle);
 *   staged — act/assert → advance → assert again (beginning AND end).
 *
 * Gen-time verification (verifyChordBody) is the log-book printing press:
 * a chord ships only if its fallback-filled body parses, invokes the symbol
 * under test (never vacuous by construction), and fills holes with literals
 * only. scripts/gen-case-grammar.ts freezes the survivors; the mutation farm
 * (mutationFarm.ts) independently re-verifies the frozen table.
 */
import { isLiteralArgs } from './traceCapture';
import { acceptCaseBody } from './substrate';
import type { InvariantId } from './grammar';

export type ChordSpine = 'direct' | 'bound' | 'staged';

export type ChordSubjectShape =
  | 'fn-nullary'
  | 'fn-unary'
  | 'fn-binary'
  | 'fn-ternary'
  | 'class-ctor'
  | 'async-unary'
  | 'clock-injected';

export type ChordLiteralFamily = 'typical' | 'boundary' | 'unicode' | 'structural';

export type ChordPolarity = 'positive' | 'negative';

export interface CaseGrammarChord {
  id: string;
  invariant: InvariantId;
  spine: ChordSpine;
  subjectShape: ChordSubjectShape;
  literalFamily: ChordLiteralFamily;
  polarity: ChordPolarity;
  /** Hole names present in body (⟨ARGS⟩, ⟨EXPECT⟩, …). */
  holes: string[];
  /** Skeleton with SYM and ⟨HOLE⟩ markers. NEVER a finished body. */
  body: string;
  /** How the symbol under test is invoked — the anti-vacuity guarantee. */
  invocation: 'call' | 'new' | 'await-call' | 'clock-call';
  /** Fallback literal fills per hole, by construction literal-only. */
  fallbackFills: Record<string, string>;
}

// ---------------------------------------------------------------------------
// Fallback literals per family × hole kind. These exist so (a) gen-time
// verification can instantiate every chord and (b) the runtime always has a
// literal fill when spec constants yield nothing. Runtime binding from spec
// constants outranks these; they are the floor, never the ceiling.
// ---------------------------------------------------------------------------

const ARGS_BY_SHAPE_FAMILY: Record<ChordSubjectShape, Record<ChordLiteralFamily, string>> = {
  'fn-nullary': { typical: '', boundary: '', unicode: '', structural: '' },
  'fn-unary': { typical: `'abc'`, boundary: `''`, unicode: `'héllo🌍'`, structural: `[1, 2]` },
  'fn-binary': { typical: `1, 2`, boundary: `0, -1`, unicode: `'héllo', '🌍'`, structural: `[1, 2], { a: 1 }` },
  'fn-ternary': { typical: `1, 2, 3`, boundary: `0, 0, 0`, unicode: `'héllo', '🌍', 'x'`, structural: `[1], { a: 1 }, 'k'` },
  'class-ctor': { typical: `{}`, boundary: `{}`, unicode: `{ name: 'héllo🌍' }`, structural: `{ a: 1 }` },
  'async-unary': { typical: `'abc'`, boundary: `''`, unicode: `'héllo🌍'`, structural: `[1, 2]` },
  'clock-injected': { typical: `'user_a'`, boundary: `''`, unicode: `'héllo🌍'`, structural: `'k'` },
};

const EXPECT_BY_FAMILY: Record<ChordLiteralFamily, string> = {
  typical: `'abc'`,
  boundary: `0`,
  unicode: `'héllo🌍'`,
  structural: `[1, 2]`,
};

const EXPECT2_BY_FAMILY: Record<ChordLiteralFamily, string> = {
  typical: `'def'`,
  boundary: `1`,
  unicode: `'🌍'`,
  structural: `[3]`,
};

const KEY_BY_FAMILY: Record<ChordLiteralFamily, string> = {
  typical: `'user_a'`,
  boundary: `''`,
  unicode: `'héllo🌍'`,
  structural: `'k'`,
};

const ADVANCE_BY_FAMILY: Record<ChordLiteralFamily, string> = {
  typical: `60000`,
  boundary: `0`,
  unicode: `1`,
  structural: `1000`,
};

function fallbackFillsFor(
  shape: ChordSubjectShape,
  family: ChordLiteralFamily,
  holes: readonly string[],
): Record<string, string> {
  const fills: Record<string, string> = {};
  for (const h of holes) {
    if (h === 'ARGS' || h === 'ARGS2') fills[h] = ARGS_BY_SHAPE_FAMILY[shape][family];
    else if (h === 'EXPECT') fills[h] = EXPECT_BY_FAMILY[family];
    else if (h === 'EXPECT2') fills[h] = EXPECT2_BY_FAMILY[family];
    else if (h === 'KEY') fills[h] = KEY_BY_FAMILY[family];
    else if (h === 'ADVANCE') fills[h] = ADVANCE_BY_FAMILY[family];
  }
  return fills;
}

// ---------------------------------------------------------------------------
// Invocation renderer: how SYM enters the body per subject shape.
// ---------------------------------------------------------------------------

function invoke(shape: ChordSubjectShape, args: string): { text: string; kind: CaseGrammarChord['invocation'] } {
  switch (shape) {
    case 'class-ctor': return { text: `new SYM(${args})`, kind: 'new' };
    case 'async-unary': return { text: `await SYM(${args})`, kind: 'await-call' };
    case 'clock-injected': return { text: `SYM(${args}, clock)`, kind: 'clock-call' };
    default: return { text: `SYM(${args})`, kind: 'call' };
  }
}

const CLOCK_SCAFFOLD = [`let now = 0;`, `const clock = () => now;`].join('\n');

// ---------------------------------------------------------------------------
// Assertion cores per invariant × spine × polarity. Body templates reference
// CALL (the invocation) and holes; SYM substitution happens at consumption.
// ---------------------------------------------------------------------------

interface CoreOpts {
  invariant: InvariantId;
  spine: ChordSpine;
  polarity: ChordPolarity;
  shape: ChordSubjectShape;
}

/** Returns the body template and its hole list, or null when incompatible. */
function assertionCore(opts: CoreOpts): { body: string; holes: string[] } | null {
  const { invariant, spine, polarity, shape } = opts;
  const call = invoke(shape, '⟨ARGS⟩').text;
  const call2 = invoke(shape, '⟨ARGS2⟩').text;
  switch (invariant) {
    case 'existence': {
      if (spine === 'direct') return { body: `expect(typeof ${call}).toBe(⟨EXPECT⟩);`, holes: ['ARGS', 'EXPECT'] };
      if (spine === 'bound') return { body: `const __got = ${call};\nexpect(__got).toBeDefined();`, holes: ['ARGS'] };
      return null;
    }
    case 'determinism': {
      if (spine === 'direct') return { body: `expect(${call}).toEqual(${call});`, holes: ['ARGS'] };
      if (spine === 'bound') return { body: `const __a = ${call};\nconst __b = ${call};\nexpect(__a).toEqual(__b);`, holes: ['ARGS'] };
      return null;
    }
    case 'idempotence': {
      // SYM(SYM(x)) requires a unary subject whose output re-enters as input.
      if (shape !== 'fn-unary' && shape !== 'async-unary') return null;
      if (spine === 'direct') return { body: `expect(${invoke(shape, invoke(shape, '⟨ARGS⟩').text).text}).toEqual(${call});`, holes: ['ARGS'] };
      if (spine === 'bound') return { body: `const __once = ${call};\nconst __twice = ${invoke(shape, '__once').text};\nexpect(__twice).toEqual(__once);`, holes: ['ARGS'] };
      return null;
    }
    case 'boundary': {
      if (polarity === 'negative') {
        if (spine !== 'direct') return null;
        return { body: `expect(() => ${call}).not.toThrow();`, holes: ['ARGS'] };
      }
      if (spine === 'direct') return { body: `expect(${call}).toEqual(⟨EXPECT⟩);`, holes: ['ARGS', 'EXPECT'] };
      if (spine === 'bound') return { body: `const __got = ${call};\nexpect(__got).toEqual(⟨EXPECT⟩);`, holes: ['ARGS', 'EXPECT'] };
      return null;
    }
    case 'rejection': {
      if (polarity !== 'negative') return null;
      if (spine !== 'direct') return null;
      return { body: `expect(() => ${call}).toThrow();`, holes: ['ARGS'] };
    }
    case 'error-contract': {
      if (polarity !== 'negative') return null;
      if (spine !== 'direct') return null;
      return { body: `expect(() => ${call}).toThrow(⟨EXPECT⟩);`, holes: ['ARGS', 'EXPECT'] };
    }
    case 'ordering': {
      if (spine === 'direct') return { body: `expect(${call}).toEqual(⟨EXPECT⟩);`, holes: ['ARGS', 'EXPECT'] };
      if (spine === 'bound') return { body: `const __got = ${call};\nexpect(__got).toEqual(⟨EXPECT⟩);`, holes: ['ARGS', 'EXPECT'] };
      return null;
    }
    case 'referential-integrity': {
      if (spine !== 'bound') return null;
      if (shape !== 'fn-unary' && shape !== 'async-unary') return null;
      return { body: `const input = ⟨ARGS⟩;\nexpect(${invoke(shape, 'input').text}).not.toBe(input);`, holes: ['ARGS'] };
    }
    case 'state-transition': {
      if (spine !== 'staged') return null;
      return {
        body: `const __a = ${call};\nexpect(__a).toEqual(⟨EXPECT⟩);\nconst __b = ${call2};\nexpect(__b).toEqual(⟨EXPECT2⟩);`,
        holes: ['ARGS', 'EXPECT', 'ARGS2', 'EXPECT2'],
      };
    }
    case 'roundtrip': {
      if (spine === 'direct') return { body: `expect(${call}).toEqual(⟨EXPECT⟩);`, holes: ['ARGS', 'EXPECT'] };
      if (spine === 'bound') return { body: `const __got = ${call};\nexpect(__got).toEqual(⟨EXPECT⟩);`, holes: ['ARGS', 'EXPECT'] };
      return null;
    }
    case 'uses-dep': {
      if (spine === 'direct') return { body: `expect(${call}).toEqual(⟨EXPECT⟩);`, holes: ['ARGS', 'EXPECT'] };
      if (spine === 'bound') return { body: `const __got = ${call};\nexpect(__got).toBeDefined();`, holes: ['ARGS'] };
      return null;
    }
    case 'rate-window': {
      if (spine !== 'staged' || shape !== 'clock-injected') return null;
      return {
        body: [
          CLOCK_SCAFFOLD,
          `const limited = SYM(⟨ARGS⟩, clock);`,
          `expect(limited(⟨KEY⟩)).toEqual(⟨EXPECT⟩);`,
          `now += ⟨ADVANCE⟩;`,
          `expect(limited(⟨KEY⟩)).toEqual(⟨EXPECT2⟩);`,
        ].join('\n'),
        holes: ['ARGS', 'KEY', 'EXPECT', 'ADVANCE', 'EXPECT2'],
      };
    }
    default:
      return null;
  }
}

// ---------------------------------------------------------------------------
// Compatibility: which axis values each invariant admits.
// ---------------------------------------------------------------------------

const INVARIANT_SPINES: Record<InvariantId, ChordSpine[]> = {
  existence: ['direct', 'bound'],
  determinism: ['direct', 'bound'],
  idempotence: ['direct', 'bound'],
  boundary: ['direct', 'bound'],
  rejection: ['direct'],
  'error-contract': ['direct'],
  ordering: ['direct', 'bound'],
  'referential-integrity': ['bound'],
  'state-transition': ['staged'],
  roundtrip: ['direct', 'bound'],
  'uses-dep': ['direct', 'bound'],
  'rate-window': ['staged'],
};

const INVARIANT_POLARITIES: Record<InvariantId, ChordPolarity[]> = {
  existence: ['positive'],
  determinism: ['positive'],
  idempotence: ['positive'],
  boundary: ['positive', 'negative'],
  rejection: ['negative'],
  'error-contract': ['negative'],
  ordering: ['positive'],
  'referential-integrity': ['negative'],
  'state-transition': ['positive'],
  roundtrip: ['positive'],
  'uses-dep': ['positive'],
  'rate-window': ['positive'],
};

const ALL_SHAPES: ChordSubjectShape[] = [
  'fn-nullary', 'fn-unary', 'fn-binary', 'fn-ternary', 'class-ctor', 'async-unary',
];

function shapesFor(invariant: InvariantId): ChordSubjectShape[] {
  if (invariant === 'rate-window') return ['clock-injected'];
  if (invariant === 'idempotence' || invariant === 'referential-integrity') {
    return ['fn-unary', 'async-unary'];
  }
  return ALL_SHAPES;
}

const ALL_FAMILIES: ChordLiteralFamily[] = ['typical', 'boundary', 'unicode', 'structural'];

// ---------------------------------------------------------------------------
// Enumeration + verification.
// ---------------------------------------------------------------------------

const HOLE_RE = /⟨([A-Z0-9]+)⟩/g;

/** Instantiate a chord body with a symbol and per-hole fills. */
export function instantiateChordBody(
  chord: Pick<CaseGrammarChord, 'body' | 'holes' | 'fallbackFills'>,
  symbol: string,
  fills?: Record<string, string>,
): string {
  let out = chord.body.replace(/SYM/g, symbol);
  for (const h of chord.holes) {
    const val = fills?.[h] ?? chord.fallbackFills[h];
    if (val == null) continue;
    out = out.split(`⟨${h}⟩`).join(val);
  }
  return out;
}

/**
 * The gen-time oracle: a chord is printable only when its fallback
 * instantiation parses, invokes the symbol, fills holes with literals only,
 * and passes the same acceptance gate runtime fills face.
 */
export function verifyChordBody(chord: CaseGrammarChord, symbol = '__sym'): string | null {
  const body = instantiateChordBody(chord, symbol);
  if (!body.includes(`${symbol}(`)) return 'does not invoke the symbol under test';
  for (const [h, fill] of Object.entries(chord.fallbackFills)) {
    if (fill !== '' && !isLiteralArgs(fill)) return `fallback fill for ⟨${h}⟩ is not literal: ${fill}`;
  }
  if (HOLE_RE.test(body)) return 'unfilled hole survived instantiation';
  HOLE_RE.lastIndex = 0;
  if (!acceptCaseBody(body)) return 'fallback instantiation fails acceptCaseBody';
  return null;
}

/** Deterministic chord identity from its axis values. */
export function chordId(
  invariant: InvariantId,
  spine: ChordSpine,
  shape: ChordSubjectShape,
  family: ChordLiteralFamily,
  polarity: ChordPolarity,
): string {
  return `${invariant}/${spine}/${shape}/${family}/${polarity}`;
}

/**
 * Enumerate the bounded cross-product under compatibility, keeping only
 * chords that pass the gen-time oracle. Order is deterministic (axis order),
 * so the frozen table is a pure function of this module.
 */
export function enumerateChords(): CaseGrammarChord[] {
  const out: CaseGrammarChord[] = [];
  const invariants = Object.keys(INVARIANT_SPINES) as InvariantId[];
  for (const invariant of invariants) {
    for (const spine of INVARIANT_SPINES[invariant]!) {
      for (const shape of shapesFor(invariant)) {
        for (const family of ALL_FAMILIES) {
          for (const polarity of INVARIANT_POLARITIES[invariant]!) {
            const core = assertionCore({ invariant, spine, polarity, shape });
            if (!core) continue;
            const chord: CaseGrammarChord = {
              id: chordId(invariant, spine, shape, family, polarity),
              invariant,
              spine,
              subjectShape: shape,
              literalFamily: family,
              polarity,
              holes: core.holes,
              body: core.body,
              invocation: invoke(shape, '…').kind,
              fallbackFills: fallbackFillsFor(shape, family, core.holes),
            };
            if (verifyChordBody(chord) != null) continue;
            out.push(chord);
          }
        }
      }
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Runtime lookup: match a planned case to its best chord.
// ---------------------------------------------------------------------------

export interface ChordQuery {
  invariant: InvariantId;
  subjectShape: ChordSubjectShape;
  literalFamily: ChordLiteralFamily;
  polarity: ChordPolarity;
  /** Spine preference, best first. */
  spinePreference?: ChordSpine[];
}

/**
 * Exact match first, then degrade along an explicit ladder:
 * spine preference → literal family → subject shape. The degradation path is
 * returned for provenance (never silent interpolation).
 */
export function lookupChord(
  table: readonly CaseGrammarChord[],
  query: ChordQuery,
): { chord: CaseGrammarChord; degraded: string[] } | null {
  const spineOrder = query.spinePreference?.length
    ? query.spinePreference
    : (['bound', 'direct', 'staged'] as ChordSpine[]);
  const pool = table.filter(c => c.invariant === query.invariant && c.polarity === query.polarity);
  const degraded: string[] = [];
  for (const spine of spineOrder) {
    const exact = pool.find(c =>
      c.spine === spine && c.subjectShape === query.subjectShape && c.literalFamily === query.literalFamily);
    if (exact) {
      if (spine !== spineOrder[0]) degraded.push(`spine:${spineOrder[0]}→${spine}`);
      return { chord: exact, degraded };
    }
  }
  for (const spine of spineOrder) {
    const byFamily = pool.find(c => c.spine === spine && c.subjectShape === query.subjectShape);
    if (byFamily) {
      degraded.push(`literals:${query.literalFamily}→${byFamily.literalFamily}`);
      return { chord: byFamily, degraded };
    }
  }
  const anyShape = pool.find(c => c.spine === spineOrder[0]);
  if (anyShape) {
    degraded.push(`shape:${query.subjectShape}→${anyShape.subjectShape}`);
    return { chord: anyShape, degraded };
  }
  const anyPolarity = table.find(c => c.invariant === query.invariant && c.spine === spineOrder[0]);
  if (anyPolarity) {
    degraded.push(`polarity:${query.polarity}→${anyPolarity.polarity}`);
    return { chord: anyPolarity, degraded };
  }
  return null;
}
