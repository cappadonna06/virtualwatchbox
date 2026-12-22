'use client'

import Link from 'next/link'
import { brand } from '@/lib/brand'
import { GhostHorizon } from './GhostHorizon'

export function Screen1Empty({ now, isMobile }: { now: Date; isMobile: boolean }) {
  return (
    <div style={{ padding: isMobile ? '0 0 40px' : '24px 0 48px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'minmax(0, 1fr)' : 'minmax(0, 0.85fr) minmax(0, 1.35fr)', gap: isMobile ? 28 : 52, alignItems: 'center' }}>
        <div>
          <h2 style={{ fontFamily: brand.font.serif, fontSize: 'clamp(30px, 3.3vw, 42px)', fontWeight: 500, lineHeight: 1.15, margin: 0 }}>When is your next service?</h2>
          <p style={{ color: brand.colors.muted, fontSize: brand.text.body, lineHeight: 1.6, margin: '16px 0 24px', maxWidth: 410 }}>Add a watch to record its service dates, receipts and maintenance costs. We’ll estimate when it may be due next.</p>
          <Link href="/collection/add" style={{ display: 'inline-flex', alignItems: 'center', background: brand.colors.primary, color: brand.colors.onDark, borderRadius: brand.radius.btn, padding: '12px 20px', minHeight: 44, fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>Add your first watch</Link>
        </div>
        <div style={{ background: brand.colors.paperWarm, padding: isMobile ? 12 : 24, minWidth: 0 }}>
          <GhostHorizon now={now} isMobile={isMobile} />
        </div>
      </div>
    </div>
  )
}
