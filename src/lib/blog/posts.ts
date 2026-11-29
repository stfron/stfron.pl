import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { typo } from '../typography';
import { readingMinutes } from './reading-time';

export type PostCategory = 'experience' | 'project';

export interface PostMeta {
  slug: string;
  title: string;
  excerpt: string;
  lead: string;
  category: PostCategory;
  tags: string[];
  /** ISO date (YYYY-MM-DD) or null while not set. */
  date: string | null;
  /** Position among posts without a date (lower first). */
  order: number | null;
  cta: string;
  draft: boolean;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  /** MDX body without frontmatter. */
  body: string;
}

function asString(value: unknown, field: string, file: string): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`[blog] ${file}: frontmatter "${field}" is required`);
  }
  return value.trim();
}

/** Parses one post file. Text fields get Polish typography. */
export function parsePost(slug: string, source: string): Post {
  const file = `${slug}.mdx`;
  const { data, content } = matter(source);
  const category = data.category;
  if (category !== 'experience' && category !== 'project') {
    throw new Error(`[blog] ${file}: category must be "experience" or "project"`);
  }
  const date =
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : typeof data.date === 'string' && data.date
        ? data.date
        : null;

  return {
    slug,
    title: typo(asString(data.title, 'title', file)),
    excerpt: typo(asString(data.excerpt, 'excerpt', file)),
    lead: typo(asString(data.lead, 'lead', file)),
    category,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    date,
    order: typeof data.order === 'number' ? data.order : null,
    cta: typo(asString(data.cta, 'cta', file)),
    draft: data.draft === true,
    readingMinutes: readingMinutes(content),
    body: content,
  };
}

/** Newest first; undated posts go last, by `order`, then alphabetically. */
export function sortPosts<T extends PostMeta>(posts: T[]): T[] {
  return [...posts].sort((a, b) => {
    if (a.date && b.date) return b.date.localeCompare(a.date);
    if (a.date) return -1;
    if (b.date) return 1;
    if (a.order !== b.order) {
      if (a.order === null) return 1;
      if (b.order === null) return -1;
      return a.order - b.order;
    }
    return a.slug.localeCompare(b.slug);
  });
}

/** Reads content/blog/*.mdx (paths kept static so output tracing stays scoped). */
export async function loadPosts(): Promise<Post[]> {
  const files = (await readdir(path.join(process.cwd(), 'content', 'blog'))).filter((f) =>
    f.endsWith('.mdx'),
  );
  const posts = await Promise.all(
    files.map(async (f) =>
      parsePost(
        f.replace(/\.mdx$/, ''),
        await readFile(path.join(process.cwd(), 'content', 'blog', f), 'utf8'),
      ),
    ),
  );
  return sortPosts(posts);
}
