/**
 * SET 118 — nested recovery commits must land AFTER trial restore, and
 * the trial's finally must not restore again over them.
 *
 * Live defect (74e9f28d): L3 external-fault → detectAndQuarantine
 * commitWrites → finally restoreSnapshot(snap) wiped the heal; export
 * fell back to encode-stage stubs via artifactFiles()'s `?? stub`.
 */
import { describe, expect, it } from 'vitest';
import { ActionLedger } from '../src/tier1/actionLedger';
import { ArtifactState } from '../src/tier1/artifactState';

describe('SET 118 — trial restore vs nested quarantine sequencing', () => {
  it('keeps quarantine commits when restore runs BEFORE nested writes and finally is suppressed', () => {
    const state = new ArtifactState({
      ledger: new ActionLedger(() => '2026-07-30T00:00:00.000Z'),
    });
    state.commitWrites({
      files: [
        { path: 'src/auth.ts', content: 'export class Auth { ok() { return true; } }' },
        {
          path: 'src/article_renderer.ts',
          content: 'export class ArticleRenderer { render() { return "<p/>"; } }',
        },
      ],
      phase: 'build', target: 'F2',
    });
    const snap = state.files();

    // L3 trial mutates auth.ts.
    state.commitWrites({
      files: [{
        path: 'src/auth.ts',
        content: "export class Auth { ok() { throw new Error('trial'); } }",
      }],
      phase: 'rha', target: 'F2',
    });

    // SET 118 correct order (external-fault path):
    // 1) restore trial  2) nested quarantine commit  3) suppress finally
    state.restoreSnapshot(snap);
    state.commitWrites({
      files: [{
        path: 'src/article_renderer.ts',
        content: 'export class ArticleRenderer { render() { return "<h1/>"; } }',
      }],
      phase: 'rha', target: 'F7', kind: 'substrate-mechanical-fix',
    });
    const committedL3 = true; // finally no-op
    if (!committedL3) state.restoreSnapshot(snap);

    expect(state.get('src/auth.ts')?.content).toContain('return true');
    expect(state.get('src/article_renderer.ts')?.content).toContain('<h1/>');
  });

  it('reproduces the pre-fix wipe when finally restores AFTER nested quarantine', () => {
    const state = new ArtifactState();
    state.commitWrites({
      files: [
        { path: 'src/auth.ts', content: 'export const auth = "real";' },
        { path: 'src/article_renderer.ts', content: 'export const ar = "real";' },
      ],
      phase: 'build', target: 'F2',
    });
    const snap = state.files();
    state.commitWrites({
      files: [{ path: 'src/auth.ts', content: 'export const auth = "trial";' }],
      phase: 'rha', target: 'F2',
    });
    // Pre-SET-118 broken order: nested write, then finally restore.
    state.commitWrites({
      files: [{ path: 'src/article_renderer.ts', content: 'export const ar = "quarantine-heal";' }],
      phase: 'rha', target: 'F7',
    });
    state.restoreSnapshot(snap); // finally wipe

    expect(state.get('src/article_renderer.ts')?.content).toBe('export const ar = "real";');
    expect(state.get('src/article_renderer.ts')?.content).not.toContain('quarantine-heal');
  });
});
