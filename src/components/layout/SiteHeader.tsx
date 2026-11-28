import Link from 'next/link';
import { AccessibilityMenu } from '@/components/a11y/AccessibilityMenu';
import { getDictionary } from '@/i18n';
import { NavLink } from './NavLink';
import styles from './SiteHeader.module.css';

export function SiteHeader() {
  const t = getDictionary();

  return (
    <nav className={styles.nav} aria-label={t.nav.label}>
      <Link href="/" className={styles.brand}>
        {t.nav.home}
      </Link>
      <div className={styles.actions}>
        <AccessibilityMenu />
        <NavLink href="/blog" className={styles.link}>
          {t.nav.blog}
        </NavLink>
        <Link href="/kontakt" className={styles.pill}>
          {t.common.talk}
        </Link>
      </div>
    </nav>
  );
}
