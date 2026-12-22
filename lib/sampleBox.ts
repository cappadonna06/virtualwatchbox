import { renderableWatches } from './renderableWatches'
import { withVersion } from './watchImages/cacheBust'
import { toStorageUrl } from './watchImages/storageUrl'
import { brand } from './brand'
import type { CatalogWatch } from '@/types/watch'

// This reference is present in the live imaged catalog and the committed image manifest.
// Its literal sample is confined to the showcase, like the separate hero seed.
const SEIKO_SAMPLE: Pick<CatalogWatch, 'id' | 'brand' | 'model' | 'reference' | 'dialConfig' | 'imageUrl'> = {
  id: 'seiko-sarb017', brand: 'Seiko', model: 'Alpinist', reference: 'SARB017',
  dialConfig: { dialColor: brand.colors.primary, markerColor: brand.colors.onDark, handColor: brand.colors.onDark },
  imageUrl: withVersion(toStorageUrl('/watch-assets/processed/webp/seiko-sarb017.webp')),
}

export const SAMPLE_BOX_WATCHES = [
  SEIKO_SAMPLE,
  ...['omega-310-30-42-50-01-001', 'cartier-wssa0029', 'hamilton-h69439931', 'grand-seiko-sbga211', 'patek-philippe-6119r-001'].flatMap(id => {
    const watch = renderableWatches.find(candidate => candidate.id === id)
    return watch ? [watch] : []
  }),
].map(watch => ({ ...watch, watchId: watch.id, imageUrl: withVersion(watch.imageUrl) }))

// A varied set of sample watches for the empty-state "sample box" preview. Static
// design assets — never persisted, counted, or routed through watchBySlot. Sized
// to 9 so a 10-slot box (slots 1–9) is fully covered; smaller boxes use a prefix.
const SAMPLE_IDS = [
  'omega-310-30-42-50-01-001',
  'cartier-wssa0029',
  'hamilton-h69439931',
  'grand-seiko-sbga211',
  'patek-philippe-5711-1a-010',
  'rolex-126610ln',
  'rolex-126334',
  'audemars-piguet-15500st-oo-1220st-01',
  'rolex-126710blnr',
]

export const SAMPLE_BOX_GHOSTS: Array<{ id: string; img: string }> = (() => {
  const byId = new Map(renderableWatches.map(w => [w.id, w]))
  const picked: typeof renderableWatches = []
  const seen = new Set<string>()
  for (const id of SAMPLE_IDS) {
    const w = byId.get(id)
    if (w && w.imageUrl && !seen.has(id)) { picked.push(w); seen.add(id) }
  }
  // Top up to 9 from the heat-ranked imaged catalog if any curated id is missing.
  for (const w of renderableWatches) {
    if (picked.length >= 9) break
    if (!seen.has(w.id) && w.imageUrl) { picked.push(w); seen.add(w.id) }
  }
  return [SEIKO_SAMPLE, ...picked].slice(0, 9).map(w => ({ id: w.id, img: withVersion(w.imageUrl) ?? '' }))
})()
