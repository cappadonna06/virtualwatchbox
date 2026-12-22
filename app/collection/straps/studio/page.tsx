import { Suspense } from 'react'
import Link from 'next/link'
import { brand, masthead } from '@/lib/brand'
import { publicPageMetadata, publicPages } from '@/lib/siteMetadata'
import StrapStudio from '@/components/straps/studio/StrapStudio'

const path = '/collection/straps/studio'
export const metadata = publicPageMetadata(path)

function StudioFallback() {
  return (
    <div
      style={{
        minHeight: '80vh',
        padding: 'clamp(24px, 5vw, 56px)',
        background: brand.studio.canvas,
        backgroundColor: brand.studio.void,
      }}
    >
      <h1 style={masthead.title}>Watch Strap Studio</h1>
      <p style={masthead.subtitle}>{publicPages[path].description}</p>
    </div>
  )
}

export default function StrapStudioPage() {
  return (
    <>
      <Suspense fallback={<StudioFallback />}>
        <StrapStudio />
      </Suspense>
      <section aria-labelledby="strap-fit-title" style={{ borderTop: `1px solid ${brand.colors.border}`, padding: 'clamp(28px, 5vw, 56px)', maxWidth: 1120, margin: '0 auto' }}>
        <h2 id="strap-fit-title" style={{ ...masthead.title, fontSize: brand.text.h2 }}>How to choose a watch strap</h2>
        <p style={{ ...masthead.subtitle, margin: '12px 0 0', maxWidth: '68ch' }}>
          Use Change Watch to pick a reference, then browse straps by material, color or style. On supported references, the Studio shows the strap mounted on the watch. Other pairings appear side by side.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))', gap: '20px 32px', marginTop: 24 }}>
          <div style={{ borderTop: `1px solid ${brand.colors.border}`, paddingTop: 14 }}>
            <h3 style={{ font: `600 15px ${brand.font.sans}`, margin: '0 0 6px' }}>Measure between the lugs</h3>
            <p style={masthead.subtitle}>Measure the inside gap where the strap meets the case, in millimeters. Check the exact watch reference and attachment shape, especially for integrated bracelets and curved ends.</p>
          </div>
          <div style={{ borderTop: `1px solid ${brand.colors.border}`, paddingTop: 14 }}>
            <h3 style={{ font: `600 15px ${brand.font.sans}`, margin: '0 0 6px' }}>Check both widths and the length</h3>
            <p style={masthead.subtitle}>A 20/16 mm strap is 20 mm at the watch and 16 mm at the buckle. If you’re reusing a buckle, measure its inside width. Compare the two strap lengths with a strap that already fits your wrist.</p>
          </div>
        </div>
        <p style={{ ...masthead.subtitle, marginTop: 20, fontSize: brand.text.bodySm }}>
          <a href="https://delugs.com/pages/find-your-lug-width" style={{ color: brand.colors.primary, textUnderlineOffset: 4 }}>Delugs lug-width guide</a>
          {' · '}
          <Link href="/collection/straps" style={{ color: brand.colors.primary, textUnderlineOffset: 4 }}>Organize straps you own</Link>
        </p>
      </section>
    </>
  )
}
