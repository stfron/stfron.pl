'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { PostCategory } from '@/lib/blog/posts';
import styles from './BlogList.module.css';

export interface BlogListItem {
  slug: string;
  title: string;
  excerpt: string;
  category: PostCategory;
  meta: string;
  footer: string;
}

type Filter = 'all' | PostCategory;
const FILTERS: readonly Filter[] = ['all', 'project', 'experience'];

/** Post list with working category filters (all posts render without JS). */
export function BlogList({
  posts,
  labels,
}: {
  posts: BlogListItem[];
  labels: {
    filterLabel: string;
    postsLabel: string;
    empty: string;
    filters: Record<Filter, string>;
  };
}) {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = filter === 'all' ? posts : posts.filter((p) => p.category === filter);

  return (
    <>
      <div className={styles.filters} role="group" aria-label={labels.filterLabel}>
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={styles.filter}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {labels.filters[f]}
          </button>
        ))}
      </div>
      <section aria-label={labels.postsLabel} aria-live="polite">
        {visible.length === 0 ? (
          <p className={styles.empty}>{labels.empty}</p>
        ) : (
          <ul className={styles.list}>
            {visible.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className={styles.row}>
                  <span className={styles.meta}>{post.meta}</span>
                  <span className={styles.main}>
                    <span className={styles.title}>{post.title}</span>
                    <span className={styles.excerpt}>{post.excerpt}</span>
                  </span>
                  <span className={styles.meta}>{post.footer}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
