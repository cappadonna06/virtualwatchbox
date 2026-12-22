'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCollectionSession } from '@/app/collection/CollectionSessionProvider'
import { useIsMobile } from './useResponsiveState'
import CollectionWatchboxSurface from './CollectionWatchboxSurface'
import SyncRibbon from './SyncRibbon'
import { brand } from '@/lib/brand'

export default function CollectionSection() {
  const router = useRouter()
  const isMobile = useIsMobile()
  const { collectionWatches, swapCollectionSlots } = useCollectionSession()

  function handleReorder(fromSlot: number, toSlot: number) {
    swapCollectionSlots(fromSlot, toSlot)
  }

  return (
    <section
      className="collection-section"
      style={{ padding: isMobile ? '40px 20px 44px' : '56px 56px 44px', borderTop: `1px solid ${brand.colors.border}` }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 16, marginBottom: 28, flexWrap: 'wrap' }}>
        <h1 style={{ fontFamily: brand.font.serif, fontSize: brand.text.pageTitle, fontWeight: 500, margin: 0 }}>My Collection</h1>
        <Link href="/collection" style={{ color: brand.colors.primary, fontSize: 14, fontWeight: 600, textUnderlineOffset: 4 }}>Manage collection</Link>
      </div>
      <SyncRibbon />
      <CollectionWatchboxSurface watches={collectionWatches} onEmptySlotClick={slot => router.push(`/collection/add?slot=${slot}`)} onReorder={handleReorder} />
    </section>
  )
}
