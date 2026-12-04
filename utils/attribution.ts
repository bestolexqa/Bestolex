// Where a visitor came from, sent with every form request and stored in
// quote_requests.attribution. Needed to report requests by source and country, and later to
// import qualified leads and deals into Google Ads (mining-campaign request list, 3 Dec 2026).
//
// - Kept in sessionStorage for the visit. It leaves the browser only when the visitor sends a
//   form, the same data Google's url_passthrough keeps in the URL when cookies are refused.
// - Copied to localStorage (90 days) only when the visitor accepted marketing cookies, so a
//   request sent on a later visit still carries the ad click.
// - A new click id or UTM in the URL replaces the stored one (last paid touch); the landing
//   page is the first page of that touch.

export const ATTRIBUTION_KEYS = [
  'gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'
] as const

export type Attribution = Partial<Record<typeof ATTRIBUTION_KEYS[number] | 'landing_page' | 'referrer' | 'first_seen' | 'returning' | 'visit_landing_page', string>>

const SESSION_KEY = 'bx_attr'
const LOCAL_KEY = 'bx_attr_90d'
const MAX_AGE = 90 * 24 * 3600 * 1000

const read = (store: Storage, key: string): Attribution | null => {
  try {
    const v = JSON.parse(store.getItem(key) || 'null')
    return v && typeof v === 'object' ? v : null
  } catch { return null }
}
const write = (store: Storage, key: string, v: unknown) => {
  try { store.setItem(key, JSON.stringify(v)) } catch { /* private mode or full storage */ }
}
// True when the visitor accepted marketing cookies (also stored with a contact click).
export const marketingAllowed = () => {
  try { return !!JSON.parse(localStorage.getItem('bestolex_cookie_consent') || 'null')?.marketing } catch { return false }
}

// Called once when the app starts in the browser.
export function captureAttribution () {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  const fromUrl: Attribution = {}
  for (const k of ATTRIBUTION_KEYS) {
    const v = url.searchParams.get(k)
    if (v) fromUrl[k] = v.slice(0, 300)
  }
  const hasTouch = Object.keys(fromUrl).length > 0
  let current = read(sessionStorage, SESSION_KEY)

  if (!current || hasTouch) {
    let ref = ''
    try {
      const r = document.referrer ? new URL(document.referrer) : null
      if (r && r.hostname !== url.hostname) ref = (r.origin + r.pathname).slice(0, 300)
    } catch { /* bad referrer */ }
    current = { ...fromUrl, landing_page: (url.pathname + url.search).slice(0, 500), referrer: ref, first_seen: new Date().toISOString() }
    // No new touch in this visit: reuse a saved ad click from an earlier visit, if any.
    if (!hasTouch) {
      const saved = read(localStorage, LOCAL_KEY)
      if (saved && Date.now() - Date.parse(saved.first_seen || '') < MAX_AGE) {
        current = { ...saved, returning: '1', visit_landing_page: current.landing_page }
      }
    }
    write(sessionStorage, SESSION_KEY, current)
  }
  if (hasTouch && marketingAllowed()) write(localStorage, LOCAL_KEY, current)
}

// Sent with a request. submit_page is the page the form was sent from.
export function getAttribution (): Attribution & { submit_page?: string } {
  if (typeof window === 'undefined') return {}
  const a = read(sessionStorage, SESSION_KEY) || {}
  // Consent given after landing: keep the touch for a later visit too.
  if (!a.returning && ATTRIBUTION_KEYS.some(k => a[k]) && marketingAllowed()) write(localStorage, LOCAL_KEY, a)
  return { ...a, submit_page: (window.location.pathname + window.location.search).slice(0, 500) }
}

// A short tag for the reference line of a ready-made WhatsApp message, so sales can tell an ad
// click from a search or social visit without seeing any identifier: AD (Google Ads click id or a
// paid UTM medium), the UTM source (e.g. FACEBOOK), SEARCH (a search-engine referrer), AI (an
// AI assistant referrer) or WEB. A UTM campaign, when there is one, follows the tag.
const SEARCH_RE = /(^|\.)(google|bing|yahoo|duckduckgo|yandex|baidu)\./
const AI_RE = /(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com)/
export function sourceTag (): string {
  if (typeof window === 'undefined') return 'WEB'
  const a = read(sessionStorage, SESSION_KEY) || {}
  const clean = (s?: string) => String(s || '').replace(/[^\w-]/g, '').slice(0, 24)
  let tag = 'WEB'
  if (a.gclid || a.gbraid || a.wbraid || /^(cpc|ppc|paid|paidsearch|display)$/i.test(a.utm_medium || '')) tag = 'AD'
  else if (a.utm_source) tag = clean(a.utm_source).toUpperCase() || 'WEB'
  else if (AI_RE.test(a.referrer || '')) tag = 'AI'
  else {
    try { if (a.referrer && SEARCH_RE.test(new URL(a.referrer).hostname)) tag = 'SEARCH' } catch { /* bad referrer */ }
  }
  const camp = clean(a.utm_campaign)
  return camp ? `${tag}/${camp}` : tag
}
