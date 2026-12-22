import Link from 'next/link'
import { brand } from '@/lib/brand'

export function BrandMark({ tone = 'light', size = 34 }: { tone?: 'light' | 'dark'; size?: number }) {
  const dark = tone === 'dark'
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <rect width="40" height="40" rx="5" fill={dark ? brand.colors.onDark : brand.colors.primary} />
      <path d="M8 10.5 14 28.5 20 11.5 26 28.5 32 10.5" stroke={dark ? brand.colors.primary : brand.colors.onDark} strokeWidth="2.6" strokeLinecap="square" strokeLinejoin="miter" />
      <path d="M20 28.5V33" stroke={dark ? brand.colors.signal : brand.colors.signalOnDark} strokeWidth="2.5" strokeLinecap="square" />
    </svg>
  )
}

export function BrandLockup({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <Link href="/" aria-label="Virtual Watchbox home" className="brand-lockup"
      style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0 }}>
      <BrandMark tone={tone} />
      <span className="brand-lockup-word" style={{
        fontFamily: brand.font.sans, fontWeight: 650, fontSize: 20, letterSpacing: '-0.035em',
        color: tone === 'dark' ? brand.colors.onDark : brand.colors.primary, lineHeight: 1,
      }}>Virtual Watchbox</span>
    </Link>
  )
}
