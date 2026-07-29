/**
 * SET 108 — healInvalidRegexFlags dedupes/strips invalid flags; never
 * mistreats a division chain as a regex literal.
 */
import { describe, expect, it } from 'vitest';
import { healInvalidRegexFlags } from '../src/tier1/substrate';

describe('SET 108 — healInvalidRegexFlags', () => {
  it('dedupes duplicate flags (/foo/gg → /foo/g)', () => {
    const src = 'const re = /foo/gg;\n';
    const healed = healInvalidRegexFlags(src);
    expect(healed).not.toBeNull();
    expect(healed).toContain('/foo/g');
    expect(healed).not.toContain('/foo/gg');
  });

  it('strips unknown flag letters (/foo/gz → /foo/g)', () => {
    const src = 'const re = /foo/gz;\n';
    const healed = healInvalidRegexFlags(src);
    expect(healed).not.toBeNull();
    expect(healed).toContain('/foo/g');
    expect(healed).not.toContain('/foo/gz');
  });

  it('returns null for a division chain (negative guard)', () => {
    const src = 'const rate = total / count / weight;\n';
    expect(healInvalidRegexFlags(src)).toBeNull();
  });
});
