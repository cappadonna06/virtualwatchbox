import Link from 'next/link'
import { brand } from '@/lib/brand'

export function BrandMark({ tone = 'light', size = 34 }: { tone?: 'light' | 'dark'; size?: number }) {
  return (
    <span aria-hidden="true" style={{
      display: 'inline-grid', placeItems: 'center', width: size, height: size,
      fontFamily: brand.font.serif, fontSize: size * 0.5, fontWeight: 400,
      letterSpacing: '-0.065em', lineHeight: 1,
      color: tone === 'dark' ? brand.colors.onDark : brand.colors.ink,
      border: `1px solid ${tone === 'dark' ? brand.colors.onDarkMuted : brand.colors.borderLight}`,
    }}>VW</span>
  )
}

export function BrandLockup({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <Link href="/" aria-label="Virtual Watchbox home" className="brand-lockup"
      style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
      <span className="brand-lockup-word" style={{
        fontFamily: brand.font.serif, fontWeight: 400, fontSize: 29, letterSpacing: '-0.047em',
        color: tone === 'dark' ? brand.colors.onDark : brand.colors.ink, lineHeight: 1.05, whiteSpace: 'nowrap',
      }}>Virtual Watchbox</span>
    </Link>
  )
}
