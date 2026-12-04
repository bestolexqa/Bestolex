// Pushes a conversion event to the GTM dataLayer. GTM decides what to send
// (GA4 / Google Ads) and Consent Mode decides whether cookies may be used.
// Only non-personal fields are sent: never name, phone, email or message text.

const push = (data: Record<string, unknown>) => {
  if (typeof window === 'undefined') return
  const w = window as any
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push(data)
}

// One generate_lead per request accepted by /api/contact (form or e-mail send).
// A WhatsApp send from /quote or /gold-mining/quote is counted once as quote_whatsapp_submit instead, so a request
// is never counted twice (mining-campaign request list, 3 Dec 2026).
export function trackLead (params: { formName: string, requestType?: string, productId?: string, method?: string, section?: string, country?: string }) {
  push({
    event: 'generate_lead',
    form_name: params.formName,
    request_type: params.requestType || '',
    product_id: params.productId || '',
    method: params.method || 'form',
    section: params.section || '',
    country: params.country || ''
  })
}

// A WhatsApp or phone click is a contact intent, not an accepted request, so it is never
// sent as generate_lead (strategy 2027, section 07). GTM forwards it only once a Custom
// Event trigger for this event name exists in the container.
export function trackContact (event: 'whatsapp_click' | 'phone_click', params: { formName: string, productId?: string }) {
  push({ event, form_name: params.formName, product_id: params.productId || '' })
}

// Other named events: quote_whatsapp_submit, quote_form_start, catalogue_download.
export function trackEvent (event: 'quote_whatsapp_submit' | 'quote_form_start' | 'catalogue_download', params: Record<string, string | number> = {}) {
  push({ event, ...params })
}
