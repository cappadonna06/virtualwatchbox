'use client'

import Link from 'next/link'
import { brand, masthead } from '@/lib/brand'

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

interface Props {
  watchCount: number
  totalEstValue: number
  strapCount: number
  pendingChangesCount: number
  onAddWatch: () => void
  onJumpStats: () => void
}

export default function CollectionHeader({ watchCount, totalEstValue, strapCount, pendingChangesCount, onAddWatch, onJumpStats }: Props) {
  return (
    <header style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '18px 30px', flexWrap: 'wrap',
      borderBottom: `1px solid ${brand.colors.border}`, paddingBottom: 22, marginBottom: 5,
    }}>
      <h1 style={{ ...masthead.title, fontWeight: 400, letterSpacing: '-0.035em' }}>My Collection</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px 24px', flexWrap: 'wrap' }}>
        {watchCount > 0 && <>
          <Summary label="Watches" value={watchCount.toString()} />
          <Summary label="Estimated value" value={currency.format(totalEstValue)} />
          <Link href="/collection/straps" style={{ color: brand.colors.ink, fontSize: 13, textUnderlineOffset: 4 }}>
            {strapCount} {strapCount === 1 ? 'strap' : 'straps'} →
          </Link>
          <a href="#collection-stats" onClick={event => { event.preventDefault(); onJumpStats() }}
            style={{ fontSize: 13, color: brand.colors.muted, textUnderlineOffset: 4 }}>Stats ↓</a>
        </>}
        {pendingChangesCount > 0 && <span style={{ fontSize: 12, color: brand.colors.goldDeep }}>{pendingChangesCount} unsaved</span>}
        <button type="button" onClick={onAddWatch} style={{
          display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 44, padding: '10px 17px',
          border: 'none', borderRadius: brand.radius.btn, background: brand.colors.primary, color: brand.colors.onDark,
          fontSize: 14, fontWeight: 600, cursor: 'pointer',
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M7 2.5v9M2.5 7h9" /></svg>
          Add watch
        </button>
      </div>
    </header>
  )
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <span style={{ color: brand.colors.muted, fontSize: 11 }}>{label}</span>
      <span style={{ color: brand.colors.ink, fontSize: 20, fontWeight: 550, fontVariantNumeric: 'tabular-nums', lineHeight: 1.15 }}>{value}</span>
    </div>
  )
}
