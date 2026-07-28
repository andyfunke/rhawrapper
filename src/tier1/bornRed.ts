/**
 * SET 40d — born-red freeze gate: a suite that passes against pure stubs
 * asserts nothing an implementation could fail (vacuous). Only RED suites freeze.
 */
import type { FeatureSpec, GeneratedFile } from '../core/types';
import type { SuiteRunResult } from './testExec';

/** Stub-only artifact for every feature (bodies throw by construction). */
export function stubArtifact(spec: FeatureSpec): GeneratedFile[] {
  return spec.features.flatMap(f => f.stubs);
}

export type BornRedMeasure = {
  total: number;
  red: number;
  vacuous: number;
  /** True when ≥1 case failed or the program crashed — suite may freeze. */
  isRed: boolean;
};

/** Score a suite run against stubs. Crash counts as red (not vacuous). */
export function scoreBornRed(run: SuiteRunResult): BornRedMeasure {
  if (run.crashed) {
    return { total: Math.max(run.total, 1), red: 1, vacuous: 0, isRed: true };
  }
  const total = run.total;
  const red = run.failures.length;
  const vacuous = Math.max(0, total - red);
  return { total, red, vacuous, isRed: red >= 1 };
}

/** `born-red check: N/M cases red (K vacuous → surgery)` */
export function formatBornRedEvent(m: BornRedMeasure): string {
  return `born-red check: ${m.red}/${m.total} cases red (${m.vacuous} vacuous → surgery)`;
}

/**
 * SET 73 — throw-expecting cases are PASS-by-construction against throwing
 * stubs: `expect(() => f('')).toThrow()` goes green because the stub throws
 * `not implemented`, so green-on-stubs is UNDECIDABLE for them — never
 * vacuous. The rejection templates are fixture/mutation-verified; born-red
 * must retain them, not surgically destroy them every run.
 */
export function isThrowCamouflaged(body: string): boolean {
  return /\.(?:rejects\.)?toThrow\w*\s*\(/.test(body);
}

export function formatThrowCamouflage(n: number): string {
  return `born-red: ${n} throw-expecting case(s) retained (undecidable vs throwing stubs — verified rejection clade)`;
}

export const VACUOUS_CASE_FINDING =
  'case passes with no implementation — assert observable behavior';
