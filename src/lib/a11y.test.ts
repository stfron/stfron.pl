import { describe, expect, it } from 'vitest';
import { A11Y_INIT_SCRIPT, applyA11y, DEFAULT_A11Y, parseA11y } from './a11y';

function fakeElement() {
  const attrs = new Map<string, string>();
  return {
    attrs,
    setAttribute: (k: string, v: string) => attrs.set(k, v),
    removeAttribute: (k: string) => attrs.delete(k),
  } as unknown as HTMLElement & { attrs: Map<string, string> };
}

describe('parseA11y', () => {
  it('falls back to defaults for missing or broken data', () => {
    expect(parseA11y(null)).toEqual(DEFAULT_A11Y);
    expect(parseA11y('{oops')).toEqual(DEFAULT_A11Y);
    expect(parseA11y('{"text":7,"theme":"pink"}')).toEqual(DEFAULT_A11Y);
  });

  it('keeps valid values', () => {
    expect(parseA11y('{"theme":"dark","text":2,"contrast":true,"motion":true}')).toEqual({
      theme: 'dark',
      text: 2,
      contrast: true,
      motion: true,
      links: false,
      spacing: false,
    });
  });
});

describe('applyA11y', () => {
  it('uses the system theme when none is chosen', () => {
    const el = fakeElement();
    applyA11y(el, {}, true);
    expect(el.attrs.get('data-theme')).toBe('dark');
    expect(el.attrs.has('data-text')).toBe(false);
  });

  it('sets and clears attributes', () => {
    const el = fakeElement();
    applyA11y(
      el,
      { theme: 'light', text: 2, contrast: true, motion: true, links: true, spacing: true },
      true,
    );
    expect(Object.fromEntries(el.attrs)).toEqual({
      'data-theme': 'light',
      'data-text': '2',
      'data-contrast': 'high',
      'data-motion': 'reduce',
      'data-links': 'underline',
      'data-spacing': 'wide',
    });
    applyA11y(el, {}, false);
    expect(Object.fromEntries(el.attrs)).toEqual({ 'data-theme': 'light' });
  });
});

describe('A11Y_INIT_SCRIPT', () => {
  it('is a self-contained script', () => {
    expect(A11Y_INIT_SCRIPT).toContain('localStorage.getItem("a11y")');
    expect(() => new Function(A11Y_INIT_SCRIPT)).not.toThrow();
  });
});
