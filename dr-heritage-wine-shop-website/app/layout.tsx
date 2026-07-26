import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cinzel, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '900'],
  variable: '--font-cinzel',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'DR Heritage — Premium Wine Collection | Jahazpur, Bhilwara',
  description:
    'DR Heritage brings a curated selection of premium wines to Jahazpur, Bhilwara, Rajasthan. Order via WhatsApp with home delivery.',
  keywords: [
    'wine shop Jahazpur',
    'wine delivery Bhilwara',
    'premium wine Rajasthan',
    'DR Heritage wine',
    'wine home delivery Jahazpur',
  ],
  openGraph: {
    title: 'DR Heritage — Premium Wine Collection',
    description: 'Premium wines delivered to your door in Jahazpur, Bhilwara, Rajasthan.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#111111',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${cormorant.variable} bg-[#111111]`}>
      <body className="antialiased font-sans bg-[#111111] text-[#F5EED8]">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
