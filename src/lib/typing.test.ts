import { describe, expect, it } from 'vitest';
import { TIMING, typingLoop, typingPass } from './typing';

const phrases = ['Ab cd.', 'Automatyzuję procesy.', 'Xy.'];
const mistake = { phraseIndex: 1, typed: 'Automatyzuję procsey', erase: 3 };
const mid = () => 0.5;

const texts = (steps: Iterable<{ text: string }>) => [...steps].map((s) => s.text);

describe('typingPass', () => {
  it('types each phrase and erases it again', () => {
    const t = texts(typingPass(['ab'], undefined, false, mid));
    expect(t).toEqual(['a', 'ab', 'a', '']);
  });

  it('makes the typo on the first pass and fixes it with three backspaces', () => {
    const t = texts(typingPass(phrases, mistake, true, mid));
    const start = t.indexOf('Automatyzuję procsey');
    expect(start).toBeGreaterThan(0);
    expect(t.slice(start + 1, start + 4)).toEqual([
      'Automatyzuję procse',
      'Automatyzuję procs',
      'Automatyzuję proc',
    ]);
    expect(t.slice(start + 4, start + 8)).toEqual([
      'Automatyzuję proce',
      'Automatyzuję proces',
      'Automatyzuję procesy',
      'Automatyzuję procesy.',
    ]);
  });

  it('has no typo on later passes', () => {
    const t = texts(typingPass(phrases, mistake, false, mid));
    expect(t).not.toContain('Automatyzuję procsey');
    expect(t).toContain('Automatyzuję procesy.');
  });

  it('uses human timing ranges', () => {
    const steps = [...typingPass(['a b'], undefined, false, Math.random)];
    const [a, space, b, hold] = steps;
    expect(a!.delay).toBeGreaterThanOrEqual(TIMING.char[0]);
    expect(a!.delay).toBeLessThanOrEqual(TIMING.char[1]);
    expect(space!.delay).toBeGreaterThanOrEqual(TIMING.space[0]);
    expect(space!.delay).toBeLessThanOrEqual(TIMING.space[1]);
    expect(b!.delay).toBeLessThanOrEqual(TIMING.char[1]);
    expect(hold!.delay).toBe(TIMING.holdAfterTyped);
    for (const erase of steps.slice(4)) {
      expect(erase.delay).toBeGreaterThanOrEqual(TIMING.erase[0]);
      expect(erase.delay).toBeLessThanOrEqual(TIMING.erase[1]);
    }
  });

  it('pauses before fixing the typo', () => {
    const steps = [...typingPass(phrases, mistake, true, mid)];
    const i = steps.findIndex((s) => s.text === 'Automatyzuję procsey') + 1;
    expect(steps[i]!.text).toBe('Automatyzuję procse');
    expect(steps[i]!.delay).toBeGreaterThanOrEqual(TIMING.beforeFix[0]);
    expect(steps[i]!.delay).toBeLessThanOrEqual(TIMING.beforeFix[1]);
  });
});

describe('typingLoop', () => {
  it('loops forever and only the first pass has the typo', () => {
    const loop = typingLoop(phrases, mistake, mid);
    const seen: string[] = [];
    for (let i = 0; i < 400; i++) seen.push(loop.next().value!.text);
    expect(seen.filter((t) => t === 'Automatyzuję procsey')).toHaveLength(1);
    expect(seen.filter((t) => t === 'Automatyzuję procesy.').length).toBeGreaterThanOrEqual(2);
  });
});
