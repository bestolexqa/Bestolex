// Pushes a conversion event to the GTM dataLayer. GTM decides what to send
// (GA4 / Google Ads) and Consent Mode decides whether cookies may be used.
// Only non-personal fields are sent: never name, phone, email or message text.
export function trackLead (params: { formName: string, requestType?: string, productId?: string }) {
  if (typeof window === 'undefined') return
  const w = window as any
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({
    event: 'generate_lead',
    form_name: params.formName,
    request_type: params.requestType || '',
    product_id: params.productId || ''
  })
}

// A WhatsApp or phone click is a contact intent, not an accepted request, so it is never
// sent as generate_lead (strategy 2027, section 07). GTM forwards it only once a Custom
// Event trigger for this event name exists in the container.
export function trackContact (event: 'whatsapp_click' | 'phone_click', params: { formName: string, productId?: string }) {
  if (typeof window === 'undefined') return
  const w = window as any
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ event, form_name: params.formName, product_id: params.productId || '' })
}
