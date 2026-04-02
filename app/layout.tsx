import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TrueAcre - India\'s Most Trusted Farmland Marketplace',
  description: 'Discover verified agricultural land across India with GIS mapping, clean title verification, and transparent pricing. Search 10,000+ plots with PostGIS boundaries.',
  keywords: ['farmland', 'agriculture', 'real estate', 'India', 'farm plots', 'verified land'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
