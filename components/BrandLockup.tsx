import Link from 'next/link'
import { brand } from '@/lib/brand'
import { brandIdentity } from '@/lib/brandIdentity'

type Tone = 'light' | 'dark'

export function BrandMark({ tone = 'light', size = 34 }: { tone?: Tone; size?: number }) {
  const { width, height, path } = brandIdentity.mark
  return (
    <svg aria-hidden="true" focusable="false" viewBox={`0 0 ${width} ${height}`} width={size * width / height} height={size}
      style={{ display: 'block', flexShrink: 0, color: tone === 'dark' ? brand.colors.onDark : brand.colors.primary }}>
      <path fill="currentColor" d={path} />
    </svg>
  )
}

export function BrandLogo({ tone = 'light', className, width = 286, responsive = true }: { tone?: Tone; className?: string; width?: number; responsive?: boolean }) {
  const { mark, wordmark, lockup } = brandIdentity
  const height = width * lockup.height / lockup.width
  return (
    <svg aria-hidden="true" focusable="false" className={className} viewBox={`0 0 ${lockup.width} ${lockup.height}`} width={width} height={height} style={responsive ? { maxWidth: '100%', height: 'auto' } : { width, height }}>
      <path d={mark.path} fill={tone === 'dark' ? brand.colors.onDark : brand.colors.primary} />
      <path d={wordmark.path} transform={`translate(${lockup.wordmarkX} 0)`} fill={tone === 'dark' ? brand.colors.onDark : brand.colors.ink} />
    </svg>
  )
}

export function BrandLockup({ tone = 'light' }: { tone?: Tone }) {
  return (
    <Link href="/" aria-label="Virtual Watchbox home" className="brand-lockup" style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0, textDecoration: 'none' }}>
      <BrandLogo tone={tone} className="brand-lockup-art" />
    </Link>
  )
}
