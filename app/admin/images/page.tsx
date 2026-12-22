'use client'

import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { brand } from '@/lib/brand'
import { useAuth } from '@/lib/auth/AuthProvider'
import { isAdminEmail } from '@/lib/auth/admin'
import { useCatalog } from '@/lib/catalog/CatalogProvider'
import { useWatchImages } from '@/lib/watchImages/WatchImagesProvider'
import type { WatchIdentification } from '@/lib/watchVision'
import type { ReferenceCandidate } from '@/lib/referenceLookup'
import type { WatchVerification, VerifyExpected } from '@/lib/watchVerify'

export const dynamic = 'force-dynamic'

type ItemStatus = 'processing' | 'ready' | 'approving' | 'approved' | 'rejected' | 'error'
type ItemMode = 'verify' | 'intake'

type QueueItem = {
  id: string
  mode: ItemMode
  filename: string
  status: ItemStatus
  previewDataUrl: string
  pngDataUrl?: string
  webpDataUrl?: string
  sourceWidth?: number
  sourceHeight?: number
  processedWidth?: number
  processedHeight?: number
  backgroundRemovalApplied?: boolean
  // Intake mode fields
  identification?: WatchIdentification
  referenceCandidates: ReferenceCandidate[]
  reference: string
  editedFields?: Partial<WatchIdentification>
  // Verify mode fields
  expected?: VerifyExpected
  verification?: WatchVerification | null
  // Common
  watchId: string
  error?: string
  editing: boolean
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// Sharp/libheif on the server can't decode every AVIF/HEIC bitstream variant
// (some hardware-encoded files trip "Bitstream not supported by this decoder").
// The browser CAN decode them, so we transcode client-side via canvas → JPEG
// before upload. The server never sees the original AVIF/HEIC.
async function transcodeForServerIfNeeded(file: File): Promise<File> {
  const lowerName = (file.name ?? '').toLowerCase()
  const looksAvif = file.type === 'image/avif' || lowerName.endsWith('.avif')
  const looksHeic =
    file.type === 'image/heic'
    || file.type === 'image/heif'
    || lowerName.endsWith('.heic')
    || lowerName.endsWith('.heif')
  if (!looksAvif && !looksHeic) return file

  try {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '')
      reader.onerror = () => reject(reader.error ?? new Error('FileReader failed'))
      reader.readAsDataURL(file)
    })
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image()
      i.onload = () => resolve(i)
      i.onerror = () => reject(new Error('browser cannot decode this image'))
      i.src = dataUrl
    })

    // Cap at 2400px on the long edge — uploads ride a server-side resize at
    // 1600px anyway, but we want to avoid moving 30MP buffers through canvas.
    const maxSide = 2400
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight))
    const w = Math.max(1, Math.round(img.naturalWidth * scale))
    const h = Math.max(1, Math.round(img.naturalHeight * scale))

    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    if (!ctx) return file
    ctx.drawImage(img, 0, 0, w, h)

    const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.92))
    if (!blob) return file

    const newName = file.name.replace(/\.(avif|heic|heif)$/i, '.jpg')
    return new File([blob], newName, { type: 'image/jpeg', lastModified: file.lastModified })
  } catch (err) {
    // Fall through with the original file — the server will surface a clear
    // error if its decoder also can't handle it.
    console.warn('[admin/images] client transcode failed, sending original:', err)
    return file
  }
}

function autoWatchId(identification: WatchIdentification | undefined, reference: string): string {
  if (!identification) return ''
  const brand = slugify(identification.brand)
  const model = slugify(identification.model)
  const ref = slugify(reference)
  if (ref) return [brand, model, ref].filter(Boolean).join('-')
  const dial = slugify(identification.dialColor)
  return [brand, model, dial].filter(Boolean).join('-')
}

const CONFIDENCE_COLORS: Record<string, { bg: string; text: string }> = {
  high:      { bg: '#E8F4E8', text: '#2D6A2D' },
  medium:    { bg: '#FFF8E6', text: '#8A6A10' },
  low:       { bg: '#FDF0E0', text: '#8A5010' },
  unmatched: { bg: '#FAE8E8', text: '#8A2020' },
}

function ConfidenceBadge({ confidence }: { confidence: string }) {
  const colors = CONFIDENCE_COLORS[confidence] ?? CONFIDENCE_COLORS.unmatched
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 8px',
      borderRadius: brand.radius.pill,
      background: colors.bg,
      color: colors.text,
      fontFamily: brand.font.sans,
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
    }}>
      {confidence}
    </span>
  )
}

function CheckerboardPreview({ dataUrl, width = 120 }: { dataUrl: string; width?: number }) {
  return (
    <div style={{
      width,
      height: Math.round(width * (900 / 520)),
      flexShrink: 0,
      borderRadius: brand.radius.md,
      overflow: 'hidden',
      background: 'repeating-conic-gradient(#e8e3da 0% 25%, #f4f0eb 0% 50%) 0 0 / 12px 12px',
      border: `1px solid ${brand.colors.border}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={dataUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
    </div>
  )
}

function ProcessingSpinner({ width = 120 }: { width?: number }) {
  return (
    <div style={{
      width,
      height: Math.round(width * (900 / 520)),
      flexShrink: 0,
      borderRadius: brand.radius.md,
      border: `1px dashed ${brand.colors.borderLight}`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      background: brand.colors.slot,
    }}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ animation: 'spin 1s linear infinite' }}>
        <circle cx="12" cy="12" r="10" stroke={brand.colors.borderLight} strokeWidth="2.5" />
        <path d="M12 2a10 10 0 0 1 10 10" stroke={brand.colors.gold} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span style={{ fontFamily: brand.font.sans, fontSize: 10, color: brand.colors.muted, letterSpacing: '0.04em' }}>Processing</span>
    </div>
  )
}

function FieldRow({ label, value, editing, onChange }: { label: string; value: string; editing: boolean; onChange: (v: string) => void }) {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', marginBottom: 6 }}>
      <span style={{ fontFamily: brand.font.sans, fontSize: 11, color: brand.colors.muted, letterSpacing: '0.04em', minWidth: 72, textTransform: 'uppercase' }}>
        {label}
      </span>
      {editing ? (
        <input
          value={value}
          onChange={e => onChange(e.target.value)}
          style={{
            flex: 1,
            fontFamily: brand.font.sans,
            // 16px is the iOS Safari focus-zoom threshold — anything smaller
            // triggers an auto-zoom that persists and breaks the layout.
            fontSize: 16,
            color: brand.colors.ink,
            background: brand.colors.bg,
            border: `1px solid ${brand.colors.borderMid}`,
            borderRadius: brand.radius.sm,
            padding: '6px 10px',
            outline: 'none',
          }}
        />
      ) : (
        <span style={{ fontFamily: brand.font.sans, fontSize: 12, color: value ? brand.colors.ink : brand.colors.muted }}>
          {value || '—'}
        </span>
      )}
    </div>
  )
}

function CurrentlyReplacingBanner({
  watchId,
  onClear,
}: {
  watchId: string
  onClear: () => void
}) {
  const { allWatches } = useCatalog()
  const { getImageUrl } = useWatchImages()
  const watch = allWatches.find(w => w.id === watchId)
  const currentImage = getImageUrl(watchId) ?? watch?.imageUrl ?? null

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '14px 16px',
      borderRadius: brand.radius.lg,
      background: brand.colors.goldWash,
      border: `1px solid ${brand.colors.goldLine}`,
      marginBottom: 18,
    }}>
      <div style={{
        width: 72, height: 72, flexShrink: 0,
        borderRadius: brand.radius.sm,
        background: brand.colors.bg,
        border: `1px solid ${brand.colors.border}`,
        overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {currentImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={currentImage} alt="Current photo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        ) : (
          <span style={{ fontFamily: brand.font.sans, fontSize: 9, color: brand.colors.muted, padding: 8, textAlign: 'center', lineHeight: 1.3 }}>
            No current photo
          </span>
        )}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: brand.font.sans, fontSize: 9, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: brand.colors.muted, marginBottom: 4 }}>
          Replacing photo for
        </div>
        {watch ? (
          <>
            <div style={{ fontFamily: brand.font.sans, fontSize: 10, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: brand.colors.goldDeep, marginBottom: 2 }}>
              {watch.brand}
            </div>
            <div style={{ fontFamily: brand.font.serif, fontSize: 18, color: brand.colors.ink, lineHeight: 1.1 }}>
              {watch.model}
            </div>
            <div style={{ fontFamily: brand.font.sans, fontSize: 11, color: brand.colors.muted, marginTop: 2, letterSpacing: '0.02em' }}>
              Ref. {watch.reference || '—'} · <code style={{ fontSize: 10 }}>{watchId}</code>
            </div>
          </>
        ) : (
          <div style={{ fontFamily: brand.font.sans, fontSize: 12, color: brand.colors.ink, lineHeight: 1.4 }}>
            <span style={{ fontWeight: 500 }}>{watchId}</span>
            <div style={{ fontSize: 11, color: brand.colors.muted, marginTop: 2 }}>
              We couldn&apos;t find this row in the loaded catalog — it may be a pending submission visible only to its submitter without service-role access.
            </div>
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={onClear}
        style={{
          background: 'none', border: 'none', padding: 0, cursor: 'pointer',
          fontFamily: brand.font.sans, fontSize: 11, color: brand.colors.muted,
          textDecoration: 'underline', textUnderlineOffset: 2,
          alignSelf: 'flex-start',
        }}
      >
        Clear
      </button>
    </div>
  )
}

function BeforeAfterTile({ label, url, highlight = false }: { label: string; url: string | null; highlight?: boolean }) {
  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{
        fontFamily: brand.font.sans,
        fontSize: 9,
        fontWeight: 600,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: highlight ? brand.colors.gold : brand.colors.muted,
        marginBottom: 6,
      }}>
        {label}
      </div>
      <div style={{
        width: '100%',
        aspectRatio: '1 / 1',
        maxHeight: 96,
        background: brand.colors.bg,
        border: `1px solid ${highlight ? brand.colors.goldLine : brand.colors.border}`,
        borderRadius: brand.radius.sm,
        overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt={label} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        ) : (
          <span style={{ fontFamily: brand.font.sans, fontSize: 10, color: brand.colors.muted, fontStyle: 'italic' }}>
            No current image
          </span>
        )}
      </div>
    </div>
  )
}

function VerifyBadge({ verification }: { verification: WatchVerification }) {
  const ok = verification.matches
  const colors = ok
    ? { bg: '#E8F4E8', text: '#2D6A2D' }
    : { bg: '#FAE8E8', text: '#8A2020' }
  const label = ok ? `✓ Matches · ${verification.confidence}` : `⚠ Mismatch · ${verification.confidence}`
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 8px',
      borderRadius: brand.radius.pill,
      background: colors.bg,
      color: colors.text,
      fontFamily: brand.font.sans,
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
    }}>
      {label}
    </span>
  )
}

function VerifyBody({
  item,
  isApproving,
  isDone,
  onApprove,
  onReject,
}: {
  item: QueueItem
  isApproving: boolean
  isDone: boolean
  onApprove: (id: string) => void
  onReject: (id: string) => void
}) {
  const expected = item.expected
  const verification = item.verification
  const { getImageUrl } = useWatchImages()
  const { allWatches } = useCatalog()
  // Same fallback chain as the CurrentlyReplacingBanner: prefer the
  // admin-curated watch_images entry, then fall back to the catalog row's
  // own image_url (set by the user-photo submission flow), then null.
  const catalogRow = allWatches.find(w => w.id === item.watchId)
  const currentImageUrl = getImageUrl(item.watchId) ?? catalogRow?.imageUrl ?? null
  return (
    <>
      {/* Before / After strip — admin sees the existing curated photo (or
          a "no current image" placeholder) next to the pending upload so
          replacements are unambiguous. */}
      <div style={{
        display: 'flex',
        gap: 12,
        alignItems: 'stretch',
        marginBottom: 14,
        padding: '10px 12px',
        background: brand.colors.slot,
        border: `1px solid ${brand.colors.borderLight}`,
        borderRadius: brand.radius.md,
      }}>
        <BeforeAfterTile label="Current" url={currentImageUrl} />
        <div style={{
          alignSelf: 'center',
          fontFamily: brand.font.sans,
          fontSize: 18,
          color: brand.colors.muted,
          padding: '0 4px',
        }}>
          →
        </div>
        <BeforeAfterTile label="New upload" url={item.pngDataUrl ?? item.previewDataUrl} highlight />
      </div>

      <div style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', marginBottom: 10 }}>
          <span style={{ fontFamily: brand.font.sans, fontSize: 11, color: brand.colors.muted, letterSpacing: '0.04em', minWidth: 72, textTransform: 'uppercase' }}>
            Watch ID
          </span>
          <span style={{ fontFamily: brand.font.sans, fontSize: 12, color: brand.colors.goldDeep, letterSpacing: '0.02em' }}>
            {item.watchId || '—'}
          </span>
        </div>
        {expected ? (
          <>
            <FieldRow label="Brand"     value={expected.brand}                editing={false} onChange={() => {}} />
            <FieldRow label="Model"     value={expected.model}                editing={false} onChange={() => {}} />
            <FieldRow label="Reference" value={expected.reference}            editing={false} onChange={() => {}} />
            <FieldRow label="Dial"      value={expected.dialColor}            editing={false} onChange={() => {}} />
            {expected.caseSizeMm && (
              <div style={{ fontFamily: brand.font.sans, fontSize: 11, color: brand.colors.muted, marginBottom: 2 }}>
                {expected.caseSizeMm}mm
                {expected.caseMaterial ? ` · ${expected.caseMaterial}` : ''}
              </div>
            )}
          </>
        ) : (
          <p style={{ fontFamily: brand.font.sans, fontSize: 12, color: brand.colors.muted, margin: 0 }}>
            Catalog row not found for this watch ID.
          </p>
        )}
        {verification ? (
          <div style={{
            marginTop: 10,
            padding: '10px 12px',
            background: verification.matches ? 'rgba(45,106,45,0.06)' : 'rgba(138,32,32,0.06)',
            border: `1px solid ${verification.matches ? '#C8E6C8' : '#E6C8C8'}`,
            borderRadius: brand.radius.sm,
          }}>
            <div style={{ fontFamily: brand.font.sans, fontSize: 11, color: brand.colors.ink, lineHeight: 1.5 }}>
              <span style={{ fontWeight: 600 }}>AI saw: </span>
              {verification.observed || '(no description returned)'}
            </div>
            {!verification.matches && verification.conflictReason && (
              <div style={{ fontFamily: brand.font.sans, fontSize: 11, color: '#8A2020', lineHeight: 1.5, marginTop: 4 }}>
                <span style={{ fontWeight: 600 }}>Conflict: </span>
                {verification.conflictReason}
              </div>
            )}
          </div>
        ) : (
          <div style={{ marginTop: 10, fontFamily: brand.font.sans, fontSize: 11, color: brand.colors.muted, fontStyle: 'italic' }}>
            Replacing the photo for this watch — confirm the new cutout looks right, then approve.
          </div>
        )}
      </div>

      {!isDone && (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            onClick={() => onApprove(item.id)}
            disabled={isApproving || !item.watchId || !expected}
            style={{
              padding: '8px 18px',
              background: isApproving ? brand.colors.muted : brand.colors.ink,
              color: brand.colors.bg,
              border: 'none',
              borderRadius: brand.radius.btn,
              fontFamily: brand.font.sans,
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: '0.04em',
              cursor: isApproving || !item.watchId || !expected ? 'not-allowed' : 'pointer',
            }}
          >
            {isApproving ? 'Saving...' : (verification?.matches === false ? 'Approve anyway →' : 'Approve →')}
          </button>
          <button
            onClick={() => onReject(item.id)}
            disabled={isApproving}
            style={{
              padding: '8px 14px',
              background: 'none',
              color: brand.colors.muted,
              border: `1px solid ${brand.colors.border}`,
              borderRadius: brand.radius.btn,
              fontFamily: brand.font.sans,
              fontSize: 12,
              fontWeight: 400,
              cursor: isApproving ? 'not-allowed' : 'pointer',
            }}
          >
            Reject
          </button>
        </div>
      )}
      {item.status === 'approved' && (
        <span style={{ fontFamily: brand.font.sans, fontSize: 12, color: '#2D6A2D' }}>Approved and saved.</span>
      )}
      {item.status === 'rejected' && (
        <span style={{ fontFamily: brand.font.sans, fontSize: 12, color: brand.colors.muted }}>Rejected.</span>
      )}
    </>
  )
}

const REF_CONFIDENCE_COLORS: Record<ReferenceCandidate['confidence'], { bg: string; text: string; border: string }> = {
  high:   { bg: '#E8F4E8', text: '#2D6A2D', border: '#C8E6C8' },
  medium: { bg: '#FFF8E6', text: '#8A6A10', border: '#EAD9A0' },
  low:    { bg: '#FDF0E0', text: '#8A5010', border: '#E8CFA8' },
}

function ReferenceChips({
  candidates,
  selected,
  onPick,
}: {
  candidates: ReferenceCandidate[]
  selected: string
  onPick: (ref: string) => void
}) {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 6, flexWrap: 'wrap' }}>
      <span style={{ fontFamily: brand.font.sans, fontSize: 11, color: brand.colors.muted, letterSpacing: '0.04em', minWidth: 72, textTransform: 'uppercase', paddingTop: 4 }}>
        Likely
      </span>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', flex: 1 }}>
        {candidates.map((c, i) => {
          const isActive = selected.trim() === c.reference.trim()
          const colors = REF_CONFIDENCE_COLORS[c.confidence]
          return (
            <button
              key={`${c.reference}-${i}`}
              type="button"
              onClick={() => onPick(c.reference)}
              title={c.rationale + (c.sourceUrl ? `\n${c.sourceUrl}` : '')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '4px 10px',
                background: isActive ? brand.colors.ink : colors.bg,
                color: isActive ? brand.colors.bg : colors.text,
                border: `1px solid ${isActive ? brand.colors.ink : colors.border}`,
                borderRadius: brand.radius.pill,
                fontFamily: brand.font.sans,
                fontSize: 11,
                cursor: 'pointer',
                letterSpacing: '0.02em',
              }}
            >
              <span style={{ fontWeight: 500 }}>{c.reference}</span>
              <span style={{
                fontSize: 9,
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                opacity: isActive ? 0.8 : 0.7,
              }}>
                {c.confidence}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function QueueCard({
  item,
  catalogMatch,
  catalogRowBusy,
  onApprove,
  onReject,
  onToggleEdit,
  onFieldChange,
  onWatchIdChange,
  onReferenceChange,
  onCreateCatalogRow,
}: {
  item: QueueItem
  catalogMatch: boolean
  catalogRowBusy: boolean
  onApprove: (id: string) => void
  onReject: (id: string) => void
  onToggleEdit: (id: string) => void
  onFieldChange: (id: string, field: keyof WatchIdentification, value: string) => void
  onWatchIdChange: (id: string, value: string) => void
  onReferenceChange: (id: string, value: string) => void
  onCreateCatalogRow: (id: string) => void
}) {
  const ident = { ...item.identification, ...item.editedFields }
  const isProcessing = item.status === 'processing'
  const isApproving = item.status === 'approving'
  const isDone = item.status === 'approved' || item.status === 'rejected'

  return (
    <div style={{
      display: 'flex',
      gap: 20,
      padding: '20px 24px',
      background: item.status === 'approved' ? '#F0F7F0' : item.status === 'rejected' ? brand.colors.slot : brand.colors.white,
      border: `1px solid ${item.status === 'approved' ? '#C8E6C8' : brand.colors.borderMid}`,
      borderRadius: brand.radius.xl,
      opacity: isDone ? 0.6 : 1,
      transition: `opacity ${brand.transition.base}`,
    }}>
      {isProcessing
        ? <ProcessingSpinner />
        : item.pngDataUrl
          ? <CheckerboardPreview dataUrl={item.pngDataUrl} />
          : <CheckerboardPreview dataUrl={item.previewDataUrl} />
      }

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontFamily: brand.font.sans, fontSize: 11, color: brand.colors.muted, letterSpacing: '0.03em' }}>
              {item.filename}
            </span>
            {item.mode === 'intake' && ident.confidence && <ConfidenceBadge confidence={ident.confidence} />}
            {item.mode === 'verify' && item.verification && (
              <VerifyBadge verification={item.verification} />
            )}
            {item.backgroundRemovalApplied && (
              <span style={{ fontFamily: brand.font.sans, fontSize: 10, color: brand.colors.muted, letterSpacing: '0.03em' }}>
                bg removed
              </span>
            )}
          </div>
          {item.mode === 'intake' && !isDone && !isProcessing && (
            <button
              onClick={() => onToggleEdit(item.id)}
              style={{
                fontFamily: brand.font.sans,
                fontSize: 11,
                color: brand.colors.muted,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                letterSpacing: '0.04em',
                padding: '4px 8px',
              }}
            >
              {item.editing ? 'Done' : 'Edit'}
            </button>
          )}
        </div>

        {isProcessing ? (
          <p style={{ fontFamily: brand.font.sans, fontSize: 12, color: brand.colors.muted, margin: 0 }}>
            {item.mode === 'verify' ? 'Verifying image against catalog...' : 'Running image processing and AI identification...'}
          </p>
        ) : item.status === 'error' ? (
          <p style={{ fontFamily: brand.font.sans, fontSize: 12, color: '#D04040', margin: 0 }}>{item.error}</p>
        ) : item.mode === 'verify' ? (
          <VerifyBody
            item={item}
            isApproving={isApproving}
            isDone={isDone}
            onApprove={onApprove}
            onReject={onReject}
          />
        ) : (
          <>
            <div style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', marginBottom: 10 }}>
                <span style={{ fontFamily: brand.font.sans, fontSize: 11, color: brand.colors.muted, letterSpacing: '0.04em', minWidth: 72, textTransform: 'uppercase' }}>
                  Watch ID
                </span>
                {item.editing ? (
                  <input
                    value={item.watchId}
                    onChange={e => onWatchIdChange(item.id, e.target.value)}
                    style={{
                      flex: 1,
                      fontFamily: brand.font.sans,
                      fontSize: 16,
                      color: brand.colors.goldDeep,
                      background: brand.colors.bg,
                      border: `1px solid ${brand.colors.borderMid}`,
                      borderRadius: brand.radius.sm,
                      padding: '6px 10px',
                      outline: 'none',
                    }}
                  />
                ) : (
                  <span style={{ fontFamily: brand.font.sans, fontSize: 12, color: brand.colors.goldDeep, letterSpacing: '0.02em' }}>
                    {item.watchId || '—'}
                  </span>
                )}
                {item.watchId ? (
                  catalogMatch ? (
                    <span style={{
                      fontFamily: brand.font.sans, fontSize: 9, fontWeight: 600,
                      letterSpacing: '0.06em', textTransform: 'uppercase',
                      padding: '2px 8px', borderRadius: brand.radius.pill,
                      background: '#E8F4E8', color: '#2D6A2D',
                    }}>
                      ✓ Catalog match
                    </span>
                  ) : (
                    <span style={{
                      fontFamily: brand.font.sans, fontSize: 9, fontWeight: 600,
                      letterSpacing: '0.06em', textTransform: 'uppercase',
                      padding: '2px 8px', borderRadius: brand.radius.pill,
                      background: '#FFF8E6', color: '#8A6A10',
                    }}>
                      No catalog row
                    </span>
                  )
                ) : null}
              </div>
              <FieldRow label="Brand"    value={ident.brand ?? ''}     editing={item.editing} onChange={v => onFieldChange(item.id, 'brand', v)} />
              <FieldRow label="Model"    value={ident.model ?? ''}     editing={item.editing} onChange={v => onFieldChange(item.id, 'model', v)} />
              <FieldRow label="Reference" value={item.reference} editing={item.editing} onChange={v => onReferenceChange(item.id, v)} />
              {item.referenceCandidates.length > 0 && (
                <ReferenceChips
                  candidates={item.referenceCandidates}
                  selected={item.reference}
                  onPick={v => onReferenceChange(item.id, v)}
                />
              )}
              <FieldRow label="Dial"     value={ident.dialColor ?? ''} editing={item.editing} onChange={v => onFieldChange(item.id, 'dialColor', v)} />
              <FieldRow label="Type"     value={ident.watchType ?? ''} editing={item.editing} onChange={v => onFieldChange(item.id, 'watchType', v)} />
              {ident.caseSizeMm && (
                <div style={{ fontFamily: brand.font.sans, fontSize: 11, color: brand.colors.muted, marginBottom: 2 }}>
                  {ident.caseSizeMm}mm{ident.lugWidthMm ? ` · ${ident.lugWidthMm}mm lug` : ''}
                  {ident.caseMaterial ? ` · ${ident.caseMaterial}` : ''}
                </div>
              )}
              {ident.notes && (
                <div style={{ fontFamily: brand.font.sans, fontSize: 11, color: brand.colors.muted, fontStyle: 'italic', marginTop: 4 }}>
                  {ident.notes}
                </div>
              )}
            </div>

            {!isDone && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  onClick={() => onApprove(item.id)}
                  disabled={isApproving || !item.watchId}
                  style={{
                    padding: '8px 18px',
                    background: isApproving ? brand.colors.muted : brand.colors.ink,
                    color: brand.colors.bg,
                    border: 'none',
                    borderRadius: brand.radius.btn,
                    fontFamily: brand.font.sans,
                    fontSize: 12,
                    fontWeight: 500,
                    letterSpacing: '0.04em',
                    cursor: isApproving || !item.watchId ? 'not-allowed' : 'pointer',
                  }}
                >
                  {isApproving ? 'Saving...' : 'Approve →'}
                </button>
                {!catalogMatch && item.watchId && ident.brand && ident.model && item.reference && (
                  <button
                    onClick={() => onCreateCatalogRow(item.id)}
                    disabled={catalogRowBusy || isApproving}
                    style={{
                      padding: '8px 14px',
                      background: 'transparent',
                      color: brand.colors.ink,
                      border: `1px solid ${brand.colors.ink}`,
                      borderRadius: brand.radius.btn,
                      fontFamily: brand.font.sans,
                      fontSize: 12,
                      fontWeight: 500,
                      letterSpacing: '0.04em',
                      cursor: catalogRowBusy || isApproving ? 'not-allowed' : 'pointer',
                    }}
                  >
                    {catalogRowBusy ? 'Creating...' : 'Create catalog row'}
                  </button>
                )}
                <button
                  onClick={() => onReject(item.id)}
                  disabled={isApproving}
                  style={{
                    padding: '8px 14px',
                    background: 'none',
                    color: brand.colors.muted,
                    border: `1px solid ${brand.colors.border}`,
                    borderRadius: brand.radius.btn,
                    fontFamily: brand.font.sans,
                    fontSize: 12,
                    fontWeight: 400,
                    cursor: isApproving ? 'not-allowed' : 'pointer',
                  }}
                >
                  Reject
                </button>
              </div>
            )}
            {item.status === 'approved' && (
              <span style={{ fontFamily: brand.font.sans, fontSize: 12, color: '#2D6A2D' }}>Approved and saved.</span>
            )}
            {item.status === 'rejected' && (
              <span style={{ fontFamily: brand.font.sans, fontSize: 12, color: brand.colors.muted }}>Rejected.</span>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default function AdminImagesPage() {
  return (
    <Suspense>
      <AdminImagesPageInner />
    </Suspense>
  )
}

function AdminImagesPageInner() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { allWatches, refresh: refreshCatalog } = useCatalog()
  const { refresh: refreshWatchImages } = useWatchImages()
  const catalogIds = new Set(allWatches.map(w => w.id))
  const [queue, setQueue] = useState<QueueItem[]>([])
  const [catalogRowBusy, setCatalogRowBusy] = useState<Set<string>>(new Set())
  const [dragging, setDragging] = useState(false)
  const [pendingWatchId, setPendingWatchId] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Mirror pendingWatchId into a ref so the file handlers (which are
  // memoized with [] deps and would otherwise capture a stale `null` from
  // first render before the URL effect fires) can always read the latest
  // value at call-time.
  const pendingWatchIdRef = useRef<string | null>(null)
  useEffect(() => { pendingWatchIdRef.current = pendingWatchId }, [pendingWatchId])

  useEffect(() => {
    const param = searchParams.get('watchId')
    if (param) {
      setPendingWatchId(param)
      pendingWatchIdRef.current = param
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function updateItem(id: string, patch: Partial<QueueItem>) {
    setQueue(prev => prev.map(item => item.id === id ? { ...item, ...patch } : item))
  }

  function setBusy(id: string, busy: boolean) {
    setCatalogRowBusy(prev => {
      const next = new Set(prev)
      if (busy) next.add(id); else next.delete(id)
      return next
    })
  }

  async function processFile(file: File) {
    const itemId = crypto.randomUUID()
    const previewDataUrl = await new Promise<string>(resolve => {
      const reader = new FileReader()
      reader.onload = e => resolve(e.target?.result as string)
      reader.readAsDataURL(file)
    })

    // Read the latest pendingWatchId from the ref so we don't get burned by
    // a stale closure (handleFiles is memoized with [] deps; without the ref
    // we'd see the first-render null and skip verify mode entirely).
    const currentPendingWatchId = pendingWatchIdRef.current
    const verifyMode = !!currentPendingWatchId
    const initialMode: ItemMode = verifyMode ? 'verify' : 'intake'

    setQueue(prev => [...prev, {
      id: itemId,
      mode: initialMode,
      filename: file.name,
      status: 'processing',
      previewDataUrl,
      watchId: verifyMode ? currentPendingWatchId! : '',
      reference: '',
      referenceCandidates: [],
      editing: false,
    }])

    const formData = new FormData()
    formData.append('image', file)
    if (verifyMode) formData.append('expectedWatchId', currentPendingWatchId!)

    try {
      const res = await fetch('/api/admin/process-image', { method: 'POST', body: formData })
      if (!res.ok) throw new Error(await res.text())
      const data = await res.json() as {
        mode: ItemMode
        pngDataUrl: string
        webpDataUrl: string
        sourceWidth: number
        sourceHeight: number
        processedWidth: number
        processedHeight: number
        backgroundRemovalApplied: boolean
        identification?: WatchIdentification | null
        referenceCandidates?: ReferenceCandidate[]
        expected?: VerifyExpected
        verification?: WatchVerification | null
      }
      if (data.mode === 'verify') {
        updateItem(itemId, {
          mode: 'verify',
          status: 'ready',
          pngDataUrl: data.pngDataUrl,
          webpDataUrl: data.webpDataUrl,
          sourceWidth: data.sourceWidth,
          sourceHeight: data.sourceHeight,
          processedWidth: data.processedWidth,
          processedHeight: data.processedHeight,
          backgroundRemovalApplied: data.backgroundRemovalApplied,
          expected: data.expected,
          verification: data.verification ?? null,
        })
        if (pendingWatchIdRef.current) {
          setPendingWatchId(null)
          pendingWatchIdRef.current = null
        }
        return
      }
      const candidates = data.referenceCandidates ?? []
      const reference = candidates[0]?.reference ?? ''
      const inferredId = autoWatchId(data.identification ?? undefined, reference)
      const watchId = currentPendingWatchId ?? inferredId
      updateItem(itemId, {
        mode: 'intake',
        status: 'ready',
        pngDataUrl: data.pngDataUrl,
        webpDataUrl: data.webpDataUrl,
        sourceWidth: data.sourceWidth,
        sourceHeight: data.sourceHeight,
        processedWidth: data.processedWidth,
        processedHeight: data.processedHeight,
        backgroundRemovalApplied: data.backgroundRemovalApplied,
        identification: data.identification ?? undefined,
        referenceCandidates: candidates,
        reference,
        watchId,
      })
      if (pendingWatchIdRef.current) {
        setPendingWatchId(null)
        pendingWatchIdRef.current = null
      }
    } catch (err) {
      updateItem(itemId, {
        status: 'error',
        error: err instanceof Error ? err.message : 'Processing failed',
      })
    }
  }

  const handleFiles = useCallback((files: FileList | File[]) => {
    const list = Array.from(files).filter(f => f.type.startsWith('image/'))
    list.forEach(async f => {
      const transcoded = await transcodeForServerIfNeeded(f)
      void processFile(transcoded)
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleApprove(id: string) {
    const item = queue.find(i => i.id === id)
    if (!item?.pngDataUrl || !item.webpDataUrl || !item.watchId) return

    updateItem(id, { status: 'approving' })

    try {
      const res = await fetch('/api/admin/approve-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          watchId: item.watchId,
          pngDataUrl: item.pngDataUrl,
          webpDataUrl: item.webpDataUrl,
          sourceWidth: item.sourceWidth ?? 0,
          sourceHeight: item.sourceHeight ?? 0,
          processedWidth: item.processedWidth ?? 0,
          processedHeight: item.processedHeight ?? 0,
          backgroundRemovalApplied: item.backgroundRemovalApplied ?? false,
        }),
      })
      if (!res.ok) throw new Error(await res.text())
      updateItem(id, { status: 'approved' })
      void refreshWatchImages()
    } catch (err) {
      updateItem(id, {
        status: 'error',
        error: err instanceof Error ? err.message : 'Approval failed',
      })
    }
  }

  async function handleCreateCatalogRow(id: string) {
    const item = queue.find(i => i.id === id)
    if (!item?.identification || !item.watchId) return
    const ident = { ...item.identification, ...item.editedFields }
    if (!ident.brand || !ident.model || !item.reference) return

    setBusy(id, true)
    try {
      const payload = {
        id: item.watchId,
        brand: ident.brand,
        model: ident.model,
        reference: item.reference,
        watch_type: ident.watchType || 'Sport',
        case_size_mm: Number(ident.caseSizeMm ?? 0),
        lug_width_mm: ident.lugWidthMm ?? null,
        case_material: ident.caseMaterial ?? '',
        dial_color: ident.dialColor ?? '',
        movement: ident.movement ?? '',
        complications: [] as string[],
        estimated_value: Number(ident.estimatedValue ?? 0),
        dial_color_hex: '#1A1410',
        marker_color_hex: '#C8BCAF',
        hand_color_hex: '#FFFFFF',
        source: 'ai_image',
      }
      const res = await fetch('/api/admin/catalog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const j = await res.json().catch(() => ({}))
        throw new Error(j.error ?? 'Catalog row create failed')
      }
      await refreshCatalog()
    } catch (err) {
      updateItem(id, {
        status: 'error',
        error: err instanceof Error ? err.message : 'Catalog row create failed',
      })
    } finally {
      setBusy(id, false)
    }
  }

  function handleReject(id: string) {
    updateItem(id, { status: 'rejected' })
  }

  function handleToggleEdit(id: string) {
    setQueue(prev => prev.map(item => item.id === id ? { ...item, editing: !item.editing } : item))
  }

  function handleFieldChange(id: string, field: keyof WatchIdentification, value: string) {
    setQueue(prev => prev.map(item => {
      if (item.id !== id) return item
      const editedFields = { ...item.editedFields, [field]: value }
      const merged = { ...item.identification, ...editedFields }
      return { ...item, editedFields, watchId: autoWatchId(merged as WatchIdentification, item.reference) }
    }))
  }

  function handleReferenceChange(id: string, value: string) {
    setQueue(prev => prev.map(item => {
      if (item.id !== id) return item
      const merged = { ...item.identification, ...item.editedFields }
      return { ...item, reference: value, watchId: autoWatchId(merged as WatchIdentification, value) }
    }))
  }

  function handleWatchIdChange(id: string, value: string) {
    updateItem(id, { watchId: slugify(value) })
  }

  if (authLoading) return null

  if (!user) {
    return (
      <div style={{
        minHeight: 'calc(100vh - 61px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
      }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: brand.font.serif, fontSize: 22, color: brand.colors.ink, margin: '0 0 12px' }}>
            Sign in to access the image intake tool.
          </p>
          <button
            onClick={() => router.push('/auth')}
            style={{
              padding: '10px 24px',
              background: brand.colors.ink,
              color: brand.colors.bg,
              border: 'none',
              borderRadius: brand.radius.btn,
              fontFamily: brand.font.sans,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            Sign in →
          </button>
        </div>
      </div>
    )
  }

  if (!isAdminEmail(user.email)) {
    return (
      <div style={{
        minHeight: 'calc(100vh - 61px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
      }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: brand.font.serif, fontSize: 22, color: brand.colors.ink, margin: '0 0 12px' }}>
            You don&apos;t have access to the image intake tool.
          </p>
          <button
            onClick={() => router.push('/')}
            style={{
              padding: '10px 24px',
              background: 'transparent',
              color: brand.colors.ink,
              border: `1px solid ${brand.colors.ink}`,
              borderRadius: brand.radius.btn,
              fontFamily: brand.font.sans,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            ← Home
          </button>
        </div>
      </div>
    )
  }

  const pendingCount = queue.filter(i => i.status === 'ready').length
  const approvedCount = queue.filter(i => i.status === 'approved').length

  return (
    <>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <div style={{
        maxWidth: 860,
        margin: '0 auto',
        padding: '48px 40px 120px',
        borderTop: `1px solid ${brand.colors.border}`,
      }}>
        <div style={{ marginBottom: 36 }}>
          <h1 style={{
            fontFamily: brand.font.serif,
            fontSize: 32,
            fontWeight: 500,
            color: brand.colors.ink,
            margin: '0 0 6px',
            letterSpacing: '0.01em',
          }}>
            Image Intake
          </h1>
          <p style={{ fontFamily: brand.font.sans, fontSize: 13, color: brand.colors.muted, margin: 0 }}>
            Drop watch photos to process, identify, and add to the catalog.
          </p>
        </div>

        {pendingWatchId && (
          <CurrentlyReplacingBanner
            watchId={pendingWatchId}
            onClear={() => { setPendingWatchId(null); pendingWatchIdRef.current = null }}
          />
        )}

        {/* Drop zone */}
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={e => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => {
            e.preventDefault()
            setDragging(false)
            handleFiles(e.dataTransfer.files)
          }}
          style={{
            border: `2px dashed ${dragging ? brand.colors.gold : brand.colors.borderLight}`,
            borderRadius: brand.radius.xl,
            padding: '40px 32px',
            textAlign: 'center',
            cursor: 'pointer',
            background: dragging ? brand.colors.goldWash : brand.colors.slot,
            transition: `border-color ${brand.transition.fast}, background ${brand.transition.fast}`,
            marginBottom: 32,
          }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" style={{ margin: '0 auto 12px', display: 'block' }}>
            <path d="M16 4v16M8 12l8-8 8 8" stroke={brand.colors.muted} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6 24h20" stroke={brand.colors.muted} strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <p style={{ fontFamily: brand.font.sans, fontSize: 14, color: brand.colors.ink, margin: '0 0 4px', fontWeight: 500 }}>
            Drop images here, or click to select
          </p>
          <p style={{ fontFamily: brand.font.sans, fontSize: 12, color: brand.colors.muted, margin: 0 }}>
            PNG, JPG, WebP, AVIF — multiple files supported
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            style={{ display: 'none' }}
            onChange={e => e.target.files && handleFiles(e.target.files)}
          />
        </div>

        {/* Queue */}
        {queue.length > 0 && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <h2 style={{ fontFamily: brand.font.sans, fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: brand.colors.muted, margin: 0 }}>
                Queue — {queue.length} image{queue.length !== 1 ? 's' : ''}
              </h2>
              {pendingCount > 0 && (
                <span style={{ fontFamily: brand.font.sans, fontSize: 11, color: brand.colors.muted }}>
                  {pendingCount} awaiting approval
                </span>
              )}
              {approvedCount > 0 && (
                <span style={{ fontFamily: brand.font.sans, fontSize: 11, color: '#2D6A2D' }}>
                  {approvedCount} approved
                </span>
              )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {queue.map(item => (
                <QueueCard
                  key={item.id}
                  item={item}
                  catalogMatch={item.watchId ? catalogIds.has(item.watchId) : false}
                  catalogRowBusy={catalogRowBusy.has(item.id)}
                  onApprove={handleApprove}
                  onReject={handleReject}
                  onToggleEdit={handleToggleEdit}
                  onFieldChange={handleFieldChange}
                  onWatchIdChange={handleWatchIdChange}
                  onReferenceChange={handleReferenceChange}
                  onCreateCatalogRow={handleCreateCatalogRow}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}
