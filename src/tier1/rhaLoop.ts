/**
 * Greenfield bounded RHA owner.
 *
 * This module knows nothing about fill, watchers, observatories, UI metrics,
 * or the monolithic runner. It consumes a frozen artifact, a symbol-bounded
 * dispatch, candidate whole files, and a confirming measurement. The only
 * permanent state transition it can perform is appendMeasuredWinner().
 */
import type { GeneratedFile } from '../core/types';
import { hashContent } from './artifactState';
import {
  FrozenLayerStore,
  type LayerDraft,
  type RepairLayer,
} from './repairLayers';

export interface RepairTarget {
  path: string;
  symbols: string[];
}

export interface RepairDispatch {
  id: string;
  featureId: string;
  findingKeys: string[];
  targets: RepairTarget[];
}

export interface RepairConfirmation {
  beforeScore: number;
  afterScore: number;
  remainingFindingKeys: string[];
  crashed: boolean;
}

export interface PreparedLayerTrial {
  dispatch: RepairDispatch;
  layers: RepairLayer[];
  effectiveFiles: GeneratedFile[];
  effectiveSignature: string;
}

export interface MeasuredLayerTrial extends PreparedLayerTrial {
  confirmation: RepairConfirmation;
  accepted: boolean;
  reason: string;
}

export type PrepareResult =
  | { ok: true; trial: PreparedLayerTrial }
  | { ok: false; reason: string; drafts: LayerDraft[] };

function artifactSignature(files: readonly GeneratedFile[]): string {
  return files
    .map(file => `${file.path}:${hashContent(file.content)}`)
    .sort()
    .join('|');
}

function validateDispatch(dispatch: RepairDispatch): string | null {
  if (!dispatch.id.trim()) return 'dispatch id is required';
  if (!dispatch.featureId.trim()) return 'dispatch feature id is required';
  if (!dispatch.findingKeys.length) return 'dispatch requires at least one finding';
  if (!dispatch.targets.length) return 'dispatch requires at least one target';
  const seen = new Set<string>();
  for (const target of dispatch.targets) {
    if (!target.path.trim()) return 'dispatch target path is required';
    if (!target.symbols.length) return `dispatch target ${target.path} has no symbols`;
    for (const symbol of target.symbols) {
      const key = `${target.path}\0${symbol}`;
      if (seen.has(key)) return `duplicate dispatch target ${target.path}:${symbol}`;
      seen.add(key);
    }
  }
  return null;
}

export class BoundedRhaLoop {
  private readonly store: FrozenLayerStore;

  constructor(frozenBuild: readonly GeneratedFile[]) {
    this.store = new FrozenLayerStore(frozenBuild);
    this.store.freeze();
  }

  baseFiles(): GeneratedFile[] {
    return this.store.baseFiles();
  }

  effectiveFiles(): GeneratedFile[] {
    return this.store.effectiveFiles();
  }

  layers(): RepairLayer[] {
    return this.store.layers();
  }

  prepare(dispatch: RepairDispatch, candidates: readonly GeneratedFile[]): PrepareResult {
    const dispatchError = validateDispatch(dispatch);
    if (dispatchError) return { ok: false, reason: dispatchError, drafts: [] };
    const byPath = new Map(candidates.map(file => [file.path, file]));
    const drafts: LayerDraft[] = [];
    for (const target of dispatch.targets) {
      const candidate = byPath.get(target.path);
      if (!candidate) {
        return {
          ok: false,
          reason: `candidate omitted dispatched file ${target.path}`,
          drafts,
        };
      }
      const draft = this.store.draft({
        candidate,
        dispatchedSymbols: target.symbols,
      });
      drafts.push(draft);
      if (!draft.ok) return { ok: false, reason: draft.reason, drafts };
    }
    const layers = drafts
      .filter((draft): draft is Extract<LayerDraft, { ok: true }> => draft.ok)
      .map(draft => draft.layer);
    const effectiveFiles = this.store.effectiveFiles(layers);
    return {
      ok: true,
      trial: {
        dispatch: {
          ...dispatch,
          findingKeys: [...dispatch.findingKeys],
          targets: dispatch.targets.map(target => ({
            path: target.path,
            symbols: [...target.symbols],
          })),
        },
        layers,
        effectiveFiles,
        effectiveSignature: artifactSignature(effectiveFiles),
      },
    };
  }

  async measure(
    trial: PreparedLayerTrial,
    confirm: (effectiveFiles: GeneratedFile[]) =>
      Promise<RepairConfirmation> | RepairConfirmation,
  ): Promise<MeasuredLayerTrial> {
    if (artifactSignature(trial.effectiveFiles) !== trial.effectiveSignature) {
      throw new Error(`trial ${trial.dispatch.id} effective artifact was mutated`);
    }
    const confirmation = await confirm(trial.effectiveFiles.map(file => ({ ...file })));
    const targetGone = trial.dispatch.findingKeys.every(
      key => !confirmation.remainingFindingKeys.includes(key),
    );
    const improved = confirmation.afterScore > confirmation.beforeScore;
    const accepted = !confirmation.crashed && (targetGone || improved);
    return {
      ...trial,
      confirmation: {
        ...confirmation,
        remainingFindingKeys: [...confirmation.remainingFindingKeys],
      },
      accepted,
      reason: confirmation.crashed
        ? 'confirming measurement crashed'
        : accepted
          ? targetGone ? 'dispatched finding removed' : 'strict score improvement'
          : 'no confirmed improvement',
    };
  }

  appendMeasuredWinner(measured: MeasuredLayerTrial): void {
    if (!measured.accepted) {
      throw new Error(`cannot append rejected trial ${measured.dispatch.id}: ${measured.reason}`);
    }
    if (artifactSignature(measured.effectiveFiles) !== measured.effectiveSignature) {
      throw new Error(`cannot append mutated trial ${measured.dispatch.id}`);
    }
    this.store.appendMany(measured.layers);
  }
}

