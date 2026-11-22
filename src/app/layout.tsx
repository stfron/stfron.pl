import type { Metadata } from 'next';
import { jetbrainsMono, spaceGrotesk } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Stanisław (stfron) – oprogramowanie dla firm',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pl" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
