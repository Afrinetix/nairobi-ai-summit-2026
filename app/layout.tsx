import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Nairobi AI Summit & Expo 2026 | Africa\'s Premier AI & Innovation Platform',
  description: 'Join 5,000+ delegates, 150+ speakers, and 200+ startups at Africa\'s most influential AI & Innovation Summit. August 6–8, 2026 · BBS Mall, Nairobi, Kenya.',
  keywords: 'Nairobi AI Summit, Africa AI conference, Kenya tech summit, AI expo Africa, innovation summit 2026, GITEX Africa, tech conference Nairobi',
  authors: [{ name: 'Nairobi AI Summit' }],
  openGraph: {
    title: 'Nairobi AI Summit & Expo 2026',
    description: 'Africa\'s Most Influential AI & Innovation Platform. August 6–8, 2026 · BBS Mall, Nairobi, Kenya.',
    url: 'https://nairobiaisummit.co.ke',
    siteName: 'Nairobi AI Summit & Expo 2026',
    locale: 'en_KE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nairobi AI Summit & Expo 2026',
    description: 'Africa\'s Most Influential AI & Innovation Platform. August 6–8, 2026 · Nairobi, Kenya.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#030711" />
      </head>
      <body className="bg-summit-black text-white antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
