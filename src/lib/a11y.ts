/**
 * Accessibility settings ("Dostępność" panel). Stored in localStorage and
 * applied as data-* attributes on <html>, which the CSS in globals.css reads.
 */
export const A11Y_STORAGE_KEY = 'a11y';

export type Theme = 'light' | 'dark';
export type TextSize = 0 | 1 | 2;

export interface A11ySettings {
  /** Undefined = follow prefers-color-scheme. */
  theme?: Theme;
  text: TextSize;
  contrast: boolean;
  motion: boolean;
  links: boolean;
  spacing: boolean;
}

export const DEFAULT_A11Y: A11ySettings = {
  text: 0,
  contrast: false,
  motion: false,
  links: false,
  spacing: false,
};

/** Reads stored settings, ignoring anything malformed. */
export function parseA11y(raw: string | null): A11ySettings {
  let data: unknown;
  try {
    data = raw ? JSON.parse(raw) : null;
  } catch {
    data = null;
  }
  if (!data || typeof data !== 'object') return { ...DEFAULT_A11Y };
  const d = data as Record<string, unknown>;
  return {
    theme: d.theme === 'light' || d.theme === 'dark' ? d.theme : undefined,
    text: d.text === 1 || d.text === 2 ? d.text : 0,
    contrast: d.contrast === true,
    motion: d.motion === true,
    links: d.links === true,
    spacing: d.spacing === true,
  };
}

/**
 * Writes settings to <html>. Must stay self-contained (no imports, no
 * closures): its source is inlined into the <head> script.
 */
export function applyA11y(
  el: HTMLElement,
  s: {
    theme?: string;
    text?: number;
    contrast?: boolean;
    motion?: boolean;
    links?: boolean;
    spacing?: boolean;
  },
  prefersDark: boolean,
) {
  const set = (name: string, value: string | false) => {
    if (value) el.setAttribute('data-' + name, value);
    else el.removeAttribute('data-' + name);
  };
  set('theme', s.theme || (prefersDark ? 'dark' : 'light'));
  set('text', s.text ? String(s.text) : false);
  set('contrast', s.contrast ? 'high' : false);
  set('motion', s.motion ? 'reduce' : false);
  set('links', s.links ? 'underline' : false);
  set('spacing', s.spacing ? 'wide' : false);
}

/** Inline <head> script: applies saved settings before the first paint. */
export const A11Y_INIT_SCRIPT = `(function(){var s={};try{s=JSON.parse(localStorage.getItem(${JSON.stringify(
  A11Y_STORAGE_KEY,
)})||'{}')||{}}catch(e){}(${applyA11y.toString()})(document.documentElement,s,window.matchMedia('(prefers-color-scheme: dark)').matches)})();`;
