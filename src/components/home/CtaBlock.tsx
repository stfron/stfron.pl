import Link from 'next/link';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import buttons from '../ui/buttons.module.css';
import { CopyButton } from '../ui/CopyButton';
import { ZjadaWord } from './ZjadaWord';
import styles from './CtaBlock.module.css';

export function CtaBlock() {
  const t = getDictionary();

  return (
    <section id="rozmowa" className={styles.cta} aria-labelledby="rozmowa-h">
      <div className={styles.copy}>
        <h2 id="rozmowa-h" className={styles.heading}>
          {t.cta.headingBefore}
          <ZjadaWord maskId="zjada-bite-cta" label={t.cta.headingBite} />
          {t.cta.headingAfter}
        </h2>
        <p className={styles.text}>{t.cta.text}</p>
      </div>
      <div className={styles.actions}>
        <Link href="/kontakt" className={buttons.white}>
          {t.common.talk}
        </Link>
        <CopyButton value={site.email} className={styles.copyEmail}>
          {/* Trailing space keeps "adres: e-mail" apart for screen readers. */}
          {t.cta.copyPrefix}
          <br />
          {site.email}
        </CopyButton>
      </div>
    </section>
  );
}
