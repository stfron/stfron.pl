import { site } from '@/config/site';

/** Absolute URL on the site. */
export const absoluteUrl = (path = '/') => new URL(path, site.url).toString();

/** Serialises JSON-LD safely for a <script> tag. */
export function jsonLd(data: Record<string, unknown>) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    alternateName: site.nick,
    url: site.url,
    email: `mailto:${site.email}`,
    jobTitle: 'Software developer',
    sameAs: [site.links.github, site.links.linkedin].filter((url) => url.startsWith('http')),
  };
}

export function blogPostingJsonLd(post: {
  slug: string;
  title: string;
  excerpt: string;
  date: string | null;
  tags: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    url: absoluteUrl(`/blog/${post.slug}`),
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    inLanguage: 'pl-PL',
    keywords: post.tags.join(', '),
    ...(post.date ? { datePublished: post.date } : {}),
    author: { '@type': 'Person', name: site.name, alternateName: site.nick, url: site.url },
  };
}
