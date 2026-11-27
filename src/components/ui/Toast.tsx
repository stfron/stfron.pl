'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import styles from './Toast.module.css';

interface ToastMessage {
  id: number;
  text: string;
  /** Text the visitor can select and copy by hand (clipboard blocked). */
  manual?: string;
}

type ShowToast = (text: string, options?: { manual?: string; duration?: number }) => void;

const ToastContext = createContext<ShowToast | null>(null);

export const TOAST_DURATION = 2200;

export function useToast() {
  const show = useContext(ToastContext);
  if (!show) throw new Error('useToast must be used inside <ToastProvider>');
  return show;
}

/** Dark mono toast at the bottom of the screen, announced via role="status". */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback<ShowToast>((text, options) => {
    clearTimeout(timer.current);
    setToast({ id: Date.now(), text, manual: options?.manual });
    timer.current = setTimeout(
      () => setToast(null),
      options?.duration ?? (options?.manual ? 8000 : TOAST_DURATION),
    );
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div role="status" aria-live="polite" className={styles.region}>
        {toast ? (
          <div key={toast.id} className={styles.toast}>
            {toast.text}
            {toast.manual ? <span className={styles.manual}>{toast.manual}</span> : null}
          </div>
        ) : null}
      </div>
    </ToastContext.Provider>
  );
}
