import { cacheLife } from 'next/cache';
import { loadPosts, type Post, type PostMeta } from './posts';

/**
 * Cached accessors used by pages. Drafts are hidden everywhere until they get
 * content and `draft: true` is removed.
 */
export async function getPublishedPosts(): Promise<PostMeta[]> {
  'use cache';
  cacheLife('max');
  return (await loadPosts()).filter((p) => !p.draft).map(({ body: _body, ...meta }) => meta);
}

export async function getPost(slug: string): Promise<Post | null> {
  'use cache';
  cacheLife('max');
  return (await loadPosts()).find((p) => p.slug === slug && !p.draft) ?? null;
}
