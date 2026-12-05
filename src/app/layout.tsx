import type { Metadata } from 'next';
import { IBM_Plex_Mono, Outfit } from 'next/font/google';
import type { ReactNode } from 'react';

const outfit = Outfit({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-outfit' });
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: { default: 'Graphic Oasis | Logo & Brand Identity Design, Sri Lanka', template: '%s · Graphic Oasis' },
  description:
    'Graphic Oasis is the design studio of Nadeeshan Maduranga in Pitigala, Sri Lanka: logo design, brand identity, social media content and marketing design.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
