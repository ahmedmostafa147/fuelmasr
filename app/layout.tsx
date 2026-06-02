// app/layout.tsx
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { AnalyticsScripts } from '@/components/layout/analytics'
import { generateMetadata as genMeta } from '@/lib/seo'
import { websiteSchema } from '@/lib/seo'
import './globals.css'

export const metadata: Metadata = {
  ...genMeta({
    title: undefined,
    description: 'حاسبة البنزين الأولى في مصر — احسب تكلفة الرحلة، مصروف الشهر، وقارن أسعار الوقود في ثوان',
  }),
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_CODE || 'YOUR_GSC_CODE',
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }}
        />
        {/* Google AdSense */}
        <meta name="google-adsense-account" content="ca-pub-4426111979704485" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4426111979704485"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans bg-[var(--surface-bg)] text-[var(--text-primary)]" suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
        <AnalyticsScripts />
      </body>
    </html>
  )
}
