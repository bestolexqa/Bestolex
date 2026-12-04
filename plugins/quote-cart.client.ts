import { QUOTE_STORE } from '~/composables/useQuoteCart'

// Restore the quote request once hydration is over (onNuxtReady), so the first client render matches the server
// (empty cart). "app:mounted" fired before the async page finished hydrating: the count text was patched, but
// attributes such as the header link's href kept the server value (4 Dec 2026).
export default defineNuxtPlugin(() => {
  onNuxtReady(() => {
    const items = useState<any[]>('quote-cart', () => [])
    try {
      const saved = JSON.parse(localStorage.getItem(QUOTE_STORE) || '[]')
      if (Array.isArray(saved) && saved.length) items.value = saved.filter(x => x && x.key && x.model)
    } catch { /* storage unavailable: the request lives for this visit only */ }
  })
})
