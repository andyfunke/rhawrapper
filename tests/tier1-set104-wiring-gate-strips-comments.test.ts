/**
 * SET 104 — wiring-contract gate scans code, not English.
 * Live probe: "resolution(" / "slug(" inside comments/strings were flagged
 * as undeclared symbols and rejected every fill candidate identically.
 */
import { describe, expect, it } from 'vitest';
import { surfaceConformanceErrors } from '../src/tier1/planSuite';

describe('SET 104 — surfaceConformanceErrors strips strings/comments', () => {
  it('does not flag English prose word( shapes inside comments/strings', () => {
    const allowed = new Set(['computeSlug']);
    const body = [
      '// handles collision resolution(when duplicates occur)',
      'const note = "slug(generation) is deterministic";',
      'return computeSlug(title);',
    ].join('\n');
    expect(surfaceConformanceErrors(body, allowed)).toEqual([]);
  });

  it('still flags a genuine undeclared bare call outside strings/comments', () => {
    const allowed = new Set(['computeSlug']);
    const body = 'return fetchArticle(id);';
    const errs = surfaceConformanceErrors(body, allowed);
    expect(errs.some(e => /undeclared symbol "fetchArticle"/.test(e))).toBe(true);
    expect(errs.some(e => /undeclared symbol "computeSlug"/.test(e))).toBe(false);
  });
});
