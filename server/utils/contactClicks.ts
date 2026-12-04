import { productView } from '~~/server/utils/catalog'

// Section of the site a click came from, the same ids as the "section" of the quote events
// (docking_systems, waste_management, perimeter_protection, industrial_doors, other_products,
// energy_solutions, gold_mining, sourcing), plus quote, blog and general for the other pages.
export function sectionOfPath (path: string): string {
  const p = (path.split('?')[0] || '/').replace(/^\/en(?=\/|$)/, '') || '/'
  if (/^\/gold-mining(\/|$)/.test(p)) return 'gold_mining'
  if (/^\/sourcing(\/|$)/.test(p)) return 'sourcing'
  if (/^\/quote(\/|$)/.test(p)) return 'quote'
  if (/^\/blog(\/|$)/.test(p)) return 'blog'
  let m = p.match(/^\/products\/category\/([\w-]+)/)
  if (m) return m[1].replace(/-/g, '_')
  m = p.match(/^\/products\/([\w-]+)/)
  if (m) {
    const id = productView(m[1])?.category?.id
    if (id) return String(id).replace(/-/g, '_')
  }
  return 'general'
}

// EU and EEA countries, the United Kingdom and Switzerland: Google's EU user consent policy covers
// visitors there, so their clicks go to Google Ads only when they accepted marketing cookies.
// Country from Vercel's x-vercel-ip-country header; no IP address is stored.
export const CONSENT_REQUIRED_COUNTRIES = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU',
  'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH'
])

// A test click: gclid starting with TEST (acceptance tests use ?gclid=TEST-CLAUDE-…).
export const isTestClickId = (gclid?: string | null) => /^test/i.test(String(gclid || ''))
