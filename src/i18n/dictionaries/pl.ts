/**
 * Polish UI copy. Every visible string lives here so an English dictionary can
 * be added later with the same shape (see ../index.ts).
 */
export const pl = {
  common: {
    skipToContent: 'Przejdź do treści',
    talk: 'Porozmawiajmy →',
  },
  nav: {
    label: 'Nawigacja główna',
    home: 'Stanisław',
    blog: 'Blog',
  },
  footer: {
    builtWith: 'Ta strona: Next.js',
    sourceCode: 'kod na GitHubie ↗',
  },
};

export type Dictionary = typeof pl;
