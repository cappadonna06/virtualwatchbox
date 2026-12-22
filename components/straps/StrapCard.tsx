'use client'

import { useState } from 'react'
import Link from 'next/link'
import { brand } from '@/lib/brand'
import type { StrapWatchOverride, UserStrap } from '@/types/watch'
import {
  compatibleWatches,
  effectiveCompatibility,
  fitBasis,
} from '@/lib/strapCompatibility'
import { materialLabel } from '@/lib/strapDrawer/constants'
import { findTemplate, findTemplatePhoto } from '@/lib/strapTemplates'
import { StrapPhotoFallback } from './StrapPhotoFallback'
import { Kicker, SpecBadge, StrapIcon, PrimaryBtn, strapTitle, type StrapDrawerWatch } from './atoms'

export function StrapCard({
  strap,
  watches,
  overrides,
  focusWatch,
  active,
  onClick,
}: {
  strap: UserStrap
  watches: StrapDrawerWatch[]
  overrides: StrapWatchOverride[]
  focusWatch: StrapDrawerWatch | null
  active: boolean
  onClick: () => void
}) {
  const [hover, setHover] = useState(false)
  const fitCount = compatibleWatches(strap, watches, overrides).length
  const title = strapTitle(strap)
  const photo = strap.photoUrl ?? findTemplatePhoto(strap.material, strap.subMaterial, strap.color)
  const focusState = focusWatch ? effectiveCompatibility(strap, focusWatch, overrides) : null

  return (
    <article
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: brand.colors.white,
        border: active ? `1px solid ${brand.colors.primary}` : `1px solid ${brand.colors.borderMid}`,
        borderRadius: brand.radius.sm, overflow: 'hidden', cursor: 'pointer',
        outline: active ? `1px solid ${brand.colors.primary}` : 'none',

        transition: 'border-color 0.2s ease',
        display: 'flex', flexDirection: 'column',
      }}
    >
      <div style={{ position: 'relative', aspectRatio: '4 / 5', borderBottom: `1px solid ${brand.colors.borderMid}`, overflow: 'hidden' }}>
        {photo
          ? (
            <div style={{
              width: '100%', height: '100%',
              background: brand.colors.paper,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <img src={photo} alt={title} style={{
                width: '100%', height: '100%', objectFit: 'contain', padding: '14px 6px',
                transform: hover ? 'scale(1.035)' : 'scale(1)', transition: 'transform 0.3s ease',
              }} />
            </div>
          )
          : <StrapPhotoFallback height="100%" />}
      </div>

      <div style={{ padding: '14px 16px 15px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {strap.brand && <Kicker color={brand.colors.goldDeep} style={{ marginBottom: 5 }}>{strap.brand}</Kicker>}
        <h3 style={{ fontFamily: brand.font.serif, fontSize: 19, fontWeight: 400, lineHeight: 1.12, color: brand.colors.ink, margin: '0 0 3px' }}>{title}</h3>
        <div style={{ fontFamily: brand.font.sans, fontSize: 12, color: brand.colors.muted, letterSpacing: '0.02em', marginBottom: 12 }}>
          {strap.color}{strap.subMaterial ? ` · ${strap.subMaterial}` : ''}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 13 }}>
          <SpecBadge tone="width">{strap.lugWidthMm} mm</SpecBadge>
          <SpecBadge>{materialLabel(strap.material)}</SpecBadge>
        </div>

        <div style={{ marginTop: 'auto', paddingTop: 11, borderTop: `1px solid ${brand.colors.border}`, display: 'flex', alignItems: 'center', gap: 7 }}>
          {focusWatch && focusState ? (
            <>
              <span style={{ width: 6, height: 6, borderRadius: '50%', flexShrink: 0, background: focusState === 'fits' ? brand.fit.fits.dot : focusState === 'unknown' ? brand.fit.unknown.dot : brand.colors.borderLight }} />
              <span style={{ fontFamily: brand.font.sans, fontSize: 12, fontWeight: 500, color: focusState === 'fits' ? brand.colors.inkSoft : brand.colors.muted, letterSpacing: '0.02em' }}>
                {fitBasis(strap, focusWatch, overrides)}
              </span>
            </>
          ) : (
            <>
              <span style={{ width: 6, height: 6, borderRadius: '50%', flexShrink: 0, background: fitCount > 0 ? brand.colors.primary : brand.colors.borderLight }} />
              <span style={{ fontFamily: brand.font.sans, fontSize: 12, fontWeight: fitCount > 0 ? 500 : 400, color: fitCount > 0 ? brand.colors.inkSoft : brand.colors.muted, letterSpacing: '0.02em' }}>
                {fitCount > 0 ? `Fits ${fitCount} of your watches` : 'No matching watches yet'}
              </span>
            </>
          )}
        </div>
      </div>
    </article>
  )
}

export function StrapGrid({
  straps,
  watches,
  overrides,
  focusWatch,
  activeId,
  onSelect,
}: {
  straps: UserStrap[]
  watches: StrapDrawerWatch[]
  overrides: StrapWatchOverride[]
  focusWatch: StrapDrawerWatch | null
  activeId: string | null
  onSelect: (strap: UserStrap) => void
}) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 18 }}>
      {straps.map(s => (
        <StrapCard key={s.id} strap={s} watches={watches} overrides={overrides} focusWatch={focusWatch} active={activeId === s.id} onClick={() => onSelect(s)} />
      ))}
    </div>
  )
}

const drawerExamples = ['leather-suede-sand', 'fabric-sailcloth-charcoal', 'rubber-tropical-oxblood']
  .flatMap(id => {
    const template = findTemplate(id)
    return template?.imageUrl ? [template] : []
  })

export function EmptyDrawer({ onAdd }: { onAdd: () => void }) {
  return (
    <section style={{
      display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
      alignItems: 'center', gap: 'clamp(24px, 5vw, 72px)', padding: 'clamp(24px, 4vw, 48px) 0',
      borderTop: `1px solid ${brand.colors.border}`,
    }}>
      <div style={{ maxWidth: 440 }}>
        <h2 style={{ fontFamily: brand.font.serif, fontSize: brand.text.h2, fontWeight: 400, color: brand.colors.ink, margin: '0 0 12px', lineHeight: 1.1 }}>A different look for your watches.</h2>
        <p style={{ fontFamily: brand.font.sans, fontSize: 15, lineHeight: 1.65, color: brand.colors.muted, margin: '0 0 24px' }}>
          Add the straps you own and see which watches they fit.
        </p>
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <PrimaryBtn onClick={onAdd}>
            <StrapIcon name="plus" size={14} /> Add your first strap
          </PrimaryBtn>
          <Link href="/collection/straps/studio" style={{ color: brand.colors.primary, fontSize: 13, fontWeight: 500, textUnderlineOffset: 4 }}>Try Strap Studio →</Link>
        </div>
      </div>
      <figure style={{ margin: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12, alignItems: 'center', background: brand.colors.paper, padding: 'clamp(12px, 3vw, 32px)' }}>
          {drawerExamples.map(template => (
            <img key={template.id} src={template.imageUrl} alt={`${template.color} ${template.subMaterial}`} width={180} height={230} style={{ width: '100%', height: 'auto', aspectRatio: '3 / 4', objectFit: 'contain', mixBlendMode: 'multiply' }} />
          ))}
        </div>
        <figcaption style={{ color: brand.colors.muted, fontSize: 12, padding: '12px 0' }}>Explore suede, sailcloth and rubber in Strap Studio.</figcaption>
      </figure>
    </section>
  )
}
