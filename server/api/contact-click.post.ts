import { useSupabaseAdmin } from '~~/server/utils/supabase'
import { cleanAttribution } from '~~/server/utils/leadAttribution'
import { isTestClickId, sectionOfPath } from '~~/server/utils/contactClicks'
import { CLICK_REF_RE } from '~~/utils/leads'

// Stores one WhatsApp or phone click (plugins/contact-clicks.client.ts sends it with sendBeacon, so
// nobody waits for the answer). Table contact_clicks, written with the service-role key only: the
// table has no policy for the public key. Clicks with a gclid go to Google Ads through
// /api/ads/offline-conversions.csv.

const clip = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const KINDS = ['whatsapp', 'phone'] as const
const BOT_RE = /bot|crawler|spider|slurp|facebookexternalhit|preview/i

// A buyer clicks a few times; a burst from one address is a script. Per warm instance, as in
// /api/contact. The same button again within 30 s is one click: the browser keeps its reference for
// that time and sends nothing new, so every reference a WhatsApp message carries has its row.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 40
const hits = new Map<string, number[]>()
function overLimit (ip: string, now: number): boolean {
  const recent = (hits.get(ip) || []).filter(at => now - at < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (!times.some(at => now - at < WINDOW_MS)) hits.delete(key)
  }
  return recent.length > MAX_PER_WINDOW
}

export default defineEventHandler(async (event) => {
  const now = Date.now()
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  if (overLimit(ip, now)) {
    console.warn(`[contact-click] rate_limited ip=${ip}`)
    setResponseStatus(event, 429)
    return { ok: false }
  }
  if (BOT_RE.test(getRequestHeader(event, 'user-agent') || '')) return { ok: true, stored: false }

  const body = (await readBody(event).catch(() => null)) || {}
  const kind = KINDS.includes(body.kind) ? body.kind as typeof KINDS[number] : null
  const ref = clip(body.ref, 20)
  if (!kind || !CLICK_REF_RE.test(ref) || !ref.startsWith(kind === 'whatsapp' ? 'WA-' : 'TEL-')) {
    setResponseStatus(event, 400)
    return { ok: false }
  }

  const page = clip(body.page, 300) || '/'
  const placement = clip(body.placement, 40).replace(/[^\w-]/g, '') || 'page'
  const target = clip(body.target, 20).replace(/[^\d+]/g, '')
  const attribution = cleanAttribution(body.attribution)

  const country = clip(getRequestHeader(event, 'x-vercel-ip-country'), 2).toUpperCase().replace(/[^A-Z]/g, '') || null
  const row = {
    ref,
    kind,
    page,
    section: sectionOfPath(page),
    placement,
    target: target || null,
    gclid: attribution.gclid || null,
    gbraid: attribution.gbraid || null,
    wbraid: attribution.wbraid || null,
    utm_source: attribution.utm_source || null,
    utm_medium: attribution.utm_medium || null,
    utm_campaign: attribution.utm_campaign || null,
    utm_term: attribution.utm_term || null,
    utm_content: attribution.utm_content || null,
    attribution,
    consent_marketing: body.consent === true,
    country,
    is_test: isTestClickId(attribution.gclid)
  }

  const supabase = useSupabaseAdmin()
  if (!supabase) {
    console.warn(`[contact-click] not stored (no service-role key) ref=${ref}`)
    return { ok: true, stored: false }
  }
  const { error } = await supabase.from('contact_clicks').insert(row)
  if (error && error.code !== '23505') { // 23505: this reference is already stored
    console.warn(`[contact-click] insert failed ref=${ref}: ${error.message}`)
    return { ok: true, stored: false }
  }
  console.log(`[contact-click] ${kind} ref=${ref} section=${row.section} ad=${row.gclid || row.gbraid || row.wbraid ? 'yes' : 'no'}${row.is_test ? ' test' : ''}`)
  return { ok: true, stored: !error }
})
