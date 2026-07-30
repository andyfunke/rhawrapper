import { describe, expect, it } from 'vitest';
import { isMechanicalFixEvent, t1EventToneCss } from '../src/tier1/eventTone';
import { promptFamilyClass } from '../web/src/shell/RunPane';

const tone = (message: string, phase = 'ir') => t1EventToneCss({ phase, message });

describe('pipeline reporting contract', () => {
  it('colors admissions green and refusals red', () => {
    expect(tone('fill accepted at try 1/3 (t=0.3) — ladder stopped')).toBe('ok');
    expect(tone('case "x" admitted by frozen gateway')).toBe('ok');
    expect(tone('substrate: assertion|toBe → refused (0 tok)')).toBe('bad');
  });

  it('colors bounded node exhaustion dark orange with a stated resolution', () => {
    const message = 'node failure: case "x" — 3/3 model draws exhausted; resolution: queued for bounded relay';
    expect(tone(message)).toBe('friction');
    expect(message).toContain('resolution:');
  });

  it('colors every incomplete epoch red', () => {
    expect(tone('6/7 passing', 'auth')).toBe('bad');
    expect(tone('0/7 passing', 'auth')).toBe('bad');
    expect(tone('7/7 passing', 'auth')).toBe('ok');
  });

  it('identifies successful deterministic fixes for frost rendering', () => {
    expect(isMechanicalFixEvent({
      phase: 'ir',
      message: 'case "x" filled from substrate: methodAnchorBody (0 tok)',
    })).toBe(true);
    expect(isMechanicalFixEvent({
      phase: 'rha',
      message: 'substrate: assertion|toBe → refused (0 tok)',
    })).toBe(false);
  });

  it('correlates a prompt with its direct result without merging another target', () => {
    const call = promptFamilyClass({
      phase: 'ir', featureId: 'F1',
      message: 'llm call — ir: fill "empty input" [candidate 1/3]',
    });
    const rejection = promptFamilyClass({
      phase: 'ir', featureId: 'F1',
      message: 'case "empty input" rejected overreach|body',
    });
    const other = promptFamilyClass({
      phase: 'ir', featureId: 'F1',
      message: 'case "collision" rejected overreach|body',
    });
    expect(call).toBe(rejection);
    expect(call).not.toBe(other);
  });
});
