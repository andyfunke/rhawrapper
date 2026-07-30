import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const root = path.resolve(import.meta.dirname, '..');
const runner = fs.readFileSync(path.join(root, 'src/tier1/runner.ts'), 'utf8');

describe('operational doctrine guards', () => {
  it('never invokes the whole-suite generator after bounded case fills', () => {
    expect(runner).not.toMatch(/opts\.llm\.generateTests\s*\(/);
    expect(runner).toContain('no duplicate full-suite draw');
  });

  it('contains no observatory model call loop', () => {
    expect(runner).not.toContain('OBSERVATION_POLLS');
    expect(runner).not.toMatch(/\.observe\?\.\(/);
  });

  it('scopes corpse hashes to the current invocation', () => {
    expect(runner).toContain('const metaCorpseHashes = new Set<string>()');
    expect(runner).not.toContain('opts.metaSb?.corpseHashes ?? []');
  });

  it('runs the feature-wide mechanical sweep before model holes', () => {
    const sweep = runner.indexOf('mechanical sweep: evaluating');
    const fill = runner.indexOf("method: 'fixTestCases:fill'");
    expect(sweep).toBeGreaterThan(0);
    expect(fill).toBeGreaterThan(sweep);
  });

  it('has no post-build whole-file commit or snapshot restore path', () => {
    expect(runner).not.toMatch(
      /artifactState\.commitWrites\(\{[\s\S]{0,180}phase:\s*['"]rha['"]/,
    );
    expect(runner).not.toContain('artifactState.restoreSnapshot(');
    expect(runner).toContain('new BoundedRhaLoop(');
    expect(runner).toContain('appendMeasuredWinner(');
  });
});
