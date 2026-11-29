import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';
import { CopyCard } from '@/components/contact/CopyCard';
import { PageHeader } from '@/components/ui/PageHeader';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Kontakt – Stanisław (stfron)',
  alternates: { canonical: '/kontakt' },
  openGraph: { title: 'Kontakt – Stanisław (stfron)', url: '/kontakt' },
};

export default function ContactPage() {
  const t = getDictionary().contact;

  return (
    <div className={styles.page}>
      <PageHeader path={t.path} title={t.title} lead={t.lead} />
      <div className={styles.columns}>
        <div className={styles.cards}>
          <CopyCard label={t.emailLabel} value={site.email} hint={t.emailHint} />
          <CopyCard label={t.phoneLabel} value={site.phone} hint={t.phoneHint} />
        </div>
        <div className={styles.form}>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
