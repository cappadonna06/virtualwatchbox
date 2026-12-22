import type { ResolvedOwnedWatch } from '@/types/watch'
import { brand } from '@/lib/brand'
import WatchImageOrDial from '@/components/watchbox/WatchImageOrDial'

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

interface Props {
  watches: ResolvedOwnedWatch[]
  selectedId: string | null
  onSelect: (id: string) => void
}

export default function CollectionWatchIndex({ watches, selectedId, onSelect }: Props) {
  const ordered = [...watches].sort((a, b) => a.slot - b.slot)

  return (
    <section aria-label="Collection watch index" style={{ minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, borderBottom: `1px solid ${brand.colors.border}`, padding: '0 0 12px' }}>
        <h2 style={{ margin: 0, fontFamily: brand.font.serif, fontSize: 25, fontWeight: 400, letterSpacing: '-0.03em' }}>Watch index</h2>
        <span style={{ fontSize: 11, color: brand.colors.muted, whiteSpace: 'nowrap' }}>Est. value</span>
      </div>
      <div className="collection-index-list">
        {ordered.map(watch => {
          const selected = selectedId === watch.id
          return (
            <button key={watch.id} type="button" className="collection-index-row" aria-pressed={selected}
              onClick={() => onSelect(watch.id)} style={{
                display: 'grid', gridTemplateColumns: '40px minmax(0, 1fr) auto', alignItems: 'center', textAlign: 'left', gap: 10,
                width: '100%', minHeight: 65, padding: '9px 3px', border: 'none', borderBottom: `1px solid ${brand.colors.border}`,
                background: selected ? brand.colors.primarySoft : 'transparent', color: brand.colors.ink, cursor: 'pointer',
              }}>
              <span aria-hidden="true" style={{ width: 40, height: 48, position: 'relative', display: 'block' }}>
                <WatchImageOrDial watch={watch} fill sizes="40px" dialSize={34} imageStyle={{ objectFit: 'contain' }} />
              </span>
              <span style={{ minWidth: 0 }}>
                <span style={{ display: 'block', fontSize: 13, fontWeight: 550, lineHeight: 1.25, overflowWrap: 'anywhere' }}>{watch.brand} {watch.model}</span>
                <span style={{ display: 'block', fontSize: 11, marginTop: 4, color: brand.colors.muted, overflowWrap: 'anywhere' }}>{watch.reference}</span>
              </span>
              <span style={{ fontSize: 12, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>{watch.estimatedValue > 0 ? currency.format(watch.estimatedValue) : 'Unavailable'}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
