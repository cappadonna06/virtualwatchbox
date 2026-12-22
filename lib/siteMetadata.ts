import type { Metadata } from 'next'

export const SITE_URL = 'https://virtualwatchbox.com'

export const collectorDestinations = [
  { title: 'My Collection', description: 'Track the watches you own', href: '/collection', entry: 'collection' },
  { title: 'Playground', description: 'Build a dream watch box', href: '/playground', entry: 'playground' },
  { title: 'Strap Studio', description: 'Preview straps on a watch', href: '/collection/straps/studio', entry: 'strap_studio' },
] as const

export const privatePageMetadata: Metadata = {
  alternates: null,
  openGraph: null,
  twitter: null,
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
}

export const publicPages = {
  '/': {
    title: 'Virtual Watchbox | Watch Collection Tracker',
    description: 'Track the watches you own in a virtual watch box, build a dream collection in Playground and preview straps in Strap Studio. Start free without an account.',
  },
  '/collection': {
    title: 'My Collection · Watch Collection Tracker',
    description: 'Arrange the watches you own in a customizable watch box. Keep photos, purchase details and service records by reference. Sign in to sync across devices.',
  },
  '/playground': {
    title: 'Playground · Dream Watch Box Builder',
    description: 'Build and share a dream watch box with real watch references. Compare lineups or try your next purchase alongside watches you already own.',
  },
  '/discover': {
    title: 'Discover Your Next Watch',
    description: 'Explore what could round out your watch collection, find upgrade ideas, and keep a shortlist of watches you want to buy.',
  },
  '/service-room': {
    title: 'Watch Service History & Maintenance',
    description: 'Keep watch service dates, receipts, and warranty documents together. See when each watch in your collection may be due for service.',
  },
  '/collection/straps/studio': {
    title: 'Watch Strap Studio',
    description: 'Pair watches with leather, rubber and fabric straps. Preview a mounted strap on supported references and compare other pairings side by side.',
  },
  '/news': {
    title: 'Watch News',
    description: 'Browse headlines from watch publications and keep up with the brands and watches you follow.',
  },
  '/guides/three-watch-collection': {
    title: 'How to Build a Three-Watch Collection Under $5,000',
    description: 'See a $4,625 three-watch lineup with a Hamilton Murph, a NOMOS Tangente, and a Seiko diver. Use the Playground to build your own.',
  },
  '/privacy': {
    title: 'Privacy Policy',
    description: 'How Virtual Watchbox handles account and collection data.',
  },
  '/terms': {
    title: 'Terms of Use',
    description: 'The terms for using Virtual Watchbox.',
  },
} satisfies Record<string, { title: string; description: string }>

const publicRobots: Metadata['robots'] = {
  index: true,
  follow: true,
  googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
}

export function publicPageMetadata(path: keyof typeof publicPages): Metadata {
  const { title, description } = publicPages[path]
  const socialTitle = path === '/' ? title : `${title} | Virtual Watchbox`
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    robots: publicRobots,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: path,
      siteName: 'Virtual Watchbox',
      title: socialTitle,
      description,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Virtual Watchbox' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: ['/og-image.png'],
    },
  }
}
