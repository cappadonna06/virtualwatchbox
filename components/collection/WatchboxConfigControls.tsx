'use client'

import type { CSSProperties } from 'react'
import { brand } from '@/lib/brand'
import { FRAMES, LININGS, SLOT_COUNTS } from '@/lib/frameConfig'

type SwatchOption = {
  id: string
  label: string
  color: string
}

function SwatchOptions({
  label,
  options,
  selectedId,
  onChange,
  compact,
}: {
  label: string
  options: SwatchOption[]
  selectedId: string
  onChange: (id: string) => void
  compact: boolean
}) {
  return (
    <div
      role="group"
      aria-label={label}
      style={{
        display: 'grid',
        gridTemplateColumns: compact
          ? 'repeat(auto-fit, minmax(min(100%, 56px), 1fr))'
          : 'repeat(3, minmax(0, 1fr))',
        gap: '10px 6px',
      }}
    >
      {options.map(item => {
        const isActive = item.id === selectedId
        return (
          <button
            key={item.id}
            type="button"
            title={item.label}
            aria-pressed={isActive}
            onClick={() => onChange(item.id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
              minWidth: 0,
              padding: '3px 0',
              background: 'transparent',
              border: 0,
              cursor: 'pointer',
              fontFamily: brand.font.sans,
              fontSize: 11,
              lineHeight: 1.3,
              color: isActive ? brand.colors.ink : brand.colors.muted,
              fontWeight: isActive ? 600 : 400,
              textAlign: 'center',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: compact ? 24 : 34,
                height: compact ? 24 : 34,
                flexShrink: 0,
                borderRadius: '50%',
                background: item.color,
                border: isActive
                  ? `2px solid ${brand.colors.gold}`
                  : item.id === 'cream'
                  ? `2px solid ${brand.colors.borderLight}`
                  : '2px solid transparent',
                outline: isActive ? '1.5px solid rgba(201,168,76,0.3)' : '1.5px solid transparent',
                outlineOffset: 2,
                boxShadow: brand.shadow.sm,
                transition: brand.transition.fast,
              }}
            />
            <span style={{ maxWidth: '100%', overflowWrap: 'anywhere' }}>
              {item.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default function WatchboxConfigControls({
  frameId,
  liningId,
  slotCount,
  onFrameChange,
  onLiningChange,
  onSlotCountChange,
  compact = false,
}: {
  frameId: string
  liningId: string
  slotCount: number
  onFrameChange: (frameId: string) => void
  onLiningChange: (liningId: string) => void
  onSlotCountChange: (slotCount: number) => void
  compact?: boolean
}) {
  const frame = FRAMES.find(item => item.id === frameId) ?? FRAMES[0]
  const lining = LININGS.find(item => item.id === liningId) ?? LININGS[0]
  const sectionStyle: CSSProperties = {
    padding: compact ? '12px 14px' : '14px 0',
    borderBottom: `1px solid ${brand.colors.border}`,
  }
  const labelStyle: CSSProperties = {
    fontFamily: brand.font.sans,
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: brand.colors.muted,
    marginBottom: 8,
  }

  return (
    <>
      <div style={sectionStyle}>
        <div style={labelStyle}>Slots</div>
        <div role="group" aria-label="Slots" style={{ display: 'flex', gap: compact ? 6 : 8 }}>
          {SLOT_COUNTS.map(item => {
            const isActive = slotCount === item.n
            return (
              <button
                key={item.n}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSlotCountChange(item.n)}
                style={{
                  flex: compact ? '0 0 auto' : 1,
                  fontFamily: brand.font.sans,
                  fontSize: 12,
                  fontWeight: 500,
                  padding: compact ? '5px 12px' : '8px 0',
                  borderRadius: compact ? brand.radius.btn : brand.radius.sm,
                  border: isActive ? `1px solid ${brand.colors.gold}` : `1px solid ${brand.colors.borderLight}`,
                  background: isActive ? brand.colors.goldWash : 'transparent',
                  color: isActive ? brand.colors.goldDeep : brand.colors.muted,
                  cursor: 'pointer',
                  transition: brand.transition.fast,
                }}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      <div style={sectionStyle}>
        <div style={labelStyle}>Frame{!compact && ` · ${frame.label}`}</div>
        <SwatchOptions
          label="Frame"
          options={FRAMES.map(item => ({ id: item.id, label: item.label, color: item.swatchColor }))}
          selectedId={frameId}
          onChange={onFrameChange}
          compact={compact}
        />
      </div>

      <div style={{ padding: compact ? '12px 14px' : '14px 0 0' }}>
        <div style={labelStyle}>Lining{!compact && ` · ${lining.label}`}</div>
        <SwatchOptions
          label="Lining"
          options={LININGS}
          selectedId={liningId}
          onChange={onLiningChange}
          compact={compact}
        />
      </div>
    </>
  )
}
