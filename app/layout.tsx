import type { Metadata, Viewport } from 'next';
import {
  Rozha_One,
  Tiro_Devanagari_Hindi,
  Noto_Serif_Devanagari,
} from 'next/font/google';
import './globals.css';

const rozhaOne = Rozha_One({
  weight: ['400'],
  subsets: ['devanagari', 'latin'],
  variable: '--font-rozha-one',
  display: 'swap',
});

const tiroDevanagari = Tiro_Devanagari_Hindi({
  weight: ['400'],
  subsets: ['devanagari', 'latin'],
  variable: '--font-tiro-devanagari',
  display: 'swap',
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  weight: ['400', '500', '600', '700'],
  subsets: ['devanagari', 'latin'],
  variable: '--font-noto-serif-devanagari',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'शुभ विवाह | सौ.कां. ललिता एवं सौ.कां. गीता',
  description: 'दिनांक 11 दिसम्बर 2026 शुक्रवार — पातलिया परिवार की ओर से सपरिवार सादर आमंत्रण।',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#6B1D2A',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hi"
      className={`${rozhaOne.variable} ${tiroDevanagari.variable} ${notoSerifDevanagari.variable}`}
    >
      <body className="desktop-backdrop font-hi-body antialiased selection:bg-maroon selection:text-ivory">
        <div className="phone-frame">{children}</div>
      </body>
    </html>
  );
}
