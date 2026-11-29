import { cacheLife } from 'next/cache';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import { FooterStart } from './FooterStart';
import styles from './SiteFooter.module.css';

async function CurrentYear() {
  'use cache';
  cacheLife('days');
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  const t = getDictionary();

  return (
    <footer className={styles.footer}>
      <FooterStart
        className={styles.back}
        backHome={t.footer.backHome}
        backBlog={t.footer.backBlog}
        home={
          <>
            {t.footer.builtWith} · {site.footer.weightKb} KB · Lighthouse {site.footer.lighthouse} ·{' '}
            <a
              href={site.links.repo}
              className={styles.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.footer.sourceCode}
            </a>
          </>
        }
      />
      <span>
        © <CurrentYear /> {site.name} · {site.nick}
      </span>
    </footer>
  );
}
