import { CopyIcon } from '../ui/CopyIcon';
import { CopyButton } from '../ui/CopyButton';
import styles from './CopyCard.module.css';

/** Card that copies its value (e-mail, phone) on click and shows a toast. */
export function CopyCard({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <CopyButton value={value} className={styles.card}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>
        <span>
          {/* Let long e-mail addresses wrap before the "@". */}
          {value.split('@').map((part, i) => (
            <span key={i}>
              {i > 0 ? (
                <>
                  <wbr />@
                </>
              ) : null}
              {part}
            </span>
          ))}
        </span>
        <CopyIcon size={20} />
      </span>
      <span className={styles.hint}>{hint}</span>
    </CopyButton>
  );
}
