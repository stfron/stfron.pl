// Writes src/lib/blog/published.json: slugs of published (non-draft) posts.
// The proxy uses it to answer unknown/draft post URLs with a real 404.
// Runs before `dev` and `build`; a unit test fails if it is out of date.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

const dir = path.join(process.cwd(), 'content', 'blog');
const out = path.join(process.cwd(), 'src', 'lib', 'blog', 'published.json');

const slugs = [];
for (const file of (await readdir(dir)).filter((f) => f.endsWith('.mdx')).sort()) {
  const { data } = matter(await readFile(path.join(dir, file), 'utf8'));
  if (data.draft !== true) slugs.push(file.replace(/\.mdx$/, ''));
}

await writeFile(out, JSON.stringify(slugs, null, 2) + '\n');
console.log(`[blog] ${slugs.length} published posts -> ${path.relative(process.cwd(), out)}`);
