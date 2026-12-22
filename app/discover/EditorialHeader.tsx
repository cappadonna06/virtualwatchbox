'use client'

import type { ReactNode } from 'react'
import { brand } from '@/lib/brand'

type Props = { kicker: string; title: string; italic?: boolean; sub?: string; action?: ReactNode }

export default function EditorialHeader({ title, sub, action }: Props) {
  return (
    <header className="discover-section-head" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', gap: 20, alignItems: 'end', marginBottom: 24, paddingBottom: 16, borderBottom: `1px solid ${brand.colors.border}` }}>
      <div>
        <h2 style={{ fontFamily: brand.font.serif, fontWeight: 500, fontSize: 'clamp(28px, 3vw, 38px)', lineHeight: 1.13, margin: 0, color: brand.colors.ink }}>{title}</h2>
        {sub && <p style={{ fontSize: 14, color: brand.colors.muted, lineHeight: 1.5, margin: '8px 0 0', maxWidth: 650 }}>{sub}</p>}
      </div>
      {action && <div>{action}</div>}
    </header>
  )
}
