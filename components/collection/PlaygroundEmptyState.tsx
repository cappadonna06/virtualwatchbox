'use client'

import { brand } from '@/lib/brand'
import { useIsMobile } from './useResponsiveState'

type PlaygroundEmptyStateProps = {
  collectionWatchCount: number
  onBuild: () => void
  onImport: () => void
}

export default function PlaygroundEmptyState({ collectionWatchCount, onBuild, onImport }: PlaygroundEmptyStateProps) {
  const isMobile = useIsMobile()
  return (
    <div style={{ padding: isMobile ? '12px 0' : '28px 0', alignSelf: 'center', maxWidth: 350 }}>
      <h3 style={{ fontFamily: brand.font.serif, fontSize: 'clamp(28px, 3vw, 38px)', fontWeight: 500, lineHeight: 1.1, margin: 0 }}>Build a dream box</h3>
      <p style={{ margin: '16px 0 24px', color: brand.colors.muted, fontSize: brand.text.body, lineHeight: 1.6 }}>Mix watches from the catalog with pieces you already own. Use a dream box to compare lineups, plan a purchase or share your picks with someone.</p>
      <button type="button" onClick={onBuild} style={{ background: brand.colors.primary, color: brand.colors.onDark, border: 0, borderRadius: brand.radius.btn, cursor: 'pointer', minHeight: 44, padding: '12px 20px', fontSize: 14, fontWeight: 600 }}>Add a watch</button>
      <div style={{ marginTop: 20, paddingTop: 16, borderTop: `1px solid ${brand.colors.border}` }}>
        <button type="button" onClick={onImport} style={{ color: brand.colors.primary, fontSize: 14, fontWeight: 600, cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 4, border: 0, background: 'transparent', padding: 0 }}>
          {collectionWatchCount > 0 ? `Import your collection (${collectionWatchCount})` : 'Import your collection'}
        </button>
      </div>
    </div>
  )
}
