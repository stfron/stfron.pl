import Link from 'next/link';
import { getDictionary } from '@/i18n';
import buttons from '../ui/buttons.module.css';
import styles from './Hero.module.css';

export function Hero() {
  const t = getDictionary().hero;
  const talk = getDictionary().common.talk;

  return (
    <header className={styles.hero}>
      <h1 className={styles.heading}>
        <span className="visually-hidden">{t.phrases.join(' ')}</span>
        <span className={styles.typed} aria-hidden="true">
          {t.phrases[0]}
          <span className={styles.caret} />
        </span>
        {t.secondLine.before}
        <span className={styles.highlight}>{t.secondLine.highlight}</span>
        {t.secondLine.after}
      </h1>
      <p className={styles.bio}>{t.bio}</p>
      <div className={styles.actions}>
        <Link href="/kontakt" className={buttons.dark}>
          {talk}
        </Link>
        <a href="#projekty" className={buttons.outline}>
          {t.seeProjects}
        </a>
      </div>
    </header>
  );
}
