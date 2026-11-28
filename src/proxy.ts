import { NextResponse, type NextRequest } from 'next/server';
import published from '@/lib/blog/published.json';

const PUBLISHED = new Set<string>(published);

/**
 * Unknown and draft blog posts get a real 404 status. (A page calling
 * notFound() after streaming has started can only send a "soft" 404.)
 */
export function proxy(request: NextRequest) {
  const slug = decodeURIComponent(request.nextUrl.pathname.slice('/blog/'.length));
  if (!PUBLISHED.has(slug)) {
    return NextResponse.rewrite(new URL('/__not-found', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: '/blog/:slug',
};
