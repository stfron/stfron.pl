'use client';

import {
  A11Y_STORAGE_KEY,
  applyA11y,
  DEFAULT_A11Y,
  parseA11y,
  type A11ySettings,
  type Theme,
} from '@/lib/a11y';

/** Client-side store for the accessibility settings (useSyncExternalStore). */
const listeners = new Set<() => void>();
let settings: A11ySettings | null = null;
const SERVER: A11ySettings & { effectiveTheme: Theme } = {
  ...DEFAULT_A11Y,
  effectiveTheme: 'light',
};
let snapshot: (A11ySettings & { effectiveTheme: Theme }) | null = null;

const prefersDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;

function read(): A11ySettings {
  if (!settings) {
    try {
      settings = parseA11y(window.localStorage.getItem(A11Y_STORAGE_KEY));
    } catch {
      settings = { ...DEFAULT_A11Y };
    }
  }
  return settings;
}

export function getA11ySnapshot() {
  if (!snapshot) {
    const s = read();
    snapshot = { ...s, effectiveTheme: s.theme ?? (prefersDark() ? 'dark' : 'light') };
  }
  return snapshot;
}

export const getA11yServerSnapshot = () => SERVER;

export function subscribeA11y(listener: () => void) {
  listeners.add(listener);
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const onSystemChange = () => {
    if (read().theme) return;
    applyA11y(document.documentElement, read(), media.matches);
    snapshot = null;
    listener();
  };
  media.addEventListener('change', onSystemChange);
  return () => {
    listeners.delete(listener);
    media.removeEventListener('change', onSystemChange);
  };
}

function commit(next: A11ySettings) {
  settings = next;
  snapshot = null;
  try {
    if (JSON.stringify(next) === JSON.stringify(DEFAULT_A11Y)) {
      window.localStorage.removeItem(A11Y_STORAGE_KEY);
    } else {
      window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // Private mode etc.: settings still apply for this page view.
  }
  applyA11y(document.documentElement, next, prefersDark());
  listeners.forEach((l) => l());
}

export function updateA11y(patch: Partial<A11ySettings>) {
  commit({ ...read(), ...patch });
}

export function resetA11y() {
  commit({ ...DEFAULT_A11Y });
}
