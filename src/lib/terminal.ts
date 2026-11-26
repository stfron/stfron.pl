import type { TerminalLine, TerminalLineKind } from '@content/projects';
import { between, type Random } from './random';

/**
 * Terminal "replay" for the demo window, as a list of timed states.
 * Pure logic (no React, no timers) so it can be unit tested.
 */
export interface PrintedLine {
  kind: TerminalLineKind;
  text: string;
  /** Prompt shown before a command, e.g. "crm $". */
  prompt?: string;
}

export interface TerminalState {
  lines: PrintedLine[];
  /** Prompt of the line being typed. */
  prompt: string;
  /** Command typed so far (not yet "entered"). */
  typing: string;
  done: boolean;
}

export interface TerminalStep {
  state: TerminalState;
  delay: number;
}

export const TERMINAL_TIMING = {
  char: [16, 42],
  space: [45, 80],
  beforeEnter: [200, 320],
  output: [40, 110],
  afterLastCommand: 400,
} as const;

export const promptFor = (cwd: string) => `${cwd} $`;

/** New working directory after a command (only `cd` changes it). */
export function nextCwd(cwd: string, command: string): string {
  const match = /^cd\s+(\S+)/.exec(command.trim());
  if (!match) return cwd;
  const path = match[1]!.replace(/\/+$/, '');
  if (path === '~' || path === '') return '~';
  return path.split('/').pop() ?? cwd;
}

export function* terminalSteps(
  script: readonly TerminalLine[],
  random: Random = Math.random,
): Generator<TerminalStep> {
  let cwd = '~';
  const lines: PrintedLine[] = [];
  const snapshot = (typing: string, done = false): TerminalState => ({
    lines: [...lines],
    prompt: promptFor(cwd),
    typing,
    done,
  });

  for (const [kind, text] of script) {
    if (kind === 'c') {
      for (let i = 0; i < text.length; i++) {
        const [min, max] = text.charAt(i) === ' ' ? TERMINAL_TIMING.space : TERMINAL_TIMING.char;
        yield { state: snapshot(text.slice(0, i + 1)), delay: between(min, max, random) };
      }
      lines.push({ kind, text, prompt: promptFor(cwd) });
      cwd = nextCwd(cwd, text);
      yield { state: snapshot(''), delay: between(...TERMINAL_TIMING.beforeEnter, random) };
    } else {
      lines.push({ kind, text });
      yield { state: snapshot(''), delay: between(...TERMINAL_TIMING.output, random) };
    }
  }

  yield { state: snapshot('', true), delay: TERMINAL_TIMING.afterLastCommand };
}

/** The final state, used by "Pomiń animację". */
export function finalTerminalState(script: readonly TerminalLine[]): TerminalState {
  let last: TerminalState | undefined;
  for (const step of terminalSteps(script, () => 0)) last = step.state;
  return last!;
}
