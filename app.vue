<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup>
// Per-language <html lang/dir>, self-referencing canonical, hreflang alternates (ar-QA, en, x-default) and og:locale.
const i18nHead = useLocaleHead({ lang: true, dir: true, seo: true })

// Site-wide entity graph: one Organization and one WebSite, referenced by @id from page-level schema.
const siteGraph = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: BUSINESS.legalNameEn,
      alternateName: [BUSINESS.legalNameAr, 'Bestolex', 'بيستوليكس'],
      legalName: BUSINESS.legalNameEn,
      url: SITE_URL,
      description: BUSINESS.descriptionEn,
      logo: BUSINESS.logo,
      sameAs: BUSINESS.sameAs,
      areaServed: [{ '@type': 'Country', name: 'Qatar' }, { '@type': 'Place', name: 'Middle East' }, { '@type': 'Place', name: 'Africa' }],
      knowsAbout: BUSINESS.knowsAbout,
      slogan: BUSINESS.slogan,
      identifier: { '@type': 'PropertyValue', propertyID: 'Qatar Commercial Registration', value: '248416' },
      email: BUSINESS.email,
      telephone: BUSINESS.phonePrimary,
      address: BUSINESS.address,
      contactPoint: [
        { '@type': 'ContactPoint', telephone: BUSINESS.phonePrimary, contactType: 'sales', areaServed: 'QA', availableLanguage: ['ar', 'en'] },
        { '@type': 'ContactPoint', telephone: BUSINESS.phoneSecondary, contactType: 'customer service', areaServed: 'QA', availableLanguage: ['ar', 'en'] },
        // Export sales (gold mining and energy): the countries of the /gold-mining/quote form, Qatar excluded (covered above).
        {
          '@type': 'ContactPoint',
          name: 'Export sales',
          telephone: BUSINESS.phonePrimary,
          contactType: 'sales',
          url: `${SITE_URL}/en/gold-mining/quote`,
          areaServed: LEAD_COUNTRIES.filter(c => c.id !== 'QA').map(c => c.id),
          availableLanguage: ['ar', 'en']
        }
      ]
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: SITE_URL,
      name: 'Bestolex Qatar',
      alternateName: 'بيستوليكس قطر',
      inLanguage: ['ar-QA', 'en'],
      publisher: { '@id': ORG_ID }
    }
  ]
})

const { locale } = useI18n()
const fontPreloads = computed(() => {
  const sub = locale.value === 'ar' ? 'arabic' : 'latin'
  return [`/fonts/tajawal-${sub}-400-normal.woff2`, `/fonts/changa-${sub}-wght-normal.woff2`]
    .map(href => ({ rel: 'preload', as: 'font', type: 'font/woff2', href, crossorigin: '', key: href }))
})

useHead(() => ({
  htmlAttrs: {
    lang: i18nHead.value.htmlAttrs?.lang,
    dir: i18nHead.value.htmlAttrs?.dir
  },
  link: [
    ...(i18nHead.value.link || []),
    // The body font and the heading font of the page's language, fetched before the CSS asks for them.
    ...fontPreloads.value
  ],
  meta: [
    ...(i18nHead.value.meta || []),
    // By language: English pages carry no Arabic text (Google Ads "Unsupported language", 4 Dec 2026)
    { name: 'author', key: 'author', content: locale.value === 'ar' ? 'بيستوليكس لتجارة الآلات والمعدات الثقيلة (ذ.م.م) | Bestolex Trading of Heavy Equipment and Machinery W.L.L.' : 'Bestolex Trading of Heavy Equipment and Machinery W.L.L.' },
    { property: 'og:site_name', key: 'og:site_name', content: locale.value === 'ar' ? 'Bestolex Qatar | بيستوليكس قطر' : 'Bestolex Qatar' }
  ],
  script: [{ type: 'application/ld+json', key: 'ld-site', innerHTML: siteGraph }]
}))
</script>

<!-- Tailwind comes from @nuxtjs/tailwindcss in entry.css. A <style> block here inlined the whole
     framework a second time into every page (94 KB of HTML), so it was removed (mobile LCP, 4 Dec 2026). -->
