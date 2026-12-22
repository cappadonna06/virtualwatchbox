/**
 * Virtual Watchbox — Brand & Design Tokens
 *
 * Single source of truth for all visual constants used in inline styles.
 * See docs/DESIGN_SYSTEM.md for usage guidance.
 */

import type { CSSProperties } from 'react'

export const brand = {
  watchbox: {
    ashWood: 'rgb(216, 201, 178)',
    lightLiningShadow: 'inset 0 2px 10px rgba(26,20,16,0.15)',
    contactShadow: 'drop-shadow(0 1px 1px rgba(26,20,16,0.38)) drop-shadow(1px 3px 3px rgba(26,20,16,0.30))',
    cushionMask: 'linear-gradient(to bottom, transparent 2%, black 10%, black 90%, transparent 98%)',
  },

  colors: {
    bg: '#FFFFFF',
    slot: '#F8F9F8',
    ink: '#202321',
    inkSoft: '#3A433D',
    muted: '#626A63',
    mutedDark: '#4D5850',
    faint: '#7A857C',
    paper: '#F1F2F1',
    paperWarm: '#E9EDE9',
    primary: '#652B40',
    primaryHover: '#7D3B54',
    primarySoft: '#F5EDF0',
    primaryLine: '#D8BEC9',
    signal: '#743C48',
    signalOnDark: '#F0C7D8',
    // Legacy accent keys are kept for existing selection, action and chart callers.
    gold: '#D2B0BF',
    goldDeep: '#652B40',
    goldWash: 'rgba(101,43,64,0.07)',
    goldLine: 'rgba(101,43,64,0.28)',
    dark: '#252D28',
    trayStart: '#C99A5B',
    trayEnd: '#B6863F',
    white: '#FFFFFF',
    border: '#DCE0DC',
    borderMid: '#D2D8D2',
    borderLight: '#B7C0B7',
    borderSlot: '#ABB8AE',
    heroDark1: '#252D28',
    heroDark2: '#1D2520',
    onDark: '#FFFFFF',
    onDarkMuted: '#E9D6DF',
    placeholderStart: '#F1F2F1',
    placeholderEnd: '#E3E7E3',
  },

  /** Ownership status badge colors */
  status: {
    owned:          { bg: '#E8F4E8', text: '#2D6A2D' },
    forSale:        { bg: '#FFF8E6', text: '#8A6A10' },
    recentlyAdded:  { bg: '#E8F0FA', text: '#1A4A8A' },
    needsService:   { bg: '#FFF3E0', text: '#8A5010' },
  },

  /** Watch condition badge colors */
  condition: {
    unworn:    { bg: '#E8F4E8', text: '#2D6A2D' },
    likeNew:   { bg: '#EDF4E8', text: '#3A6A2D' },
    excellent: { bg: '#FFF8E6', text: '#8A6A10' },
    good:      { bg: '#FDF0E0', text: '#8A5010' },
    fair:      { bg: '#FAE8E8', text: '#8A2020' },
  },

  /**
   * Strap-fit compatibility palette (Feature 7 / Strap Drawer).
   * `fits` / `excluded` / `unknown` tint the card footer dot + sidebar rows;
   * `destructive` is the delete-action ink.
   */
  fit: {
    fits:        { bg: '#EDF4E8', text: '#3A6A2D', dot: '#3A6A2D' },
    excluded:    { bg: '#F3EEE7', text: '#A89880', dot: '#D4CBBF' },
    unknown:     { bg: '#FBF3DC', text: '#8A6A10', dot: '#C9A84C' },
    destructive: '#8A2020',
    /** Lug-width spec badge */
    widthBadge:  { bg: '#E9EDE9', text: '#385647', border: 'rgba(101,43,64,0.28)' },
    /** Plain spec badge — material / style */
    plainBadge:  { bg: '#F1F2F1', text: '#626A63' },
  },

  /**
   * Service Room status palette — overdue / due-soon / on-track.
   * Each carries a tinted pill (bg/fg) plus a saturated dot/track color for
   * the Service Horizon markers and timeline rails.
   */
  serviceStatus: {
    overdue: { bg: '#FAE8E8', fg: '#8A2020', dot: '#B23A3A', track: '#C25151' },
    due:     { bg: '#FFF3E0', fg: '#8A5010', dot: '#C98A2A', track: '#D69A3A' },
    ok:      { bg: '#E8F4E8', fg: '#2D6A2D', dot: '#5A9A5A', track: '#7BAE7B' },
  },

  /** Warranty countdown chip palette */
  warranty: {
    soon:    { bg: '#FFF8E6', fg: '#8A6A10' },
    active:  { bg: '#E8F0FA', fg: '#1A4A8A' },
    expired: { bg: '#F2EEE7', fg: '#A89880' },
  },

  /** Ownership chips (Box / Papers present-vs-absent) in the dossier strip */
  ownershipChip: {
    presentBg:     '#EEF5EC',
    presentBorder: '#DCEBD8',
    absentBg:      '#F7F2EA',
  },

  /** Service Horizon overdue-zone tint (derived from the overdue dot color) */
  serviceHorizon: {
    overdueZoneBg:     'rgba(178,58,58,0.05)',
    overdueZoneBorder: 'rgba(178,58,58,0.16)',
  },

  /** Papers & Provenance document-tile tints, keyed by document photo type */
  docTint: {
    receipt:        '#8A6A10',
    warranty_card:  '#1A4A8A',
    service_record: '#2D6A2D',
    box_papers:     '#8A5010',
  },

  font: {
    /** Baskervville, display and editorial titles */
    serif: 'var(--font-display)',
    /** Geist, interface and text */
    sans: 'var(--font-ui)',
  },

  /**
   * Type scale (px) — Readability pass. Hard 11px floor for any real text.
   * Display roles use the serif; body/label/price roles use the sans.
   * Source of truth for new code; legacy inline sizes migrate toward these.
   */
  text: {
    /** Hero H1 */
    hero:       'clamp(52px, 5.9vw, 84px)',
    /** Section H2 */
    h2:         'clamp(30px, 3.4vw, 46px)',
    /** Page masthead title — one per page; sits below the homepage hero */
    pageTitle:  'clamp(32px, 4vw, 48px)',
    /** H3 / sidebar title */
    h3:          26,
    /** Card title */
    cardTitle:   21,
    /** Lead / intro copy */
    lead:        18,
    /** Body default */
    body:        15,
    /** Caption — paragraph floor */
    bodySm:      14,
    /** Small body / dense UI */
    bodyXs:      13,
    /** Uppercase UI label */
    label:       12,
    /** Smallest label — hard floor, tertiary only */
    labelSm:     11,
    /** Large price */
    priceLg:     27,
    /** Price */
    price:       20,
    /** Small price */
    priceSm:     18,
  },

  /** Border radius scale (px) */
  radius: {
    btn:    4,
    sm:     4,
    md:     6,
    lg:     10,
    xl:     12,
    pill:   20,
    circle: 9999,
  },

  /** Box shadow scale */
  shadow: {
    xs:   '0 1px 4px rgba(26,20,16,0.04)',
    sm:   '0 1px 4px rgba(26,20,16,0.05)',
    md:   '0 4px 16px rgba(26,20,16,0.08)',
    menu: '0 14px 32px rgba(26,20,16,0.12), 0 3px 10px rgba(26,20,16,0.06)',
    lg:   '0 4px 24px rgba(26,20,16,0.06)',
    xl:   '0 8px 24px rgba(26,20,16,0.13)',
    drop: 'drop-shadow(0 8px 16px rgba(26,20,16,0.10))',
    gold: '0 0 0 1px rgba(101,43,64,0.28), 0 4px 14px rgba(101,43,64,0.08)',
  },

  /** Transition shorthand strings */
  transition: {
    fast:   '0.15s ease',
    base:   '0.18s ease',
    slide:  '0.2s ease',
    sheet:  '0.28s cubic-bezier(0.32, 0.72, 0, 1)',
    smooth: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  },

  /** Z-index stack */
  zIndex: {
    nav:       100,
    dropdown:  110,
    sidebar:    40,
    backdrop:   30,
    overflow:  191,
  },

  controls: {
    dropdown: {
      minWidth: 168,
      triggerHeight: 40,
      menuOffset: 8,
      menuPadding: 6,
      optionMinHeight: 36,
    },
    iconButton: {
      size: 36,
      svgSize: 16,
      radius: 6,
    },
  },

  /**
   * Strap Studio surface (Feature 7). Light product-photography canvas (the
   * straps/watches are shot on white) with the site's cream + ink + gold
   * palette. Values mirror colors.* so the Studio stays in the brand system.
   */
  studio: {
    /** Page canvas — site cream with a faint white halo behind the watch. */
    canvas: '#F8F9F8',
    /** Flat background fallback (matches colors.bg). */
    void: '#F8F9F8',
    /** Panels / trays / dropdowns / sheets. */
    panel: '#FFFFFF',
    panelSolid: '#FFFFFF',
    /** Hairline borders (mirror colors.borderLight / colors.border). */
    hairline: '#B7C0B7',
    hairlineSoft: '#DCE0DC',
    /** Text tiers (mirror colors.ink / inkSoft / muted). */
    textHi: '#202321',
    textMid: '#3A433D',
    textLow: '#626A63',
    /** Soft warm shadow beneath the composite. */
    compositeShadow: '0 24px 44px rgba(26,20,16,0.14)',
  },
} as const

/**
 * Page masthead type system — eyebrow -> serif title -> subtitle.
 * One canonical treatment for every page title. Spread into inline styles,
 * or use <PageMasthead/>. The *OnDark variants are for dark-surface mastheads.
 */
const mastheadEyebrow: CSSProperties = {
  fontFamily: brand.font.sans,
  fontSize: brand.text.label,
  fontWeight: 600,
  letterSpacing: 0,
  textTransform: 'none',
  color: brand.colors.muted,
}
const mastheadTitle: CSSProperties = {
  fontFamily: brand.font.serif,
  fontSize: brand.text.pageTitle,
  fontWeight: 500,
  lineHeight: 1.12,
  letterSpacing: '-0.01em',
  color: brand.colors.ink,
  margin: 0,
}
const mastheadSubtitle: CSSProperties = {
  fontFamily: brand.font.sans,
  fontSize: brand.text.body,
  fontWeight: 400,
  lineHeight: 1.6,
  color: brand.colors.muted,
  margin: 0,
}
export const masthead: Record<
  'eyebrow' | 'title' | 'subtitle' | 'titleOnDark' | 'subtitleOnDark',
  CSSProperties
> = {
  eyebrow: mastheadEyebrow,
  title: mastheadTitle,
  subtitle: mastheadSubtitle,
  titleOnDark: { ...mastheadTitle, color: brand.colors.onDark },
  subtitleOnDark: { ...mastheadSubtitle, color: brand.colors.onDarkMuted },
}
