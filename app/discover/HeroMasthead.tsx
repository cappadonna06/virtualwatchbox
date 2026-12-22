'use client'

import { brand } from '@/lib/brand'

type Props = { personalized: boolean; bylineRight: string; bylineLeft: string; insightRead: string }

export default function HeroMasthead({ personalized, bylineRight, bylineLeft, insightRead }: Props) {
  return (
    <header className="discover-heading" style={{ padding: '36px clamp(20px, 4.4vw, 56px) 24px', display: 'flex', alignItems: 'end', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
      <div>
        <h1 style={{ fontFamily: brand.font.serif, fontSize: brand.text.pageTitle, fontWeight: 500, lineHeight: 1.1, margin: 0 }}>Discover</h1>
        <p style={{ fontSize: 15, color: brand.colors.muted, lineHeight: 1.55, margin: '10px 0 0', maxWidth: 620 }}>
          {personalized ? (insightRead || 'Suggestions based on your collection.') : 'Find watches worth considering, try new straps and catch up on watch news.'}
        </p>
      </div>
      <div style={{ fontSize: 13, color: brand.colors.muted, textAlign: 'right', lineHeight: 1.5 }}>
        {personalized && <span style={{ display: 'block', fontWeight: 600, color: brand.colors.primary }}>{bylineLeft}</span>}
        {bylineRight}
      </div>
    </header>
  )
}
