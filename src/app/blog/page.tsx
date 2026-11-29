import type { Metadata } from 'next';
import { BlogList } from '@/components/blog/BlogList';
import { PageHeader } from '@/components/ui/PageHeader';
import { getDictionary } from '@/i18n';
import { getPublishedPosts } from '@/lib/blog';
import { formatPostDate, formatReadingTime } from '@/lib/blog/format';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Blog – Stanisław (stfron)',
  alternates: { canonical: '/blog' },
  openGraph: { title: 'Blog – Stanisław (stfron)', url: '/blog' },
};

export default async function BlogPage() {
  const t = getDictionary().blog;
  const posts = await getPublishedPosts();

  return (
    <div className={styles.page}>
      <PageHeader path={t.path} title={t.title} lead={t.lead} />
      <BlogList
        labels={{
          filterLabel: t.filterLabel,
          postsLabel: t.postsLabel,
          empty: t.empty,
          filters: t.filters,
        }}
        posts={posts.map((p) => ({
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt,
          category: p.category,
          meta: `${formatPostDate(p.date)} · ${t.categories[p.category]}`,
          footer: [formatReadingTime(p), ...p.tags].join(' · '),
        }))}
      />
    </div>
  );
}
