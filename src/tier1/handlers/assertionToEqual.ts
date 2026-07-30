/**
 * SET 113c — assertion|toEqual classifier (0 tok, intentional no-fix).
 * Upgrades UNCOVERED → mechanical-candidate via refused(semantic-llm-required).
 */
import type { MechanicalFixContext, MechanicalFixResult } from './types';

export function handleAssertionToEqual(ctx: MechanicalFixContext): MechanicalFixResult {
  const { cls } = ctx;
  if (cls.classKey !== 'assertion|toEqual') return { status: 'no-handler' };
  return {
    status: 'refused',
    reason: 'semantic-llm-required',
  };
}
