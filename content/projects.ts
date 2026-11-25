/**
 * Demo projects shown on the home page. Adding a project here also updates the
 * Stack chips (generated from `stack`) and the demo window.
 *
 * Terminal versions and timings are examples to be replaced with real logs
 * (see TODO.md).
 */

/** Terminal line kinds: c = command, o = grey output, i = blue INFO, g = green, w = white. */
export type TerminalLineKind = 'c' | 'o' | 'i' | 'g' | 'w';
export type TerminalLine = readonly [TerminalLineKind, string];

export type CoverVariant = 'window' | 'bars' | 'grid';

export interface Project {
  slug: string;
  title: string;
  description: string;
  /** Technology keys from src/lib/tech.ts, in display order. */
  stack: readonly string[];
  cover: { variant: CoverVariant; background: string; foreground: string };
  /** URL loaded in the demo window. Empty until the demo is deployed. */
  demoUrl: string;
  terminal: { dir: string; url: string; lines: readonly TerminalLine[] };
  /** Slug of the blog post about this project (shown once it is published). */
  blogSlug?: string;
}

export const projects: readonly Project[] = [
  {
    slug: 'crm',
    title: 'CRM',
    description:
      'Szanse sprzedażowe nie giną w lejku: etapy, przypomnienia i szybki wgląd w to, co wymaga ruchu.',
    stack: ['nextjs', 'laravel'],
    cover: { variant: 'window', background: '#2F4BFF', foreground: '#FFFFFF' },
    demoUrl: '',
    blogSlug: 'crm',
    terminal: {
      dir: 'crm',
      url: 'http://localhost:3000',
      lines: [
        ['c', 'cd ~/stfron/crm'],
        ['c', '(cd api && php artisan serve &)'],
        ['o', ''],
        ['i', '   INFO  Server running on [http://127.0.0.1:8000].'],
        ['o', ''],
        ['o', '  Press Ctrl+C to stop the server'],
        ['o', ''],
        ['c', 'npm run dev'],
        ['o', ''],
        ['o', '> crm@0.1.0 dev'],
        ['o', '> next dev'],
        ['o', ''],
        ['w', '   ▲ Next.js 15.1.0'],
        ['o', '   - Local:        http://localhost:3000'],
        ['o', ''],
        ['g', ' ✓ Ready in 1.8s'],
        ['c', 'open http://localhost:3000'],
      ],
    },
  },
  {
    slug: 'panel-admina',
    title: 'Panel administratora',
    description:
      'Dane firmy w jednym miejscu: zgłoszenia, użytkownicy i statusy, z rolami i uprawnieniami.',
    stack: ['laravel', 'php', 'filament'],
    cover: { variant: 'bars', background: '#FFD23F', foreground: '#111111' },
    demoUrl: '',
    blogSlug: 'panel-administratora',
    terminal: {
      dir: 'panel-admina',
      url: 'http://127.0.0.1:8000/admin',
      lines: [
        ['c', 'cd ~/stfron/panel-admina'],
        ['c', 'php artisan serve &'],
        ['o', '[1] 48213'],
        ['o', ''],
        ['i', '   INFO  Server running on [http://127.0.0.1:8000].'],
        ['o', ''],
        ['o', '  Press Ctrl+C to stop the server'],
        ['o', ''],
        ['c', 'open http://127.0.0.1:8000/admin'],
      ],
    },
  },
  {
    slug: 'automat-zapytan',
    title: 'Automat zapytań',
    description:
      'Zapytanie z formularza trafia do kolejki, jest kategoryzowane i przypisywane, a zespół dostaje powiadomienie.',
    stack: ['csharp', 'nextjs'],
    cover: { variant: 'grid', background: '#111111', foreground: '#FFFFFF' },
    demoUrl: '',
    blogSlug: 'automat-zapytan',
    terminal: {
      dir: 'automat-zapytan',
      url: 'http://localhost:3000',
      lines: [
        ['c', 'cd ~/stfron/automat-zapytan'],
        ['c', 'dotnet run --project Api &'],
        ['o', '[1] 51877'],
        ['o', 'Building...'],
        ['g', 'info: Microsoft.Hosting.Lifetime[14]'],
        ['o', '      Now listening on: http://localhost:5000'],
        ['g', 'info: Microsoft.Hosting.Lifetime[0]'],
        ['o', '      Application started. Press Ctrl+C to shut down.'],
        ['c', 'npm run dev'],
        ['o', ''],
        ['o', '> automat-zapytan@0.1.0 dev'],
        ['o', '> next dev'],
        ['o', ''],
        ['w', '   ▲ Next.js 15.1.0'],
        ['o', '   - Local:        http://localhost:3000'],
        ['o', ''],
        ['g', ' ✓ Ready in 2.1s'],
        ['c', 'open http://localhost:3000'],
      ],
    },
  },
];
