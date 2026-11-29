import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { getDictionary } from '@/i18n';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Polityka prywatności – Stanisław (stfron)',
  alternates: { canonical: '/polityka-prywatnosci' },
  openGraph: { title: 'Polityka prywatności – Stanisław (stfron)', url: '/polityka-prywatnosci' },
};

// Placeholder until the policy text is ready (see TODO.md).
export default function PrivacyPolicyPage() {
  const t = getDictionary().privacy;
  return (
    <div className={styles.page}>
      <PageHeader path={t.path} title={t.title} lead={t.lead} />
      <p className={styles.body}>{t.placeholder}</p>
    </div>
  );
}
