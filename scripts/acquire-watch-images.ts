/**
 * Heat-aware multi-source image acquisition.
 *
 * Walks the catalog by descending heatScore (lowest popularityRank first)
 * and tries each source in priority order until it finds a usable image.
 * Saves raw images to public/watch-assets/raw/<watch-id>.<ext> with the
 * same naming convention process-watch-images.ts already expects.
 *
 * Sources (in order):
 *   1. watchbase  — extract og:image URL from cached WatchBase HTML
 *                   (we've already downloaded the page; this is free + fast +
 *                   high quality product photography)
 *   2. wikimedia  — Wikimedia Commons search by brand+reference
 *
 * Output: public/watch-assets/raw/<watch-id>.<ext>
 *         data/external/_logs/image-acquire-misses.csv   (manual queue)
 *
 * Usage:
 *   npm run images:acquire                  # top 500 by heat
 *   npm run images:acquire -- --live --top=1000  # missing primary photos, ranked by live heat
 *   npm run images:acquire -- --top=1000
 *   npm run images:acquire -- --dry-run
 *   npm run images:acquire -- --sources=wikimedia
 *   npm run images:acquire -- --sources=watchbase,wikimedia (default)
 *   npm run images:acquire -- --overwrite   # re-acquire even if cached
 *   npm run images:acquire -- --ref-list=data/catalog-batch-1.csv --top=1000
 *                                          # acquire only the ids listed in
 *                                          # the CSV (first column = id),
 *                                          # bypassing heat-based ordering.
 */

import fs from 'node:fs/promises'
import fsSync from 'node:fs'
import path from 'node:path'
import { createClient } from '@supabase/supabase-js'
import { repoRoot, ensureWatchAssetDirs, rawDir, loadLocalEnv } from './watch-image-pipeline'

loadLocalEnv()

const ARGV = process.argv.slice(2)
function arg(name: string): string | undefined {
  const hit = ARGV.find(a => a === name || a.startsWith(`${name}=`))
  if (!hit) return undefined
  if (hit === name) {
    const idx = ARGV.indexOf(hit)
    return ARGV[idx + 1]
  }
  return hit.slice(name.length + 1)
}
function hasFlag(name: string) {
  return ARGV.includes(name)
}

const ENRICHED_JSON =
  arg('--enriched') ?? process.env.ENRICHED_JSON ?? path.join('data', 'catalog-enriched-full.json')
const TOP = Number(arg('--top') ?? process.env.IMAGES_TOP ?? 500)
// Sources tried in declared order. `manual` reads from data/manual-image-sources.json
// (id → URL map) and is tried FIRST when present so curated URLs trump auto-scraped
// ones. Default chain keeps `manual` always on (cheap no-op when the file is empty).
const SOURCES = (arg('--sources') ?? 'manual,watchbase,wikimedia').split(',').map(s => s.trim())
const DRY_RUN = hasFlag('--dry-run')
const OVERWRITE = hasFlag('--overwrite')
const DELAY_MS = Number(process.env.IMAGES_DELAY_MS ?? 800)
const REF_LIST = arg('--ref-list')
const LIVE = hasFlag('--live')

const watchbaseCacheDir = path.join(repoRoot, 'data', 'external', 'watchbase-cache')
const missesCsvPath = path.join(repoRoot, 'data', 'external', '_logs', 'image-acquire-misses.csv')

type WatchRow = {
  id: string
  brand: string
  model: string
  modelFamily?: string | null
  reference: string
  heatScore: number
  popularityRank: number
}

function sleep(ms: number) {
  return new Promise<void>(resolve => setTimeout(resolve, ms))
}

function brandSlug(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function refKey(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '')
}

function extFromUrl(url: string): string {
  try {
    const pathname = new URL(url).pathname.toLowerCase()
    const ext = path.extname(pathname)
    if (['.png', '.jpg', '.jpeg', '.webp', '.avif'].includes(ext)) return ext
    return '.jpg'
  } catch {
    return '.jpg'
  }
}

async function rawImageExists(watchId: string): Promise<string | null> {
  for (const ext of ['.png', '.jpg', '.jpeg', '.webp', '.avif']) {
    const p = path.join(rawDir, `${watchId}${ext}`)
    try {
      await fs.access(p)
      return p
    } catch {
      // continue
    }
  }
  return null
}

async function download(url: string, destPath: string): Promise<void> {
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'VirtualWatchboxBot/0.1 (catalog images; contact: msells.caltech@gmail.com)',
    },
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const buf = await res.arrayBuffer()
  if (buf.byteLength < 1024) {
    throw new Error(`response too small (${buf.byteLength} bytes) — likely a placeholder`)
  }
  await fs.writeFile(destPath, Buffer.from(buf))
}

// ─── Source 0: Manual URL overrides ────────────────────────────────────
//
// data/manual-image-sources.json maps catalog_watch_id → image URL. Useful
// when the bot-friendly sources (WatchBase / Wikimedia) don't have a watch
// but you can paste a clean image URL from your browser (Cloudflare lets
// real browsers through; not us).
//
// Format:
//   {
//     "rolex-124300-0005": "https://content.rolex.com/.../m124300-0005.png",
//     "tudor-m79540-0004": "https://www.tudorwatch.com/.../m79540-0004.png"
//   }
//
// Tried FIRST before WatchBase/Wikimedia (typically higher quality if the
// user took the trouble to find it). Falls through normally on failure.

const manualSourcesPath = path.join(repoRoot, 'data', 'manual-image-sources.json')
let manualSourcesCache: { [id: string]: string } | undefined

function loadManualSources(): { [id: string]: string } {
  if (manualSourcesCache !== undefined) return manualSourcesCache
  let out: { [id: string]: string } = {}
  if (fsSync.existsSync(manualSourcesPath)) {
    try {
      const raw = JSON.parse(fsSync.readFileSync(manualSourcesPath, 'utf8')) as Record<string, unknown>
      if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
        // Keys starting with `_` are doc/comment-only and skipped.
        for (const [k, v] of Object.entries(raw)) {
          if (!k.startsWith('_') && typeof v === 'string') out[k] = v
        }
      }
      const count = Object.keys(out).length
      if (count > 0) console.log(`[images:acquire] loaded ${count} manual URL overrides from ${path.relative(repoRoot, manualSourcesPath)}`)
    } catch (err) {
      console.warn(`[images:acquire] could not read ${manualSourcesPath}: ${(err as Error).message}`)
    }
  }
  manualSourcesCache = out
  return out
}

async function tryManual(record: WatchRow): Promise<string | null> {
  const sources = loadManualSources()
  const url = sources[record.id]
  if (!url) return null
  const ext = extFromUrl(url)
  const dest = path.join(rawDir, `${record.id}${ext}`)
  if (DRY_RUN) {
    console.log(`  manual DRY ${record.id} <= ${url}`)
    return 'manual'
  }
  try {
    await download(url, dest)
    return 'manual'
  } catch (err) {
    console.warn(`  manual ERR ${record.id}: ${(err as Error).message} (${url})`)
    return null
  }
}

// ─── Source 1: WatchBase cached HTML ───────────────────────────────────

function watchbaseImageUrl(brand: string, reference: string): string | null {
  const brandDir = path.join(watchbaseCacheDir, brandSlug(brand))
  const htmlPath = path.join(brandDir, `${refKey(reference)}.html`)
  if (!fsSync.existsSync(htmlPath)) return null
  const html = fsSync.readFileSync(htmlPath, 'utf8')
  // og:image is WatchBase's canonical product photo (clean URL, no UI chrome).
  const og = html.match(/property="og:image"\s+content="([^"]+)"/)
  if (og && og[1] && /watchbase\.com.*watch\//.test(og[1])) {
    return og[1]
  }
  // Fallback: first <img> that's a product photo (skip logos / referral banners).
  const imgMatches = Array.from(
    html.matchAll(/<img[^>]+(?:src|data-src)="(https:\/\/[^"]+cdn\.watchbase\.com\/watch\/[^"]+\.(?:jpg|jpeg|png|webp))"/gi),
  )
  if (imgMatches.length > 0) return imgMatches[0][1]
  return null
}

async function tryWatchbase(record: WatchRow): Promise<string | null> {
  const url = watchbaseImageUrl(record.brand, record.reference)
  if (!url) return null
  const ext = extFromUrl(url)
  const dest = path.join(rawDir, `${record.id}${ext}`)
  if (DRY_RUN) {
    console.log(`  watchbase DRY ${record.id} <= ${url}`)
    return 'watchbase'
  }
  try {
    await download(url, dest)
    return 'watchbase'
  } catch (err) {
    console.warn(
      `  watchbase ERR ${record.id}: ${(err as Error).message} (${url})`,
    )
    return null
  }
}

// ─── Source 2: Wikimedia Commons ───────────────────────────────────────

type WmPage = { imageinfo?: Array<{ url?: string }>; title?: string }
type WmResponse = {
  query?: {
    pages?: { [k: string]: WmPage }
  }
}

async function searchWikimedia(query: string, limit = 6): Promise<string[]> {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: query,
    gsrlimit: String(limit),
    gsrnamespace: '6',
    prop: 'imageinfo',
    iiprop: 'url',
    format: 'json',
    origin: '*',
  })
  try {
    const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`)
    if (!res.ok) return []
    const data = (await res.json()) as WmResponse
    const pages = Object.values(data.query?.pages ?? {})
    return pages
      .map(p => p.imageinfo?.[0]?.url)
      .filter((u): u is string => Boolean(u))
      // Wikimedia returns lots of SVG diagrams / logos — filter to raster
      .filter(u => /\.(jpe?g|png|webp)(?:$|\?)/i.test(u))
  } catch {
    return []
  }
}

function buildWikimediaQueries(record: WatchRow): string[] {
  const { brand, model, modelFamily, reference } = record
  const fam = modelFamily ?? model
  return [
    `"${brand}" "${reference}" watch`,
    `"${brand}" ${reference} watch`,
    `"${brand}" "${fam}" "${reference}"`,
    `${brand} ${reference} watch`,
  ].filter(q => q && q.length < 200)
}

async function tryWikimedia(record: WatchRow): Promise<string | null> {
  for (const q of buildWikimediaQueries(record)) {
    const urls = await searchWikimedia(q)
    if (urls.length === 0) continue
    const url = urls[0]
    const ext = extFromUrl(url)
    const dest = path.join(rawDir, `${record.id}${ext}`)
    if (DRY_RUN) {
      console.log(`  wikimedia DRY ${record.id} <= ${url}`)
      return 'wikimedia'
    }
    try {
      await download(url, dest)
      return 'wikimedia'
    } catch (err) {
      console.warn(`  wikimedia ERR ${record.id}: ${(err as Error).message} (${url})`)
      continue
    }
  }
  return null
}

async function loadLiveWatchRows(): Promise<WatchRow[]> {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY
  if (!url || !key) throw new Error('--live requires Supabase URL and service role key')
  const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })

  const imaged = new Set<string>()
  for (let offset = 0; ; offset += 1000) {
    const { data, error } = await supabase.from('watch_images')
      .select('catalog_watch_id')
      .eq('variant', 'primary')
      .order('catalog_watch_id')
      .range(offset, offset + 999)
    if (error) throw error
    for (const row of data) imaged.add(row.catalog_watch_id)
    if (data.length < 1000) break
  }

  const scores = new Map<string, { heatScore: number; popularityRank: number }>()
  for (let offset = 0; ; offset += 1000) {
    const { data, error } = await supabase.from('catalog_watch_market')
      .select('catalog_watch_id,heat_score,popularity_rank')
      .not('heat_score', 'is', null)
      .order('catalog_watch_id')
      .range(offset, offset + 999)
    if (error) throw error
    for (const row of data) {
      scores.set(row.catalog_watch_id, {
        heatScore: row.heat_score,
        popularityRank: row.popularity_rank ?? 999999,
      })
    }
    if (data.length < 1000) break
  }

  const pool: WatchRow[] = []
  for (let offset = 0; ; offset += 1000) {
    const { data, error } = await supabase.from('catalog_watches')
      .select('id,brand,model,model_family,reference')
      .eq('moderation_status', 'approved')
      .order('id')
      .range(offset, offset + 999)
    if (error) throw error
    for (const row of data) {
      if (imaged.has(row.id)) continue
      pool.push({
        id: row.id,
        brand: row.brand,
        model: row.model,
        modelFamily: row.model_family,
        reference: row.reference,
        ...(scores.get(row.id) ?? { heatScore: 0, popularityRank: 999999 }),
      })
    }
    if (data.length < 1000) break
  }
  return pool.sort((a, b) => b.heatScore - a.heatScore || a.popularityRank - b.popularityRank || a.id.localeCompare(b.id))
}

// ─── Main loop ─────────────────────────────────────────────────────────

async function main() {
  ensureWatchAssetDirs()
  await fs.mkdir(path.dirname(missesCsvPath), { recursive: true })

  let all: WatchRow[]
  if (LIVE) {
    all = await loadLiveWatchRows()
  } else {
    const enrichedPath = path.resolve(repoRoot, ENRICHED_JSON)
    if (!fsSync.existsSync(enrichedPath)) {
      throw new Error(`Enriched catalog not found at ${enrichedPath}. Use --live to acquire missing photos from Supabase.`)
    }
    const enriched = JSON.parse(fsSync.readFileSync(enrichedPath, 'utf8'))
    all = (enriched.records as WatchRow[])
      .filter(r => r.brand && r.reference && r.id)
      .sort((a, b) => (a.popularityRank ?? 999999) - (b.popularityRank ?? 999999))
  }

  // --ref-list overrides heat ordering: walk only the ids listed in the CSV
  // (first column = id), in the same heat-sorted order so the most-likely-to-
  // succeed acquisitions happen first within the curated set.
  let pool = all
  if (REF_LIST) {
    const refListPath = path.resolve(repoRoot, REF_LIST)
    if (!fsSync.existsSync(refListPath)) {
      console.error(`--ref-list file not found at ${refListPath}`)
      process.exit(1)
    }
    const refCsv = fsSync.readFileSync(refListPath, 'utf8')
    const refIds = new Set<string>()
    const lines = refCsv.split('\n')
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i]
      if (!line.trim()) continue
      const id = line.split(',')[0].trim().replace(/^"|"$/g, '')
      if (id) refIds.add(id)
    }
    pool = all.filter(r => refIds.has(r.id))
    const missing = refIds.size - pool.length
    console.log(
      `[images:acquire] --ref-list=${REF_LIST}: ${pool.length} of ${refIds.size} ids matched acquisition pool${missing ? ` (${missing} ids unavailable in this acquisition pool)` : ''}`,
    )
  }

  const targets = TOP > 0 ? pool.slice(0, TOP) : pool
  console.log(`[images:acquire] processing ${targets.length} of ${pool.length}, sources: ${SOURCES.join(', ')}${DRY_RUN ? ' DRY_RUN' : ''}${OVERWRITE ? ' OVERWRITE' : ''}`)

  let acquired = 0
  let skipped = 0
  const sourceCounts: { [k: string]: number } = { manual: 0, watchbase: 0, wikimedia: 0 }
  const missRows: string[] = ['popularityRank,heatScore,brand,model,reference,id,wikimedia_search_url,brand_site_url']

  for (const r of targets) {
    // Skip if image already exists (unless overwrite)
    if (!OVERWRITE) {
      const existing = await rawImageExists(r.id)
      if (existing) {
        skipped += 1
        continue
      }
    }

    let result: string | null = null
    for (const source of SOURCES) {
      if (source === 'manual') result = await tryManual(r)
      else if (source === 'watchbase') result = await tryWatchbase(r)
      else if (source === 'wikimedia') result = await tryWikimedia(r)
      if (result) break
    }

    if (result) {
      acquired += 1
      sourceCounts[result] = (sourceCounts[result] ?? 0) + 1
      if (acquired % 25 === 0 || acquired < 10) {
        console.log(
          `[images:acquire] ✓ #${r.popularityRank} ${r.brand} ${r.reference} → ${result}  (acq=${acquired} skip=${skipped})`,
        )
      }
    } else {
      // Record in misses CSV with starter search URLs for manual work
      const q = encodeURIComponent(`${r.brand} ${r.reference} watch`)
      const wmSearch = `https://commons.wikimedia.org/w/index.php?search=${q}&fulltext=1`
      const brandQ = encodeURIComponent(`${r.brand} ${r.reference} official`)
      const brandSearch = `https://www.google.com/search?q=${brandQ}&tbm=isch`
      missRows.push(
        [r.popularityRank, r.heatScore, r.brand, r.model, r.reference, r.id, wmSearch, brandSearch]
          .map(v => `"${String(v).replaceAll('"', '""')}"`)
          .join(','),
      )
    }

    // Polite delay only when we actually hit a network source.
    if (result === 'wikimedia') await sleep(DELAY_MS)
  }

  await fs.writeFile(missesCsvPath, missRows.join('\n') + '\n', 'utf8')

  console.log()
  console.log('═══ Image acquisition summary ═══')
  console.log(`  processed:    ${targets.length}`)
  console.log(`  acquired:     ${acquired}`)
  for (const [src, n] of Object.entries(sourceCounts)) {
    if (n > 0) console.log(`    via ${src.padEnd(12)} ${n}`)
  }
  console.log(`  skipped (cached): ${skipped}`)
  console.log(`  misses (manual queue): ${missRows.length - 1}`)
  console.log()
  console.log(`Manual queue with search URLs: ${path.relative(repoRoot, missesCsvPath)}`)
  console.log(`Raw images:                    ${path.relative(repoRoot, rawDir)}`)
  console.log()
  console.log('Next:')
  console.log('  npm run images:process     # background-removal + WebP variants')
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
