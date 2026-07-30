import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const root = path.resolve(import.meta.dirname, '..');
const background = fs.readFileSync(path.join(root, 'extension/background.js'), 'utf8');
const offscreen = fs.readFileSync(path.join(root, 'extension/offscreen.js'), 'utf8');

describe('cross-run execution-state isolation', () => {
  it('purges every legacy locally learned key on service-worker startup', () => {
    expect(background).toContain("['tier1Lessons', 'metaObservations', 'cladeCandidates']");
    expect(background).toContain("k.startsWith('metaSb:')");
    expect(background).toContain('void purgeCrossRunExecutionState()');
  });

  it('never loads or saves locally learned state around a new run', () => {
    for (const action of [
      'lessons:all',
      'lessons:add',
      'tier1:observations-load',
      'tier1:observations-save',
      'clade-candidates:add',
      'tier1:metaSb-load',
      'tier1:metaSb-append',
    ]) {
      expect(offscreen).not.toContain(`action: '${action}'`);
    }
    expect(offscreen).toContain('observations: []');
  });

  it('keeps compatibility handlers inert', () => {
    expect(background).toMatch(/case 'lessons:all':\s*\{\s*return \{ lessons: \[\] \}/);
    expect(background).toMatch(/case 'tier1:observations-load':\s*\{\s*return \{ observations: \[\] \}/);
    expect(background).toMatch(/case 'clade-candidates:add':\s*\{\s*return \{ ok: true, persisted: false \}/);
  });
});
