import HeroCarousel from '@/components/HeroCarousel'
import HomeShowcase from '@/components/HomeShowcase'
import StrapStudioPreview from '@/components/StrapStudioPreview'
import DiscoverPreview from '@/components/DiscoverPreview'
import FeaturesSection from '@/components/FeaturesSection'
import OnYourRadar from '@/components/OnYourRadar'
import { publicPageMetadata, publicPages, SITE_URL } from '@/lib/siteMetadata'

export const metadata = publicPageMetadata('/')

const homepage = `${SITE_URL}/`
const publisherId = `${homepage}#organization`
const siteIdentity = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': publisherId,
      name: 'Virtual Watchbox',
      url: homepage,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon-512.png`,
        width: 512,
        height: 512,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${homepage}#website`,
      name: 'Virtual Watchbox',
      url: homepage,
      description: publicPages['/'].description,
      publisher: { '@id': publisherId },
      inLanguage: 'en',
    },
  ],
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteIdentity).replace(/</g, '\\u003c') }} />
      <HomeShowcase />
      <HeroCarousel />
      <StrapStudioPreview />
      <DiscoverPreview />
      <FeaturesSection />
      <OnYourRadar />
    </>
  )
}
