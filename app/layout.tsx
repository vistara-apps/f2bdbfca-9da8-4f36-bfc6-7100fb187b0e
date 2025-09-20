import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { FrameHeader } from '@/components/layout/FrameHeader'
import { Navigation } from '@/components/navigation/Navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'RallyUp Nohejbal',
  description: 'Connect, Play, Thrive: Your All-in-One Nohejbal Hub',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-bg text-text-primary min-h-screen`}>
        <FrameHeader />
        <main className="pb-20">
          {children}
        </main>
        <Navigation />
      </body>
    </html>
  )
}

