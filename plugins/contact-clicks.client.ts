import { getAttribution, marketingAllowed } from '~/utils/attribution'
import { clickRef } from '~/utils/leads'
import { CLICK_DEDUP_MS, contactKind, withWaRef, type ContactKind } from '~/utils/contactClicks'

// Every WhatsApp (wa.me) and phone (tel:) link on the public pages: before the link opens, one
// non-blocking request (sendBeacon) stores the click on the server with the ad click id and UTM of
// the visit, whether or not cookies were accepted, and a WhatsApp message gets the click reference.
// The GA4 events (whatsapp_click, phone_click, quote_whatsapp_submit) stay as they are in GTM.
//
// Not counted: the dashboard (staff calling customers), and links marked data-no-click-log (the
// "Open WhatsApp" link after a quote request is sent: that request is already stored with its BX
// number and counted as quote_whatsapp_submit).

const ENDPOINT = '/api/contact-click'
const SEEN_KEY = 'bx_clicks'

type Seen = Record<string, { ref: string, at: number }>

let memory: Seen = {}
const readSeen = (): Seen => {
  try { return JSON.parse(sessionStorage.getItem(SEEN_KEY) || 'null') || memory } catch { return memory }
}
const writeSeen = (s: Seen) => {
  memory = s
  try { sessionStorage.setItem(SEEN_KEY, JSON.stringify(s)) } catch { /* private mode */ }
}

const send = (payload: Record<string, unknown>) => {
  const body = JSON.stringify(payload)
  let queued = false
  try { queued = !!navigator.sendBeacon?.(ENDPOINT, new Blob([body], { type: 'application/json' })) } catch { /* blocked */ }
  if (!queued) {
    try { fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {}) } catch { /* offline */ }
  }
}

// The href before a reference was added, per link: Vue may re-render a link with a new href
// (the Garsite page adds the trucks picked), and the reference is added again to that.
const original = new WeakMap<HTMLAnchorElement, { base: string, out: string }>()

const placementOf = (a: HTMLAnchorElement): string => {
  const own = a.dataset.wa
  if (own) return own.slice(0, 40)
  if (a.closest('header')) return 'header'
  if (a.closest('footer')) return 'footer'
  return 'page'
}

export default defineNuxtPlugin(() => {
  const onClick = (e: MouseEvent) => {
    if (e.type === 'auxclick' && e.button !== 1) return
    const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
    if (!a || a.hasAttribute('data-no-click-log')) return
    const path = window.location.pathname
    if (/^\/(en\/)?dashboard(\/|$)/.test(path)) return
    const saved = original.get(a)
    const base = saved && saved.out === a.href ? saved.base : a.href
    const kind: ContactKind | null = contactKind(base)
    if (!kind) return

    const placement = placementOf(a)
    // The same button: same kind, page, place and number. The message may change in between (the
    // Garsite page adds the trucks picked); within 30 s it is still the same click and reference.
    const key = `${kind}|${path}|${placement}|${base.split('?')[0]}`
    const now = Date.now()
    const seen = readSeen()
    for (const k of Object.keys(seen)) if (now - seen[k].at > CLICK_DEDUP_MS) delete seen[k]
    let ref = seen[key]?.ref
    if (!ref) {
      ref = clickRef(kind)
      seen[key] = { ref, at: now }
      writeSeen(seen)
      const target = kind === 'phone'
        ? base.replace(/^tel:/i, '').replace(/[^\d+]/g, '').slice(0, 20)
        : (new URL(base).pathname.replace(/\D/g, '') || '').slice(0, 20)
      send({ ref, kind, page: path.slice(0, 300), placement, target, attribution: getAttribution(), consent: marketingAllowed() })
    } else {
      writeSeen(seen)
    }

    if (kind === 'whatsapp') {
      const out = withWaRef(base, ref, !/^\/en(\/|$)/.test(path))
      if (out !== a.href) a.href = out
      original.set(a, { base, out: a.href })
    }
  }
  document.addEventListener('click', onClick, { capture: true })
  document.addEventListener('auxclick', onClick, { capture: true })
})
