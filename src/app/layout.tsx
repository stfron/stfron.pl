import type { Metadata } from 'next';
import { ConsoleGreeting } from '@/components/layout/ConsoleGreeting';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SkipLink } from '@/components/layout/SkipLink';
import { ToastProvider } from '@/components/ui/Toast';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import { A11Y_INIT_SCRIPT } from '@/lib/a11y';
import { jetbrainsMono, spaceGrotesk } from './fonts';
import styles from './layout.module.css';
import './globals.css';

const title = 'Stanisław (stfron) – oprogramowanie dla firm';
const description = getDictionary().hero.bio;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  applicationName: 'stfron',
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'Stanisław (stfron)',
    title,
    description,
    url: '/',
  },
  twitter: { card: 'summary_large_image', title, description },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="pl"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      // The inline script below sets data-* attributes before hydration.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: A11Y_INIT_SCRIPT }} />
      </head>
      <body>
        <ToastProvider>
          <SkipLink />
          <div className={styles.wrap}>
            <SiteHeader />
            <main id="tresc" tabIndex={-1} className={styles.main}>
              {children}
            </main>
            <SiteFooter />
          </div>
        </ToastProvider>
        <ConsoleGreeting />
      </body>
    </html>
  );
}
