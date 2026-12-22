'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCollectionSession } from '@/app/collection/CollectionSessionProvider'
import { brand } from '@/lib/brand'
import { SAMPLE_BOX_WATCHES as showcaseWatches } from '@/lib/sampleBox'
import { FRAMES } from '@/lib/frameConfig'
import WatchBox from '@/components/collection/WatchBox'
import CollectionSection from '@/components/collection/CollectionSection'

const finishes = FRAMES.filter(frame => ['dark-walnut', 'pale-ash', 'carbon'].includes(frame.id))

export default function HomeShowcase() {
  const { collectionWatches } = useCollectionSession()
  const [finish, setFinish] = useState('dark-walnut')
  const [active, setActive] = useState<number | null>(null)
  const picked = active === null ? undefined : showcaseWatches[active]

  if (collectionWatches.length > 0) return <CollectionSection />

  return (
    <section aria-labelledby="home-title" className="home-showcase" style={{ background: brand.colors.primary, color: brand.colors.onDark }}>
      <div className="home-showcase-copy" style={{ minWidth: 0, alignSelf: 'center' }}>
        <h1 id="home-title" style={{
          fontFamily: brand.font.serif, fontWeight: 500, fontSize: 'clamp(48px, 4.85vw, 68px)',
          lineHeight: 1.06, letterSpacing: '-0.035em', margin: 0, textWrap: 'balance',
        }}>Your watches.<br />Your watchbox.</h1>
        <p style={{ fontSize: 18, lineHeight: 1.55, maxWidth: '34ch', color: brand.colors.onDarkMuted, margin: '24px 0 30px' }}>
          Build your collection, keep its records and try the watches you’re considering.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <Link href="/collection/add" className="showcase-primary" style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between', gap: 24,
            minHeight: 48, padding: '12px 18px', borderRadius: brand.radius.btn,
            background: brand.colors.onDark, color: brand.colors.primary, fontSize: 15,
            fontWeight: 600, textDecoration: 'none',
          }}>
            Build my watchbox <Arrow />
          </Link>
          <Link href="/collection/add?dest=explore" className="showcase-secondary" style={{
            color: brand.colors.onDark, minHeight: 48, display: 'inline-flex', alignItems: 'center',
            fontSize: 15, fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: 5,
          }}>Explore watches</Link>
        </div>
        <p style={{ fontSize: 13, color: brand.colors.onDarkMuted, margin: '18px 0 0' }}>Free to start. No account required.</p>
      </div>
      <div className="home-showcase-object" style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <span style={{ fontSize: 13, fontWeight: 500, color: brand.colors.onDarkMuted }}>Sample collection</span>
          <div role="group" aria-label="Preview watchbox finishes" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {finishes.map(frame => (
              <button key={frame.id} type="button" aria-label={`Preview ${frame.label} frame`} aria-pressed={finish === frame.id}
                title={frame.label} onClick={() => setFinish(frame.id)} style={{
                  display: 'grid', placeItems: 'center', width: 34, height: 34, padding: 3, cursor: 'pointer',
                  border: `1px solid ${finish === frame.id ? brand.colors.signalOnDark : 'transparent'}`, borderRadius: '50%', background: 'transparent',
                }}>
                <span aria-hidden="true" style={{ width: '100%', height: '100%', borderRadius: '50%', background: frame.swatchColor }} />
              </button>
            ))}
          </div>
        </div>
        <div className="home-showcase-box">
          <WatchBox watches={showcaseWatches} activeSlot={active} onSlotClick={index => setActive(previous => previous === index ? null : index)}
            frame={finish} lining={finish === 'carbon' ? 'navy' : 'cream'} slotCount={6} readonly mode="playground" />
        </div>
        <div aria-live="polite" style={{ minHeight: 42, marginTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          {picked ? <>
            <span style={{ fontSize: 14, fontWeight: 600 }}>{picked.brand} {picked.model} <span style={{ fontWeight: 400, color: brand.colors.onDarkMuted }}> / {picked.reference}</span></span>
            <Link href={`/collection/add/${picked.id}?from=home`} style={{ color: brand.colors.onDark, fontSize: 13, textDecoration: 'underline', textUnderlineOffset: 4 }}>View watch</Link>
          </> : <span style={{ color: brand.colors.onDarkMuted, fontSize: 13 }}>Try a finish or select a watch to explore.</span>}
        </div>
      </div>
    </section>
  )
}

function Arrow() {
  return <svg width="19" height="19" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5" stroke={brand.colors.signal} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg>
}
