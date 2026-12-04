import { toValue, type MaybeRefOrGetter } from 'vue'

// Gold-mining pages speak to Arabic buyers across the Middle East and Africa, not to Qatar alone, so their Arabic
// pages announce og:locale "ar_AR" (Arabic, no single country) instead of the site-wide "ar_QA". The tag replaces
// the one @nuxtjs/i18n adds in app.vue (same id, "i18n-og"); English pages keep "en".
export function useMiningOgLocale (active: MaybeRefOrGetter<boolean> = true) {
  const { locale } = useI18n()
  useHead(() => (toValue(active) && locale.value === 'ar')
    ? { meta: [{ id: 'i18n-og', property: 'og:locale', content: 'ar_AR' }] }
    : {})
}
