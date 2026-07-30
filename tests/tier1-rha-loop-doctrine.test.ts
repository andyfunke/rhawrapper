import { describe, expect, it } from 'vitest';
import { BoundedRhaLoop, type RepairDispatch } from '../src/tier1/rhaLoop';

const build = [{
  path: 'src/math.ts',
  content: [
    'export function add(a: number, b: number): number { return 0; }',
    'export function subtract(a: number, b: number): number { return 0; }',
  ].join('\n'),
}];

const dispatch: RepairDispatch = {
  id: 'D1',
  featureId: 'F1',
  findingKeys: ['assertion|add'],
  targets: [{ path: 'src/math.ts', symbols: ['add'] }],
};

describe('bounded greenfield RHA loop', () => {
  it('cannot prepare a repair without an explicit symbol dispatch', () => {
    const loop = new BoundedRhaLoop(build);
    const result = loop.prepare(
      { ...dispatch, targets: [{ path: 'src/math.ts', symbols: [] }] },
      build,
    );
    expect(result).toMatchObject({ ok: false });
  });

  it('rejects whole-file collateral damage before measurement', () => {
    const loop = new BoundedRhaLoop(build);
    const candidate = [{
      path: 'src/math.ts',
      content: [
        'export function add(a: number, b: number): number { return a + b; }',
        'export function subtract(a: number, b: number): number { return a * b; }',
      ].join('\n'),
    }];
    const result = loop.prepare(dispatch, candidate);
    expect(result).toMatchObject({ ok: false });
    if (!result.ok) expect(result.reason).toMatch(/undispatched.*subtract/);
  });

  it('does not append an unconfirmed or non-improving candidate', async () => {
    const loop = new BoundedRhaLoop(build);
    const candidate = [{
      path: 'src/math.ts',
      content: build[0]!.content.replace('return 0;', 'return a + b;'),
    }];
    const prepared = loop.prepare(dispatch, candidate);
    expect(prepared.ok).toBe(true);
    if (!prepared.ok) return;
    const measured = await loop.measure(prepared.trial, () => ({
      beforeScore: 0,
      afterScore: 0,
      remainingFindingKeys: ['assertion|add'],
      crashed: false,
    }));
    expect(measured.accepted).toBe(false);
    expect(() => loop.appendMeasuredWinner(measured)).toThrow(/rejected trial/);
    expect(loop.layers()).toHaveLength(0);
  });

  it('appends only after confirming measurement and preserves the neighbor', async () => {
    const loop = new BoundedRhaLoop(build);
    const candidate = [{
      path: 'src/math.ts',
      content: build[0]!.content.replace('return 0;', 'return a + b;'),
    }];
    const prepared = loop.prepare(dispatch, candidate);
    expect(prepared.ok).toBe(true);
    if (!prepared.ok) return;
    const measured = await loop.measure(prepared.trial, files => {
      expect(files[0]?.content).toContain('return a + b;');
      return {
        beforeScore: 0,
        afterScore: 1,
        remainingFindingKeys: [],
        crashed: false,
      };
    });
    loop.appendMeasuredWinner(measured);
    expect(loop.layers()).toHaveLength(1);
    expect(loop.baseFiles()[0]?.content).toContain('add(a: number, b: number): number { return 0; }');
    expect(loop.effectiveFiles()[0]?.content).toContain('return a + b;');
    expect(loop.effectiveFiles()[0]?.content)
      .toContain('subtract(a: number, b: number): number { return 0; }');
  });
});
