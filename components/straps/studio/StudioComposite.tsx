'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { brand } from '@/lib/brand'
import { strapBandPlacement, strapCaseFrame, type CaseOnlyEntry } from '@/lib/caseOnlyImages'
import type { StudioStrap } from '@/lib/strapStudio'
import type { StudioController, StudioWatch } from './useStudioController'

// The hero: a watch wearing the active strap.
//   • composite     — case-only render over worn band halves; each half's
//                      spring-bar row is anchored into the watch's lug channel
//                      and scaled so the strap end fills it snugly.
//   • side-by-side   — full watch centred, flat strap photo flanking both
//                      sides (watches without a case-only render).
export default function StudioComposite({ c, rowHeight }: { c: StudioController; rowHeight: number }) {
  const { caseOnly, renderMode, currentStrap, studioWatch } = c

  // Both modes size off the fixed stage row so the watch centre never shifts
  // between composite and side-by-side watches.
  return renderMode === 'composite' && caseOnly
    ? <MountedWatchPreview
        caseOnly={caseOnly}
        strap={currentStrap}
        rowHeight={rowHeight}
        watchLabel={studioWatch ? `${studioWatch.brand} ${studioWatch.model}` : 'Watch'}
        reducedMotion={c.reducedMotion}
        isSwapping={c.isSwapping}
        onCaseError={c.setFailedCaseUrl}
        fallbackUrl={studioWatch?.transparentUrl || studioWatch?.imageUrl}
      />
    : <SideBySideWatchPreview
        watch={studioWatch}
        strap={currentStrap}
        reducedMotion={c.reducedMotion}
        blockHeight={Math.round(rowHeight * 0.88)}
      />
}

// ── Composite: worn band halves behind the case ──────────────────────────────
export function MountedWatchPreview({
  caseOnly, strap, rowHeight, watchLabel, reducedMotion, isSwapping, onCaseError, loading, fallbackUrl,
}: {
  caseOnly: CaseOnlyEntry
  strap?: StudioStrap
  rowHeight: number
  watchLabel: string
  reducedMotion: boolean
  isSwapping?: boolean
  onCaseError: (url: string) => void
  loading?: 'lazy'
  fallbackUrl?: string | null
}) {
  const caseImage = useRef<HTMLImageElement>(null)
  const caseUrl = caseOnly.caseOnlyUrl
  const [loadedCaseUrl, setLoadedCaseUrl] = useState<string | null>(null)
  const caseReady = loadedCaseUrl === caseUrl
  useEffect(() => {
    const image = caseImage.current
    if (!image?.complete) return
    if (image.naturalWidth) setLoadedCaseUrl(caseUrl)
    else onCaseError(caseUrl)
  }, [caseUrl, onCaseError])
  const g = caseOnly.lugGeometry

  const stageH = rowHeight
  const { stageWidth: stageW, frame } = strapCaseFrame(g, stageH)
  const band = strap?.band
  const topRect = band ? strapBandPlacement(g, band.top, 'top', frame) : null
  const bottomRect = band ? strapBandPlacement(g, band.bottom, 'bottom', frame) : null
  const passThroughRect = band?.passThroughUrl && topRect && bottomRect
    ? passThroughPlacement(topRect, bottomRect, stageH)
    : null

  // "Fit-in" swap: the halves slide INTO the lugs (top half drops down, bottom
  // half rises up) with a spring, like snapping onto the spring bars; the
  // outgoing strap just fades fast so it never fights the incoming one.
  const halfMotion = (dir: 1 | -1) => reducedMotion
    ? { initial: false as const, animate: { opacity: 1 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: dir * -14 },
        animate: { opacity: 1, y: 0 },
        transition: { type: 'spring' as const, stiffness: 380, damping: 26 },
      }

  return (
    <div aria-busy={!caseReady} style={{ position: 'relative', width: stageW, height: stageH, flex: '0 0 auto' }}>
      {!caseReady && (fallbackUrl ? (
        <img src={fallbackUrl} alt="" loading={loading} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain' }} />
      ) : (
        <span style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: brand.colors.muted, fontSize: 13 }}>Loading watch…</span>
      ))}
      {/* z1 — band halves; each slides into its lug channel on swap */}
      <AnimatePresence mode="popLayout" initial={false}>
        {caseReady && band && (
          <motion.div
            key={strap.key}
            exit={{ opacity: 0, transition: { duration: reducedMotion ? 0 : 0.14 } }}
            style={{ position: 'absolute', inset: 0, zIndex: 1 }}
          >
            {passThroughRect && band.passThroughUrl ? (
              <motion.img
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: reducedMotion ? 0 : 0.18 }}
                src={band.passThroughUrl}
                alt=""
                loading={loading}
                style={{ position: 'absolute', ...passThroughRect, display: 'block' }}
              />
            ) : (
              <>
                <motion.img
                  {...halfMotion(1)}
                  src={band.top.url}
                  alt=""
                  loading={loading}
                  style={{ position: 'absolute', ...topRect!, display: 'block' }}
                />
                <motion.img
                  {...halfMotion(-1)}
                  src={band.bottom.url}
                  alt=""
                  loading={loading}
                  style={{ position: 'absolute', ...bottomRect!, display: 'block' }}
                />
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* z2 — case-only render on top; lugs cover the band edges */}
      <motion.div
        animate={reducedMotion ? {} : { scale: isSwapping ? 1.012 : 1 }}
        transition={reducedMotion ? undefined : { type: 'spring', stiffness: 400, damping: 25 }}
        style={{
          position: 'absolute',
          ...frame,
          zIndex: 2,
          visibility: caseReady ? 'visible' : 'hidden',
          filter: 'drop-shadow(0 14px 22px rgba(26,20,16,0.18))',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={caseImage} src={caseUrl} onLoad={() => setLoadedCaseUrl(caseUrl)} onError={() => onCaseError(caseUrl)} alt="" loading={loading} style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
      </motion.div>

      <span style={srOnly}>
        {watchLabel}
        {strap ? ` on ${strap.label}` : ''}
      </span>
    </div>
  )
}

function passThroughPlacement(
  top: ReturnType<typeof strapBandPlacement>,
  bottom: ReturnType<typeof strapBandPlacement>,
  stageHeight: number,
) {
  // One strip must clear both lug channels even when the source photo is slightly asymmetric.
  const left = Math.max(top.left, bottom.left)
  const y = Math.max(0, top.top)
  return {
    left,
    top: y,
    width: Math.min(top.left + top.width, bottom.left + bottom.width) - left,
    height: Math.min(stageHeight, bottom.top + bottom.height) - y,
  }
}

export function FullStrapPreview({ strap, opacity = 1 }: { strap: StudioStrap; opacity?: number }) {
  if (!strap.imageUrl) return null
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={strap.imageUrl} alt="" loading="lazy" width={1000} height={1200}
      style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '5 / 6', objectFit: 'contain', opacity, mixBlendMode: 'multiply' }} />
  )
}

export function SideBySideWatchPreview({ watch, strap, reducedMotion, blockHeight, loading }: {
  watch: Pick<StudioWatch, 'catalogId' | 'brand' | 'model' | 'transparentUrl' | 'imageUrl'> | null
  strap?: StudioStrap
  reducedMotion: boolean
  blockHeight: number
  loading?: 'lazy'
}) {
  const watchSrc = watch?.transparentUrl || watch?.imageUrl
  const h = blockHeight
  const maxWidth = Math.round(h * 1.04)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, flex: '0 1 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: Math.round(maxWidth * 0.09), height: h }}>
        {watchSrc ? (
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img
              key={watch?.catalogId ?? 'none'}
              src={watchSrc}
              alt=""
              loading={loading}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={reducedMotion ? { duration: 0.15 } : { duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              style={{ height: '100%', maxWidth: maxWidth * 0.78, objectFit: 'contain', filter: 'drop-shadow(0 14px 22px rgba(26,20,16,0.16))' }}
            />
          </AnimatePresence>
        ) : (
          <div style={{ color: brand.studio.textLow, font: `400 14px ${brand.font.sans}` }}>
            Image processing pending
          </div>
        )}

        <div
          style={{
            height: '88%',
            aspectRatio: '0.62',
            borderRadius: brand.radius.lg,
            overflow: 'hidden',
            background: brand.colors.white,
            border: `1px solid ${brand.studio.hairlineSoft}`,
            boxShadow: brand.shadow.sm,
            position: 'relative',
          }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={strap?.key ?? 'none'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reducedMotion ? { duration: 0.15 } : { duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              style={{ position: 'absolute', inset: 0 }}
            >
              {strap?.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={strap.imageUrl} alt="" loading={loading} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', background: strap?.colorHex ?? brand.colors.paperWarm }} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <span style={srOnly}>
        {watch ? `${watch.brand} ${watch.model}` : 'Watch'}
        {strap ? ` with ${strap.label}` : ''}
      </span>
    </div>
  )
}

const srOnly: React.CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0,0,0,0)',
  whiteSpace: 'nowrap',
  border: 0,
}
