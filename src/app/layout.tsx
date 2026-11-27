import type { Metadata } from 'next';
import { ConsoleGreeting } from '@/components/layout/ConsoleGreeting';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SkipLink } from '@/components/layout/SkipLink';
import { ToastProvider } from '@/components/ui/Toast';
import { jetbrainsMono, spaceGrotesk } from './fonts';
import styles from './layout.module.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Stanisław (stfron) – oprogramowanie dla firm',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pl" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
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
