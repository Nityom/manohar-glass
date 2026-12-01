import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { initializeTheme } from '@/components/theme';
import SiteLoader from '@/components/SiteLoader';
import './globals.css';

const geist = localFont({ src: '../public/fonts/geist.woff2', variable: '--font-geist', weight: '100 900', display: 'swap' });
const instrument = localFont({ src: '../public/fonts/instrument-serif-italic.woff2', variable: '--font-instrument', style: 'italic', weight: '400', display: 'swap' });
const title = 'Mohan Glass Decor — Wardha';
const description = 'Custom decorative glass, designer mirrors, etching, UV printing, and toughened glass fitting by Mohan Glass Decor in Wardha, Maharashtra.';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'),
  title,
  description,
  applicationName: 'Mohan Glass Decor',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'en_IN', url: '/', title, description, images: [{ url: '/images/film-poster.webp', alt: 'A beam of light entering a glass prism' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/film-poster.webp'] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN" className={`${geist.variable} ${instrument.variable}`} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: initializeTheme }} /></head>
    <body><SiteLoader />{children}</body>
  </html>;
}
