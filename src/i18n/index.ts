import { typoDeep } from '@/lib/typography';
import { pl, type Dictionary } from './dictionaries/pl';

export const locales = ['pl'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'pl';

const dictionaries: Record<Locale, Dictionary> = { pl };
const prepared = new Map<Locale, ReturnType<typeof typoDeep<Dictionary>>>();

/** Returns the UI copy for a locale, with Polish typography already applied. */
export function getDictionary(locale: Locale = defaultLocale) {
  let dict = prepared.get(locale);
  if (!dict) {
    dict = typoDeep(dictionaries[locale]);
    prepared.set(locale, dict);
  }
  return dict;
}
