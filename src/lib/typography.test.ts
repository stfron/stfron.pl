import { describe, expect, it } from 'vitest';
import { NBSP, typo, typoDeep } from './typography';

const n = (s: string) => s.replaceAll('~', NBSP);

describe('typo', () => {
  it('glues one-letter words to the next word', () => {
    expect(typo('Projekty prowadzę samodzielnie i z zespołem')).toBe(
      n('Projekty prowadzę samodzielnie i~z~zespołem'),
    );
  });

  it('handles the start of the text and capital letters', () => {
    expect(typo('W tym roku')).toBe(n('W~tym roku'));
    expect(typo('O mnie')).toBe(n('O~mnie'));
  });

  it('handles every one-letter word: a, i, o, u, w, z', () => {
    expect(typo('a b i c o d u e w f z g')).toBe(n('a~b i~c o~d u~e w~f z~g'));
  });

  it('works after brackets and quotes', () => {
    expect(typo('(w praktyce) „a potem”')).toBe(n('(w~praktyce) „a~potem”'));
  });

  it('does not touch letters inside words', () => {
    expect(typo('Zastępuję Excele aplikacjami.')).toBe('Zastępuję Excele aplikacjami.');
    expect(typo('hej, kto tu')).toBe('hej, kto tu');
  });

  it('glues a number to the following word', () => {
    expect(typo('Od ponad 3 lat')).toBe(n('Od ponad 3~lat'));
    expect(typo('w 20 minut')).toBe(n('w~20~minut'));
    expect(typo('Z PHP 5.6 do 8.2')).toBe(n('Z~PHP 5.6~do 8.2'));
  });

  it('does not glue numbers followed by symbols', () => {
    expect(typo('100 % i 2 → 3')).toBe(n('100 % i~2 → 3'));
  });

  it('is idempotent', () => {
    const once = typo('Od ponad 3 lat i w zespole');
    expect(typo(once)).toBe(once);
  });
});

describe('typoDeep', () => {
  it('applies typo to nested strings and keeps other values', () => {
    expect(typoDeep({ a: 'i w', b: ['o tym', 3], c: { d: true } })).toEqual({
      a: n('i~w'),
      b: [n('o~tym'), 3],
      c: { d: true },
    });
  });
});
