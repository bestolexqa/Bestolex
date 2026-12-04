// WhatsApp and phone clicks counted on the server (contact-click request from the ads project,
// 4 Dec 2026). Google Ads recorded 41 ad clicks on 1–3 Dec and GA4 one google / cpc session: a
// visitor who refuses cookies never reaches GA4, so a WhatsApp click of theirs never reached Google
// Ads as a conversion. Each click is now stored with the ad click id (gclid) the visit came with,
// and a daily file uploads the clicks that have one to Google Ads as offline conversions.
//
// Shared by plugins/contact-clicks.client.ts and the two server routes.

export type ContactKind = 'whatsapp' | 'phone'

// Conversion actions in Google Ads (created there once, as "Import from clicks").
export const OFFLINE_CONVERSION_NAME: Record<ContactKind, string> = {
  whatsapp: 'Lead - WhatsApp click (Offline)',
  phone: 'Lead - Phone click (Offline)'
}

// Two clicks by the same visitor on the same button within this time are one click.
export const CLICK_DEDUP_MS = 30 * 1000

const WA_HOST_RE = /^(wa\.me|api\.whatsapp\.com|(www\.)?whatsapp\.com)$/i

export function contactKind (href: string): ContactKind | null {
  if (/^tel:/i.test(href)) return 'phone'
  try {
    const u = new URL(href)
    if (/^https?:$/.test(u.protocol) && WA_HOST_RE.test(u.hostname)) return 'whatsapp'
  } catch { /* not a URL */ }
  return null
}

// Same encoding as whatsappLink() in utils/leads.ts: encodeURIComponent, never "+" for spaces.
function setText (href: string, text: string): string {
  const u = new URL(href)
  const rest = [...u.searchParams.entries()].filter(([k]) => k !== 'text')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
  return `${u.origin}${u.pathname}?${[...rest, `text=${encodeURIComponent(text)}`].join('&')}`
}

// Puts the click reference in a ready-made WhatsApp message. A message that already has a
// reference line (the gold-mining messages: "المرجع: BXC-05 · AD") gets the number added to it;
// any other message gets a last line; a link with no message gets a greeting and the line.
export function withWaRef (href: string, ref: string, ar: boolean): string {
  let text = ''
  try { text = new URL(href).searchParams.get('text') || '' } catch { return href }
  const lines = text ? text.split('\n') : []
  const i = lines.findIndex(l => /^(المرجع|Ref)\s*:/.test(l.trim()))
  const label = ar ? 'المرجع: ' : 'Ref: '
  if (i >= 0) lines[i] = `${lines[i].trimEnd()} · ${ref}`
  else if (lines.length) lines.push(`${label}${ref}`)
  else lines.push(ar ? 'مرحباً بيستوليكس،' : 'Hello Bestolex,', `${label}${ref}`)
  return setText(href, lines.join('\n'))
}
