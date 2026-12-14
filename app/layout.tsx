import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import { SiteNav } from '@/components/site-nav'
import { ThemeProvider } from '@/components/theme-provider'
import { SITE_URL } from '@/lib/site'
import { cn } from '@/lib/utils'
import './globals.css'

const fontSans = Geist({ subsets: ['latin'], variable: '--font-sans' })

const fontMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

const description = 'A GitHub profile card.'

// app/opengraph-image.tsx supplies og:image; Twitter falls back to it.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'GitHub Profile Card',
  description,
  alternates: { canonical: '/' },
  openGraph: { title: 'GitHub Profile Card', description, url: '/', siteName: 'GitHub Profile Card', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'GitHub Profile Card', description },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang='en'
      suppressHydrationWarning
      className={cn(fontSans.variable, fontMono.variable, 'font-sans text-lg', 'overscroll-none')}
    >
      <body>
        <ThemeProvider>
          <header className='px-2 sm:px-5'>
            <SiteNav />
          </header>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
