'use client'

import type { OwnershipStatus, ResolvedOwnedWatch, ResolvedWatch, WatchCondition } from '@/types/watch'
import { brand } from '@/lib/brand'
import { dialColorToHex } from '@/lib/dialColors'
import { useCollectionSession } from '@/app/collection/CollectionSessionProvider'
import WatchImageOrDial from '@/components/watchbox/WatchImageOrDial'
import WatchStateControl from './WatchStateControl'
import type { WatchStateSource } from '@/types/watch'
import { IntentBadge } from './WatchStateIcons'

function fmt(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
}

const statusStyles: Record<OwnershipStatus, { background: string; color: string }> = {
  'Owned':          { background: brand.status.owned.bg,          color: brand.status.owned.text },
  'For Sale':       { background: brand.status.forSale.bg,        color: brand.status.forSale.text },
  'Recently Added': { background: brand.status.recentlyAdded.bg,  color: brand.status.recentlyAdded.text },
  'Needs Service':  { background: brand.status.needsService.bg,   color: brand.status.needsService.text },
}

const conditionStyles: Record<WatchCondition, { background: string; color: string }> = {
  'Unworn':    { background: brand.condition.unworn.bg,    color: brand.condition.unworn.text },
  'Like New':  { background: brand.condition.likeNew.bg,   color: brand.condition.likeNew.text },
  'Excellent': { background: brand.condition.excellent.bg, color: brand.condition.excellent.text },
  'Good':      { background: brand.condition.good.bg,      color: brand.condition.good.text },
  'Fair':      { background: brand.condition.fair.bg,      color: brand.condition.fair.text },
}

interface Props {
  watch: ResolvedOwnedWatch | ResolvedWatch
  isActive: boolean
  onSelect: () => void
  mode?: 'collection' | 'playground' | 'saved'
  stateSource?: WatchStateSource | null
}

export default function WatchCard({ watch, isActive, onSelect, mode = 'collection', stateSource = null }: Props) {
  const { isWatchJewel } = useCollectionSession()
  const status = 'ownershipStatus' in watch ? statusStyles[watch.ownershipStatus] : statusStyles.Owned
  const condition = conditionStyles[watch.condition]
  const showStateControl = stateSource !== null
  const showMetaBadge = mode !== 'saved'
  const showJewelBadge = mode === 'collection' && isWatchJewel(watch.watchId)

  return (
    <div
      onClick={onSelect}
      role="button"
      tabIndex={0}
      aria-label={`${watch.brand} ${watch.model}`}
      aria-pressed={isActive}
      onKeyDown={event => { if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); onSelect() } }}
      style={{
        position: 'relative',
        cursor: 'pointer',
        background: brand.colors.white,
        borderBottom: `1px solid ${brand.colors.borderMid}`,
        outline: isActive ? `2px solid ${brand.colors.primary}` : undefined,
        outlineOffset: 3,
        overflow: 'visible',
        transition: `outline-color ${brand.transition.base}`,
      }}
    >
      {/* Image / dial section */}
      <div
        style={{
          background: brand.colors.paper,
          aspectRatio: '4/3',
          position: 'relative',
          overflow: 'hidden',

        }}
      >
        <WatchImageOrDial
          watch={watch}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
          imageStyle={{ objectFit: 'contain', objectPosition: 'center', padding: 12 }}
          dialSize={108}
        />
        {showJewelBadge && (
          <div style={{ position: 'absolute', top: 10, left: 10, zIndex: 3 }}>
            <IntentBadge state="jewel" compact />
          </div>
        )}
        {showStateControl && (
          <WatchStateControl
            catalogWatchId={watch.watchId}
            source={stateSource}
            size="sm"
          />
        )}
      </div>

      {/* Info section */}
      <div style={{ padding: '14px 0 16px' }}>
        <div
          style={{
            fontFamily: brand.font.sans,
            fontSize: 13,
            fontWeight: 600,

            color: brand.colors.primary,
            marginBottom: 4,
          }}
        >
          {watch.brand}
        </div>
        <div
          style={{
            fontFamily: brand.font.serif,
            fontSize: 21,
            fontWeight: 500,
            color: brand.colors.ink,
            lineHeight: 1.15,
            marginBottom: 4,
          }}
        >
          {watch.model}
        </div>
        <div
          style={{
            fontFamily: brand.font.sans,
            fontSize: 12,
            color: brand.colors.muted,
            marginBottom: 2,
          }}
        >
          Ref. {watch.reference}
        </div>
        <div
          style={{
            fontFamily: brand.font.sans,
            fontSize: 12,
            color: brand.colors.muted,
            marginBottom: 10,
          }}
        >
          {watch.caseSizeMm}mm ·{' '}
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, verticalAlign: 'middle' }}>
            <span style={{
              display: 'inline-block',
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: dialColorToHex(watch.dialColor),
              boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.18)',
              flexShrink: 0,
            }} />
            {watch.dialColor}
          </span>
        </div>

        {/* Type badge */}
        <span
          style={{
            display: 'inline-block',
            fontFamily: brand.font.sans,
            fontSize: 11,
            fontWeight: 500,
            color: brand.colors.muted,
            marginBottom: 12,
          }}
        >
          {watch.watchType}
        </span>

        {/* Estimated value */}
        <div
          style={{
            fontFamily: brand.font.sans,
            fontSize: 21,
            fontVariantNumeric: 'tabular-nums',
            fontWeight: 500,
            color: brand.colors.ink,
            marginBottom: 10,
          }}
        >
          {fmt(watch.estimatedValue)}
        </div>

        {/* Status / condition badge */}
        {showMetaBadge && (
          <span
            style={{
              display: 'inline-block',
              fontFamily: brand.font.sans,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.06em',
              padding: '3px 10px',
              borderRadius: brand.radius.pill,
              background: mode === 'playground' ? condition.background : status.background,
              color: mode === 'playground' ? condition.color : status.color,
            }}
          >
            {mode === 'playground'
              ? watch.condition
              : 'ownershipStatus' in watch
                ? watch.ownershipStatus
                : 'Owned'}
          </span>
        )}
      </div>
    </div>
  )
}
