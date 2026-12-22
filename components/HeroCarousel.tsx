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
  useEffect(() => setDateSeed(todayUTC()), [])
  const selection = useMemo(
    () => dateSeed ? pickSeeded(CAROUSEL_POOL, dateSeed, CAROUSEL_COUNT) : INITIAL_CAROUSEL,
    [dateSeed],
  )
  if (!selection.length) return null

  return (
    <section className="home-watch-edit" style={{ borderTop: `1px solid ${brand.colors.border}`, padding: '46px clamp(20px, 4.4vw, 56px)' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
        <h2 style={{ fontFamily: brand.font.serif, fontSize: brand.text.h2, fontWeight: 500, margin: 0 }}>Worth a closer look</h2>
        <Link href="/collection/add?dest=explore" style={{ fontSize: 14, color: brand.colors.primary, fontWeight: 600, textUnderlineOffset: 4 }}>
          Browse the catalog
        </Link>
      </div>
      <div className="home-watch-edit-grid">
        {selection.map(watch => (
          <article key={watch.id} style={{ minWidth: 0 }}>
            <div style={{ position: 'relative', background: brand.colors.paper, aspectRatio: '4 / 5', marginBottom: 12 }}>
              <Link href={`/collection/add/${watch.id}?from=home`} aria-label={`View ${watch.brand} ${watch.model}`} className="home-watch-edit-image"
                style={{ position: 'absolute', inset: '8% 13%', display: 'grid', placeItems: 'center' }}>
                {watch.img ? <Image src={watch.img} alt={`${watch.brand} ${watch.model}`} fill sizes="(max-width: 767px) 42vw, 20vw" style={{ objectFit: 'contain' }} /> : <DialSVG {...watch.dialConfig} size={120} />}
              </Link>
              <WatchStateControl catalogWatchId={watch.id} source="hero" />
            </div>
            <Link href={`/collection/add/${watch.id}?from=home`} style={{ color: brand.colors.ink, textDecoration: 'none', fontSize: 15, fontWeight: 600, display: 'block' }}>
              {watch.brand}<span style={{ display: 'block', fontWeight: 400 }}>{watch.model}</span>
            </Link>
            <p style={{ color: brand.colors.muted, fontSize: 12, margin: '5px 0 0', overflowWrap: 'anywhere' }}>{watch.ref}</p>
            {watch.value > 0 && <p style={{ color: brand.colors.ink, fontSize: 14, margin: '5px 0 0', fontVariantNumeric: 'tabular-nums' }}>
              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(watch.value)} est.
            </p>}
          </article>
        ))}
      </div>
    </section>
  )
}
