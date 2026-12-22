'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { brand } from '@/lib/brand'
import { useCollectionSession } from '@/app/collection/CollectionSessionProvider'
import { useAuth } from '@/lib/auth/AuthProvider'
import { SAMPLE_BOX_FRAME } from '@/lib/frameConfig'
import { SAMPLE_BOX_GHOSTS } from '@/lib/sampleBox'
import { useIsMobile } from './useResponsiveState'
import WatchBox from './WatchBox'

export default function CollectionEmptyState() {
  const router = useRouter()
  const isMobile = useIsMobile()
  const { watchboxConfig } = useCollectionSession()
  const { user } = useAuth()
  const handleAdd = () => router.push('/collection/add')

  return (
    <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'minmax(0, 1fr)' : 'minmax(0, 1.35fr) minmax(0, 1fr)', gap: isMobile ? 28 : 64, alignItems: 'center' }}>
      <div style={{ minWidth: 0 }}>
        <WatchBox watches={[]} activeSlot={null} onEmptySlotClick={handleAdd}
          frame={user ? watchboxConfig.frame : SAMPLE_BOX_FRAME} lining={watchboxConfig.lining}
          slotCount={watchboxConfig.slotCount} mode="collection" ghostWatches={SAMPLE_BOX_GHOSTS} lightSample={!user} />
        <p style={{ color: brand.colors.muted, fontSize: 12, margin: '12px 0 0', textAlign: 'center' }}>Your empty watchbox with sample watches</p>
      </div>
      <div style={{ padding: isMobile ? '0 0 12px' : '16px 0', maxWidth: 390 }}>
        <h2 style={{ fontFamily: brand.font.serif, fontSize: 'clamp(30px, 3.4vw, 44px)', fontWeight: 500, lineHeight: 1.1, margin: 0 }}>Add your first watch</h2>
        <p style={{ color: brand.colors.muted, fontSize: brand.text.body, lineHeight: 1.6, margin: '16px 0 24px' }}>Find a watch by brand, model or reference and add it to your box. Keep photos and purchase details with each watch, and log maintenance in the Service Room.</p>
        <button type="button" onClick={handleAdd} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10, minHeight: 44, border: 'none', background: brand.colors.primary, color: brand.colors.onDark, padding: '12px 22px', fontWeight: 600, fontSize: 14, borderRadius: brand.radius.btn, cursor: 'pointer' }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
          Search watches
        </button>
        <div style={{ marginTop: 22, borderTop: `1px solid ${brand.colors.border}`, paddingTop: 16 }}>
          <Link href="/playground" style={{ color: brand.colors.primary, fontSize: 14, fontWeight: 600, textUnderlineOffset: 4 }}>Build a dream watch box in Playground</Link>
          {!user && <p style={{ color: brand.colors.muted, fontSize: 13, lineHeight: 1.55, margin: '12px 0 0' }}>Sign in when you’re ready to sync your collection across devices.</p>}
        </div>
      </div>
    </div>
  )
}
