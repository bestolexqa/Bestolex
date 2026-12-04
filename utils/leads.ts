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

// Reference for a WhatsApp or phone click (contact-click request from the ads project, 4 Dec 2026):
// the same Doha date + 6 characters as a request number, with WA or TEL instead of BX so it is never
// mistaken for a stored quote request. A WhatsApp click puts it in the ready-made message, so sales
// can match the chat to the stored click (table contact_clicks).
export const CLICK_REF_RE = /^(WA|TEL)-\d{6}-[A-Z0-9]{6}$/

export function clickRef (kind: 'whatsapp' | 'phone'): string {
  return requestNumber().replace(/^BX/, kind === 'whatsapp' ? 'WA' : 'TEL')
}

// Quote-request statuses on the dashboard (merged proposal, approved 4 Dec 2026). "completed" is the old
// last step, kept so a row saved with it still shows a label.
export const LEAD_STATUSES = [
  { id: 'new', ar: 'جديد', cls: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300' },
  { id: 'contacted', ar: 'تم التواصل', cls: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300' },
  { id: 'qualified', ar: 'مؤهَّل', cls: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300' },
  { id: 'quoted', ar: 'أُرسل العرض', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' },
  { id: 'won', ar: 'رُبح', cls: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300' },
  { id: 'lost', ar: 'خُسر', cls: 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200' }
] as const
const LEGACY_STATUSES: Record<string, string> = { completed: 'مكتمل' }

export function leadStatus (id: string | undefined): { id: string, ar: string, cls: string } {
  const s = LEAD_STATUSES.find(x => x.id === id)
  if (s) return s
  return { id: id || 'new', ar: LEGACY_STATUSES[id || ''] || id || 'جديد', cls: 'bg-gray-100 text-gray-600' }
}

export const isLeadStatus = (id: unknown): boolean => LEAD_STATUSES.some(x => x.id === id)
