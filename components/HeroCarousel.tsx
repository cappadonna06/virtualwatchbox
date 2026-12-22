'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import WatchStateControl from '@/components/collection/WatchStateControl'
import DialSVG from '@/components/watchbox/DialSVG'
import { brand } from '@/lib/brand'
import { renderableWatches } from '@/lib/renderableWatches'
import { withVersion } from '@/lib/watchImages/cacheBust'
import { heatScore } from '@/lib/heatScore'
import { pickSeeded, todayUTC } from '@/lib/dailyShuffle'

export interface CarouselWatch {
  id: string
  img: string
  brand: string
  model: string
  ref: string
  dial: string
  value: number
  dialConfig: {
    dialColor: string
    markerColor: string
    handColor: string
  }
}

/**
 * Pool size matters: too small and the daily shuffle barely changes anything;
 * too large and we drift past the prestige tier. 15 keeps the carousel inside
 * the heat-score top of the photo-having catalog while still giving 5-of-15
 * picks meaningful day-over-day variety.
 */
const CAROUSEL_POOL_SIZE = 15
const CAROUSEL_COUNT = 5

// Heat score alone skews the pool to a handful of prestige brands (Rolex,
// Patek, Lange) at the top of the catalog — every daily 5-of-15 pick ends
// up being five $20k+ watches. Diversity constraints below run before the
// daily shuffle so all 5 picks come from a pre-balanced pool.
const MAX_PER_BRAND = 2
const MAX_PER_TYPE = 4
const RELAXED_MAX_PER_BRAND = 3
// Price-band targets (sum to 13, leaving 2 wildcard slots for pass 2).
const PRICE_BAND_TARGETS = { low: 3, mid: 6, high: 4 } as const
const PRICE_BAND_LOW_MAX = 5_000
const PRICE_BAND_MID_MAX = 25_000

type PriceBand = keyof typeof PRICE_BAND_TARGETS

function priceBandOf(value: number): PriceBand {
  if (value < PRICE_BAND_LOW_MAX) return 'low'
  if (value < PRICE_BAND_MID_MAX) return 'mid'
  return 'high'
}

function toCarouselWatch(watch: typeof renderableWatches[number]): CarouselWatch {
  return {
    id: watch.id,
    img: withVersion(watch.imageUrl) ?? '',
    brand: watch.brand,
    model: watch.model,
    ref: watch.reference,
    dial: watch.dialColor,
    value: watch.estimatedValue,
    dialConfig: watch.dialConfig,
  }
}

/**
 * Build a 15-watch hero pool from the heat-ranked photo-having catalog,
 * enforcing diversity across price band, brand, and type so the daily
 * shuffle can't degenerate into five identical-feeling picks.
 *
 * Three passes:
 *  1. Walk heat-ranked watches; admit if the watch's price band isn't yet
 *     full AND brand/type caps aren't yet hit. Stops at 13 (sum of targets).
 *  2. Top up to 15 from the remaining heat-ranked leftovers respecting only
 *     the brand cap — these are the "wildcard" slots that let the highest-
 *     heat surplus brands appear without crowding everything out.
 *  3. Safety net: if constraints couldn't be satisfied (tiny catalog), relax
 *     the brand cap to 3 and refill. Guarantees pool size 15.
 */
const CAROUSEL_POOL: CarouselWatch[] = (() => {
  const ranked = [...renderableWatches]
    .sort((a, b) => heatScore(b) - heatScore(a) || a.id.localeCompare(b.id))

  const pool: typeof renderableWatches = []
  const inPool = new Set<string>()
  const brandCount = new Map<string, number>()
  const typeCount = new Map<string, number>()
  const bandCount: Record<PriceBand, number> = { low: 0, mid: 0, high: 0 }

  const targetCount = PRICE_BAND_TARGETS.low + PRICE_BAND_TARGETS.mid + PRICE_BAND_TARGETS.high

  // Pass 1: diversity-enforced fill to 13.
  for (const w of ranked) {
    if (pool.length >= targetCount) break
    if (inPool.has(w.id)) continue
    const band = priceBandOf(w.estimatedValue)
    if (bandCount[band] >= PRICE_BAND_TARGETS[band]) continue
    if ((brandCount.get(w.brand) ?? 0) >= MAX_PER_BRAND) continue
    if ((typeCount.get(w.watchType) ?? 0) >= MAX_PER_TYPE) continue
    pool.push(w)
    inPool.add(w.id)
    bandCount[band] += 1
    brandCount.set(w.brand, (brandCount.get(w.brand) ?? 0) + 1)
    typeCount.set(w.watchType, (typeCount.get(w.watchType) ?? 0) + 1)
  }

  // Pass 2: top up to CAROUSEL_POOL_SIZE from heat-ranked leftovers (brand cap only).
  for (const w of ranked) {
    if (pool.length >= CAROUSEL_POOL_SIZE) break
    if (inPool.has(w.id)) continue
    if ((brandCount.get(w.brand) ?? 0) >= MAX_PER_BRAND) continue
    pool.push(w)
    inPool.add(w.id)
    brandCount.set(w.brand, (brandCount.get(w.brand) ?? 0) + 1)
  }

  // Pass 3: safety net — relax brand cap so the pool is never short.
  for (const w of ranked) {
    if (pool.length >= CAROUSEL_POOL_SIZE) break
    if (inPool.has(w.id)) continue
    if ((brandCount.get(w.brand) ?? 0) >= RELAXED_MAX_PER_BRAND) continue
    pool.push(w)
    inPool.add(w.id)
    brandCount.set(w.brand, (brandCount.get(w.brand) ?? 0) + 1)
  }

  return pool.map(toCarouselWatch)
})()

/**
 * SSR-safe initial selection: the deterministic top of the pool. The client
 * swaps to the date-seeded daily shuffle on mount — same item count, no
 * layout shift, just a different ordering. Avoids a hydration mismatch from
 * computing today's date at render time.
 */
const INITIAL_CAROUSEL: CarouselWatch[] = CAROUSEL_POOL.slice(0, CAROUSEL_COUNT)

export default function HeroCarousel() {
  const [dateSeed, setDateSeed] = useState<string | null>(null)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [closeUp, setCloseUp] = useState(true)
  useEffect(() => setDateSeed(todayUTC()), [])
  const selection = useMemo(
    () => dateSeed ? pickSeeded(CAROUSEL_POOL, dateSeed, CAROUSEL_COUNT) : INITIAL_CAROUSEL,
    [dateSeed],
  )
  const watch = selection.find(item => item.id === activeId) ?? selection[0]
  if (!watch) return null
  const detailUrl = `/collection/add/${watch.id}?from=home`

  return (
    <section aria-labelledby="home-watch-edit-title" className="home-watch-edit" style={{ borderTop: `1px solid ${brand.colors.border}`, padding: '48px clamp(20px, 4.4vw, 56px)' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
        <h2 id="home-watch-edit-title" style={{ fontFamily: brand.font.serif, fontSize: brand.text.h2, fontWeight: 400, letterSpacing: '-0.035em', margin: 0, color: brand.colors.primary }}>The daily watch edit</h2>
        <Link href="/collection/add?dest=explore" style={{ fontSize: 14, color: brand.colors.primary, fontWeight: 500, textUnderlineOffset: 4 }}>Browse the catalog →</Link>
      </div>
      <div className="home-editorial-grid">
        <div className="home-editorial-stage" style={{ background: brand.colors.paper, position: 'relative', overflow: 'hidden' }}>
          <Link href={detailUrl} aria-label={`View ${watch.brand} ${watch.model}`} style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
            {watch.img ? (
              <div className="home-editorial-photograph" style={{ position: 'absolute', inset: '5% 12%', transform: closeUp ? 'scale(2.25)' : 'scale(1)' }}>
                <Image key={watch.id} src={watch.img} alt={`${watch.brand} ${watch.model}`} fill sizes="(max-width: 767px) 100vw, 1000px" quality={90} style={{ objectFit: 'contain' }} />
              </div>
            ) : <DialSVG {...watch.dialConfig} size={240} />}
          </Link>
          <div role="group" aria-label="Watch photograph view" style={{ position: 'absolute', bottom: 14, right: 14, display: 'flex', padding: 3, background: brand.colors.white, border: `1px solid ${brand.colors.border}` }}>
            {[true, false].map(detail => (
              <button key={String(detail)} type="button" aria-pressed={closeUp === detail} onClick={() => setCloseUp(detail)} style={{
                border: 'none', padding: '9px 13px', minHeight: 36, cursor: 'pointer', fontSize: 12,
                background: closeUp === detail ? brand.colors.primary : 'transparent', color: closeUp === detail ? brand.colors.onDark : brand.colors.muted,
              }}>{detail ? 'Close-up' : 'Full watch'}</button>
            ))}
          </div>
        </div>
        <div className="home-editorial-information" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minWidth: 0 }}>
          <div aria-live="polite" style={{ paddingTop: 5 }}>
            <p style={{ margin: '0 0 8px', fontSize: 14, fontWeight: 550, color: brand.colors.muted }}>{watch.brand}</p>
            <h3 style={{ fontFamily: brand.font.serif, fontSize: 'clamp(32px, 4vw, 46px)', lineHeight: 1.04, fontWeight: 400, letterSpacing: '-0.035em', margin: '0 0 18px' }}>{watch.model}</h3>
            <dl style={{ margin: 0, borderBlock: `1px solid ${brand.colors.border}`, padding: '13px 0', display: 'grid', gap: 12, fontSize: 13 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 20 }}><dt style={{ color: brand.colors.muted }}>Reference</dt><dd style={{ margin: 0, textAlign: 'right', overflowWrap: 'anywhere' }}>{watch.ref}</dd></div>
              {watch.dial && <div style={{ display: 'flex', justifyContent: 'space-between', gap: 20 }}><dt style={{ color: brand.colors.muted }}>Dial</dt><dd style={{ margin: 0, textAlign: 'right' }}>{watch.dial}</dd></div>}
              {watch.value > 0 && <div style={{ display: 'flex', justifyContent: 'space-between', gap: 20 }}><dt style={{ color: brand.colors.muted }}>Estimated value</dt><dd style={{ margin: 0, fontWeight: 550, fontVariantNumeric: 'tabular-nums' }}>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(watch.value)}</dd></div>}
            </dl>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 18 }}>
              <Link href={detailUrl} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 44, padding: '10px 18px', background: brand.colors.primary, color: brand.colors.onDark, borderRadius: brand.radius.btn, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>View watch →</Link>
              <WatchStateControl catalogWatchId={watch.id} source="hero" layout="inline" />
            </div>
          </div>
          <div style={{ marginTop: 28 }}>
            <span style={{ display: 'block', fontSize: 12, color: brand.colors.muted, marginBottom: 10 }}>Today’s selection</span>
            <div role="group" aria-label="Select a featured watch" style={{ display: 'grid', gridTemplateColumns: 'repeat(5,minmax(0,1fr))', gap: 7 }}>
              {selection.map(item => (
                <button key={item.id} type="button" title={`${item.brand} ${item.model}`} aria-label={`Preview ${item.brand} ${item.model}`} aria-pressed={watch.id === item.id} onClick={() => setActiveId(item.id)}
                  style={{ position: 'relative', padding: 0, aspectRatio: '4 / 5', border: `1px solid ${watch.id === item.id ? brand.colors.primary : brand.colors.border}`, background: brand.colors.paper, cursor: 'pointer' }}>
                  {item.img ? <Image src={item.img} alt="" fill sizes="90px" style={{ objectFit: 'contain', padding: '6px' }} /> : <DialSVG {...item.dialConfig} size={36} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
