/**
 * Polish typography: keeps one-letter words and numbers glued to the next word
 * with a non-breaking space, so a line never ends with "w" or "3".
 */
export const NBSP = ' ';

// One-letter words: a, i, o, u, w, z (any case), at the start of the text or
// after whitespace / an opening bracket or quote.
const SINGLE_LETTER = /(?<=^|[\s („"«[])([aiouwz]) +/giu;
// A number followed by a word: "3 lata", "20 minut", "PHP 5.6 do".
const NUMBER_WORD = /(\d) +(?=\p{L})/gu;

export function typo(text: string): string {
  return text.replace(SINGLE_LETTER, `$1${NBSP}`).replace(NUMBER_WORD, `$1${NBSP}`);
}

type DeepStrings<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly DeepStrings<U>[]
    : T extends object
      ? { readonly [K in keyof T]: DeepStrings<T[K]> }
      : T;

/** Applies {@link typo} to every string inside a (nested) object or array. */
export function typoDeep<T>(value: T): DeepStrings<T> {
  if (typeof value === 'string') return typo(value) as DeepStrings<T>;
  if (Array.isArray(value)) return value.map((item) => typoDeep(item)) as DeepStrings<T>;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, typoDeep(item)]),
    ) as DeepStrings<T>;
  }
  return value as DeepStrings<T>;
}
