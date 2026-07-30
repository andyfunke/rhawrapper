import type {
  CapabilityDisposition,
  RequirementModality,
  RequirementPolarity,
  SourceAtom,
  SourceRange,
} from './types';

export interface NormalizedSourceSegment {
  atomId: string;
  normalizedStartOffset: number;
  normalizedEndOffset: number;
  sourceRanges: SourceRange[];
}

export interface SourceCoverageAudit {
  sourceLength: number;
  coveredLength: number;
  complete: boolean;
  overlaps: SourceRange[];
  gaps: SourceRange[];
}

export interface PromptIngestion {
  schemaVersion: 1;
  sourceId: string;
  /** Exact input string. No normalization is applied to this field. */
  rawSource: string;
  /** Whitespace-normalized analysis view; never authoritative evidence. */
  normalizedSource: string;
  normalizedSegments: NormalizedSourceSegment[];
  atoms: SourceAtom[];
  capabilityDispositions: CapabilityDisposition[];
  coverage: SourceCoverageAudit;
}

export interface CapabilityHookContext {
  sourceId: string;
  rawSource: string;
  atoms: readonly SourceAtom[];
}

/**
 * Deterministic capability classifiers may annotate atoms, but cannot delete
 * or rewrite them. Invalid references and duplicate ids fail ingestion.
 */
export type CapabilityDispositionHook = (
  atom: Readonly<SourceAtom>,
  context: Readonly<CapabilityHookContext>,
) => CapabilityDisposition | readonly CapabilityDisposition[] | null | undefined;

export interface PromptIngestionOptions {
  sourceId?: string;
  capabilityHooks?: readonly CapabilityDispositionHook[];
}

interface PhysicalLine {
  text: string;
  startOffset: number;
  endOffset: number;
  line: number;
  contentEndOffset: number;
}

const MANDATORY =
  /\b(must|shall|required|requires?|need(?:s)? to|have to|do not|don't|never|only)\b/i;
const RECOMMENDED = /\b(should|ought to|recommend(?:ed)?|prefer(?:red)?)\b/i;
const OPTIONAL = /\b(may|might|optional(?:ly)?|can)\b/i;
const NEGATIVE =
  /\b(do not|don't|must not|shall not|never|cannot|can't|exclude(?:d)?|without)\b/i;
const AFFIRMATIVE =
  /\b(must|shall|required|should|may|can|will|provide|create|build|support|allow|return|display|report|use)\b/i;

/** FNV-1a over UTF-16 code units: deterministic identity, not a security hash. */
function stableToken(value: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function splitPhysicalLines(source: string): PhysicalLine[] {
  if (source.length === 0) {
    return [{
      text: '',
      startOffset: 0,
      endOffset: 0,
      contentEndOffset: 0,
      line: 1,
    }];
  }

  const lines: PhysicalLine[] = [];
  let start = 0;
  let line = 1;
  for (let cursor = 0; cursor < source.length;) {
    const char = source[cursor];
    if (char !== '\n' && char !== '\r') {
      cursor += 1;
      continue;
    }
    const contentEndOffset = cursor;
    if (char === '\r' && source[cursor + 1] === '\n') cursor += 2;
    else cursor += 1;
    lines.push({
      text: source.slice(start, cursor),
      startOffset: start,
      endOffset: cursor,
      contentEndOffset,
      line,
    });
    start = cursor;
    line += 1;
  }
  if (start < source.length) {
    lines.push({
      text: source.slice(start),
      startOffset: start,
      endOffset: source.length,
      contentEndOffset: source.length,
      line,
    });
  }
  return lines;
}

function lineRange(line: PhysicalLine): SourceRange {
  const contentLength = line.contentEndOffset - line.startOffset;
  const endsWithTerminator = line.endOffset > line.contentEndOffset;
  return {
    startOffset: line.startOffset,
    endOffset: line.endOffset,
    startLine: line.line,
    startColumn: 1,
    endLine: endsWithTerminator ? line.line + 1 : line.line,
    endColumn: endsWithTerminator ? 1 : contentLength + 1,
  };
}

function normalizeForAnalysis(text: string): string {
  return text
    .replace(/\r\n|\r|\n/g, '')
    .trim()
    .replace(/[^\S\r\n]+/g, ' ');
}

function freezeRange(range: SourceRange): SourceRange {
  return Object.freeze({ ...range });
}

function freezeAtom(atom: SourceAtom): SourceAtom {
  return Object.freeze({
    ...atom,
    ranges: Object.freeze(atom.ranges.map(freezeRange)) as SourceRange[],
    capabilityDispositionIds: Object.freeze(
      [...atom.capabilityDispositionIds],
    ) as string[],
  });
}

function freezeDisposition(
  disposition: CapabilityDisposition,
): CapabilityDisposition {
  return Object.freeze({
    ...disposition,
    sourceAtomIds: Object.freeze([...disposition.sourceAtomIds]) as string[],
    evidence: Object.freeze([...disposition.evidence]) as string[],
  });
}

function modalityOf(text: string): RequirementModality {
  if (MANDATORY.test(text)) return 'mandatory';
  if (RECOMMENDED.test(text)) return 'recommended';
  if (OPTIONAL.test(text)) return 'optional';
  return 'unspecified';
}

function polarityOf(text: string): RequirementPolarity {
  const negative = NEGATIVE.test(text);
  const affirmative = AFFIRMATIVE.test(text);
  if (negative && affirmative) return 'mixed';
  if (negative) return 'negative';
  return 'affirmative';
}

function sourcePositionAt(
  source: string,
  offset: number,
): Pick<SourceRange, 'startLine' | 'startColumn'> {
  let line = 1;
  let column = 1;
  for (let i = 0; i < offset;) {
    if (source[i] === '\r') {
      if (source[i + 1] === '\n') i += 2;
      else i += 1;
      line += 1;
      column = 1;
    } else if (source[i] === '\n') {
      i += 1;
      line += 1;
      column = 1;
    } else {
      i += 1;
      column += 1;
    }
  }
  return { startLine: line, startColumn: column };
}

function rangeBetween(source: string, startOffset: number, endOffset: number): SourceRange {
  const start = sourcePositionAt(source, startOffset);
  const end = sourcePositionAt(source, endOffset);
  return {
    startOffset,
    endOffset,
    startLine: start.startLine,
    startColumn: start.startColumn,
    endLine: end.startLine,
    endColumn: end.startColumn,
  };
}

/**
 * Prove that atom ranges partition the raw prompt. This is deliberately
 * exposed so callers can verify externally supplied/replayed ingestion data.
 */
export function auditSourceCoverage(
  rawSource: string,
  atoms: readonly SourceAtom[],
): SourceCoverageAudit {
  const ordered = atoms
    .flatMap(atom => atom.ranges)
    .slice()
    .sort((a, b) => a.startOffset - b.startOffset || a.endOffset - b.endOffset);
  const gaps: SourceRange[] = [];
  const overlaps: SourceRange[] = [];
  let cursor = 0;
  let coveredLength = 0;

  for (const range of ordered) {
    if (
      !Number.isInteger(range.startOffset)
      || !Number.isInteger(range.endOffset)
      || range.startOffset < 0
      || range.endOffset < range.startOffset
      || range.endOffset > rawSource.length
    ) {
      throw new Error(
        `invalid source range [${range.startOffset}, ${range.endOffset}) for length ${rawSource.length}`,
      );
    }
    if (range.startOffset > cursor) {
      gaps.push(rangeBetween(rawSource, cursor, range.startOffset));
    } else if (range.startOffset < cursor) {
      overlaps.push(rangeBetween(
        rawSource,
        range.startOffset,
        Math.min(cursor, range.endOffset),
      ));
    }
    const newlyCoveredStart = Math.max(cursor, range.startOffset);
    if (range.endOffset > newlyCoveredStart) {
      coveredLength += range.endOffset - newlyCoveredStart;
    }
    cursor = Math.max(cursor, range.endOffset);
  }
  if (cursor < rawSource.length) {
    gaps.push(rangeBetween(rawSource, cursor, rawSource.length));
  }

  return {
    sourceLength: rawSource.length,
    coveredLength,
    complete:
      gaps.length === 0
      && overlaps.length === 0
      && coveredLength === rawSource.length,
    overlaps,
    gaps,
  };
}

/** Reconstruct exact prompt bytes-as-string from a complete atom partition. */
export function reconstructRawSource(ingestion: Pick<PromptIngestion, 'atoms'>): string {
  return ingestion.atoms
    .slice()
    .sort((a, b) => a.ranges[0].startOffset - b.ranges[0].startOffset)
    .map(atom => atom.sourceText)
    .join('');
}

/**
 * Convert an untrusted prompt into immutable, addressable source atoms.
 *
 * Every physical line—including whitespace-only lines and line terminators—is
 * retained as an atom. Capability hooks can only append bounded annotations.
 */
export function ingestPrompt(
  rawSource: string,
  options: PromptIngestionOptions = {},
): PromptIngestion {
  const sourceId = options.sourceId?.trim() || `prompt_${stableToken(rawSource)}`;
  const lines = splitPhysicalLines(rawSource);
  const baseAtoms: SourceAtom[] = lines.map(line => {
    const normalizedText = normalizeForAnalysis(line.text);
    const modality = modalityOf(normalizedText);
    return {
      id: `A${String(line.line).padStart(4, '0')}_${stableToken(`${line.startOffset}:${line.text}`)}`,
      kind: normalizedText ? 'content' : 'blank',
      sourceText: line.text,
      normalizedText,
      ranges: [lineRange(line)],
      modality,
      mandatory: modality === 'mandatory',
      polarity: polarityOf(normalizedText),
      capabilityDispositionIds: [],
    };
  });

  // Hooks receive a frozen source graph. They can classify evidence, but
  // cannot rewrite hostile input, normalized text, provenance, or sibling
  // atoms while classification is in progress.
  const hookAtoms = Object.freeze(baseAtoms.map(freezeAtom));
  const context: CapabilityHookContext = Object.freeze({
    sourceId,
    rawSource,
    atoms: hookAtoms,
  });
  const capabilityDispositions: CapabilityDisposition[] = [];
  const dispositionIds = new Set<string>();
  const atomIds = new Set(hookAtoms.map(atom => atom.id));
  const dispositionsByAtom = new Map<string, string[]>();

  for (const atom of hookAtoms) {
    for (const hook of options.capabilityHooks ?? []) {
      const emitted = hook(atom, context);
      const values: readonly CapabilityDisposition[] = emitted == null
        ? []
        : Array.isArray(emitted)
          ? emitted
          : [emitted as CapabilityDisposition];
      for (const disposition of values) {
        if (!disposition.id.trim()) {
          throw new Error(`capability hook emitted an empty disposition id for ${atom.id}`);
        }
        if (dispositionIds.has(disposition.id)) {
          throw new Error(`duplicate capability disposition id ${disposition.id}`);
        }
        if (
          disposition.sourceAtomIds.length === 0
          || disposition.sourceAtomIds.some((id: string) => !atomIds.has(id))
        ) {
          throw new Error(
            `capability disposition ${disposition.id} references unknown or empty source atoms`,
          );
        }
        dispositionIds.add(disposition.id);
        capabilityDispositions.push(freezeDisposition({
          ...disposition,
          sourceAtomIds: [...disposition.sourceAtomIds],
          evidence: [...disposition.evidence],
        }));
        for (const sourceAtomId of disposition.sourceAtomIds) {
          const existing = dispositionsByAtom.get(sourceAtomId) ?? [];
          existing.push(disposition.id);
          dispositionsByAtom.set(sourceAtomId, existing);
        }
      }
    }
  }

  const atoms = hookAtoms.map(atom => freezeAtom({
    ...atom,
    capabilityDispositionIds: dispositionsByAtom.get(atom.id) ?? [],
  }));
  const normalizedParts: string[] = [];
  const normalizedSegments: NormalizedSourceSegment[] = [];
  let normalizedLength = 0;
  for (const atom of atoms) {
    if (atom.kind === 'blank') continue;
    if (normalizedParts.length > 0) {
      normalizedParts.push('\n');
      normalizedLength += 1;
    }
    const normalizedStartOffset = normalizedLength;
    normalizedParts.push(atom.normalizedText);
    normalizedLength += atom.normalizedText.length;
    normalizedSegments.push({
      atomId: atom.id,
      normalizedStartOffset,
      normalizedEndOffset: normalizedStartOffset + atom.normalizedText.length,
      sourceRanges: atom.ranges.map(range => ({ ...range })),
    });
  }
  const normalizedSource = normalizedParts.join('');
  const coverage = auditSourceCoverage(rawSource, atoms);
  if (!coverage.complete || reconstructRawSource({ atoms }) !== rawSource) {
    throw new Error('prompt ingestion failed lossless source coverage audit');
  }

  return {
    schemaVersion: 1,
    sourceId,
    rawSource,
    normalizedSource,
    normalizedSegments: Object.freeze(normalizedSegments.map(segment => Object.freeze({
      ...segment,
      sourceRanges: Object.freeze(segment.sourceRanges.map(freezeRange)) as SourceRange[],
    }))) as NormalizedSourceSegment[],
    atoms: Object.freeze(atoms) as SourceAtom[],
    capabilityDispositions: Object.freeze(capabilityDispositions) as CapabilityDisposition[],
    coverage: Object.freeze({
      ...coverage,
      overlaps: Object.freeze(coverage.overlaps.map(freezeRange)) as SourceRange[],
      gaps: Object.freeze(coverage.gaps.map(freezeRange)) as SourceRange[],
    }),
  };
}
