// lib/serviceRoom/dossier.ts — build & download a branded, print-ready service
// dossier (whole collection or a single watch). Client-side only.

import { brand } from '@/lib/brand'
import { brandIdentity } from '@/lib/brandIdentity'
import {
  ACQ_LABEL, docTypeMeta, formatCost, formatDate, lastFullService, lifetimeCostCents,
  serviceStatus, serviceTypeMeta, warrantyStatus, type ServiceWatch,
} from '@/lib/serviceRoom/derive'

const esc = (s: unknown): string =>
  String(s == null ? '' : s).replace(/[&<>"]/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] ?? c
  ))

function watchSection(sw: ServiceWatch, now: Date): string {
  const w = sw.watch
  const st = serviceStatus(sw, now)
  const lf = lastFullService(sw)
  const ws = warrantyStatus(sw, now)
  const records = [...sw.records].sort((a, b) => (a.serviceDate < b.serviceDate ? 1 : -1))

  const rows = records.map(r => `
    <tr>
      <td class="dt">${esc(formatDate(r.serviceDate))}</td>
      <td><strong>${esc(serviceTypeMeta(r.serviceType).label)}</strong>${r.notes ? `<div class="note">${esc(r.notes)}</div>` : ''}</td>
      <td>${esc(r.provider ?? 'Unspecified')}</td>
      <td class="num">${r.cost ? esc(formatCost(r.cost)) : '—'}</td>
    </tr>`).join('')

  const docs = sw.documents.map(d => {
    const type = d.photoType as string
    const label = d.caption?.trim() || docTypeMeta(type).label
    return `<li><span class="dtag">${esc(docTypeMeta(type).label)}</span> ${esc(label)} <span class="muted">· ${esc(formatDate(d.takenAt || d.createdAt))}</span></li>`
  }).join('')

  return `
  <section class="watch">
    <div class="whead">
      <div>
        <div class="brand">${esc(w.brand)}</div>
        <h2>${esc(w.model)}</h2>
        <div class="muted">Ref. ${esc(w.reference)} · ${esc(w.caseSizeMm)}mm · ${esc(w.caseMaterial)} · ${esc(w.movement)}</div>
      </div>
      <div class="status ${st.key}">${esc(st.label)} · ${esc(formatDate(st.due, { year: 'numeric', month: 'short' }))}</div>
    </div>

    <div class="summary">
      <div><span class="lbl">Acquired</span>${esc(formatDate(w.purchaseDate))}${w.acquisitionMethod ? ` · ${esc(ACQ_LABEL[w.acquisitionMethod])}` : ''}</div>
      <div><span class="lbl">Last full service</span>${lf ? esc(formatDate(lf.serviceDate)) : 'Never'}</div>
      <div><span class="lbl">Service interval</span>${esc(sw.intervalYears)} years</div>
      <div><span class="lbl">Lifetime upkeep</span>${esc(formatCost(lifetimeCostCents(sw)))}</div>
      <div><span class="lbl">Box &amp; papers</span>${w.hasBox ? 'Box' : 'No box'} · ${w.hasPapers ? 'Papers' : 'No papers'}</div>
      <div><span class="lbl">Warranty</span>${ws ? (ws.key === 'expired' ? 'Expired ' : 'Valid to ') + esc(formatDate(ws.date)) : '—'}</div>
    </div>

    <h3>Service history</h3>
    <table>
      <thead><tr><th>Date</th><th>Service</th><th>Provider</th><th class="num">Cost</th></tr></thead>
      <tbody>${rows || '<tr><td colspan="4" class="muted">No service logged.</td></tr>'}</tbody>
    </table>

    <h3>Papers &amp; provenance</h3>
    <ul class="docs">${docs || '<li class="muted">No documents on file.</li>'}</ul>
  </section>`
}

export function downloadDossier(watches: ServiceWatch[], filename: string, now: Date = new Date()): void {
  if (typeof window === 'undefined' || watches.length === 0) return
  const totalCost = watches.reduce((s, w) => s + lifetimeCostCents(w), 0)
  const isAll = watches.length > 1
  const title = isAll ? 'Collection Service Record' : `${watches[0].watch.brand} ${watches[0].watch.model}`

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8">
<title>${esc(isAll ? 'Collection Service Dossier' : `${watches[0].watch.brand} ${watches[0].watch.model} — Dossier`)}</title>
<link href="https://fonts.googleapis.com/css2?family=Baskervville&family=Geist:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Geist', sans-serif; color: ${brand.colors.ink}; background: ${brand.colors.white}; padding: 48px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .doc { max-width: 820px; margin: 0 auto; }
  .top { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid ${brand.colors.ink}; padding-bottom: 18px; margin-bottom: 6px; }
  .doctype { margin-top: 10px; font-size: 13px; color: ${brand.colors.muted}; }
  .top h1 { font-family: 'Baskervville', serif; font-size: 40px; font-weight: 400; line-height: 1; margin-top: 6px; }
  .vw { width: 64px; height: 36px; flex-shrink: 0; }
  .meta { font-size: 11px; color: ${brand.colors.muted}; margin: 14px 0 26px; }
  .watch { margin-bottom: 38px; padding-bottom: 30px; border-bottom: 1px solid ${brand.colors.border}; page-break-inside: avoid; }
  .whead { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; margin-bottom: 16px; }
  .brand { font-size: 12px; font-weight: 600; color: ${brand.colors.muted}; }
  .whead h2 { font-family: 'Baskervville', serif; font-size: 28px; font-weight: 400; line-height: 1.05; margin: 2px 0 4px; }
  .muted { color: ${brand.colors.muted}; }
  .status { font-size: 11px; font-weight: 600; padding: 5px 12px; border-radius: 20px; white-space: nowrap; }
  .status.ok { background: #E8F4E8; color: #2D6A2D; } .status.due { background: #FFF3E0; color: #8A5010; } .status.overdue { background: #FAE8E8; color: #8A2020; }
  .summary { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px 24px; background: ${brand.colors.paper}; border-top: 1px solid ${brand.colors.border}; border-bottom: 1px solid ${brand.colors.border}; padding: 16px 20px; margin-bottom: 22px; font-size: 13px; }
  .summary .lbl { display: block; font-size: 11px; font-weight: 500; color: ${brand.colors.muted}; margin-bottom: 3px; }
  h3 { font-family: 'Baskervville', serif; font-size: 19px; font-weight: 400; margin: 18px 0 10px; }
  table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
  th { text-align: left; font-size: 11px; font-weight: 500; color: ${brand.colors.muted}; padding: 6px 10px; border-bottom: 1px solid ${brand.colors.border}; }
  td { padding: 9px 10px; border-bottom: 1px solid ${brand.colors.border}; vertical-align: top; }
  td.dt { white-space: nowrap; color: ${brand.colors.muted}; } .num { text-align: right; white-space: nowrap; }
  .note { font-size: 11px; color: ${brand.colors.muted}; margin-top: 3px; line-height: 1.45; }
  ul.docs { list-style: none; font-size: 12.5px; } ul.docs li { padding: 6px 0; border-bottom: 1px solid ${brand.colors.border}; }
  .dtag { display: inline-block; font-size: 11px; font-weight: 600; color: ${brand.colors.primary}; min-width: 96px; }
  .totals { display: flex; justify-content: space-between; align-items: center; background: ${brand.colors.primary}; color: ${brand.colors.white}; border-radius: 4px; padding: 16px 22px; margin-top: 8px; }
  .totals .big { font-family: 'Baskervville', serif; font-size: 26px; color: ${brand.colors.onDark}; }
  .foot { margin-top: 26px; font-size: 10px; letter-spacing: 0.06em; color: ${brand.colors.muted}; text-align: center; }
  @media print { body { padding: 0; background: ${brand.colors.white}; } .doc { max-width: none; } }
</style></head>
<body><div class="doc">
  <div class="top">
    <div><h1>${esc(title)}</h1>${isAll ? '' : '<p class="doctype">Service record</p>'}</div>
    <svg class="vw" role="img" aria-label="Virtual Watchbox" viewBox="0 0 ${brandIdentity.mark.width} ${brandIdentity.mark.height}"><path d="${brandIdentity.mark.path}" fill="${brand.colors.primary}" /></svg>
  </div>
  <div class="meta">Generated ${esc(formatDate(now))} · ${watches.length} piece${watches.length === 1 ? '' : 's'} · Lifetime upkeep ${esc(formatCost(totalCost))}</div>
  ${watches.map(w => watchSection(w, now)).join('')}
  ${isAll ? `<div class="totals"><span>Total lifetime maintenance across ${watches.length} pieces</span><span class="big">${esc(formatCost(totalCost))}</span></div>` : ''}
  <div class="foot">Virtual Watchbox · virtualwatchbox.com</div>
</div></body></html>`

  const blob = new Blob([html], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = (filename || 'service-dossier').replace(/[^a-z0-9-]+/gi, '-') + '.html'
  document.body.appendChild(a)
  a.click()
  setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url) }, 100)
}
