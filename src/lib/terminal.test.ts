import { describe, expect, it } from 'vitest';
import { finalTerminalState, nextCwd, TERMINAL_TIMING, terminalSteps } from './terminal';

describe('nextCwd', () => {
  it('follows cd into a directory', () => {
    expect(nextCwd('~', 'cd ~/stfron/crm')).toBe('crm');
    expect(nextCwd('crm', 'cd ~')).toBe('~');
  });

  it('ignores other commands', () => {
    expect(nextCwd('crm', 'npm run dev')).toBe('crm');
    expect(nextCwd('crm', '(cd api && php artisan serve &)')).toBe('crm');
  });
});

describe('terminalSteps', () => {
  const script = [
    ['c', 'cd ~/stfron/crm'],
    ['o', 'hello'],
    ['c', 'ls'],
  ] as const;

  it('types commands char by char and changes the prompt after cd', () => {
    const states = [...terminalSteps(script, () => 0.5)].map((s) => s.state);
    expect(states[0]).toMatchObject({ typing: 'c', prompt: '~ $' });
    const entered = states.find((s) => s.lines.length === 1)!;
    expect(entered.lines[0]).toEqual({ kind: 'c', text: 'cd ~/stfron/crm', prompt: '~ $' });
    expect(entered.prompt).toBe('crm $');
    const last = states.at(-1)!;
    expect(last.done).toBe(true);
    expect(last.lines.at(-1)).toEqual({ kind: 'c', text: 'ls', prompt: 'crm $' });
  });

  it('respects the timing ranges', () => {
    const steps = [...terminalSteps(script)];
    for (const { state, delay } of steps) {
      if (state.typing) expect(delay).toBeLessThanOrEqual(TERMINAL_TIMING.space[1]);
    }
    expect(steps.at(-1)!.delay).toBe(TERMINAL_TIMING.afterLastCommand);
  });

  it('skips straight to the final state', () => {
    const final = finalTerminalState(script);
    expect(final.done).toBe(true);
    expect(final.lines).toHaveLength(3);
  });
});
