import { compile } from '@mdx-js/mdx';
import { describe, expect, it } from 'vitest';
import { NBSP } from '../typography';
import published from './published.json';
import { loadPosts, parsePost, sortPosts } from './posts';
import { countWords, readingMinutes } from './reading-time';
import { remarkPolishTypography } from './remark-polish-typography';

describe('reading time', () => {
  it('counts words without frontmatter and markup', () => {
    expect(countWords('---\ntitle: x y z\n---\n## Nagłówek\n\nRaz dwa *trzy*.')).toBe(4);
  });

  it('rounds to whole minutes, at least one', () => {
    expect(readingMinutes('słowo')).toBe(1);
    expect(readingMinutes(Array(1000).fill('słowo').join(' '))).toBe(5);
  });
});

describe('remarkPolishTypography', () => {
  it('adds non-breaking spaces to text but not to code', async () => {
    const out = String(
      await compile('Projekt w PHP i `a b` w kodzie.', { remarkPlugins: [remarkPolishTypography] }),
    );
    expect(out).toContain(`Projekt w${NBSP}PHP i${NBSP}`);
    expect(out).toContain('"a b"');
  });
});

describe('posts', () => {
  const src = (fm: string) => `---\n${fm}\n---\nTreść wpisu.`;

  it('parses frontmatter and applies typography', () => {
    const post = parsePost(
      'x',
      src('title: Z PHP do Go\nexcerpt: e\nlead: l\ncategory: experience\ntags: [PHP]\ncta: c?'),
    );
    expect(post).toMatchObject({
      title: `Z${NBSP}PHP do Go`,
      category: 'experience',
      tags: ['PHP'],
      date: null,
      draft: false,
      readingMinutes: 1,
    });
  });

  it('rejects missing fields and unknown categories', () => {
    expect(() => parsePost('x', src('title: t\ncategory: project'))).toThrow(/excerpt/);
    expect(() =>
      parsePost('x', src('title: t\nexcerpt: e\nlead: l\ncategory: misc\ncta: c')),
    ).toThrow(/category/);
  });

  it('sorts by date, undated last by order', () => {
    const p = (slug: string, date: string | null, order: number | null = null) =>
      ({ slug, date, order }) as never;
    expect(
      sortPosts([p('z', null, 2), p('y', null), p('a', null, 1)]).map(
        (x: { slug: string }) => x.slug,
      ),
    ).toEqual(['a', 'z', 'y']);
    expect(
      sortPosts([p('a', null), p('b', '2026-01-01'), p('c', '2026-05-01')]).map(
        (x: { slug: string }) => x.slug,
      ),
    ).toEqual(['c', 'b', 'a']);
  });

  it('loads the real posts: three experience posts and three project drafts', async () => {
    const posts = await loadPosts();
    expect(
      posts
        .filter((p) => !p.draft)
        .map((p) => p.slug)
        .sort(),
    ).toEqual(['agent-ai-koszyk', 'legacy', 'php-5-6-do-8-2']);
    expect(posts.filter((p) => p.draft)).toHaveLength(3);
    // The proxy's list must match (run `pnpm blog:index` after adding a post).
    expect(
      posts
        .filter((p) => !p.draft)
        .map((p) => p.slug)
        .sort(),
    ).toEqual(published);
    expect(posts.filter((p) => p.draft).every((p) => p.category === 'project')).toBe(true);
  });
});
