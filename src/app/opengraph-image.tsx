import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

// Generated Open Graph image (placeholder until a designed one exists, see TODO.md).
export const alt = 'Stanisław (stfron) – oprogramowanie dla firm';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const [latin, latinExt] = await Promise.all([
    readFile(join(process.cwd(), 'assets/fonts/space-grotesk-latin-700-normal.woff')),
    readFile(join(process.cwd(), 'assets/fonts/space-grotesk-latin-ext-700-normal.woff')),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: '#F3F4F6',
        color: '#111111',
        fontFamily: 'Space Grotesk',
      }}
    >
      <div style={{ display: 'flex', fontSize: 36 }}>Stanisław · stfron</div>
      <div style={{ display: 'flex', flexDirection: 'column', fontSize: 70, lineHeight: 1.15 }}>
        <div style={{ display: 'flex' }}>Zastępuję Excele aplikacjami.</div>
        <div style={{ display: 'flex' }}>Każdy mój projekt możesz</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <span
            style={{
              background: '#2F4BFF',
              color: '#FFFFFF',
              padding: '0 18px 6px',
              borderRadius: 16,
            }}
          >
            zobaczyć
          </span>
          tutaj.
        </div>
      </div>
      <div style={{ display: 'flex', fontSize: 28, color: '#555B66' }}>stfron.pl</div>
    </div>,
    {
      ...size,
      fonts: [
        { name: 'Space Grotesk', data: latin, weight: 700, style: 'normal' },
        { name: 'Space Grotesk', data: latinExt, weight: 700, style: 'normal' },
      ],
    },
  );
}
