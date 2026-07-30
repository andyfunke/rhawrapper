/**
 * SET 112 — the wiring contract as literal prompt text. The CPU enumerates every
 * symbol legal in a test body; the LLM sees the enumeration as the FIRST entry
 * of its errors[] array on EVERY candidate. Doctrine 1: substrate before model.
 * Doctrine 7: evidence is conserved. CPU/LLM allocation: the enumeration is
 * pure CPU work; the LLM only decides which listed symbols to use.
 */
import type { IRImport } from '../core/irScaffold';
import type { FeatureNode } from '../core/types';

/** Scaffold-owned identifiers every test body may reference unconditionally. */
const SCAFFOLD_SYMBOLS = ['describe', 'it', 'expect', 'beforeEach', 'afterEach', 'vi', 'test'];

export interface WiringContractOpts {
  allowed: readonly string[];
  imports: readonly IRImport[];
  feature: Pick<FeatureNode, 'exports'>;
}

export function formatWiringContract(opts: WiringContractOpts): string {
  const owned = new Set(opts.feature.exports.map(e => e.symbol));
  const importGroups = opts.imports.map(i => ({
    from: i.from,
    symbols: i.symbols.filter(s => opts.allowed.includes(s)),
  })).filter(g => g.symbols.length > 0);
  const lines = [
    'WIRING CONTRACT (LITERAL — do not use any symbol not in this list):',
    `  From scaffold: ${SCAFFOLD_SYMBOLS.join(', ')}`,
  ];
  for (const g of importGroups) {
    lines.push(`  From imports: ${g.symbols.join(', ')} (from '${g.from}')`);
  }
  if (owned.size) {
    lines.push(`  From this feature's stubs: ${[...owned].join(', ')}`);
  }
  lines.push('Any symbol not listed above WILL be rejected by the deterministic wiring check.');
  return lines.join('\n');
}

/** Format a surface-conformance rejection for the next candidate's errors[]. */
export function formatRejectionFeedback(
  candidateIndex: number,
  totalCandidates: number,
  reason: string,
): string {
  return `Prior candidate ${candidateIndex + 1}/${totalCandidates} rejected — ${reason}. Adjust accordingly; the WIRING CONTRACT above lists the legal symbols.`;
}

export function extractSymbolFromSurfaceError(msg: string): string | null {
  const m = /undeclared symbol\s+"([^"]+)"/.exec(msg);
  return m ? m[1]! : null;
}
