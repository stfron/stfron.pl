'use client';

import { getDictionary } from '@/i18n';
import { useToast } from './Toast';

/**
 * Copies `value` to the clipboard and confirms with a toast. When the
 * clipboard is blocked the toast shows the value for manual copying.
 */
export function CopyButton({
  value,
  className,
  children,
  ...rest
}: {
  value: string;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'value'>) {
  const toast = useToast();
  const t = getDictionary().common;

  async function copy() {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(value);
      toast(t.copied);
    } catch {
      toast(t.copyManually, { manual: value });
    }
  }

  return (
    <button type="button" className={className} onClick={copy} {...rest}>
      {children}
    </button>
  );
}
