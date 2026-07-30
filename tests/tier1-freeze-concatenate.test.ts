import { describe, expect, it } from 'vitest';
import {
  draftRepairLayer,
  extractModuleDeclarations,
  FrozenLayerStore,
  linkEffectiveModule,
} from '../src/tier1/repairLayers';

const base = {
  path: 'src/account.ts',
  content: [
    'import { Role } from "./role";',
    'export const VERSION = 1;',
    'export function lookup(id: string): string {',
    '  throw new Error("stub");',
    '}',
    'export class Account {',
    '  constructor(readonly role: Role) {}',
    '}',
  ].join('\n'),
};

describe('freeze-and-concatenate doctrine', () => {
  it('extracts only top-level declarations with stable source ranges', () => {
    const declarations = extractModuleDeclarations(
      `${base.content}\nconst decoy = "export function fake() {}";\n`,
    );
    expect(declarations.map(d => d.symbol)).toEqual(['VERSION', 'lookup', 'Account', 'decoy']);
    expect(declarations.find(d => d.symbol === 'lookup')?.text)
      .toContain('throw new Error("stub")');
  });

  it('turns a whole-file candidate into a bounded append-only layer', () => {
    const candidate = {
      ...base,
      content: base.content.replace(
        'throw new Error("stub");',
        'return id.toUpperCase();',
      ),
    };
    const drafted = draftRepairLayer({
      base,
      candidate,
      ordinal: 1,
      dispatchedSymbols: ['lookup'],
    });
    expect(drafted.ok).toBe(true);
    if (!drafted.ok) return;
    expect(drafted.layer.path).toBe('src/account.repair.0001.ts');
    expect(drafted.layer.content).toContain('function lookup');
    expect(drafted.layer.content).not.toContain('class Account');
    expect(base.content).toContain('throw new Error("stub")');
  });

  it('rejects a candidate that changes an undispatched neighbor', () => {
    const candidate = {
      ...base,
      content: base.content
        .replace('throw new Error("stub");', 'return id;')
        .replace('export const VERSION = 1;', 'export const VERSION = 2;'),
    };
    const drafted = draftRepairLayer({
      base,
      candidate,
      ordinal: 1,
      dispatchedSymbols: ['lookup'],
    });
    expect(drafted).toMatchObject({
      ok: false,
      offendingSymbols: ['VERSION'],
    });
  });

  it('links layers last-write-wins without mutating or raw-concatenating the base', () => {
    const first = draftRepairLayer({
      base,
      candidate: {
        ...base,
        content: base.content.replace('throw new Error("stub");', 'return id;'),
      },
      ordinal: 1,
      dispatchedSymbols: ['lookup'],
    });
    const second = draftRepairLayer({
      base,
      candidate: {
        ...base,
        content: base.content.replace('throw new Error("stub");', 'return id.toUpperCase();'),
      },
      ordinal: 2,
      dispatchedSymbols: ['lookup'],
    });
    expect(first.ok && second.ok).toBe(true);
    if (!first.ok || !second.ok) return;
    const effective = linkEffectiveModule(base, [first.layer, second.layer]);
    expect(effective.content).toContain('return id.toUpperCase();');
    expect(effective.content).not.toContain('return id;');
    expect(effective.content.match(/function lookup/g)).toHaveLength(1);
    expect(effective.content).toContain('class Account');
    expect(base.content).toContain('throw new Error("stub")');
  });

  it('freezes build bytes and permits only measured append-only layers afterward', async () => {
    const store = new FrozenLayerStore([base]);
    store.freeze();
    expect(() => store.writeBuildFile({ ...base, content: 'export const x = 1;' }))
      .toThrow(/frozen artifact refuses write/);

    const drafted = store.draft({
      candidate: {
        ...base,
        content: base.content.replace('throw new Error("stub");', 'return id;'),
      },
      dispatchedSymbols: ['lookup'],
    });
    expect(drafted.ok).toBe(true);
    if (!drafted.ok) return;

    const observed = await store.measure(drafted.layer, async files =>
      files.find(file => file.path === base.path)?.content ?? '');
    expect(observed).toContain('return id;');
    expect(store.layers()).toHaveLength(0);
    expect(store.baseFiles()[0]?.content).toContain('throw new Error("stub")');

    store.append(drafted.layer);
    expect(store.layers()).toHaveLength(1);
    expect(store.effectiveFile(base.path)?.content).toContain('return id;');
    expect(store.baseFiles()[0]?.content).toContain('throw new Error("stub")');
  });

  it('refuses stale concurrent layers so canonical ordering cannot fork', () => {
    const store = new FrozenLayerStore([base]);
    store.freeze();
    const one = store.draft({
      candidate: {
        ...base,
        content: base.content.replace('throw new Error("stub");', 'return id;'),
      },
      dispatchedSymbols: ['lookup'],
    });
    const competing = store.draft({
      candidate: {
        ...base,
        content: base.content.replace('throw new Error("stub");', 'return id.toUpperCase();'),
      },
      dispatchedSymbols: ['lookup'],
    });
    expect(one.ok && competing.ok).toBe(true);
    if (!one.ok || !competing.ok) return;
    store.append(one.layer);
    expect(() => store.append(competing.layer)).toThrow(/does not follow/);
  });
});
