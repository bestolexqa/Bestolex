import { ATTRIBUTION_KEYS } from '~~/utils/attribution'

// Where a visitor came from, as the browser sends it with a request (/api/contact) or a WhatsApp or
// phone click (/api/contact-click). Only known keys, short strings: the browser sends this, so it is
// never trusted further.
const ATTR_EXTRA = ['landing_page', 'referrer', 'first_seen', 'returning', 'visit_landing_page', 'submit_page'] as const

export function cleanAttribution (raw: unknown): Record<string, string> {
  const out: Record<string, string> = {}
  if (!raw || typeof raw !== 'object') return out
  for (const k of [...ATTRIBUTION_KEYS, ...ATTR_EXTRA]) {
    const v = (raw as Record<string, unknown>)[k]
    const s = typeof v === 'string' ? v.trim().slice(0, 500) : ''
    if (s) out[k] = s
  }
  return out
}
