'use client';

import { useDemo } from './DemoContext';

export function DemoButton({
  slug,
  className,
  children,
}: {
  slug: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { open } = useDemo();
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={(e) => open(slug, e.currentTarget)}
    >
      {children}
    </button>
  );
}
