import { useSupabaseAdmin } from '~~/server/utils/supabase'
import { isAdminRequest, safeEqual } from '~~/server/utils/adminAuth'
import { CONSENT_REQUIRED_COUNTRIES, isTestClickId } from '~~/server/utils/contactClicks'
import { OFFLINE_CONVERSION_NAME, type ContactKind } from '~~/utils/contactClicks'

// Daily upload file for Google Ads (Goals > Conversions > Uploads > Schedule, source HTTPS):
// the WhatsApp and phone clicks that came with a gclid, in Google's "conversions from clicks"
// template. Google Ads skips a row it already has (same click id, conversion name and time), so
// each file carries the last 7 days; ?days=1…90 changes that.
//
// Access: a signed-in dashboard session, or HTTP Basic with ADS_EXPORT_USER and
// ADS_EXPORT_PASSWORD (16+ characters), which the owner sets in Vercel and types into Google Ads.
// Without them the file is closed to everyone but the dashboard.

function basicAuthOk (header: string | undefined): boolean {
  const user = (process.env.ADS_EXPORT_USER || '').trim()
  const pass = (process.env.ADS_EXPORT_PASSWORD || '').trim()
  if (!user || pass.length < 16 || !header?.startsWith('Basic ')) return false
  const [u, ...rest] = Buffer.from(header.slice(6), 'base64').toString('utf8').split(':')
  return safeEqual(u || '', user) && safeEqual(rest.join(':'), pass)
}

// Conversion time in Doha (UTC+3, no daylight saving), with "Parameters:TimeZone=Asia/Qatar".
const dohaTime = (iso: string) => new Date(Date.parse(iso) + 3 * 3600 * 1000).toISOString().slice(0, 19).replace('T', ' ')
const csv = (v: string | number) => {
  const s = String(v)
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

export default defineEventHandler(async (event) => {
  setHeader(event, 'Cache-Control', 'no-store')
  setHeader(event, 'X-Robots-Tag', 'noindex, nofollow')
  if (!isAdminRequest(event) && !basicAuthOk(getRequestHeader(event, 'authorization'))) {
    setHeader(event, 'WWW-Authenticate', 'Basic realm="Bestolex Google Ads upload", charset="UTF-8"')
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }

  const supabase = useSupabaseAdmin()
  if (!supabase) throw createError({ statusCode: 503, statusMessage: 'Database not configured' })

  const days = Math.min(90, Math.max(1, Number(getQuery(event).days) || 7))
  const since = new Date(Date.now() - days * 24 * 3600 * 1000).toISOString()
  const { data, error } = await supabase
    .from('contact_clicks')
    .select('kind, gclid, created_at, country, consent_marketing, is_test')
    .gte('created_at', since)
    .not('gclid', 'is', null)
    .eq('is_test', false)
    .order('created_at', { ascending: true })
    .limit(5000)
  if (error) {
    console.warn(`[ads-export] read failed: ${error.message}`)
    throw createError({ statusCode: 502, statusMessage: 'Read failed' })
  }

  const rows = (data || []).filter((r: any) =>
    r.gclid && !isTestClickId(r.gclid) &&
    !(CONSENT_REQUIRED_COUNTRIES.has(r.country || '') && !r.consent_marketing))

  const lines = [
    'Parameters:TimeZone=Asia/Qatar',
    'Google Click ID,Conversion Name,Conversion Time,Conversion Value,Conversion Currency',
    ...rows.map((r: any) => [
      csv(r.gclid),
      csv(OFFLINE_CONVERSION_NAME[r.kind as ContactKind]),
      dohaTime(r.created_at),
      1,
      'USD'
    ].join(','))
  ]
  setHeader(event, 'Content-Type', 'text/csv; charset=utf-8')
  setHeader(event, 'Content-Disposition', 'inline; filename="offline-conversions.csv"')
  return lines.join('\r\n') + '\r\n'
})
