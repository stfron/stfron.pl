import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PostCta } from '@/components/blog/PostCta';
import { getDictionary } from '@/i18n';
import { getPost, getPublishedPosts } from '@/lib/blog';
import { formatPostDate, formatReadingTime } from '@/lib/blog/format';
import { renderMdx } from '@/lib/blog/render';
import { blogPostingJsonLd, jsonLd } from '@/lib/seo';
import styles from './page.module.css';

export async function generateStaticParams() {
  return (await getPublishedPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: `${post.title} – Blog`,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      url,
      ...(post.date ? { publishedTime: post.date } : {}),
      tags: post.tags,
    },
  };
}

export default async function PostPage({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const t = getDictionary().blog;
  const meta = [formatPostDate(post.date), formatReadingTime(post), ...post.tags].join(' · ');

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(blogPostingJsonLd(post))}
      />
      <article className={styles.article}>
        <Link href="/blog" className={styles.mono}>
          {t.backToAll}
        </Link>
        <span className={styles.mono}>~/stfron/blog/{post.slug}</span>
        <h1 className={styles.title}>{post.title}</h1>
        <span className={styles.meta}>{meta}</span>
        <p className={styles.lead}>{post.lead}</p>
        <div className={styles.prose}>{await renderMdx(post.body)}</div>
      </article>
      <PostCta question={post.cta} />
    </div>
  );
}
