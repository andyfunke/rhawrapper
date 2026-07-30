import type { FeatureNode, FeatureSpec } from '../types';
import { validateSpec } from '../specGates';
import {
  assembleFeatureStubs,
  parsesClean,
  type StubSignature,
  type WireFeature,
  type WireStub,
} from '../stubScaffold';
import type { FeatureDraft, Grounded } from './types';

export interface SelectedFeatureDraft {
  clusterId: string;
  draft: FeatureDraft;
}

export interface EncodeAssemblyInput {
  title: string;
  prompt: string;
  selected: readonly SelectedFeatureDraft[];
  requiredSourceAtomIds: readonly string[];
}

export interface EncodeAssemblyProblem {
  code:
    | 'duplicate-cluster'
    | 'unknown-dependency'
    | 'duplicate-export'
    | 'invalid-stub'
    | 'uncovered-source'
    | 'structural';
  featureId?: string;
  message: string;
}

export interface CompiledFeatureSpecAssembly {
  spec: FeatureSpec;
  traceability: Record<string, string[]>;
  clusterToFeatureId: Record<string, string>;
  problems: EncodeAssemblyProblem[];
}

function slug(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'feature';
}

function stableUnique(values: readonly string[]): string[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

function contractSignature(
  contract: FeatureDraft['contracts'][number]['value'],
): StubSignature {
  const declaration = contract.declaration.trim().replace(/^export\s+/, '');
  const escaped = contract.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  switch (contract.kind) {
    case 'function': {
      const sig = declaration
        .replace(new RegExp(`^(?:declare\\s+)?(?:async\\s+)?function\\s+${escaped}\\s*`), '')
        .replace(/\s*\{[\s\S]*$/, '')
        .trim();
      return { symbol: contract.name, kind: 'function', sig };
    }
    case 'class': {
      const brace = declaration.indexOf('{');
      const sig = brace >= 0 ? declaration.slice(brace).trim() : '{}';
      return { symbol: contract.name, kind: 'class', sig };
    }
    case 'type': {
      const eq = declaration.indexOf('=');
      const sig = eq >= 0 ? declaration.slice(eq + 1).replace(/;$/, '').trim() : 'unknown';
      return { symbol: contract.name, kind: 'type', sig };
    }
    case 'constant': {
      const afterName = declaration.replace(
        new RegExp(`^(?:declare\\s+)?const\\s+${escaped}\\s*`),
        '',
      );
      const sig = afterName
        .replace(/^:\s*/, '')
        .replace(/\s*=.*$/, '')
        .replace(/;$/, '')
        .trim() || 'unknown';
      return { symbol: contract.name, kind: 'const', sig };
    }
  }
}

function fieldAtoms(draft: FeatureDraft): string[] {
  const fields: Grounded<unknown>[] = [
    draft.name,
    draft.description,
    ...draft.observables,
    ...draft.contracts,
    ...draft.dependencyClaims,
    ...draft.edgeCases,
  ];
  return stableUnique(fields.flatMap(field => field.sourceAtomIds));
}

function sourceStart(draft: FeatureDraft): string {
  return fieldAtoms(draft)[0] ?? '';
}

/**
 * The sole writer of final FeatureSpec structure. Model drafts contain no ids,
 * paths, test paths, or stub bodies; this assembler supplies all four.
 */
export function assembleEncodedSpec(input: EncodeAssemblyInput): CompiledFeatureSpecAssembly {
  const problems: EncodeAssemblyProblem[] = [];
  const ordered = input.selected.slice().sort((a, b) =>
    sourceStart(a.draft).localeCompare(sourceStart(b.draft))
    || a.clusterId.localeCompare(b.clusterId));
  const clusterToFeatureId: Record<string, string> = {};
  ordered.forEach((selected, index) => {
    if (clusterToFeatureId[selected.clusterId]) {
      problems.push({
        code: 'duplicate-cluster',
        message: `cluster ${selected.clusterId} selected more than once`,
      });
    } else {
      clusterToFeatureId[selected.clusterId] = `F${index + 1}`;
    }
  });

  const traceability: Record<string, string[]> = {};
  const features: FeatureNode[] = [];
  const exportedBy = new Map<string, string>();

  for (const selected of ordered) {
    const id = clusterToFeatureId[selected.clusterId]!;
    const name = selected.draft.name.value.trim();
    const base = `${id.toLowerCase()}-${slug(name)}`;
    const file = `src/${base}.ts`;
    const testFile = `tests/${base}.test.ts`;
    const signatures = selected.draft.contracts.map(contract =>
      contractSignature(contract.value));
    const wireStub: WireStub = { path: file, imports: [], signatures };
    const exports = selected.draft.contracts.map(contract => ({
      file,
      symbol: contract.value.name,
    }));
    const deps: string[] = [];
    for (const claim of selected.draft.dependencyClaims) {
      const depId = clusterToFeatureId[claim.value.targetClusterId];
      if (!depId) {
        problems.push({
          code: 'unknown-dependency',
          featureId: id,
          message: `${id} depends on unknown cluster ${claim.value.targetClusterId}`,
        });
      } else if (depId !== id) {
        deps.push(depId);
      }
    }

    const wireFeature: WireFeature = {
      id,
      name,
      description: selected.draft.description.value.trim(),
      parentId: null,
      deps: stableUnique(deps),
      files: [file],
      testFile,
      edgeCases: stableUnique(selected.draft.edgeCases.map(edge => edge.value.trim()).filter(Boolean)),
      exports,
      envVars: [],
      stubs: [wireStub],
    };
    const stubs = assembleFeatureStubs(wireFeature, [wireStub]);
    for (const stub of stubs) {
      if (!parsesClean(stub.content)) {
        problems.push({
          code: 'invalid-stub',
          featureId: id,
          message: `${stub.path} failed deterministic stub assembly`,
        });
      }
    }
    for (const exp of exports) {
      const prior = exportedBy.get(exp.symbol);
      if (prior) {
        problems.push({
          code: 'duplicate-export',
          featureId: id,
          message: `export ${exp.symbol} is declared by both ${prior} and ${id}`,
        });
      } else {
        exportedBy.set(exp.symbol, id);
      }
    }
    traceability[id] = fieldAtoms(selected.draft);
    features.push({ ...wireFeature, stubs });
  }

  const spec: FeatureSpec = {
    title: input.title.trim() || 'Compiled product',
    prompt: input.prompt,
    features,
  };
  for (const message of validateSpec(spec)) {
    problems.push({ code: 'structural', message });
  }
  const covered = new Set(Object.values(traceability).flat());
  for (const atomId of stableUnique(input.requiredSourceAtomIds)) {
    if (!covered.has(atomId)) {
      problems.push({
        code: 'uncovered-source',
        message: `source atom ${atomId} is absent from final assembly`,
      });
    }
  }

  return { spec, traceability, clusterToFeatureId, problems };
}

/** Reverse audit a replayed/final spec against the compiler-owned assembly. */
export function auditEncodedAssembly(
  expected: CompiledFeatureSpecAssembly,
  actual: FeatureSpec,
): EncodeAssemblyProblem[] {
  const problems: EncodeAssemblyProblem[] = [];
  const canonical = (value: unknown) => JSON.stringify(value);
  if (canonical(actual) !== canonical(expected.spec)) {
    problems.push({
      code: 'structural',
      message: 'assembled specification bytes differ from canonical encode assembly',
    });
  }
  return [...expected.problems, ...problems];
}
