import { between, type Random } from './random';

/**
 * Human-like typing for the hero headline, as a list of timed steps.
 * Kept free of React and timers so it can be unit tested.
 */
export interface TypingStep {
  /** Text visible after this step. */
  text: string;
  /** Delay in ms before this step is shown. */
  delay: number;
}

export interface TypingMistake {
  /** Index of the phrase that gets the mistake (on the first pass only). */
  phraseIndex: number;
  /** What is typed first, e.g. "Automatyzuję procsey". */
  typed: string;
  /** How many characters are erased before typing the rest correctly. */
  erase: number;
}

export const TIMING = {
  char: [55, 115],
  space: [110, 170],
  holdAfterTyped: 1800,
  beforeFix: [400, 500],
  erase: [25, 45],
  beforeNextPhrase: 420,
} as const;

const isSpace = (ch: string) => ch === ' ' || ch === ' ';

function* typeFrom(current: string, target: string, random: Random): Generator<TypingStep> {
  for (let i = current.length; i < target.length; i++) {
    const ch = target.charAt(i);
    const [min, max] = isSpace(ch) ? TIMING.space : TIMING.char;
    yield { text: target.slice(0, i + 1), delay: between(min, max, random) };
  }
}

function* eraseTo(current: string, length: number, random: Random): Generator<TypingStep> {
  for (let i = current.length - 1; i >= length; i--) {
    yield { text: current.slice(0, i), delay: between(TIMING.erase[0], TIMING.erase[1], random) };
  }
}

/** One full pass over the phrases. `withMistake` enables the typo. */
export function* typingPass(
  phrases: readonly string[],
  mistake: TypingMistake | undefined,
  withMistake: boolean,
  random: Random = Math.random,
): Generator<TypingStep> {
  for (const [index, phrase] of phrases.entries()) {
    let text = '';
    if (withMistake && mistake && mistake.phraseIndex === index) {
      yield* typeFrom('', mistake.typed, random);
      text = mistake.typed;
      const kept = text.length - mistake.erase;
      let first = true;
      for (const step of eraseTo(text, kept, random)) {
        // Notice the typo first, then three quick backspaces.
        yield first ? { ...step, delay: between(...TIMING.beforeFix, random) } : step;
        first = false;
      }
      text = text.slice(0, kept);
    }
    let firstChar = text === '' && index > 0;
    for (const step of typeFrom(text, phrase, random)) {
      yield firstChar ? { ...step, delay: step.delay + TIMING.beforeNextPhrase } : step;
      firstChar = false;
    }
    let firstErase = true;
    for (const step of eraseTo(phrase, 0, random)) {
      yield firstErase ? { ...step, delay: TIMING.holdAfterTyped } : step;
      firstErase = false;
    }
  }
}

/** Endless typing loop: the mistake happens only on the first pass. */
export function* typingLoop(
  phrases: readonly string[],
  mistake?: TypingMistake,
  random: Random = Math.random,
): Generator<TypingStep> {
  for (let pass = 0; ; pass++) {
    // The very first phrase after the page loads has no initial pause.
    yield* typingPass(phrases, mistake, pass === 0, random);
    yield { text: '', delay: TIMING.beforeNextPhrase };
  }
}
