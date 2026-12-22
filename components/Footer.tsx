'use client'

import Link from 'next/link'
import { BrandLockup } from '@/components/BrandLockup'
import { brand } from '@/lib/brand'
import { useAuth } from '@/lib/auth/AuthProvider'
import { isAdminEmail } from '@/lib/auth/admin'
import { collectorDestinations } from '@/lib/siteMetadata'

const linkStyle: React.CSSProperties = {
  fontFamily: brand.font.sans,
  fontSize: brand.text.label,
  fontWeight: 500,
  color: brand.colors.onDarkMuted,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
}

export default function Footer() {
  const { user } = useAuth()
  const showAdmin = isAdminEmail(user?.email)

  return (
    <footer
      className="site-footer"
      style={{
        width: '100%',
        background: brand.colors.primary,
      }}
    >
      <div
        className="site-footer__inner"
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '24px 56px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 16,
          flexWrap: 'wrap',
        }}
      >
        <BrandLockup tone="dark" />

        <nav
          aria-label="Footer"
          className="site-footer__links"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}
        >
          {collectorDestinations.map(({ title, href }) => (
            <Link key={href} href={href} style={linkStyle}>{title}</Link>
          ))}
          <Link href="/guides/three-watch-collection" style={linkStyle}>Three-Watch Guide</Link>
          <Link href="/privacy" style={linkStyle}>Privacy</Link>
          <Link href="/terms" style={linkStyle}>Terms</Link>
          <Link href="/settings" style={linkStyle}>Settings</Link>
          {showAdmin && (
            <Link href="/admin" style={linkStyle}>
              Admin
            </Link>
          )}
        </nav>

        <span style={{ fontFamily: brand.font.sans, fontSize: brand.text.bodySm, fontWeight: 500, color: brand.colors.onDarkMuted }}>
          © 2026 Virtual Watchbox
        </span>
      </div>
    </footer>
  )
}
