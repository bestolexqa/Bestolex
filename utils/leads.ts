// Shared by the product quote form, the contact form and /api/contact (item 21 in the plan:
// fewer required fields, plus request type, product and project location).

export const REQUEST_TYPES = [
  { id: 'quote', ar: 'عرض سعر', en: 'Quotation' },
  { id: 'site-survey', ar: 'معاينة موقع', en: 'Site survey' },
  { id: 'maintenance', ar: 'صيانة أو قطع غيار', en: 'Maintenance or spare parts' },
  { id: 'technical', ar: 'استفسار فني', en: 'Technical question' },
  { id: 'sourcing', ar: 'توريد حسب الطلب', en: 'Sourcing on request' },
  { id: 'other', ar: 'أخرى', en: 'Other' }
] as const

export type RequestTypeId = typeof REQUEST_TYPES[number]['id']

export function requestTypeLabel(id: string | undefined, locale: string = 'ar'): string {
  const t = REQUEST_TYPES.find(r => r.id === id)
  if (!t) return ''
  return locale === 'ar' ? t.ar : t.en
}

// WhatsApp deep link to the primary number with a prefilled message.
export function whatsappLink(text: string): string {
  return `https://wa.me/97451505014?text=${encodeURIComponent(text)}`
}

// Ready-made WhatsApp message for the gold-mining pages (mining-campaign request list, 3 Dec 2026):
// what is asked for, two blank lines the buyer fills in (country and capacity), the page link, and
// a short reference that tells sales which page and which source the chat came from.
export function miningWaText (o: { ar: boolean, item: string, code?: string, url: string, ref: string }): string {
  const what = o.code ? (o.ar ? `${o.item}، كود ${o.code}` : `${o.item}, code ${o.code}`) : o.item
  return o.ar
    ? `السلام عليكم، أريد عرض سعر لـ ${what}.\nالدولة: \nالطاقة المطلوبة: \n${o.url}\nالمرجع: ${o.ref}`
    : `Hello, I would like a quote for ${what}.\nCountry: \nRequired capacity: \n${o.url}\nRef: ${o.ref}`
}

// Request number shown to the visitor, put in the mail subject and stored with the lead, so
// sales, the database and the visitor refer to the same request (strategy 2027, 07).
// Doha date + 6 random characters, e.g. BX-261202-K7Q2XM. The browser makes one for a WhatsApp
// request, so the WhatsApp message and the stored lead carry the same number.
export const REQUEST_ID_RE = /^BX-\d{6}-[A-Z0-9]{6}$/

export function requestNumber (): string {
  const d = new Date(Date.now() + 3 * 3600 * 1000).toISOString().slice(2, 10).replace(/-/g, '')
  const rnd = (globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2) + Date.now().toString(36))
    .replace(/[^a-z0-9]/gi, '').slice(-6).toUpperCase()
  return `BX-${d}-${rnd.padStart(6, '0')}`
}
