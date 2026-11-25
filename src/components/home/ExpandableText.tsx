'use client';

import { useState } from 'react';
import buttons from '../ui/buttons.module.css';
import styles from './AboutSection.module.css';

/** "rozwiń ↓ / zwiń ↑" toggle for the extra text of an "O mnie" tile. */
export function ExpandableText({
  id,
  expandLabel,
  collapseLabel,
  children,
}: {
  id: string;
  expandLabel: string;
  collapseLabel: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div id={id} hidden={!open} className={styles.more}>
        {children}
      </div>
      <button
        type="button"
        className={`${buttons.textMono} ${styles.toggle}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? collapseLabel : expandLabel}
      </button>
    </>
  );
}
