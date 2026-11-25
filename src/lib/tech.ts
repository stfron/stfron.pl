/**
 * Technology registry: one place for the label and icon of every technology
 * used in content/projects.ts. Icons come from Devicon (MIT), coloured
 * versions. Filament only has a wordmark, which replaces the label.
 */
export interface Tech {
  label: string;
  /** Square icon shown before the label. */
  icon?: string;
  /** Wordmark shown instead of the label. */
  wordmark?: { src: string; width: number; height: number };
}

export const techRegistry: Readonly<Record<string, Tech>> = {
  php: { label: 'PHP', icon: '/icons/devicon/php.svg' },
  laravel: { label: 'Laravel', icon: '/icons/devicon/laravel.svg' },
  csharp: { label: 'C#', icon: '/icons/devicon/csharp.svg' },
  nextjs: { label: 'Next.js', icon: '/icons/devicon/nextjs.svg' },
  filament: {
    label: 'Filament',
    wordmark: { src: '/icons/filament-wordmark.svg', width: 84, height: 20 },
  },
};

export interface StackItem {
  key: string;
  tech: Tech;
  /** Number of projects that use this technology. */
  count: number;
  /** False when the key is missing from the registry (chip without an icon). */
  known: boolean;
}

/**
 * Unique technologies across all projects, most used first. Ties keep the order
 * of first appearance. Unknown keys still get a chip and a build-time warning.
 */
export function buildStack(
  projects: readonly { stack: readonly string[] }[],
  registry: Readonly<Record<string, Tech>> = techRegistry,
  warn: (message: string) => void = console.warn,
): StackItem[] {
  const counts = new Map<string, number>();
  for (const project of projects) {
    for (const key of new Set(project.stack)) {
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }

  return [...counts.entries()]
    .map(([key, count], order) => ({ key, count, order }))
    .sort((a, b) => b.count - a.count || a.order - b.order)
    .map(({ key, count }) => {
      const tech = registry[key];
      if (!tech) {
        warn(`[stack] Technology "${key}" is not in src/lib/tech.ts; showing it without an icon.`);
      }
      return { key, count, tech: tech ?? { label: key }, known: Boolean(tech) };
    });
}
