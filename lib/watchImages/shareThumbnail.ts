import sharp from 'sharp'
import { withVersion } from './cacheBust'
import { toStorageUrl } from './storageUrl'

export async function loadShareThumbnail(value: string | null | undefined): Promise<string | null> {
  if (!value) return null
  try {
    const input = new URL(value)
    const storageOrigin = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').origin
    const legacyUrl = input.pathname.startsWith('/watch-assets/processed/') ? toStorageUrl(input.pathname) : undefined
    const url = new URL(legacyUrl ?? value)
    // Share image parameters are public input. Only load objects from our image storage.
    if (url.origin !== storageOrigin || !url.pathname.startsWith('/storage/v1/object/public/')) return null
    if (!url.searchParams.has('v')) url.href = withVersion(url.href) ?? url.href
    const load = (src: URL) => fetch(src, {
      redirect: 'error',
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 300 },
    })

    let response = await load(url)
    if (!response.ok && url.pathname.endsWith('/primary.png')) {
      url.pathname = url.pathname.replace(/\.png$/, '.webp')
      response = await load(url)
    }
    if (!response.ok) return null
    const png = await sharp(Buffer.from(await response.arrayBuffer()))
      .resize(320, 400, { fit: 'inside', withoutEnlargement: true })
      .png().toBuffer()
    return `data:image/png;base64,${png.toString('base64')}`
  } catch {
    return null
  }
}
