import { describe, expect, it } from 'vitest';
import {
  eventTone,
  isMechanicalFixEvent,
  jobEventToneCss,
  t1EventToneCss,
} from '../src/tier1/eventTone';

describe('encode compiler reporting colors', () => {
  it('keeps model work yellow and approvals green', () => {
    expect(eventTone({
      phase: 'encode',
      message: 'C1 · llm candidate 2/3 completed',
    })).toBe('yellow');
    expect(eventTone({
      phase: 'encode',
      message: 'C1 · candidate 2/3 selected — lexicographic semantic dominance',
    })).toBe('green');
    expect(eventTone({
      phase: 'encode',
      message: 'obligations approved — 4 grounded obligation(s), 1 rejected proposal(s)',
    })).toBe('green');
    expect(eventTone({
      phase: 'encode',
      message: 'semantic construction approved — 0 findings',
    })).toBe('green');
  });

  it('marks rejections red and recoverable exhaustion dark orange', () => {
    expect(eventTone({
      phase: 'encode',
      message: 'C1 · candidate 2/3 rejected — omitted source atom',
    })).toBe('red');
    expect(t1EventToneCss({
      phase: 'encode',
      message: 'node failure: C1 — 3/3 model draws exhausted; resolution: repair grammar slots',
    })).toBe('friction');
  });

  it('marks deterministic substrate matches as frost-blue mechanical events', () => {
    expect(isMechanicalFixEvent({
      phase: 'encode',
      message: 'C1 · deterministic substrate model-schema matched — oracle born-red (0 tok)',
    })).toBe(true);
    expect(jobEventToneCss({
      kind: 'encode-substrate-match',
      data: { cssToken: 'mechanical-frost' },
    })).toBe('neutral');
    expect(jobEventToneCss({
      kind: 'encode-candidate-rejected',
      data: { cssToken: 'bad' },
    })).toBe('bad');
  });
});
