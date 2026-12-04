<template>
  <footer class="bg-[#191919] text-gray-300 pt-12 pb-6">
    <div class="container mx-auto px-4 grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10">
      <!-- Brand, registration and agency (structure of 2 Dec 2026) -->
      <div class="col-span-2 lg:col-span-3">
        <div class="mb-4">
          <img src="/logo-dark-header.webp" width="300" height="162" alt="Bestolex Logo" class="h-12 w-auto object-contain" loading="lazy" decoding="async">
        </div>
        <p class="text-sm text-gray-400 leading-relaxed">{{ isMiningPage ? t.aboutMining : t.about }}</p>
        <div class="space-y-3 mt-6 text-sm">
          <!-- 1. Commercial Registration & Trade License (Ministry of Commerce) -->
          <div class="flex items-center justify-between gap-3 bg-gray-800/80 px-3.5 py-2.5 rounded-xl border border-gray-700/70 shadow-sm hover:border-gray-600 transition">
            <div class="flex flex-col gap-1 min-w-0">
              <div class="flex items-center gap-1.5 text-xs">
                <span class="text-primary font-bold">{{ locale === 'ar' ? 'السجل التجاري:' : 'C.R:' }}</span>
                <span class="text-gray-200 font-mono font-semibold">248416</span>
              </div>
              <div class="flex items-center gap-1.5 text-xs">
                <span class="text-primary font-bold">{{ locale === 'ar' ? 'الرخصة التجارية:' : 'Trade License:' }}</span>
                <span class="text-gray-300 font-mono font-medium">337386</span>
              </div>
            </div>
            <div class="w-24 h-11 bg-white rounded-lg p-1 flex items-center justify-center flex-shrink-0 shadow-inner">
              <img 
                src="https://cdn.bestolex.com/8d9318ba-ec36-4557-890f-eeecd8451ba7.jpg" 
                alt="Ministry of Commerce and Industry" 
                class="max-h-full max-w-full object-contain"
                loading="lazy"
              />
            </div>
          </div>

          <!-- 2. Tax Number (General Tax Authority) -->
          <div class="flex items-center justify-between gap-3 bg-gray-800/80 px-3.5 py-2.5 rounded-xl border border-gray-700/70 shadow-sm hover:border-gray-600 transition">
            <div class="flex flex-col gap-0.5 min-w-0">
              <span class="text-[11px] text-gray-400 font-medium leading-none">
                {{ locale === 'ar' ? 'الهيئة العامة للضرائب' : 'General Tax Authority' }}
              </span>
              <div class="flex items-center gap-1.5 text-xs mt-1">
                <span class="text-primary font-bold">{{ locale === 'ar' ? 'الرقم الضريبي:' : 'Tax No:' }}</span>
                <span class="text-gray-200 font-mono font-semibold">5009022658</span>
              </div>
            </div>
            <div class="w-24 h-11 bg-white rounded-lg p-1 flex items-center justify-center flex-shrink-0 shadow-inner">
              <img 
                src="https://cdn.bestolex.com/bestolex/dhareeba-logo.png" 
                alt="General Tax Authority" 
                class="max-h-full max-w-full object-contain"
                loading="lazy"
              />
            </div>
          </div>

          <!-- 3. Sabtech Official Agent Badge with Logo -->
          <div class="flex items-center justify-between gap-3 bg-gray-800/80 px-3.5 py-2.5 rounded-xl border border-gray-700/70 shadow-sm hover:border-gray-600 transition">
            <div class="flex flex-col min-w-0">
              <span class="text-[11px] text-gray-400 font-medium leading-tight">
                {{ locale === 'ar' ? 'الوكيل الحصري في قطر لمنتجات' : 'Exclusive agent in Qatar for' }}
              </span>
              <span class="text-xs font-bold text-white flex items-center gap-1.5 mt-1">
                <span class="w-2 h-2 rounded-full bg-primary animate-pulse flex-shrink-0"></span>
                <span class="truncate">{{ locale === 'ar' ? 'ساب تك SAB TECH' : 'SAB TECH' }}</span>
              </span>
            </div>
            <div class="w-24 h-11 bg-white rounded-lg p-1 flex items-center justify-center flex-shrink-0 shadow-inner">
              <img 
                src="/partners/sabtech-logo.png"
                width="500"
                height="139" 
                alt="SAB TECH logo" 
                class="max-h-full max-w-full object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Products & Solutions: the Qatar categories, same order as the header menu -->
      <nav class="lg:col-span-2" :aria-label="t.qatar">
        <h3 class="text-base font-bold text-white mb-4">{{ t.qatar }}</h3>
        <ul class="space-y-2.5 text-sm">
          <li v-for="category in qatarCategories" :key="category.id">
            <NuxtLink :to="localePath(categoryPath(category.id))" class="hover:text-primary transition">{{ category.title[locale] }}</NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/sourcing')" class="hover:text-primary transition">{{ t.sourcing }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <!-- Export and international projects: gold mining and the export-only fleet (decision of 27 Nov 2026) -->
      <nav class="lg:col-span-2" :aria-label="t.export">
        <h3 class="text-base font-bold text-white mb-4">{{ t.export }}</h3>
        <ul class="space-y-2.5 text-sm">
          <li v-for="category in exportCategories" :key="category.id">
            <NuxtLink :to="localePath(categoryPath(category.id))" class="hover:text-primary transition">{{ category.title[locale] }}</NuxtLink>
            <span v-if="category.subcategories?.length" class="block text-xs text-gray-500 mt-0.5">{{ category.subcategories.length }} {{ t.stages }}</span>
          </li>
        </ul>
      </nav>

      <!-- Company -->
      <nav class="lg:col-span-2" :aria-label="t.company">
        <h3 class="text-base font-bold text-white mb-4">{{ t.company }}</h3>
        <ul class="space-y-2.5 text-sm">
          <li v-for="link in companyLinks" :key="link.to">
            <NuxtLink :to="localePath(link.to)" class="hover:text-primary transition">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <!-- Contact: address, phones (primary first), WhatsApp, email, hours -->
      <div class="col-span-2 lg:col-span-3">
        <h3 class="text-base font-bold text-white mb-4">{{ t.contact }}</h3>
        <ul class="space-y-3 text-sm text-gray-400">
          <li class="flex items-start gap-2.5">
            <svg class="w-4 h-4 mt-0.5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657 13.414 20.9a2 2 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
            <a href="https://maps.google.com/?cid=12312827937338030265" target="_blank" rel="noopener noreferrer" class="hover:text-primary transition leading-relaxed">{{ t.address }}</a>
          </li>
          <li class="flex items-start gap-2.5">
            <svg class="w-4 h-4 mt-0.5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498a1 1 0 0 1 .684.949V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5Z" /></svg>
            <span class="flex flex-col gap-1">
              <a href="tel:+97451505014" class="text-gray-200 hover:text-primary transition" dir="ltr">+974 5150 5014</a>
              <a href="tel:+97450708833" class="hover:text-primary transition" dir="ltr">+974 5070 8833</a>
            </span>
          </li>
          <li class="flex items-start gap-2.5">
            <svg class="w-4 h-4 mt-0.5 text-[#25D366] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 12.05 0Zm0 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 5.45 0 9.884 4.434 9.881 9.892-.003 5.45-4.437 9.884-9.885 9.884Z" /></svg>
            <a href="https://wa.me/97451505014" data-wa="footer" target="_blank" rel="noopener noreferrer" class="hover:text-primary transition">
              {{ t.whatsapp }} <span dir="ltr">+974 5150 5014</span>
            </a>
          </li>
          <li class="flex items-start gap-2.5">
            <svg class="w-4 h-4 mt-0.5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m3 8 7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z" /></svg>
            <a href="mailto:info@bestolex.com" class="hover:text-primary transition">info@bestolex.com</a>
          </li>
          <li class="flex items-start gap-2.5">
            <svg class="w-4 h-4 mt-0.5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
            <span>{{ t.hours }}</span>
          </li>
        </ul>

        <div class="mt-6">
          <h4 class="text-xs font-bold text-gray-400 mb-3">{{ t.follow }}</h4>
          <div class="flex items-center gap-3">
            <!-- WhatsApp -->
            <a 
              href="https://wa.me/97451505014" data-wa="footer" 
              target="_blank" 
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-xl bg-gray-800 border border-gray-700/70 hover:bg-[#25D366] text-gray-300 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md hover:scale-110 hover:shadow-green-500/30 group"
              title="WhatsApp"
              aria-label="WhatsApp"
            >
              <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
            </a>

            <!-- Instagram -->
            <a 
              href="https://www.instagram.com/bestolex" 
              target="_blank" 
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-xl bg-gray-800 border border-gray-700/70 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] text-gray-300 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md hover:scale-110 hover:shadow-pink-500/30 group"
              title="Instagram"
              aria-label="Instagram"
            >
              <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>

            <!-- Facebook -->
            <a 
              href="https://www.facebook.com/Bestolex" 
              target="_blank" 
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-xl bg-gray-800 border border-gray-700/70 hover:bg-[#1877F2] text-gray-300 hover:text-white flex items-center justify-center transition-all duration-300 shadow-md hover:scale-110 hover:shadow-blue-500/30 group"
              title="Facebook"
              aria-label="Facebook"
            >
              <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Legal bar -->
    <div class="container mx-auto px-4 mt-12 pt-6 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-500">
      <span v-if="locale === 'ar'">© {{ new Date().getFullYear() }} بيستوليكس لتجارة الآلات والمعدات الثقيلة (ذ.م.م). جميع الحقوق محفوظة.</span>
      <span v-else dir="ltr">© {{ new Date().getFullYear() }} Bestolex Trading of Heavy Equipment and Machinery W.L.L. All rights reserved.</span>
      <div class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <NuxtLink :to="localePath('/privacy')" class="hover:text-primary transition">{{ t.privacy }}</NuxtLink>
        <NuxtLink :to="localePath('/terms')" class="hover:text-primary transition">{{ t.terms }}</NuxtLink>
        <button @click="openCookieSettings" type="button" class="hover:text-primary transition">{{ t.cookies }}</button>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { categoryPath } from '~/utils/miningUi'

const { locale } = useI18n()
const localePath = useLocalePath()

// Same request as the header menu (shared key), so the footer adds no fetch.
const { data: navData } = useCatalogNav()

// Owner decision 27 Nov 2026: gold mining and the aircraft refuellers (category other-products,
// not marketed in Qatar) sit under "Export & international projects"; everything else is a Qatar product.
const EXPORT_IDS = ['gold-mining', 'other-products']
const qatarCategories = computed(() => (navData.value || []).filter(c => !EXPORT_IDS.includes(c.id)))
const exportCategories = computed(() => EXPORT_IDS.map(id => (navData.value || []).find(c => c.id === id)).filter(Boolean))

const TEXT = {
  ar: {
    about: 'الوكيل الحصري لمنتجات ساب تك في قطر: أنظمة التحميل والمستودعات، والنفايات وإعادة التدوير، والحماية المحيطية، والأبواب الصناعية، إلى جانب حلول الطاقة والتوريد حسب الطلب.',
    qatar: 'المنتجات والحلول',
    sourcing: 'التوريد حسب الطلب',
    export: 'التصدير والمشاريع الدولية',
    stages: 'مراحل وأقسام',
    company: 'الشركة',
    contact: 'تواصل معنا',
    address: 'المنتزه، المنطقة 24، شارع 830، مبنى 16، الطابق 7، مكتب 714، الدوحة، قطر',
    whatsapp: 'واتساب',
    hours: 'الأحد إلى الخميس والسبت، من 7:00 إلى 18:00 بتوقيت الدوحة (GMT+3)',
    // Gold-mining pages (mining-campaign request, 3 Dec 2026): the owner's positioning line (4 Dec 2026) and how
    // the equipment is delivered, instead of the Qatar-only SAB TECH text.
    aboutMining: 'شريككم المتكامل لحلول تعدين الذهب في الشرق الأوسط وأفريقيا. نورّد المعدات من مصانع شركائنا إلى ميناء العميل أو موقع المشروع، ونحن الوكيل الحصري لمنتجات ساب تك في قطر.',
    follow: 'تابعنا',
    privacy: 'سياسة الخصوصية',
    terms: 'شروط الاستخدام',
    cookies: 'إعدادات ملفات الارتباط'
  },
  en: {
    about: 'Exclusive agent of SAB TECH products in Qatar: loading & warehouse systems, waste & recycling, perimeter protection and industrial doors, plus energy solutions and on-demand sourcing.',
    qatar: 'Products & Solutions',
    sourcing: 'Sourcing on Request',
    export: 'Export & International Projects',
    stages: 'stages and sections',
    company: 'Company',
    contact: 'Contact Us',
    address: 'Al Muntazah, Zone 24, Street 830, Building 16, Floor 7, Office 714, Doha, Qatar',
    whatsapp: 'WhatsApp',
    hours: 'Sun–Thu & Sat, 7:00 – 18:00 Doha time (GMT+3)',
    aboutMining: 'Your integrated gold mining solutions partner in the Middle East & Africa. Equipment is supplied from our partner factories to the buyer\'s port or project site, and we are the exclusive SAB TECH agent in Qatar.',
    follow: 'Follow Us',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    cookies: 'Cookie Settings'
  }
}
const t = computed(() => TEXT[locale.value] || TEXT.ar)
const isMiningPage = useIsMiningPage()
// Gold-mining pages send buyers to the mining request, the rest of the site to the Qatar request page.
const quotePath = computed(() => (isMiningPage.value ? '/gold-mining/quote' : '/quote'))

const companyLinks = computed(() => locale.value === 'ar'
  ? [
      { to: '/about', label: 'من نحن' },
      { to: '/services', label: 'الخدمات' },
      { to: '/blog', label: 'المدونة' },
      { to: '/training', label: 'التدريب' },
      { to: quotePath.value, label: 'اطلب عرض سعر' },
      { to: '/contact', label: 'تواصل معنا' }
    ]
  : [
      { to: '/about', label: 'About Us' },
      { to: '/services', label: 'Services' },
      { to: '/blog', label: 'Blog' },
      { to: '/training', label: 'Training' },
      { to: quotePath.value, label: 'Request a Quote' },
      { to: '/contact', label: 'Contact' }
    ])

const openCookieSettings = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-cookie-settings'))
  }
}
</script>
