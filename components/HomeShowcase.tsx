'use client'

import { useState, type MouseEvent } from 'react'
import Link from 'next/link'
import { useCollectionSession } from '@/app/collection/CollectionSessionProvider'
import { brand } from '@/lib/brand'
import { useAuth } from '@/lib/auth/AuthProvider'
import { trackHomeEntry, type HomeEntry } from '@/lib/launchAnalytics'
import { SAMPLE_BOX_WATCHES as showcaseWatches } from '@/lib/sampleBox'
import { FRAMES } from '@/lib/frameConfig'
import WatchBox from '@/components/collection/WatchBox'
import CollectionSection from '@/components/collection/CollectionSection'

const finishes = ['pale-ash', 'dark-walnut', 'carbon'].flatMap(id => FRAMES.filter(frame => frame.id === id))
const destinations = [
  { title: 'My Collection', description: 'Keep what you own', href: '/collection', entry: 'collection' },
  { title: 'Playground', description: 'Build a dream box', href: '/playground', entry: 'playground' },
  { title: 'Strap Studio', description: 'Try new combinations', href: '/collection/straps/studio', entry: 'strap_studio' },
  { title: 'Service Room', description: 'Care for your watches', href: '/service-room', entry: 'service_room' },
] satisfies { title: string; description: string; href: string; entry: HomeEntry }[]

export default function HomeShowcase() {
  const { collectionWatches, setWatchboxFinish, dataLoading, migrationPending } = useCollectionSession()
  const { loading: authLoading } = useAuth()
  const [selectedFinish, setSelectedFinish] = useState<string | null>(null)
  const finish = selectedFinish ?? 'pale-ash'
  const lining = finish === 'carbon' ? 'navy' : 'cream'
  const [active, setActive] = useState<number | null>(null)
  const picked = active === null ? undefined : showcaseWatches[active]

  function buildWatchbox(event: MouseEvent<HTMLAnchorElement>) {
    trackHomeEntry('build_collection')
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    if (selectedFinish && !authLoading && !dataLoading && !migrationPending && collectionWatches.length === 0) {
      setWatchboxFinish({ frame: finish, lining })
    }
  }

  return (
    <>
      {collectionWatches.length > 0 ? <CollectionSection /> : (
        <section aria-labelledby="home-title" className="home-showcase">
          <div className="home-showcase-copy" style={{ minWidth: 0, alignSelf: 'center' }}>
            <h1 id="home-title" style={{
              fontFamily: brand.font.serif, fontWeight: 400, fontSize: 'clamp(48px, 5.4vw, 74px)',
              lineHeight: 1.02, letterSpacing: '-0.042em', margin: 0,
            }}>Your watches.<br />Your watchbox.</h1>
            <p style={{ fontSize: 17, lineHeight: 1.62, maxWidth: '35ch', color: brand.colors.muted, margin: '24px 0 30px' }}>
              Build your collection, keep its records and try the watches you’re considering.
            </p>
            <div className="home-showcase-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: '9px 20px', alignItems: 'center' }}>
              <Link href="/collection/add" onClick={buildWatchbox} className="showcase-primary" style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between', gap: 24,
                minHeight: 48, padding: '12px 18px', borderRadius: brand.radius.btn,
                color: brand.colors.onDark, fontSize: 14, fontWeight: 600, textDecoration: 'none',
              }}>
                Build my watchbox <Arrow />
              </Link>
              <Link href="/collection/add?dest=explore" onClick={() => trackHomeEntry('explore_catalog')} className="showcase-secondary" style={{
                color: brand.colors.ink, minHeight: 48, display: 'inline-flex', alignItems: 'center',
                fontSize: 14, fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: 5,
              }}>Explore watches</Link>
            </div>
            <p style={{ fontSize: 12, color: brand.colors.muted, margin: '15px 0 0' }}>Free to start. No account required.</p>
          </div>
          <div className="home-showcase-object" style={{ minWidth: 0, background: brand.colors.paper }}>
            <div className="home-showcase-stage">
              <div className="home-showcase-box">
                <WatchBox watches={showcaseWatches} activeSlot={active} onSlotClick={index => setActive(previous => previous === index ? null : index)}
                  frame={finish} lining={lining} slotCount={6} readonly mode="playground" />
              </div>
            </div>
            <div className="home-showcase-controls" style={{ background: brand.colors.primary, color: brand.colors.onDark }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 9, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>Sample watchbox</span>
                  <span style={{ fontSize: 12, color: brand.colors.onDarkMuted }}>{finishes.find(frame => frame.id === finish)?.label}</span>
                </div>
                <div role="group" aria-label="Preview watchbox finishes" style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  {finishes.map(frame => (
                    <button key={frame.id} type="button" aria-label={`Preview ${frame.label} frame`} aria-pressed={finish === frame.id}
                      title={frame.label} onClick={() => setSelectedFinish(frame.id)} style={{
                        display: 'grid', placeItems: 'center', width: 34, height: 34, padding: 3, cursor: 'pointer',
                        border: `1px solid ${finish === frame.id ? brand.colors.onDark : 'transparent'}`, borderRadius: '50%', background: 'transparent',
                      }}>
                      <span aria-hidden="true" style={{ width: '100%', height: '100%', borderRadius: '50%', background: frame.swatchColor, border: `1px solid ${brand.colors.onDarkMuted}` }} />
                    </button>
                  ))}
                </div>
              </div>
              <div aria-live="polite" style={{ minHeight: 28, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4, marginTop: 3 }}>
                {picked ? <>
                  <span style={{ fontSize: 13, fontWeight: 550 }}>{picked.brand} {picked.model} <span style={{ fontWeight: 400, color: brand.colors.onDarkMuted }}> / {picked.reference}</span></span>
                  <Link href={`/collection/add/${picked.id}?from=home`} onClick={() => trackHomeEntry('sample_watch')} style={{ color: brand.colors.onDark, fontSize: 13, fontWeight: 500, textUnderlineOffset: 4 }}>View watch →</Link>
                </> : <span style={{ color: brand.colors.onDarkMuted, fontSize: 12 }}>{selectedFinish ? 'Your chosen finish is ready for your watchbox.' : 'Select a watch to explore, or try a different finish.'}</span>}
              </div>
            </div>
          </div>
        </section>
      )}
      <nav aria-label="Explore Virtual Watchbox" className="home-destinations">
        {destinations.map(destination => (
          <Link key={destination.href} href={destination.href} onClick={() => trackHomeEntry(destination.entry)} className="home-destination" style={{ color: brand.colors.ink, textDecoration: 'none' }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: brand.font.serif, fontSize: 23, lineHeight: 1.1, letterSpacing: '-0.025em' }}>{destination.title}</div>
              <div style={{ color: brand.colors.muted, fontSize: 12, marginTop: 5 }}>{destination.description}</div>
            </div>
            <Arrow />
          </Link>
        ))}
      </nav>
    </>
  )
}

function Arrow() {
  return <svg width="19" height="19" viewBox="0 0 20 20" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}><path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
}
