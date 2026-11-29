import type { Metadata } from 'next';
import Link from 'next/link';
import buttons from '@/components/ui/buttons.module.css';
import { PageHeader } from '@/components/ui/PageHeader';
import { getDictionary } from '@/i18n';
import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: '404 – Stanisław (stfron)',
};

export default function NotFound() {
  const t = getDictionary().notFound;
  return (
    <div className={styles.page}>
      <PageHeader path={t.path} title={t.title} lead={t.lead} />
      <p className={styles.terminal} aria-hidden="true">
        <span className={styles.prompt}>~ $</span> cd {t.path.replace('~/stfron/', '')}
        <br />
        {t.terminal}
      </p>
      <div className={styles.actions}>
        <Link href="/" className={buttons.dark}>
          {t.home}
        </Link>
        <Link href="/blog" className={buttons.outline}>
          {t.blog}
        </Link>
      </div>
    </div>
  );
}
