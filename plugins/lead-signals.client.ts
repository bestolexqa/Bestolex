import { captureAttribution } from '~/utils/attribution'
import { trackEvent } from '~/utils/track'

// 1. Remember where the visitor came from (sent with any form request).
// 2. catalogue_download: a click on any catalogue PDF link marked data-catalogue="BXC-05".
//    WhatsApp links only carry data-wa (quote, catalogue, question, float, footer); GTM's
//    existing wa.me click trigger reads it, so no second WhatsApp event is pushed here.
export default defineNuxtPlugin(() => {
  captureAttribution()
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement | null)?.closest?.('a[data-catalogue]') as HTMLAnchorElement | null
    if (a) trackEvent('catalogue_download', { catalogue_code: a.dataset.catalogue || '' })
  }, { capture: true })
})
