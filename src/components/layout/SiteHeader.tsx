import Link from 'next/link';
import { getDictionary } from '@/i18n';
import styles from './SiteHeader.module.css';

export function SiteHeader() {
  const t = getDictionary();

  return (
    <nav className={styles.nav} aria-label={t.nav.label}>
      <Link href="/" className={styles.brand}>
        {t.nav.home}
      </Link>
      <div className={styles.actions}>
        <Link href="/blog">{t.nav.blog}</Link>
        <Link href="/kontakt" className={styles.pill}>
          {t.common.talk}
        </Link>
      </div>
    </nav>
  );
}
