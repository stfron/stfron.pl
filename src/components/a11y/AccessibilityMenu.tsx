'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { getDictionary } from '@/i18n';
import type { A11ySettings, TextSize } from '@/lib/a11y';
import {
  getA11yServerSnapshot,
  getA11ySnapshot,
  resetA11y,
  subscribeA11y,
  updateA11y,
} from './a11yStore';
import styles from './AccessibilityMenu.module.css';

type Toggle = 'contrast' | 'motion' | 'links' | 'spacing';
const TOGGLES: readonly Toggle[] = ['contrast', 'motion', 'links', 'spacing'];

/** "Dostępność" button in the navigation plus its settings card. */
export function AccessibilityMenu() {
  const t = getDictionary().a11y;
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const s = useSyncExternalStore(subscribeA11y, getA11ySnapshot, getA11yServerSnapshot);

  // Esc and clicks outside close the card.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const option = (pressed: boolean, label: string, onClick: () => void, extra?: string) => (
    <button
      type="button"
      className={`${styles.option} ${extra ?? ''}`}
      aria-pressed={pressed}
      onClick={onClick}
    >
      {label}
    </button>
  );

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="4.5" r="1.8" />
          <path d="M5 8.5l7 1.5 7-1.5M12 10v4.5M12 14.5l-3 6M12 14.5l3 6" />
        </svg>
        <span className={styles.triggerLabel}>{t.button}</span>
      </button>
      <div
        ref={panelRef}
        id={panelId}
        role="region"
        aria-label={t.panelLabel}
        className={styles.panel}
        hidden={!open}
      >
        <div className={styles.header}>
          <span className={styles.title}>{t.title}</span>
          <button
            type="button"
            className={styles.close}
            aria-label={t.close}
            onClick={() => {
              setOpen(false);
              buttonRef.current?.focus();
            }}
          >
            ×
          </button>
        </div>

        <div className={styles.group} role="group" aria-label={t.theme}>
          <span className={styles.groupLabel} aria-hidden="true">
            {t.theme}
          </span>
          <div className={styles.row}>
            {option(s.effectiveTheme === 'light', t.light, () => updateA11y({ theme: 'light' }))}
            {option(s.effectiveTheme === 'dark', t.dark, () => updateA11y({ theme: 'dark' }))}
          </div>
        </div>

        <div className={styles.group} role="group" aria-label={t.textSize}>
          <span className={styles.groupLabel} aria-hidden="true">
            {t.textSize}
          </span>
          <div className={styles.row}>
            {t.textSizes.map((label, i) => (
              <button
                key={label}
                type="button"
                className={`${styles.option} ${styles[`size${i}`]}`}
                aria-pressed={s.text === i}
                aria-label={t.textSizeNames[i]}
                onClick={() => updateA11y({ text: i as TextSize })}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.group} role="group" aria-label={t.readability}>
          <span className={styles.groupLabel} aria-hidden="true">
            {t.readability}
          </span>
          <div className={styles.grid}>
            {TOGGLES.map((key) =>
              option(s[key], t[key], () => updateA11y({ [key]: !s[key] } as Partial<A11ySettings>)),
            )}
          </div>
        </div>

        <button type="button" className={styles.reset} onClick={resetA11y}>
          {t.reset}
        </button>
      </div>
    </>
  );
}
