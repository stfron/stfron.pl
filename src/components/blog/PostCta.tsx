import Link from 'next/link';
import { getDictionary } from '@/i18n';
import buttons from '../ui/buttons.module.css';
import styles from './PostCta.module.css';

/** Blue block closing a blog post: the post's question + "Porozmawiajmy →". */
export function PostCta({ question }: { question: string }) {
  return (
    <section className={styles.cta} aria-labelledby="wpis-pytanie">
      <h2 id="wpis-pytanie" className={styles.question}>
        {question}
      </h2>
      <Link href="/kontakt" className={buttons.white}>
        {getDictionary().common.talk}
      </Link>
    </section>
  );
}
