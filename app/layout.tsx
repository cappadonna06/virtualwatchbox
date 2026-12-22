import type { Metadata, Viewport } from 'next'
import { Baskervville } from 'next/font/google'
import localFont from 'next/font/local'
import { brand } from '@/lib/brand'
import './globals.css'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import { AuthProvider } from '@/lib/auth/AuthProvider'
import { CollectionSessionProvider } from './collection/CollectionSessionProvider'
import { WatchImagesProvider } from '@/lib/watchImages/WatchImagesProvider'
import { CatalogProvider } from '@/lib/catalog/CatalogProvider'
import SiteAnalytics from '@/components/SiteAnalytics'
import { publicPages, SITE_URL } from '@/lib/siteMetadata'

const display = Baskervville({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const ui = localFont({
  src: './fonts/geist-latin.woff2',
  weight: '100 900',
  variable: '--font-ui',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: brand.colors.bg },
    { media: '(prefers-color-scheme: dark)', color: brand.colors.primary },
  ],
}

export const metadata: Metadata = {
  title: {
    default: 'Virtual Watchbox',
    template: '%s | Virtual Watchbox',
  },
  metadataBase: new URL(SITE_URL),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-48.png', type: 'image/png', sizes: '48x48' },
      { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16.png', type: 'image/png', sizes: '16x16' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  manifest: '/manifest.webmanifest',
  applicationName: 'Virtual Watchbox',
  appleWebApp: {
    capable: true,
    title: 'Virtual Watchbox',
    statusBarStyle: 'default',
  },
  formatDetection: {
    telephone: false,
  },
}

const STRUCTURED_DATA = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Virtual Watchbox',
    url: SITE_URL,
    description: publicPages['/'].description,
    inLanguage: 'en-US',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Virtual Watchbox',
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
  },
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${ui.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <AuthProvider>
          <CatalogProvider>
            <CollectionSessionProvider>
              <WatchImagesProvider>
                <NavBar />

                <main className="site-main" style={{ maxWidth: 1280, margin: '0 auto' }}>{children}</main>
                <Footer />
              </WatchImagesProvider>
            </CollectionSessionProvider>
          </CatalogProvider>
        </AuthProvider>
        <SiteAnalytics />
      </body>
    </html>
  )
}
