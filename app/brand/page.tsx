import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { BrandLogo, BrandMark } from '@/components/BrandLockup'
import { brand } from '@/lib/brand'

export const metadata: Metadata = {
  title: 'Brand identity | Virtual Watchbox',
  robots: { index: false, follow: false },
}

const palette = [
  { name: 'Cordovan', color: brand.colors.primary, text: brand.colors.onDark, role: 'Signature, primary action, active states' },
  { name: 'Graphite', color: brand.colors.ink, text: brand.colors.onDark, role: 'Display type and primary text' },
  { name: 'Gallery white', color: brand.colors.bg, text: brand.colors.ink, role: 'Main canvas' },
  { name: 'Mineral', color: brand.colors.paper, text: brand.colors.ink, role: 'Photography and product stages' },
  { name: 'Cordovan tint', color: brand.colors.primarySoft, text: brand.colors.primary, role: 'Selection and quiet emphasis' },
  { name: 'Sage mist', color: brand.colors.paperWarm, text: brand.colors.ink, role: 'Supporting surfaces' },
]

const assetLinks = [
  { label: 'Primary lockup', href: '/lockup-light.svg', type: 'SVG' },
  { label: 'Reverse lockup', href: '/lockup-dark.svg', type: 'SVG' },
  { label: 'Cordovan monogram', href: '/mark.svg', type: 'SVG' },
  { label: 'Graphite monogram', href: '/mark-ink.svg', type: 'SVG' },
  { label: 'White monogram', href: '/mark-reversed.svg', type: 'SVG' },
  { label: 'App icon', href: '/icon-512.png', type: 'PNG' },
]

const rule = `1px solid ${brand.colors.border}`
const heading = { fontFamily: brand.font.serif, fontSize: brand.text.h2, fontWeight: 400, lineHeight: 1.1, margin: '0 0 20px', letterSpacing: '-0.035em' }
const section = { paddingTop: 'clamp(34px, 5vw, 60px)', borderTop: rule, marginTop: 'clamp(34px, 5vw, 60px)' }

export default function BrandIdentityPage() {
  return (
    <div style={{ padding: 'clamp(30px, 4.5vw, 62px) clamp(18px, 4.4vw, 56px) 72px' }}>
      <header style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 18, marginBottom: 30 }}>
        <div>
          <h1 style={{ ...heading, fontSize: 'clamp(42px, 5.2vw, 68px)', marginBottom: 12 }}>Brand identity</h1>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: brand.colors.muted, maxWidth: 600 }}>An editorial identity for the pleasure of collecting watches, from a first mechanical piece to a lifelong collection.</p>
        </div>
        <Link href="/" style={{ fontSize: 14, fontWeight: 550, color: brand.colors.primary, textUnderlineOffset: 4 }}>View the website →</Link>
      </header>

      <section aria-label="Identity marks" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 370px), 1fr))', border: rule, minHeight: 270 }}>
        <div style={{ padding: 'clamp(24px, 4vw, 52px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 34, minHeight: 270 }}>
          <BrandLogo width={430} />
          <div style={{ color: brand.colors.muted, fontSize: 13, lineHeight: 1.55 }}>
            <strong style={{ color: brand.colors.ink, display: 'block', marginBottom: 5 }}>Primary lockup</strong>
            The paired initials share an upper serif. Baskervville gives the name its editorial character.
          </div>
        </div>
        <div style={{ background: brand.colors.primary, color: brand.colors.onDark, padding: 'clamp(24px, 4vw, 52px)', minHeight: 270, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'center', flex: 1, alignItems: 'center' }}><BrandMark tone="dark" size={100} /></div>
          <div style={{ fontSize: 13, lineHeight: 1.55, color: brand.colors.onDarkMuted }}><strong style={{ color: brand.colors.onDark, display: 'block', marginBottom: 5 }}>Reverse monogram</strong>Use the initials alone for compact applications, favicons and the app icon.</div>
        </div>
      </section>
      <section aria-labelledby="assets-heading" style={{ paddingTop: 24 }}>
        <h2 id="assets-heading" style={{ fontSize: 14, fontWeight: 600, margin: '0 0 12px' }}>Download logo assets</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', columnGap: 24 }}>
          {assetLinks.map(asset => <a key={asset.href} href={asset.href} download style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, padding: '12px 0', color: brand.colors.primary, borderBottom: rule, textDecoration: 'none', fontSize: 13 }}><span>{asset.label}</span><span style={{ color: brand.colors.muted, fontSize: 11 }}>{asset.type} ↓</span></a>)}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 22, marginTop: 24 }}>
          <span style={{ fontSize: 13, color: brand.colors.muted }}>Icon sizes</span>
          {[16, 32, 64].map(size => <div key={size} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Image src="/icon-512.png" alt={`${size} pixel app icon`} width={size} height={size} /><span style={{ fontSize: 11, color: brand.colors.muted }}>{size}px</span></div>)}
        </div>
      </section>

      <section aria-labelledby="colors-heading" style={section}>
        <h2 id="colors-heading" style={heading}>Color</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '22px 14px' }}>
          {palette.map(swatch => (
            <div key={swatch.name}>
              <div style={{ background: swatch.color, color: swatch.text, display: 'flex', alignItems: 'end', justifyContent: 'space-between', aspectRatio: '1.6 / 1', border: rule, padding: '13px 12px', gap: 6, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{swatch.name}</span><span style={{ fontSize: 12, fontVariantNumeric: 'tabular-nums' }}>{swatch.color}</span>
              </div>
              <p style={{ margin: '9px 0 0', fontSize: 12, color: brand.colors.muted, lineHeight: 1.45 }}>{swatch.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="type-heading" style={section}>
        <h2 id="type-heading" style={heading}>Typography</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', alignItems: 'stretch', gap: '26px 48px' }}>
          <div style={{ borderTop: rule, paddingTop: 18 }}>
            <p style={{ margin: '0 0 15px', fontSize: 13, color: brand.colors.muted }}>Baskervville / Display and object titles</p>
            <div style={{ fontFamily: brand.font.serif, fontSize: 'clamp(36px, 5vw, 70px)', lineHeight: 1.03, letterSpacing: '-0.04em' }}>Your watches.<br />Your watchbox.</div>
          </div>
          <div style={{ borderTop: rule, paddingTop: 18 }}>
            <p style={{ margin: '0 0 15px', fontSize: 13, color: brand.colors.muted }}>Geist / Interface, records and numbers</p>
            <p style={{ margin: '0 0 16px', fontSize: 17, lineHeight: 1.55, color: brand.colors.ink }}>Build your collection, keep its records and try the watches you’re considering.</p>
            <dl style={{ margin: 0, borderTop: rule, fontSize: 14 }}>
              {[['Reference', 'SARB017'], ['Case size', '39.5 mm'], ['Estimated value', '$1,199']].map(([label, value]) => <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: rule, gap: 16 }}><dt style={{ color: brand.colors.muted }}>{label}</dt><dd style={{ margin: 0, fontVariantNumeric: 'tabular-nums', fontWeight: 550 }}>{value}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="application-heading" style={section}>
        <h2 id="application-heading" style={heading}>Identity in use</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '26px 44px', alignItems: 'center' }}>
          <div>
            <Image src="/og-image.png" alt="Virtual Watchbox identity with Seiko Alpinist, Cartier Santos and Patek Philippe Calatrava" width={1200} height={630} style={{ width: '100%', height: 'auto', border: rule }} />
            <p style={{ fontSize: 12, color: brand.colors.muted, margin: '8px 0 0' }}>Social share image</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p style={{ margin: 0, fontSize: 17, fontFamily: brand.font.serif, lineHeight: 1.6 }}>The watches lead. Cordovan identifies the product’s decisive moments: a primary action, a selection, or the control panel beneath a display.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
              <Link href="/collection/add" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '12px 18px', borderRadius: brand.radius.btn, color: brand.colors.onDark, background: brand.colors.primary, fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>Add a watch →</Link>
              <Link href="/collection/straps/studio" style={{ color: brand.colors.primary, fontWeight: 550, fontSize: 14, textUnderlineOffset: 4 }}>Open Strap Studio</Link>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ background: brand.colors.primarySoft, color: brand.colors.primary, border: `1px solid ${brand.colors.primaryLine}`, padding: '9px 14px', fontSize: 13 }}>Selected</span>
              <span style={{ color: brand.status.owned.text, background: brand.status.owned.bg, padding: '5px 9px', borderRadius: brand.radius.btn, fontSize: 12 }}>Owned</span>
              <span style={{ color: brand.status.needsService.text, background: brand.status.needsService.bg, padding: '5px 9px', borderRadius: brand.radius.btn, fontSize: 12 }}>Needs service</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
