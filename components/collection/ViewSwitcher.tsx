import { type ReactNode } from 'react'
import { brand } from '@/lib/brand'

type View = 'watchbox' | 'cards' | 'photo'

interface Props {
  activeView: View
  setActiveView: (v: View) => void
  availableViews?: View[]
}

const TABS: { id: View; label: string; icon: ReactNode; disabled?: boolean }[] = [
  {
    id: 'watchbox',
    label: 'Watchbox',
    icon: (
      <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="14" height="11" rx="1.5" />
        <line x1="3" y1="9.5" x2="17" y2="9.5" />
        <line x1="10" y1="4" x2="10" y2="15" />
      </svg>
    ),
  },
  {
    id: 'cards',
    label: 'Gallery',
    icon: (
      <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3.5" width="6" height="13" rx="1.2" />
        <rect x="11" y="3.5" width="6" height="13" rx="1.2" />
      </svg>
    ),
  },
  {
    id: 'photo',
    label: 'Photo',
    icon: (
      <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="14" height="11" rx="1.5" />
        <circle cx="7.5" cy="8" r="1.2" />
        <polyline points="4,14 8.5,10 11.5,12.5 16,8.5" />
      </svg>
    ),
  },
]

const DEFAULT_VIEWS: View[] = ['watchbox', 'cards', 'photo']

export default function ViewSwitcher({ activeView, setActiveView, availableViews = DEFAULT_VIEWS }: Props) {
  const visibleTabs = TABS.filter(tab => availableViews.includes(tab.id))
  // A toggle with a single option is meaningless — hide it (e.g. an empty
  // playground box where only "watchbox" remains).
  if (visibleTabs.length <= 1) return null
  return (
    <div
      role="tablist"
      style={{
        display: 'inline-flex',
        gap: 20,
      }}
    >
      {visibleTabs.map(tab => {
        const isActive = activeView === tab.id
        const disabled = Boolean(tab.disabled)
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            aria-disabled={disabled}
            title={disabled ? `${tab.label} — coming soon` : tab.label}
            onClick={() => !disabled && setActiveView(tab.id)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: brand.font.sans,
              fontSize: 13,
              fontWeight: isActive ? 600 : 450,
              letterSpacing: 0,
              padding: '11px 0 10px',
              minHeight: 42,
              border: 'none',
              borderBottom: `2px solid ${isActive ? brand.colors.primary : 'transparent'}`,
              cursor: disabled ? 'not-allowed' : 'pointer',
              background: 'transparent',
              color: disabled ? brand.colors.borderLight : isActive ? brand.colors.ink : brand.colors.muted,
              boxShadow: 'none',
              opacity: disabled ? 0.65 : 1,
              transition: 'color 0.15s, border-color 0.15s',
            }}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {disabled && (
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 0,
                  background: brand.colors.bg,
                  color: brand.colors.muted,
                  padding: '1px 5px',
                  borderRadius: brand.radius.md,
                  border: `1px solid ${brand.colors.border}`,
                  marginLeft: 2,
                }}
              >
                Soon
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
