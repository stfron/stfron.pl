'use client';

/**
 * Copies `value` to the clipboard. Feedback (toast) is added by the caller via
 * `onCopied` / `onFailed`.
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
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard blocked: handled by the toast in a later step.
    }
  }

  return (
    <button type="button" className={className} onClick={copy} {...rest}>
      {children}
    </button>
  );
}
