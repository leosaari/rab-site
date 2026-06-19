import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import ScrollProgress from '@/components/ScrollProgress';
import CustomCursor from '@/components/CustomCursor';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'R.A.B — Ration Autonome de Base',
  description:
    'Le premier sac qui duplique ta nourriture. Y’en aura toujours. Édition Fondateurs limitée — livraison 2026.',
  metadataBase: new URL('https://rab.example'),
  openGraph: {
    title: 'R.A.B — Ration Autonome de Base',
    description: 'Le premier sac qui duplique ta nourriture.',
    images: ['/rab-pack.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#1B1A18',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="font-sans antialiased">
        <ScrollProgress />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
