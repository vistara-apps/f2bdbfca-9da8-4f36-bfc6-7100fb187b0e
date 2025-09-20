import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'RallyUp Nohejbal',
  description: 'Connect, Play, Thrive: Your All-in-One Nohejbal Hub',
  keywords: ['nohejbal', 'sports', 'community', 'base', 'miniapp'],
  authors: [{ name: 'RallyUp Team' }],
  openGraph: {
    title: 'RallyUp Nohejbal',
    description: 'Connect, Play, Thrive: Your All-in-One Nohejbal Hub',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
