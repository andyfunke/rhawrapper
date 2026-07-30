/**
 * SET 113 — shared handler context / result shapes.
 * Adapts to MechanicalFixAttempt at the substrate dispatch site (no import
 * from substrate.ts — avoids a circular module edge).
 */
import type { FeatureSpec, GeneratedFile } from '../../core/types';
import type { ClassifiedFailure } from '../substrate';

export interface MechanicalFixContext {
  cls: ClassifiedFailure;
  artifact: GeneratedFile[];
  testFile: GeneratedFile;
  spec: FeatureSpec;
}

export type MechanicalFixResult =
  | { status: 'fixed'; fixes: Array<{ path: string; content: string }>; reason: string }
  | { status: 'refused'; reason: string; fix?: null }
  | { status: 'no-handler'; fix?: null };
