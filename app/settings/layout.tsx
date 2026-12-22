import type { ReactNode } from 'react'
import { privatePageMetadata } from '@/lib/siteMetadata'

export const metadata = { ...privatePageMetadata, title: 'Settings' }

export default function SettingsLayout({ children }: { children: ReactNode }) {
  return children
}
