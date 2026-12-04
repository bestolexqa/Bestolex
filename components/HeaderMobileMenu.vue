<template>
  <!-- Phone menu: the button and the full-screen panel. Server-rendered with all its links; its code runs on the
       first touch or click (AppHeader: hydrate-on-interaction), which then opens it. `contents` keeps the button
       in the header row; at lg and up the whole part is hidden, as before. -->
  <div class="contents lg:hidden">
    <button @click="isMobileMenuOpen = !isMobileMenuOpen" class="lg:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-primary transition z-50 relative">
      <svg v-if="!isMobileMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
      <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>

    <div 
      class="fixed inset-0 bg-white dark:bg-gray-900 z-40 transition-transform duration-300 ease-in-out lg:hidden flex flex-col pt-24 pb-6 px-6 overflow-y-auto"
      :class="isMobileMenuOpen ? 'translate-x-0' : (locale === 'ar' ? 'translate-x-full' : '-translate-x-full')"
    >
      <!-- Navigation Links -->
      <nav class="flex flex-col gap-5 text-base font-bold mb-8 flex-grow">
        <NuxtLink @click="isMobileMenuOpen = false" :to="localePath('/')" class="hover:text-primary transition" active-class="text-primary">{{ t('home') }}</NuxtLink>
        
        <!-- Mobile Products Accordion -->
        <div class="border-y border-gray-100 dark:border-gray-800 py-3">
          <div class="flex items-center justify-between cursor-pointer" @click="toggleMobileProducts">
            <span :class="{'text-primary': isMobileProductsOpen}">{{ t('products') }}</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 transition-transform" :class="{'rotate-180': isMobileProductsOpen}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          
          <div v-show="isMobileProductsOpen" class="mt-3 space-y-2 ltr:pl-4 rtl:pr-4 border-l-2 rtl:border-l-0 rtl:border-r-2 border-primary/30">
            <div v-for="category in [...qatarCategories, ...exportCategories]" :key="category.id" class="border-b border-gray-100 dark:border-gray-800 last:border-0 pb-2 last:pb-0">
              <div v-if="category.id === 'gold-mining'" class="pt-2 text-[11px] font-black text-gray-500 dark:text-gray-400">{{ locale === 'ar' ? 'التصدير والمشاريع الدولية' : 'Export & international projects' }}</div>
              <div 
                class="flex items-center justify-between cursor-pointer py-2 font-bold text-xs text-gray-800 dark:text-gray-200"
                @click="expandedMobileCategoryId = expandedMobileCategoryId === category.id ? null : category.id"
              >
                <span :class="{'text-primary': expandedMobileCategoryId === category.id}">{{ category.title[locale] }}</span>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transition-transform" :class="{'rotate-180': expandedMobileCategoryId === category.id}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              
              <div v-show="expandedMobileCategoryId === category.id" class="pt-2 pb-3 space-y-3">
                <div v-if="category.subcategories?.length" class="ltr:pl-3 rtl:pr-3 space-y-3 border-l-2 rtl:border-l-0 rtl:border-r-2 border-gray-200 dark:border-gray-700">
                  <div v-for="sub in category.subcategories" :key="sub.id">
                    <div class="text-xs font-bold text-primary mb-1">{{ sub.title[locale] }}</div>
                    <div class="space-y-1.5 ltr:pl-2 rtl:pr-2">
                      <NuxtLink @click="isMobileMenuOpen = false" v-for="prod in sub.products" :key="prod.id" :to="localePath(`/products/${prod.id}`)" class="block text-xs text-gray-600 dark:text-gray-400 hover:text-primary">
                        {{ prod.name[locale] }}
                      </NuxtLink>
                    </div>
                  </div>
                </div>
                <div v-else-if="category.products" class="ltr:pl-3 rtl:pr-3 space-y-2 border-l-2 rtl:border-l-0 rtl:border-r-2 border-gray-200 dark:border-gray-700">
                  <NuxtLink @click="isMobileMenuOpen = false" v-for="prod in category.products" :key="prod.id" :to="localePath(`/products/${prod.id}`)" class="block text-xs text-gray-600 dark:text-gray-400 hover:text-primary">
                    {{ prod.name[locale] }}
                  </NuxtLink>
                </div>
                
                <NuxtLink @click="isMobileMenuOpen = false" :to="localePath(categoryLink(category.id))" class="block ltr:pl-3 rtl:pr-3 text-xs font-bold text-primary hover:underline mt-2">
                  {{ locale === 'ar' ? 'عرض كل منتجات القسم &larr;' : 'View all category products &rarr;' }}
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>

        <NuxtLink @click="isMobileMenuOpen = false" :to="localePath('/sourcing')" class="hover:text-primary transition" active-class="text-primary">{{ locale === 'ar' ? 'التوريد حسب الطلب' : 'Sourcing on request' }}</NuxtLink>

        <!-- Mobile Services Accordion -->
        <div class="border-b border-gray-100 dark:border-gray-800 pb-3">
          <div class="flex items-center justify-between cursor-pointer" @click="isMobileServicesOpen = !isMobileServicesOpen">
            <span :class="{'text-primary': isMobileServicesOpen}">{{ locale === 'ar' ? 'الخدمات' : 'Services' }}</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 transition-transform" :class="{'rotate-180': isMobileServicesOpen}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          
          <div v-show="isMobileServicesOpen" class="mt-3 space-y-2 ltr:pl-4 rtl:pr-4 border-l-2 rtl:border-l-0 rtl:border-r-2 border-primary/30">
            <NuxtLink 
              v-for="(service, sIdx) in HEADER_SERVICES" 
              :key="sIdx"
              @click="isMobileMenuOpen = false"
              :to="localePath('/services')"
              class="block py-1.5 text-xs text-gray-700 dark:text-gray-300 hover:text-primary font-medium"
            >
              {{ service.icon }} {{ service.title[locale] }}
            </NuxtLink>
            <NuxtLink @click="isMobileMenuOpen = false" :to="localePath('/services')" class="block text-xs font-bold text-primary pt-2 hover:underline">
              {{ locale === 'ar' ? 'عرض كافة الخدمات &larr;' : 'View all services &rarr;' }}
            </NuxtLink>
          </div>
        </div>

        <NuxtLink @click="isMobileMenuOpen = false" :to="localePath('/about')" class="hover:text-primary transition" active-class="text-primary">{{ t('about') }}</NuxtLink>

        <!-- Mobile Blog Multi-Level Accordion -->
        <div class="border-b border-gray-100 dark:border-gray-800 pb-3">
          <div class="flex items-center justify-between cursor-pointer" @click="isMobileBlogOpen = !isMobileBlogOpen">
            <span :class="{'text-primary': isMobileBlogOpen}">{{ locale === 'ar' ? 'المدونة' : 'Blog' }}</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 transition-transform" :class="{'rotate-180': isMobileBlogOpen}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          
          <div v-show="isMobileBlogOpen" class="mt-3 space-y-2 ltr:pl-4 rtl:pr-4 border-l-2 rtl:border-l-0 rtl:border-r-2 border-primary/30">
            <div v-for="cat in blogCategories" :key="cat.name_ar" class="border-b border-gray-100 dark:border-gray-800 last:border-0 pb-2">
              <div 
                class="flex items-center justify-between cursor-pointer py-1.5 font-bold text-xs text-gray-800 dark:text-gray-200"
                @click="expandedMobileBlogCat = expandedMobileBlogCat === cat.name_ar ? null : cat.name_ar"
              >
                <span>🏷️ {{ locale === 'ar' ? cat.name_ar : (cat.name_en || cat.name_ar) }}</span>
                <span class="text-[10px] bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full">{{ cat.count }}</span>
              </div>
              
              <!-- Sub-articles -->
              <div v-show="expandedMobileBlogCat === cat.name_ar" class="pt-2 pb-1 space-y-2 ltr:pl-3 rtl:pr-3 border-l-2 rtl:border-l-0 rtl:border-r-2 border-gray-200 dark:border-gray-700">
                <NuxtLink 
                  v-for="art in cat.articles" 
                  :key="art.id" 
                  @click="isMobileMenuOpen = false" 
                  :to="localePath(`/blog/${blogSlug(art, locale)}`)" 
                  class="block text-xs text-gray-600 dark:text-gray-400 hover:text-primary"
                >
                  • {{ art.title?.[locale] || art.title_ar }}
                </NuxtLink>
              </div>
            </div>

            <NuxtLink @click="isMobileMenuOpen = false" :to="localePath('/blog')" class="block text-xs font-bold text-primary pt-2 hover:underline">
              {{ locale === 'ar' ? 'تصفح كافة المقالات &larr;' : 'Browse all articles &rarr;' }}
            </NuxtLink>
          </div>
        </div>

        <NuxtLink @click="isMobileMenuOpen = false" :to="localePath('/training')" class="hover:text-primary transition" active-class="text-primary">{{ locale === 'ar' ? 'التدريب' : 'Training' }}</NuxtLink>
        <NuxtLink @click="isMobileMenuOpen = false" :to="localePath('/contact')" class="hover:text-primary transition" active-class="text-primary">{{ t('contact') }}</NuxtLink>
      </nav>

      <!-- Mobile Actions (Language & Theme) -->
      <div class="flex flex-col gap-4 mt-auto">
        <a v-if="miningWa" :href="miningWa" target="_blank" rel="noopener" data-wa="header" class="w-full flex items-center justify-center gap-2 bg-[#25D366] text-[#0b2e17] py-3 rounded-xl font-bold">
          <svg aria-hidden="true" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 12.05 0Zm0 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 5.45 0 9.884 4.434 9.881 9.892-.003 5.45-4.437 9.884-9.885 9.884Z" /></svg>
          <span>{{ locale === 'ar' ? 'تواصل عبر واتساب' : 'Contact us on WhatsApp' }}</span>
        </a>
        <button v-else @click="book" class="group w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white py-3 rounded-xl font-bold transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-primary/50">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 group-hover:scale-110 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{{ locale === 'ar' ? 'حجز موعد' : 'Book Appointment' }}</span>
        </button>
        
        <NuxtLink :to="otherLocalePath" :hreflang="locale === 'ar' ? 'en' : 'ar'" @click="isMobileMenuOpen = false" class="w-full flex items-center justify-center gap-2 border border-gray-200 dark:border-gray-700 py-3 rounded-xl font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
          </svg>
          {{ locale === 'ar' ? 'English' : 'العربية' }}
        </NuxtLink>
        
        <ClientOnly>
          <button @click="toggleTheme()" class="w-full flex items-center justify-center gap-2 border border-gray-200 dark:border-gray-700 py-3 rounded-xl font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition">
            <template v-if="isDark">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <span>{{ locale === 'ar' ? 'الوضع النهاري' : 'Light Mode' }}</span>
            </template>
            <template v-else>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
              <span>{{ locale === 'ar' ? 'الوضع الليلي' : 'Dark Mode' }}</span>
            </template>
          </button>
          <template #fallback>
            <div class="h-12 w-full"></div>
          </template>
        </ClientOnly>
      </div>
    </div>
  </div>
</template>

<script setup>
import { HEADER_SERVICES, categoryLink } from '~/utils/headerServices'
import { blogSlug } from '~/utils/blogSlug'
import { useDark, useToggle } from '@vueuse/core'

const props = defineProps({
  nav: { type: Array, default: () => [] },
  blogCategories: { type: Array, default: () => [] },
  // Gold-mining pages: a WhatsApp link replaces "Book Appointment" (empty elsewhere).
  miningWa: { type: String, default: '' },
  otherLocalePath: { type: String, default: '/' }
})
const emit = defineEmits(['book'])
const { locale } = useI18n()
const localePath = useLocalePath()
const router = useRouter()
const isDark = useDark()
const toggleTheme = useToggle(isDark)

const qatarCategories = computed(() => props.nav.filter(c => c.id !== 'gold-mining'))
const exportCategories = computed(() => props.nav.filter(c => c.id === 'gold-mining'))

const isMobileMenuOpen = ref(false)
const isMobileProductsOpen = ref(false)
const isMobileServicesOpen = ref(false)
const isMobileBlogOpen = ref(false)
const expandedMobileCategoryId = ref(null)
const expandedMobileBlogCat = ref(null)
const toggleMobileProducts = () => { isMobileProductsOpen.value = !isMobileProductsOpen.value }
const book = () => { isMobileMenuOpen.value = false; emit('book') }
router.afterEach(() => { isMobileMenuOpen.value = false })

const t = (key) => ({
  home: { ar: 'الرئيسية', en: 'Home' },
  about: { ar: 'من نحن', en: 'About Us' },
  products: { ar: 'المنتجات', en: 'Products' },
  contact: { ar: 'تواصل معنا', en: 'Contact' }
})[key][locale.value]
</script>
