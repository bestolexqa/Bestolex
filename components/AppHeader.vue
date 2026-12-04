<template>
  <header class="bg-white dark:bg-secondary text-gray-900 dark:text-white shadow-md sticky top-0 z-50 transition-colors duration-300">
    <div class="relative container mx-auto px-4 py-4 flex justify-between items-center">
      <!-- Logo -->
      <NuxtLink :to="localePath('/')" class="flex items-center gap-2 z-50 relative">
        <!-- A 300 px file covers the 74-89 px slot on 2-3x screens (18 KB); the optimizer was sending
             1536 px (29 KB). The dark logo is lazy: while it is hidden the browser does not fetch it. -->
        <img src="/logo-header.webp" width="300" height="162" alt="Bestolex Logo" class="h-10 md:h-12 w-auto object-contain dark:hidden">
        <img src="/logo-dark-header.webp" width="300" height="162" alt="Bestolex Logo" class="h-10 md:h-12 w-auto object-contain hidden dark:block" loading="lazy" decoding="async">
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav class="hidden lg:flex items-center gap-5">
        <NuxtLink :to="localePath('/')" class="hover:text-primary dark:hover:text-primary transition font-medium" active-class="text-primary">{{ t('home') }}</NuxtLink>
        
        <!-- Products, blog and phone menus run their code on first interaction (blocking time, 4 Dec 2026);
             their links are in the server HTML as before. -->
        <LazyHeaderProductsMenu hydrate-on-interaction :nav="productsData" />

        <NuxtLink :to="localePath('/sourcing')" class="hover:text-primary dark:hover:text-primary transition font-medium whitespace-nowrap" active-class="text-primary">{{ locale === 'ar' ? 'التوريد حسب الطلب' : 'Sourcing' }}</NuxtLink>

        <!-- Services Dropdown (Desktop) -->
        <div class="relative group">
          <NuxtLink :to="localePath('/services')" class="hover:text-primary dark:hover:text-primary transition font-medium flex items-center gap-1" active-class="text-primary">
            {{ locale === 'ar' ? 'الخدمات' : 'Services' }}
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transition-transform group-hover:rotate-180 duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </NuxtLink>

          <!-- Services Mega Dropdown -->
          <div class="absolute top-full rtl:right-0 ltr:left-0 mt-2 w-[580px] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 p-6 border border-gray-100 dark:border-gray-700 z-50">
            <div class="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-700 mb-4">
              <div class="text-xs font-black uppercase tracking-wider text-primary">
                {{ locale === 'ar' ? 'خدماتنا الهندسية واللوجستية' : 'Engineering & Logistics Services' }}
              </div>
              <NuxtLink :to="localePath('/services')" class="text-xs font-bold text-gray-500 hover:text-primary transition">
                {{ locale === 'ar' ? 'عرض الكل &larr;' : 'View All &rarr;' }}
              </NuxtLink>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <NuxtLink 
                v-for="(service, sIdx) in HEADER_SERVICES" 
                :key="sIdx"
                :to="localePath('/services')"
                class="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/60 transition group/serv"
              >
                <div class="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-lg flex-shrink-0 group-hover/serv:bg-primary group-hover/serv:text-white transition">
                  {{ service.icon }}
                </div>
                <div>
                  <p class="font-bold text-xs text-gray-900 dark:text-white group-hover/serv:text-primary transition leading-snug">
                    {{ service.title[locale] }}
                  </p>
                  <p class="text-[11px] text-gray-400 line-clamp-1 mt-0.5">
                    {{ service.desc[locale] }}
                  </p>
                </div>
              </NuxtLink>
            </div>

            <div v-if="!isMiningPage" class="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-xs bg-gray-50 dark:bg-gray-900/50 p-3 rounded-xl">
              <span class="text-gray-500 font-medium">
                {{ locale === 'ar' ? 'هل تحتاج إلى استشارة هندسية في موقعك؟' : 'Need an on-site engineering consultation?' }}
              </span>
              <button @click="isBookingModalOpen = true" class="text-primary font-bold hover:underline">
                {{ locale === 'ar' ? 'حجز موعد الآن' : 'Book Now' }}
              </button>
            </div>
          </div>
        </div>

        <NuxtLink :to="localePath('/about')" class="hover:text-primary dark:hover:text-primary transition font-medium whitespace-nowrap" active-class="text-primary">{{ t('about') }}</NuxtLink>

        <LazyHeaderBlogMenu hydrate-on-interaction :categories="blogMenu" />

        <NuxtLink :to="localePath('/training')" class="hover:text-primary dark:hover:text-primary transition font-medium" active-class="text-primary">{{ locale === 'ar' ? 'التدريب' : 'Training' }}</NuxtLink>
        <NuxtLink :to="localePath('/contact')" class="hover:text-primary dark:hover:text-primary transition font-medium" active-class="text-primary">{{ t('contact') }}</NuxtLink>
      </nav>

      <!-- Desktop Actions (Language & Theme) -->
      <div class="hidden lg:flex items-center gap-4">
        <!-- Gold-mining pages, or models already picked: the mining request with its count. Elsewhere: the Qatar request page. -->
        <NuxtLink v-if="miningQuote" :to="localePath('/gold-mining/quote')" class="flex items-center gap-2 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1.5 font-bold text-sm hover:border-primary transition whitespace-nowrap" :aria-label="(locale === 'ar' ? 'طلب العرض، ' : 'Quote request, ') + quoteCount">
          {{ locale === 'ar' ? 'طلب العرض' : 'Quote' }}
          <span class="min-w-[22px] h-[22px] px-1.5 rounded-full bg-primary text-[#191919] inline-flex items-center justify-center font-display text-xs font-bold">{{ quoteCount }}</span>
        </NuxtLink>
        <NuxtLink v-else :to="localePath('/quote')" class="flex items-center gap-2 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1.5 font-bold text-sm hover:border-primary transition whitespace-nowrap">
          {{ locale === 'ar' ? 'اطلب عرض سعر' : 'Request a quote' }}
        </NuxtLink>
        <!-- Gold-mining pages: export buyers get WhatsApp, not an on-site appointment in Qatar -->
        <a v-if="isMiningPage" :href="miningWa" target="_blank" rel="noopener" data-wa="header" class="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-[#0b2e17] font-bold py-2 px-5 rounded-xl transition">
          <svg aria-hidden="true" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 12.05 0Zm0 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 5.45 0 9.884 4.434 9.881 9.892-.003 5.45-4.437 9.884-9.885 9.884Z" /></svg>
          <span>{{ locale === 'ar' ? 'واتساب' : 'WhatsApp' }}</span>
        </a>
        <button v-else @click="isBookingModalOpen = true" class="group flex items-center gap-2 bg-gradient-to-r from-primary to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-bold py-2 px-5 rounded-xl transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 group-hover:scale-110 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{{ locale === 'ar' ? 'حجز موعد' : 'Book Appointment' }}</span>
        </button>
        <NuxtLink :to="otherLocalePath" :hreflang="locale === 'ar' ? 'en' : 'ar'" class="hover:text-primary transition font-medium border border-gray-300 dark:border-gray-600 px-3 py-1 rounded">
          {{ locale === 'ar' ? 'English' : 'العربية' }}
        </NuxtLink>
        <ClientOnly>
          <button @click="toggleTheme()" class="hover:text-primary transition">
            <svg v-if="isDark" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>
          <template #fallback>
            <div class="w-6 h-6"></div>
          </template>
        </ClientOnly>
      </div>

      <!-- Mobile quote request -->
      <NuxtLink :to="localePath(miningQuote ? '/gold-mining/quote' : '/quote')" class="lg:hidden relative ms-auto me-1 w-11 h-11 flex items-center justify-center text-gray-700 dark:text-gray-200 z-50" :aria-label="miningQuote ? (locale === 'ar' ? 'طلب العرض، ' : 'Quote request, ') + quoteCount : (locale === 'ar' ? 'اطلب عرض سعر' : 'Request a quote')">
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6l1 2h3v14H5V6h3z" /><path d="M9 11h6M9 15h4" /></svg>
        <span v-if="quoteCount" class="absolute top-0.5 end-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-[#191919] text-[11px] font-bold inline-flex items-center justify-center">{{ quoteCount }}</span>
      </NuxtLink>

      <LazyHeaderMobileMenu hydrate-on-interaction :nav="productsData" :blog-categories="blogMenu" :mining-wa="isMiningPage ? miningWa : ''" :other-locale-path="otherLocalePath" @book="isBookingModalOpen = true" />
    </div>


    <!-- Booking Modal -->
    <!-- Loaded only when opened: the form's code is not part of every page load -->
    <LazyBookAppointmentModal v-if="isBookingModalOpen" :is-open="isBookingModalOpen" @close="isBookingModalOpen = false" />
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useDark, useToggle } from '@vueuse/core'
import { whatsappLink } from '~/utils/leads'
import { HEADER_SERVICES } from '~/utils/headerServices'

const { locale } = useI18n()
const localePath = useLocalePath()

const isDark = useDark()
const toggleTheme = useToggle(isDark)

// Menu data, fetched here during server rendering and passed down: the menus themselves wake up only on
// interaction and must find their data in place (no fetch, no change from the server HTML).
const { data: productsData } = useCatalogNav()
const { data: blogMenu } = useBlogMenu()

const quoteCart = useQuoteCart()
const quoteCount = computed(() => quoteCart.count.value)

// Gold-mining pages: WhatsApp instead of "Book Appointment" (mining-campaign request, 3 Dec 2026)
const isMiningPage = useIsMiningPage()
// The quote button opens the mining request on mining pages or once models are picked, the Qatar page otherwise
// (the count comes from localStorage after hydration, so the server always renders the plain Qatar button there).
const miningQuote = computed(() => isMiningPage.value || quoteCount.value > 0)
const miningWa = computed(() => whatsappLink(locale.value === 'ar'
  ? 'السلام عليكم، أريد الاستفسار عن معدات تعدين الذهب.'
  : 'Hello, I would like to ask about gold mining equipment.'))

// Booking Modal State
const isBookingModalOpen = ref(false)

// Real crawlable link to the same page in the other language (replaces the old JS-only button)
const switchLocalePath = useSwitchLocalePath()
const otherLocalePath = computed(() => switchLocalePath(locale.value === 'ar' ? 'en' : 'ar') || (locale.value === 'ar' ? '/en' : '/'))

const t = (key) => {
  const translations = {
    home: { ar: 'الرئيسية', en: 'Home' },
    about: { ar: 'من نحن', en: 'About Us' },
    products: { ar: 'المنتجات', en: 'Products' },
    contact: { ar: 'تواصل معنا', en: 'Contact' }
  }
  return translations[key][locale.value]
}
</script>
