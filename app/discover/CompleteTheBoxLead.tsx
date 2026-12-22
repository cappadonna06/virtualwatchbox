'use client'

import Link from 'next/link'
import type { CatalogWatch } from '@/types/watch'
import { brand } from '@/lib/brand'
import { buildChrono24URL } from '@/lib/discover'
import { logDiscoverEvent } from '@/lib/discoverAnalytics'
import WatchImageOrDial from '@/components/watchbox/WatchImageOrDial'
import WatchStateControl from '@/components/collection/WatchStateControl'
import RefreshButton from './RefreshButton'

type Props = {
  watch: CatalogWatch
  gapLabel: string
  gapType: string | null
  insight: string
  personalized: boolean
  refreshSeedKey: string
}

const actionStyle = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600, minHeight: 44, padding: '12px 18px', borderRadius: brand.radius.btn, textDecoration: 'none' } as const

export default function CompleteTheBoxLead({ watch, insight, personalized, refreshSeedKey }: Props) {
  const href = `/collection/add/${watch.id}?from=discover`
  const trackDetail = () => logDiscoverEvent({ eventType: 'click', section: 'hero', seedKey: refreshSeedKey, catalogWatchId: watch.id, slotIndex: 0 })
  return (
    <section id="lead" className="discover-feature" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.05fr) minmax(0, 1fr)', background: brand.colors.primary, color: brand.colors.onDark }}>
      <div className="discover-feature-photo" style={{ position: 'relative', minHeight: 480, background: brand.colors.paper, display: 'grid', placeItems: 'center' }}>
        <Link href={href} onClick={trackDetail} aria-label={`View ${watch.brand} ${watch.model}`} style={{ position: 'absolute', inset: '6% 18%', textDecoration: 'none' }}>
          <WatchImageOrDial watch={watch} fill sizes="(max-width: 768px) 70vw, 420px" imageStyle={{ objectFit: 'contain' }} dialSize={260} />
        </Link>
        <WatchStateControl catalogWatchId={watch.id} source="discover_lead" placement="top-right" />
        <span style={{ position: 'absolute', bottom: 18, left: 22, fontSize: 13, color: brand.colors.muted }}>{watch.reference}</span>
      </div>
      <div className="discover-feature-copy" style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '44px clamp(24px, 4vw, 54px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, gap: 12 }}>
          <span style={{ color: brand.colors.onDarkMuted, fontSize: 14 }}>{personalized ? 'Suggested for your collection' : 'Catalog pick'}</span>
          <RefreshButton section="hero" seedKey={refreshSeedKey} variant="inline" tone="dark" />
        </div>
        <h2 style={{ fontFamily: brand.font.serif, fontSize: 'clamp(34px, 4.2vw, 56px)', fontWeight: 500, lineHeight: 1.08, letterSpacing: '-0.025em', margin: 0, overflowWrap: 'break-word' }}>{watch.brand} {watch.model}</h2>
        {personalized && insight && <p style={{ fontSize: 16, lineHeight: 1.6, color: brand.colors.onDarkMuted, margin: '20px 0 0' }}>{insight}</p>}
        <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '18px 24px', padding: '20px 0', borderTop: `1px solid ${brand.colors.onDarkMuted}`, margin: '26px 0 10px' }}>
          <Spec label="Reference" value={watch.reference} />
          <Spec label="Case" value={`${watch.caseSizeMm} mm`} />
          <Spec label="Type" value={watch.watchType || 'Watch'} />
          <Spec label="Estimated value" value={watch.estimatedValue > 0 ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(watch.estimatedValue) : 'Unavailable'} />
        </dl>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
          <Link href={href} onClick={trackDetail} style={{ ...actionStyle, background: brand.colors.onDark, color: brand.colors.primary }}>View watch</Link>
          <a href={buildChrono24URL(watch.brand, watch.model)} target="_blank" rel="noopener noreferrer" onClick={() => logDiscoverEvent({ eventType: 'market_click', section: 'hero', seedKey: refreshSeedKey, catalogWatchId: watch.id, slotIndex: 0 })} style={{ ...actionStyle, border: `1px solid ${brand.colors.onDarkMuted}`, color: brand.colors.onDark }}>Find on market</a>
          <Link href={`/playground?lead=${encodeURIComponent(watch.id)}`} style={{ ...actionStyle, color: brand.colors.onDark, textDecoration: 'underline', textUnderlineOffset: 4 }}>Try in Playground</Link>
        </div>
      </div>
    </section>
  )
}

function Spec({ label, value }: { label: string; value: string }) {
  return <div style={{ minWidth: 0 }}><dt style={{ color: brand.colors.onDarkMuted, fontSize: 12, marginBottom: 5 }}>{label}</dt><dd style={{ fontSize: 16, fontWeight: 600, margin: 0, overflowWrap: 'anywhere', fontVariantNumeric: 'tabular-nums' }}>{value}</dd></div>
}
