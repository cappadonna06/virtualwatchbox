'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FRAMES, LININGS, SLOT_COUNTS, watchboxSlotPadding } from '@/lib/frameConfig'
import type { ResolvedOwnedWatch } from '@/types/watch'
import { brand } from '@/lib/brand'
import { useCollectionSession } from '@/app/collection/CollectionSessionProvider'
import EditWatchModal from './EditWatchModal'
import ResponsiveSidebarSheet from './ResponsiveSidebarSheet'
import WatchBox from './WatchBox'
import WatchboxConfigControls from './WatchboxConfigControls'
import WatchSidebar from './WatchSidebar'
import CollectionWatchIndex from './CollectionWatchIndex'

const PREVIEW_WIDTH_PADDING = 38
const PREVIEW_HEIGHT_PADDING = 45
const PREVIEW_GAP = 5
const ROWS = 2

function calcSlotPx(
  containerWidth: number,
  maxHeight: number,
  columns: number,
  widthPadding: number,
  heightPadding: number,
  gap: number,
) {
  const slotFromWidth = (containerWidth - widthPadding - (columns - 1) * gap) / columns
  const slotFromHeight = ((maxHeight - heightPadding) * 3) / (4 * ROWS)
  return Math.max(16, Math.min(slotFromWidth, slotFromHeight))
}

export function WatchboxPreview({
  frameId,
  liningId,
  slotCount,
  slotWidth,
}: {
  frameId: string
  liningId: string
  slotCount: number
  slotWidth: number
}) {
  const frame = FRAMES.find(item => item.id === frameId) ?? FRAMES[0]
  const lining = LININGS.find(item => item.id === liningId) ?? LININGS[0]
  const slotConfig = SLOT_COUNTS.find(item => item.n === slotCount) ?? SLOT_COUNTS[1]

  return (
    <div
      style={{
        borderRadius: brand.radius.lg,
        padding: '12px 12px 14px',
        background: frame.css,
        boxShadow: frame.shadow,
        transition: `background ${brand.transition.smooth}, box-shadow ${brand.transition.smooth}`,
      }}
    >
      <div
        style={{
          background: lining.color,
          borderRadius: 5,
          padding: 7,
          boxShadow: 'inset 0 4px 20px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.04)',
          transition: `background ${brand.transition.smooth}`,
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${slotConfig.cols}, ${slotWidth}px)`,
            gap: PREVIEW_GAP,
          }}
        >
          {Array.from({ length: slotConfig.n }).map((_, index) => (
            <div
              key={index}
              style={{
                width: slotWidth,
                height: Math.round((slotWidth * 4) / 3),
                borderRadius: 3,
                background: lining.slotBg,
                transition: `background ${brand.transition.smooth}`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

interface CollectionWatchboxSurfaceProps {
  watches: ResolvedOwnedWatch[]
  onEmptySlotClick: (slotIndex: number) => void
  onReorder?: (from: number, to: number) => void
  topToolbar?: ReactNode
  configOpen?: boolean
  onConfigOpenChange?: (open: boolean) => void
}

export default function CollectionWatchboxSurface({
  watches,
  onEmptySlotClick,
  onReorder,
  topToolbar,
  configOpen: configOpenProp,
  onConfigOpenChange,
}: CollectionWatchboxSurfaceProps) {
  const {
    selectedWatchId,
    setSelectedWatchId,
    removeFromCollection,
    updateCollectionWatch,
    watchboxConfig,
    setWatchboxFrame,
    setWatchboxLining,
    setWatchboxSlotCount,
    showToast,
  } = useCollectionSession()

  const [customizerOpen, setCustomizerOpen] = useState(false)
  const customizerRef = useRef<HTMLDivElement | null>(null)

  // Close the customize popover when the user clicks anywhere outside it
  // (keeps the button-toggle behavior, just adds the dismiss-on-outside).
  useEffect(() => {
    if (!customizerOpen) return
    function onPointerDown(e: MouseEvent) {
      const node = customizerRef.current
      if (node && e.target instanceof Node && !node.contains(e.target)) {
        setCustomizerOpen(false)
      }
    }
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') setCustomizerOpen(false) }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [customizerOpen])
  const [configOpenLocal, setConfigOpenLocal] = useState(false)
  const configOpen = configOpenProp ?? configOpenLocal
  const setConfigOpen = onConfigOpenChange ?? setConfigOpenLocal
  const [deleteTarget, setDeleteTarget] = useState<ResolvedOwnedWatch | null>(null)
  const [editTarget, setEditTarget] = useState<ResolvedOwnedWatch | null>(null)
  const reduceMotion = useReducedMotion()
  // Hold the last target so the confirm modal keeps its copy while it animates
  // out (setDeleteTarget(null) clears the live value the moment it closes).
  const lastDeleteTarget = useRef<ResolvedOwnedWatch | null>(null)
  if (deleteTarget) lastDeleteTarget.current = deleteTarget
  const deleteView = deleteTarget ?? lastDeleteTarget.current
  const [screenWidth, setScreenWidth] = useState(0)
  // Measure the actual column width so the slot-grid math doesn't
  // overflow when the column shrinks below viewport width (e.g. when
  // `minWidth: 0` lets the grid track shrink to fit available space).
  const columnRef = useRef<HTMLDivElement | null>(null)
  const [columnWidth, setColumnWidth] = useState(0)

  useLayoutEffect(() => {
    const updateWidth = () => setScreenWidth(window.innerWidth)
    updateWidth()
    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [])

  useLayoutEffect(() => {
    const el = columnRef.current
    if (!el) return
    const ro = new ResizeObserver(entries => {
      const w = entries[0]?.contentRect.width ?? 0
      setColumnWidth(w)
    })
    ro.observe(el)
    setColumnWidth(el.getBoundingClientRect().width)
    return () => ro.disconnect()
  }, [])

  const watchBySlot = useMemo(() => {
    const map = new Map<number, ResolvedOwnedWatch>()
    for (const w of watches) map.set(w.slot, w)
    return map
  }, [watches])
  const selectedWatch = selectedWatchId ? watches.find(w => w.id === selectedWatchId) : null
  const activeSlot = selectedWatch ? selectedWatch.slot : -1
  const activeWatch = selectedWatch ?? null
  const frame = FRAMES.find(item => item.id === watchboxConfig.frame) ?? FRAMES[0]
  const lining = LININGS.find(item => item.id === watchboxConfig.lining) ?? LININGS[0]
  const slotConfig = SLOT_COUNTS.find(item => item.n === watchboxConfig.slotCount) ?? SLOT_COUNTS[1]

  const isMobile = screenWidth > 0 && screenWidth < 768
  // Prefer the measured column width; fall back to the viewport estimate
  // until the ResizeObserver has fired (first paint).
  const watchboxContainerWidth = columnWidth > 0
    ? columnWidth
    : (isMobile ? screenWidth - 40 : Math.max(200, screenWidth - 444))
  const watchboxMaxHeight = isMobile ? 350 : 440
  const slotPad = watchboxSlotPadding(isMobile)
  const watchboxSlotWidth = screenWidth > 0
    ? Math.floor(
        calcSlotPx(
          watchboxContainerWidth,
          watchboxMaxHeight,
          slotConfig.cols,
          slotPad.widthPadding,
          slotPad.heightPadding,
          slotPad.gap,
        ),
      )
    : undefined
  const watchboxMaxWidth = watchboxSlotWidth !== undefined
    ? slotPad.widthPadding + ((slotConfig.cols - 1) * slotPad.gap) + (slotConfig.cols * watchboxSlotWidth)
    : undefined

  const previewSlotWidth = useMemo(() => {
    const previewContainerWidth = Math.min(screenWidth > 0 ? screenWidth - 40 : 320, 400)
    return Math.floor(
      calcSlotPx(
        previewContainerWidth,
        260,
        slotConfig.cols,
        PREVIEW_WIDTH_PADDING,
        PREVIEW_HEIGHT_PADDING,
        PREVIEW_GAP,
      ),
    )
  }, [screenWidth, slotConfig.cols])

  function handleSlotClick(slotIndex: number) {
    const watch = watchBySlot.get(slotIndex)
    if (!watch) return
    setSelectedWatchId(selectedWatchId === watch.id ? null : watch.id)
  }

  function handleDeleteWatch() {
    if (!deleteTarget) return
    removeFromCollection(deleteTarget.id)
    setSelectedWatchId(null)
    setDeleteTarget(null)
  }

  return (
    <>
      {configOpen && (
        <div
          onClick={() => setConfigOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(26,20,16,0.45)',
            zIndex: 200,
            backdropFilter: 'blur(2px)',
          }}
        />
      )}

      {configOpen && (
        <div
          className="config-modal"
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 201,
            background: brand.colors.bg,
            borderRadius: '20px 20px 0 0',
            display: 'flex',
            flexDirection: 'column',
            maxHeight: 'calc(100dvh - 16px)',
            overflowY: 'auto',
          }}
        >
          <div style={{ padding: '12px 20px 0', flexShrink: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
              <div style={{ width: 36, height: 4, borderRadius: 2, background: brand.colors.borderLight }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span
                style={{
                  fontFamily: brand.font.sans,
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: 0,
                  color: brand.colors.muted,
                }}
              >
                Customize Watchbox
              </span>
              <button
                onClick={() => setConfigOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: brand.colors.muted,
                  fontSize: 18,
                  lineHeight: 1,
                  padding: 4,
                }}
              >
                ✕
              </button>
            </div>
          </div>

          <div style={{ padding: '0 20px 16px', flexShrink: 0, display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                width: '100%',
                maxWidth:
                  PREVIEW_WIDTH_PADDING
                  + ((slotConfig.cols - 1) * PREVIEW_GAP)
                  + (slotConfig.cols * previewSlotWidth),
              }}
            >
              <WatchboxPreview
                frameId={watchboxConfig.frame}
                liningId={watchboxConfig.lining}
                slotCount={watchboxConfig.slotCount}
                slotWidth={previewSlotWidth}
              />
            </div>
          </div>

          <div style={{ padding: '0 20px 32px', background: brand.colors.white, flexShrink: 0 }}>
            <WatchboxConfigControls
              frameId={watchboxConfig.frame}
              liningId={watchboxConfig.lining}
              slotCount={watchboxConfig.slotCount}
              onFrameChange={setWatchboxFrame}
              onLiningChange={setWatchboxLining}
              onSlotCountChange={setWatchboxSlotCount}
            />
          </div>
        </div>
      )}

      <div
        className="collection-grid collection-archive"
        style={{ display: 'grid', gridTemplateColumns: 'minmax(285px, 0.83fr) minmax(0, 1.17fr)', gap: 32, alignItems: 'start' }}
      >
        {/* minWidth:0 keeps a fixed-width descendant from blowing out
            the 1fr track; without it, the page scrolls horizontally
            on mobile. The ref + ResizeObserver lets the slot-grid math
            use the column's actual rendered width instead of estimating
            from window.innerWidth. */}
        <div className="collection-object-stage" style={{ minWidth: 0, background: brand.colors.paper }}>
        <div ref={columnRef} style={{ minWidth: 0 }}>
          <div
            style={{
              position: 'relative',
              paddingTop: topToolbar ? brand.controls.dropdown.triggerHeight + 8 : 0,
              ...(watchboxMaxWidth !== undefined ? { maxWidth: watchboxMaxWidth, width: '100%', margin: '0 auto' } : {}),
            }}
          >
            {topToolbar && (
              <div style={{ position: 'absolute', top: 0, right: 0, display: 'flex', gap: 8, alignItems: 'center' }}>
                {topToolbar}
              </div>
            )}

            <WatchBox
              watches={watches}
              watchBySlot={watchBySlot}
              activeSlot={activeSlot >= 0 ? activeSlot : null}
              onSlotClick={handleSlotClick}
              onEmptySlotClick={onEmptySlotClick}
              onReorder={onReorder}
              onTrashDrop={slotIndex => {
                const watch = watchBySlot.get(slotIndex)
                if (watch) setDeleteTarget(watch)
              }}
              frame={watchboxConfig.frame}
              lining={watchboxConfig.lining}
              slotCount={watchboxConfig.slotCount}
              slotWidth={watchboxSlotWidth}
              showFirstSlotLabel={watches.length === 0}
            />

            <div ref={customizerRef} className="configurator-wrap" style={{ marginTop: 14, position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
                <span style={{ fontFamily: brand.font.sans, fontSize: 12, color: brand.colors.muted }}>
                  {frame.label} · {lining.label} · {slotConfig.n} slots
                </span>
                <button
                  onClick={() => isMobile ? setConfigOpen(true) : setCustomizerOpen(open => !open)}
                  aria-expanded={customizerOpen}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                    fontFamily: brand.font.sans,
                    fontSize: 12,
                    fontWeight: 500,
                    letterSpacing: 0,
                    padding: '8px 12px',
                    background: brand.colors.white,
                    color: brand.colors.muted,
                    border: `1px solid ${brand.colors.border}`,
                    borderRadius: brand.radius.sm,
                    cursor: 'pointer',
                  }}
                >
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M1 9.5V11h1.5l4.42-4.42-1.5-1.5L1 9.5zm7.07-5.07c.2-.2.2-.51 0-.71L6.99 2.64a.5.5 0 00-.71 0L5.13 3.79l1.5 1.5 1.44-1.44z" fill="currentColor" />
                  </svg>
                  Customize Watchbox
                </button>
              </div>

              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  zIndex: 20,
                  width: 'min(400px, 100%)',
                  marginTop: 4,
                  border: `1px solid ${brand.colors.border}`,
                  borderRadius: brand.radius.md,
                  background: brand.colors.white,
                  boxShadow: brand.shadow.md,
                  overflow: 'hidden',
                  opacity: customizerOpen ? 1 : 0,
                  visibility: customizerOpen ? 'visible' : 'hidden',
                  transform: customizerOpen ? 'translateY(0) scale(1)' : 'translateY(-4px) scale(0.98)',
                  transformOrigin: 'top right',
                  pointerEvents: customizerOpen ? 'auto' : 'none',
                  transition: 'opacity 0.18s ease, transform 0.18s ease',
                }}
              >
                <WatchboxConfigControls
                  compact
                  frameId={watchboxConfig.frame}
                  liningId={watchboxConfig.lining}
                  slotCount={watchboxConfig.slotCount}
                  onFrameChange={setWatchboxFrame}
                  onLiningChange={setWatchboxLining}
                  onSlotCountChange={setWatchboxSlotCount}
                />
              </div>
            </div>
          </div>

          <button
            className="edit-box-btn"
            onClick={() => setConfigOpen(true)}
            style={{
              display: 'none',
              margin: '14px auto 0',
              width: 'fit-content',
              fontFamily: brand.font.sans,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: 0,
              padding: '10px 20px',
              background: brand.colors.white,
              color: brand.colors.muted,
              border: `1px solid ${brand.colors.borderLight}`,
              borderRadius: brand.radius.md,
              cursor: 'pointer',
            }}
          >
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0 }} aria-hidden="true">
              <path d="M1 9.5V11h1.5l4.42-4.42-1.5-1.5L1 9.5zm7.07-5.07c.2-.2.2-.51 0-.71L6.99 2.64a.5.5 0 00-.71 0L5.13 3.79l1.5 1.5 1.44-1.44z" fill="currentColor" />
            </svg>
            Customize Watchbox
          </button>
        </div>
        </div>

        <ResponsiveSidebarSheet
          active={Boolean(activeWatch)}
          onClose={() => setSelectedWatchId(null)}
          top={88}
        >
          {activeWatch ? <>
            <button type="button" className="collection-index-back" onClick={() => setSelectedWatchId(null)} style={{
              border: 'none', borderBottom: `1px solid ${brand.colors.border}`, background: 'transparent',
              width: '100%', fontSize: 13, color: brand.colors.muted, textAlign: 'left', padding: '0 0 12px', cursor: 'pointer',
            }}>← Watch index</button>
            <WatchSidebar
              watch={activeWatch}
              sticky={false}
              onRequestDelete={watch => setDeleteTarget(watch as ResolvedOwnedWatch)}
              onRequestEdit={watch => setEditTarget(watch as ResolvedOwnedWatch)}
            />
          </> : <CollectionWatchIndex watches={watches} selectedId={selectedWatchId} onSelect={setSelectedWatchId} />}
        </ResponsiveSidebarSheet>
        <div className="collection-mobile-index">
          <CollectionWatchIndex watches={watches} selectedId={selectedWatchId} onSelect={setSelectedWatchId} />
        </div>
      </div>

      <AnimatePresence>
        {deleteTarget && deleteView && (
          <motion.div
            key="delete-backdrop"
            onClick={() => setDeleteTarget(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(26,20,16,0.45)',
              zIndex: 210,
              backdropFilter: 'blur(2px)',
            }}
          />
        )}
        {deleteTarget && deleteView && (
          <motion.div
            key="delete-modal"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              x: '-50%',
              y: '-50%',
              width: '90vw',
              maxWidth: 420,
              background: brand.colors.white,
              border: `1px solid ${brand.colors.border}`,
              borderRadius: brand.radius.xl,
              boxShadow: brand.shadow.lg,
              zIndex: 211,
              padding: 18,
            }}
          >
            <div
              style={{
                fontFamily: brand.font.sans,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: 0,
                color: brand.colors.muted,
                marginBottom: 6,
              }}
            >
              Remove Watch
            </div>
            <div
              style={{
                fontFamily: brand.font.serif,
                fontSize: 28,
                color: brand.colors.ink,
                lineHeight: 1.1,
                marginBottom: 8,
              }}
            >
              Delete from My Collection?
            </div>
            <p
              style={{
                margin: '0 0 16px',
                fontFamily: brand.font.sans,
                fontSize: 14,
                color: brand.colors.muted,
                lineHeight: 1.5,
              }}
            >
              {deleteView.brand} {deleteView.model} will be removed from your collection list.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button
                onClick={() => setDeleteTarget(null)}
                style={{
                  fontFamily: brand.font.sans,
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: 0,
                  padding: '9px 12px',
                  background: 'transparent',
                  color: brand.colors.ink,
                  border: `1px solid ${brand.colors.borderLight}`,
                  borderRadius: brand.radius.sm,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteWatch}
                style={{
                  fontFamily: brand.font.sans,
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 0,
                  padding: '9px 12px',
                  background: brand.colors.ink,
                  color: brand.colors.bg,
                  border: 'none',
                  borderRadius: brand.radius.sm,
                  cursor: 'pointer',
                }}
              >
                Delete
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {editTarget && (
          <EditWatchModal
            key={editTarget.id}
            watch={editTarget}
            onClose={() => setEditTarget(null)}
            onSave={updates => {
              updateCollectionWatch(editTarget.id, updates)
              setEditTarget(null)
              showToast('Watch details updated.')
            }}
          />
        )}
      </AnimatePresence>
    </>
  )
}
