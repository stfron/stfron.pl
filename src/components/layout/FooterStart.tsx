'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * Left part of the footer: the "Ta strona: …" line on the home page, a link
 * back on sub-pages ("← blog" on posts, "← strona główna" elsewhere).
 */
export function FooterStart({
  home,
  backHome,
  backBlog,
  className,
}: {
  home: React.ReactNode;
  backHome: string;
  backBlog: string;
  className?: string;
}) {
  const pathname = usePathname();
  if (pathname === '/') return <span>{home}</span>;
  const isPost = pathname.startsWith('/blog/');
  return (
    <Link href={isPost ? '/blog' : '/'} className={className}>
      {isPost ? backBlog : backHome}
    </Link>
  );
}
