'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import type { CatalogWatch } from '@/types/watch'
import { brand } from '@/lib/brand'
import {
  getBoxInsight,
  collectionPriceAnchor,
  pickDemoCollection,
} from '@/lib/discover'
import { pickFromPool } from '@/lib/discoverRotation'
import { useAuth } from '@/lib/auth/AuthProvider'
import { useCollectionSession } from '@/app/collection/CollectionSessionProvider'
import { useCatalog } from '@/lib/catalog/CatalogProvider'
import { useWatchImages } from '@/lib/watchImages/WatchImagesProvider'
import WatchImageOrDial from '@/components/watchbox/WatchImageOrDial'
import { renderableWatches } from '@/lib/renderableWatches'

function fmt(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
}

function ownedToCatalog(owned: ReturnType<typeof useCollectionSession>['collectionWatches']): CatalogWatch[] {
  return owned.map(w => ({
    id: w.watchId,
    brand: w.brand,
    model: w.model,
    reference: w.reference,
    caseSizeMm: w.caseSizeMm,
    lugWidthMm: w.lugWidthMm,
    caseMaterial: w.caseMaterial,
    dialColor: w.dialColor,
    movement: w.movement,
    complications: w.complications,
    estimatedValue: w.estimatedValue,
    imageUrl: w.imageUrl,
    imageTransparentUrl: w.imageTransparentUrl,
    imageSourceUrl: w.imageSourceUrl,
    dialConfig: w.dialConfig,
    watchType: w.watchType,
    modelFamily: (w as any).modelFamily,
  }))
}

export default function DiscoverPreview() {
  const { user } = useAuth()
  const session = useCollectionSession()
  const { getImageUrl } = useWatchImages()
  const { allWatches: catalogWatches } = useCatalog()
  const isGuest = !user

  // The dynamic catalog loads async (~1s); fall back to the static, module-load
  // set so the band paints on first render instead of popping in late. It
  // upgrades to the dynamic pick once `catalogWatches` hydrates.
  const catalogPool = useMemo(
    () => (catalogWatches.length > 0 ? catalogWatches : renderableWatches),
    [catalogWatches],
  )

  const hasImage = useMemo(
    () => (watch: CatalogWatch) => Boolean(getImageUrl(watch.id) ?? watch.imageUrl),
    [getImageUrl],
  )

  const realCollection = useMemo(() => ownedToCatalog(session.collectionWatches), [session.collectionWatches])
  const demoCollection = useMemo(
    () => pickDemoCollection(catalogPool, { hasImage, count: 4 }),
    [catalogPool, hasImage],
  )
  const personalized = !isGuest && realCollection.length > 0
  const collection = realCollection.length > 0 ? realCollection : demoCollection

  const priceAnchor = useMemo(() => collectionPriceAnchor(collection), [collection])
  const boxInsight = useMemo(
    () => getBoxInsight(collection, catalogPool, { hasImage, priceAnchor }),
    [collection, catalogPool, hasImage, priceAnchor],
  )

  const heroSeedKey = boxInsight ? `hero::${boxInsight.missingType}` : 'hero::none'
  const leadWatch = useMemo(() => {
    if (!boxInsight) return null
    return pickFromPool(boxInsight.suggestionPool, heroSeedKey, 0) ?? boxInsight.suggestion
  }, [boxInsight, heroSeedKey])

  const fallbackWatch = useMemo(() => {
    if (leadWatch) return null
    const withImg = catalogPool
      .filter(w => hasImage(w))
      .sort((a, b) => (b.market?.heatScore ?? 0) - (a.market?.heatScore ?? 0))
    return withImg[0] ?? null
  }, [leadWatch, catalogPool, hasImage])

  const displayWatch = leadWatch ?? fallbackWatch
  if (!displayWatch) return null

  const description = personalized ? boxInsight?.copy : 'Explore recommendations, alternatives and new ways to wear your watches.'

  return (
    <section className="discover-preview" style={{ background: brand.colors.paperWarm, borderTop: `1px solid ${brand.colors.border}` }}>
      <div className="discover-preview-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', alignItems: 'center', gap: 48, padding: '48px clamp(20px, 4.4vw, 56px)' }}>
        <div style={{ minWidth: 0 }}>
          <h2 style={{ fontFamily: brand.font.serif, fontSize: brand.text.h2, lineHeight: 1.12, fontWeight: 500, margin: '0 0 18px' }}>Find your next watch</h2>
          <p style={{ fontSize: 16, maxWidth: 430, lineHeight: 1.6, color: brand.colors.muted, margin: '0 0 24px' }}>{description}</p>
          <div style={{ borderTop: `1px solid ${brand.colors.borderLight}`, borderBottom: `1px solid ${brand.colors.borderLight}`, padding: '18px 0', marginBottom: 24 }}>
            <div style={{ fontSize: 14, color: brand.colors.muted, marginBottom: 5 }}>{displayWatch.reference}</div>
            <div style={{ fontFamily: brand.font.serif, fontSize: 24, fontWeight: 500, lineHeight: 1.25 }}>{displayWatch.brand} {displayWatch.model}</div>
            {displayWatch.estimatedValue > 0 && <div style={{ fontSize: 15, marginTop: 8 }}>{fmt(displayWatch.estimatedValue)} estimated value</div>}
          </div>
          <div style={{ display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
            <Link href="/discover" style={{ background: brand.colors.primary, color: brand.colors.onDark, borderRadius: brand.radius.btn, minHeight: 44, padding: '12px 20px', display: 'inline-flex', alignItems: 'center', fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>Discover watches</Link>
            <Link href={`/collection/add/${displayWatch.id}?from=home`} style={{ color: brand.colors.primary, fontSize: 14, fontWeight: 600, textUnderlineOffset: 4 }}>View this watch</Link>
          </div>
        </div>
        <div style={{ background: brand.colors.white, position: 'relative', minHeight: 360, display: 'grid', placeItems: 'center' }}>
          <Link href={`/collection/add/${displayWatch.id}?from=home`} aria-label={`View ${displayWatch.brand} ${displayWatch.model}`} style={{ position: 'absolute', inset: '6% 15%', textDecoration: 'none' }}>
            <WatchImageOrDial watch={displayWatch} fill sizes="(max-width: 768px) 70vw, 400px" imageStyle={{ objectFit: 'contain' }} dialSize={220} />
          </Link>
        </div>
      </div>
    </section>
  )
}
