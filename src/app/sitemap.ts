import type { MetadataRoute } from 'next';
import { getPublishedPosts } from '@/lib/blog';
import { absoluteUrl } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  return [
    { url: absoluteUrl('/'), changeFrequency: 'monthly', priority: 1 },
    { url: absoluteUrl('/blog'), changeFrequency: 'weekly', priority: 0.8 },
    { url: absoluteUrl('/kontakt'), changeFrequency: 'yearly', priority: 0.7 },
    { url: absoluteUrl('/polityka-prywatnosci'), changeFrequency: 'yearly', priority: 0.2 },
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      ...(post.date ? { lastModified: post.date } : {}),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
}
