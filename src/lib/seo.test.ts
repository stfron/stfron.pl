import { describe, expect, it } from 'vitest';
import { absoluteUrl, blogPostingJsonLd, jsonLd, personJsonLd } from './seo';

describe('seo', () => {
  it('builds absolute URLs', () => {
    expect(absoluteUrl('/blog')).toBe('https://stfron.pl/blog');
  });

  it('escapes < in JSON-LD', () => {
    expect(jsonLd({ a: '</script>' }).__html).toBe('{"a":"\\u003c/script>"}');
  });

  it('skips placeholder links in Person.sameAs', () => {
    expect(personJsonLd().sameAs).toEqual(['https://github.com/StanislawFron']);
  });

  it('adds datePublished only when the post has a date', () => {
    const base = { slug: 'x', title: 't', excerpt: 'e', tags: ['PHP'] };
    expect(blogPostingJsonLd({ ...base, date: null })).not.toHaveProperty('datePublished');
    expect(blogPostingJsonLd({ ...base, date: '2026-11-28' })).toHaveProperty(
      'datePublished',
      '2026-11-28',
    );
  });
});
