import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  // Blog posts are read from disk at runtime by cached loaders.
  outputFileTracingIncludes: {
    '/blog': ['./content/blog/**/*'],
    '/blog/[slug]': ['./content/blog/**/*'],
    '/sitemap.xml': ['./content/blog/**/*'],
    '/opengraph-image': ['./assets/fonts/*'],
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
