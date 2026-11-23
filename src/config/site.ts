/**
 * Site-wide facts. Values in [square brackets] are placeholders that are still
 * missing (see TODO.md).
 */
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://stfron.pl',
  name: 'Stanisław',
  nick: 'stfron',
  email: 'stanislaw.szymon.fron@gmail.com',
  phone: '[+48 000 000 000]',
  links: {
    github: 'https://github.com/StanislawFron',
    linkedin: '#', // TODO: LinkedIn profile URL
    cv: '#', // TODO: CV (PDF)
    repo: 'https://github.com/StanislawFron/stfron.pl',
  },
  footer: {
    weightKb: '[waga]',
    lighthouse: '[wynik]',
  },
} as const;
