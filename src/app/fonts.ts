import { JetBrains_Mono, Space_Grotesk } from 'next/font/google';

// next/font downloads the files at build time and serves them from our own
// domain, so the browser never talks to Google.
export const spaceGrotesk = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '700'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '600'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});
