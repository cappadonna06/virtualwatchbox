import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import { brand } from '../lib/brand'
import { brandIdentity } from '../lib/brandIdentity'

const output = join(process.cwd(), 'public')
const { mark, wordmark, lockup } = brandIdentity
const { primary, ink, white } = brand.colors

function svg(width: number, height: number, body: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>\n`
}

function monogram(color: string) {
  return svg(mark.width, mark.height, `<path fill="${color}" d="${mark.path}"/>`)
}

function logo(reversed: boolean) {
  return svg(lockup.width, lockup.height, `<path fill="${reversed ? white : primary}" d="${mark.path}"/><path fill="${reversed ? white : ink}" transform="translate(${lockup.wordmarkX} 0)" d="${wordmark.path}"/>`)
}

function icon(maskable = false) {
  const scale = maskable ? 0.7 : 0.96
  const x = (64 - mark.width * scale) / 2
  const y = (64 - mark.height * scale) / 2
  return svg(64, 64, `<rect width="64" height="64" fill="${primary}"/><path fill="${white}" stroke="${white}" stroke-width="0.35" stroke-linejoin="round" transform="translate(${x} ${y}) scale(${scale})" d="${mark.path}"/>`)
}

async function raster(source: string, size: number, filepath?: string) {
  const buffer = await sharp(Buffer.from(source), { density: 1200 }).resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()
  if (filepath) await writeFile(join(output, filepath), buffer)
  return buffer
}

async function writeFavicon(images: { size: number; data: Buffer }[]) {
  const header = Buffer.alloc(6 + images.length * 16)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = header.length
  images.forEach(({ size, data }, index) => {
    const entry = 6 + index * 16
    header[entry] = size
    header[entry + 1] = size
    header.writeUInt16LE(1, entry + 4)
    header.writeUInt16LE(32, entry + 6)
    header.writeUInt32LE(data.length, entry + 8)
    header.writeUInt32LE(offset, entry + 12)
    offset += data.length
  })
  await writeFile(join(output, 'favicon.ico'), Buffer.concat([header, ...images.map(image => image.data)]))
}

async function main() {
  const manifest = {
    'mark.svg': monogram(primary),
    'mark-ink.svg': monogram(ink),
    'mark-reversed.svg': monogram(white),
    'mark-gold.svg': monogram(primary),
    'lockup-light.svg': logo(false),
    'lockup-dark.svg': logo(true),
    'icon.svg': icon(),
  }
  await Promise.all(Object.entries(manifest).map(([name, art]) => writeFile(join(output, name), art)))
  const icons = [
    ['favicon-16.png', 16], ['favicon-32.png', 32], ['favicon-48.png', 48],
    ['oauth-logo-120.png', 120], ['apple-touch-icon.png', 180], ['icon-192.png', 192],
    ['icon-512.png', 512], ['icon-1024.png', 1024],
  ] as const
  const rasters = await Promise.all(icons.map(async ([name, size]) => ({ size, data: await raster(manifest['icon.svg'], size, name) })))
  await Promise.all([
    raster(icon(true), 512, 'icon-maskable-512.png'),
    raster(manifest['mark-ink.svg'], 512, 'mark-ink-512.png'),
    raster(manifest['mark.svg'], 512, 'mark-gold-512.png'),
    writeFavicon(rasters.filter(image => image.size <= 48)),
  ])
  console.log('Generated the Virtual Watchbox identity assets.')
}

main().catch(error => { console.error(error); process.exit(1) })
