import { getDictionary } from '@/i18n';
import styles from './SkipLink.module.css';

export function SkipLink() {
  return (
    <a href="#tresc" className={styles.skip}>
      {getDictionary().common.skipToContent}
    </a>
  );
}
