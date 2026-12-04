<template>
  <header class="bg-white dark:bg-secondary text-gray-900 dark:text-white shadow-md sticky top-0 z-50 transition-colors duration-300">
    <div class="relative container mx-auto px-4 py-4 flex justify-between items-center">
      <!-- Logo -->
      <NuxtLink :to="localePath('/')" class="flex items-center gap-2 z-50 relative">
        <NuxtImg src="/logo.png" alt="Bestolex Logo" class="h-10 md:h-12 object-contain dark:hidden" format="webp" loading="eager" />
        <NuxtImg src="/logo-dark-transparent.png" alt="Bestolex Logo" class="h-10 md:h-12 object-contain hidden dark:block" format="webp" loading="eager" />
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav class="hidden lg:flex items-center gap-5">
        <NuxtLink :to="localePath('/')" class="hover:text-primary dark:hover:text-primary transition font-medium" active-class="text-primary">{{ t('home') }}</NuxtLink>
        
        <!-- Products Mega Menu Dropdown (Desktop) -->
        <div class="relative group">
          <NuxtLink :to="localePath('/products')" class="hover:text-primary dark:hover:text-primary transition font-medium flex items-center gap-1" active-class="text-primary">
            {{ t('products') }}
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transition-transform group-hover:rotate-180 duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </NuxtLink>
          
          <div class="absolute top-full rtl:right-0 ltr:left-0 mt-2 w-[720px] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex overflow-hidden border border-gray-100 dark:border-gray-700 z-50">
            <!-- Left Side: Main Categories -->
            <div class="w-1/3 bg-white dark:bg-gray-800 py-3 border-l rtl:border-l rtl:border-r-0 ltr:border-r border-gray-100 dark:border-gray-700">
              <div
                v-for="category in qatarCategories"
                :key="category.id"
                class="px-4 py-3 cursor-pointer flex justify-between items-center transition-colors group/item"
                :class="{ 'bg-gray-50 dark:bg-gray-700 text-primary': activeProductCategory?.id === category.id, 'text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-primary': activeProductCategory?.id !== category.id }"
                @mouseenter="activeProductCategory = category"
              >
                <NuxtLink :to="localePath(categoryLink(category.id))" class="font-bold text-sm w-full text-start group-hover/item:text-primary transition-colors">
                  {{ category.title[locale] }}
                </NuxtLink>
                <span class="rtl:rotate-180 text-gray-400 group-hover/item:text-primary transition-colors text-xs opacity-70">
                  &rarr;
                </span>
              </div>
              <!-- Export and international projects (structure of 27 Nov 2026): gold mining -->
              <div v-if="exportCategories.length" class="mt-2 pt-2 border-t border-gray-100 dark:border-gray-700 bg-[#F4F5F5] dark:bg-gray-900/60">
                <div class="px-4 pt-1 pb-1 text-[11px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-wider">{{ locale === 'ar' ? 'التصدير والمشاريع الدولية' : 'Export & international projects' }}</div>
                <div
                  v-for="category in exportCategories"
                  :key="category.id"
                  class="px-4 py-3 cursor-pointer flex justify-between items-center transition-colors group/item"
                  :class="{ 'bg-white dark:bg-gray-700 text-primary': activeProductCategory?.id === category.id, 'text-gray-800 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-700 hover:text-primary': activeProductCategory?.id !== category.id }"
                  @mouseenter="activeProductCategory = category"
                >
                  <NuxtLink :to="localePath(categoryLink(category.id))" class="font-bold text-sm w-full text-start group-hover/item:text-primary transition-colors">
                    {{ category.title[locale] }}
                  </NuxtLink>
                  <span class="rtl:rotate-180 text-gray-400 group-hover/item:text-primary transition-colors text-xs opacity-70">&rarr;</span>
                </div>
              </div>
            </div>

            <!-- Right Side: Subcategories / Products -->
            <div class="w-2/3 p-6 bg-gray-50 dark:bg-gray-900 overflow-y-auto max-h-[420px]">
              <div v-if="activeProductCategory?.subcategories?.length" class="grid grid-cols-2 gap-6">
                <div v-for="sub in activeProductCategory.subcategories" :key="sub.id">
                  <p class="font-black text-xs text-primary uppercase tracking-wider mb-2 border-b border-gray-200 dark:border-gray-700 pb-1">
                    <NuxtLink v-if="activeProductCategory.id === 'gold-mining'" :to="localePath(`/gold-mining/${sub.id}`)" class="hover:underline">{{ sub.title[locale] }}</NuxtLink>
                    <template v-else>{{ sub.title[locale] }}</template>
                  </p>
                  <ul class="space-y-1.5">
                    <li v-for="prod in sub.products" :key="prod.id">
                      <NuxtLink :to="localePath(`/products/${prod.id}`)" class="text-xs text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition block font-medium">
                        {{ prod.name[locale] }}
                      </NuxtLink>
                    </li>
                  </ul>
                </div>
              </div>
              <div v-else-if="activeProductCategory?.products" class="grid grid-cols-2 gap-2.5">
                <div v-for="prod in activeProductCategory.products" :key="prod.id" class="p-2.5 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-primary/50 transition group/p shadow-sm hover:shadow">
                  <NuxtLink :to="localePath(`/products/${prod.id}`)" class="text-xs font-bold text-gray-800 dark:text-gray-200 group-hover/p:text-primary transition flex items-center gap-2">
                    <span class="text-primary text-xs flex-shrink-0">▪</span>
                    <span class="line-clamp-1">{{ prod.name[locale] }}</span>
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>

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
                v-for="(service, sIdx) in servicesList" 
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

        <!-- Blog Multi-Level Dropdown (Desktop) -->
        <div class="group" @mouseenter="blogMenuSeen = true" @focusin="blogMenuSeen = true">
          <NuxtLink :to="localePath('/blog')" class="hover:text-primary dark:hover:text-primary transition font-medium flex items-center gap-1" active-class="text-primary">
            {{ locale === 'ar' ? 'المدونة' : 'Blog' }}
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transition-transform group-hover:rotate-180 duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </NuxtLink>

          <!-- Blog Multi-Level Flyout / Mega Dropdown -->
          <div class="absolute top-full rtl:left-4 ltr:right-4 mt-2 w-[760px] max-w-[calc(100%-2rem)] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex overflow-hidden border border-gray-100 dark:border-gray-700 z-50">
            <!-- Left Side: Categories List -->
            <div class="w-2/5 bg-white dark:bg-gray-800 py-3 border-l rtl:border-l rtl:border-r-0 ltr:border-r border-gray-100 dark:border-gray-700 flex flex-col justify-between">
              <div>
                <div class="px-4 pb-2 text-[11px] font-black text-gray-400 uppercase tracking-wider">
                  {{ locale === 'ar' ? 'أقسام المقالات' : 'Article Categories' }}
                </div>
                <div
                  v-for="cat in blogCategories"
                  :key="cat.name_ar"
                  class="px-4 py-3 cursor-pointer flex justify-between items-center transition-colors group/bcat"
                  :class="{ 
                    'bg-primary/10 text-primary font-bold border-r-2 rtl:border-r-2 rtl:border-l-0 ltr:border-l-2 border-primary': activeBlogCategory === cat.name_ar, 
                    'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-primary font-medium': activeBlogCategory !== cat.name_ar 
                  }"
                  @mouseenter="activeBlogCategory = cat.name_ar"
                >
                  <div class="flex items-center gap-2">
                    <span class="text-xs">🏷️</span>
                    <span class="text-xs">{{ locale === 'ar' ? cat.name_ar : (cat.name_en || cat.name_ar) }}</span>
                  </div>
                  <span class="text-[10px] bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-full">
                    {{ countCategoryArticles(cat.name_ar) }}
                  </span>
                </div>
              </div>

              <!-- View All Articles Link -->
              <div class="p-3 border-t border-gray-100 dark:border-gray-700 mt-2">
                <NuxtLink :to="localePath('/blog')" class="flex items-center justify-between text-xs font-bold text-primary hover:underline px-2">
                  <span>{{ locale === 'ar' ? 'تصفح كافة المقالات' : 'Browse All Articles' }}</span>
                  <span class="rtl:rotate-180">&rarr;</span>
                </NuxtLink>
              </div>
            </div>

            <!-- Right Side: Sub-Articles for the Selected Category -->
            <div class="w-3/5 p-5 bg-gray-50 dark:bg-gray-900 overflow-y-auto max-h-[440px] flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between pb-2 border-b border-gray-200 dark:border-gray-800 mb-3">
                  <p class="text-xs font-bold text-gray-900 dark:text-white">
                    {{ locale === 'ar' ? `مقالات قسم: ${activeBlogCategory}` : `Articles in: ${(blogCategories.find(c => c.name_ar === activeBlogCategory) || {}).name_en || activeBlogCategory}` }}
                  </p>
                  <span class="text-[11px] text-gray-400 font-mono">
                    {{ countCategoryArticles(activeBlogCategory) }} {{ locale === 'ar' ? 'مقالات' : 'articles' }}
                  </span>
                </div>

                <!-- Articles Cards List -->
                <div v-if="getCategoryArticles(activeBlogCategory).length > 0" class="space-y-2.5">
                  <NuxtLink
                    v-for="art in getCategoryArticles(activeBlogCategory)"
                    :key="art.id"
                    :to="localePath(`/blog/${blogSlug(art, locale)}`)"
                    class="p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 transition flex items-center gap-3 group/art shadow-sm hover:shadow"
                  >
                    <img 
                      :src="blogMenuSeen ? art.image : undefined"
                      loading="lazy"
                      decoding="async" 
                      :alt="art.title?.[locale] || art.title_ar || (locale === 'ar' ? 'صورة المقال' : 'Article Image')"
                      class="w-12 h-12 rounded-lg object-cover flex-shrink-0 bg-gray-100 dark:bg-gray-700 group-hover/art:scale-105 transition"
                    >
                    <div class="flex-1 min-w-0">
                      <p class="text-xs font-bold text-gray-900 dark:text-white group-hover/art:text-primary transition line-clamp-1">
                        {{ art.title?.[locale] || art.title_ar }}
                      </p>
                      <div class="flex items-center gap-2 text-[10px] text-gray-400 mt-1">
                        <span>📅 {{ art.date }}</span>
                        <span>•</span>
                        <span>⏱️ {{ art.readTime?.[locale] || art.read_time_ar || '5 دقائق' }}</span>
                      </div>
                    </div>
                  </NuxtLink>
                </div>
                <div v-else class="py-12 text-center text-xs text-gray-400">
                  {{ locale === 'ar' ? 'لا توجد مقالات مضافة في هذا القسم حالياً.' : 'No articles in this category currently.' }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <NuxtLink :to="localePath('/training')" class="hover:text-primary dark:hover:text-primary transition font-medium" active-class="text-primary">{{ locale === 'ar' ? 'التدريب' : 'Training' }}</NuxtLink>
        <NuxtLink :to="localePath('/contact')" class="hover:text-primary dark:hover:text-primary transition font-medium" active-class="text-primary">{{ t('contact') }}</NuxtLink>
      </nav>

      <!-- Desktop Actions (Language & Theme) -->
      <div class="hidden lg:flex items-center gap-4">
        <NuxtLink :to="localePath('/quote')" class="flex items-center gap-2 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1.5 font-bold text-sm hover:border-primary transition whitespace-nowrap" :aria-label="(locale === 'ar' ? 'طلب العرض، ' : 'Quote request, ') + quoteCount">
          {{ locale === 'ar' ? 'طلب العرض' : 'Quote' }}
          <span class="min-w-[22px] h-[22px] px-1.5 rounded-full bg-primary text-[#191919] inline-flex items-center justify-center font-display text-xs font-bold">{{ quoteCount }}</span>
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
      <NuxtLink :to="localePath('/quote')" class="lg:hidden relative ms-auto me-1 w-11 h-11 flex items-center justify-center text-gray-700 dark:text-gray-200 z-50" :aria-label="(locale === 'ar' ? 'طلب العرض، ' : 'Quote request, ') + quoteCount">
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6l1 2h3v14H5V6h3z" /><path d="M9 11h6M9 15h4" /></svg>
        <span v-if="quoteCount" class="absolute top-0.5 end-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-[#191919] text-[11px] font-bold inline-flex items-center justify-center">{{ quoteCount }}</span>
      </NuxtLink>

      <!-- Mobile Hamburger Button -->
      <button @click="isMobileMenuOpen = !isMobileMenuOpen" class="lg:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-primary transition z-50 relative">
        <svg v-if="!isMobileMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Mobile Menu Overlay -->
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
              v-for="(service, sIdx) in servicesList" 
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
                <span class="text-[10px] bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full">{{ countCategoryArticles(cat.name_ar) }}</span>
              </div>
              
              <!-- Sub-articles -->
              <div v-show="expandedMobileBlogCat === cat.name_ar" class="pt-2 pb-1 space-y-2 ltr:pl-3 rtl:pr-3 border-l-2 rtl:border-l-0 rtl:border-r-2 border-gray-200 dark:border-gray-700">
                <NuxtLink 
                  v-for="art in getCategoryArticles(cat.name_ar)" 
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
        <a v-if="isMiningPage" :href="miningWa" target="_blank" rel="noopener" data-wa="header" class="w-full flex items-center justify-center gap-2 bg-[#25D366] text-[#0b2e17] py-3 rounded-xl font-bold">
          <svg aria-hidden="true" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 12.05 0Zm0 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 5.45 0 9.884 4.434 9.881 9.892-.003 5.45-4.437 9.884-9.885 9.884Z" /></svg>
          <span>{{ locale === 'ar' ? 'تواصل عبر واتساب' : 'Contact us on WhatsApp' }}</span>
        </a>
        <button v-else @click="openBookingModalMobile" class="group w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white py-3 rounded-xl font-bold transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-primary/50">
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

    <!-- Booking Modal -->
    <!-- Loaded only when opened: the form's code is not part of every page load -->
    <LazyBookAppointmentModal v-if="isBookingModalOpen" :is-open="isBookingModalOpen" @close="isBookingModalOpen = false" />
  </header>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useDark, useToggle } from '@vueuse/core'
import mockArticles from '@/data/articles.json'
import mockCategories from '@/data/categories.json'
import { BLOG_CATEGORIES } from '~~/server/utils/blogCategories'
import { whatsappLink } from '~/utils/leads'

const { locale } = useI18n()
const localePath = useLocalePath()
const router = useRouter()

const isDark = useDark()
const toggleTheme = useToggle(isDark)

// Products Data
const { data: productsData } = useCatalogNav()
// Qatar products first; gold mining sits under "export and international projects" and has its own section page.
const qatarCategories = computed(() => (productsData.value || []).filter(c => c.id !== 'gold-mining'))
const exportCategories = computed(() => (productsData.value || []).filter(c => c.id === 'gold-mining'))
const categoryLink = (id) => (id === 'gold-mining' ? '/gold-mining' : `/products/category/${id}`)
const quoteCart = useQuoteCart()
const quoteCount = computed(() => quoteCart.count.value)
// The first category is open until the visitor hovers another; a computed keeps server and client in step.
const hoveredCategory = ref(null)
const activeProductCategory = computed({
  get: () => hoveredCategory.value || productsData.value?.[0] || null,
  set: (v) => { hoveredCategory.value = v }
})

// Blog Data & Multi-Level Dropdown
const blogArticles = ref(mockArticles)
const fetchedCategories = ref(mockCategories)

// The five fixed blog categories, in house order.
const BLOG_CATEGORY_ORDER = BLOG_CATEGORIES

const articleCategoryAr = (a) => {
  const c = a?.category
  const name = (c && typeof c === 'object' ? c.ar : (typeof c === 'string' ? c : '')) || a?.category_ar || ''
  return String(name).trim()
}
const articleCategoryEn = (a) => {
  const c = a?.category
  return String((c && typeof c === 'object' ? c.en : '') || a?.category_en || '').trim()
}

// The menu lists the categories the articles are actually filed under, so a
// category can never show a zero count against a stale category list.
const blogCategories = computed(() => {
  const found = new Map()
  for (const a of (blogArticles.value || [])) {
    const ar = articleCategoryAr(a)
    if (!ar) continue
    if (!found.has(ar)) found.set(ar, { name_ar: ar, name_en: articleCategoryEn(a) })
    else if (!found.get(ar).name_en) found.get(ar).name_en = articleCategoryEn(a)
  }
  const ordered = []
  for (const c of BLOG_CATEGORY_ORDER) {
    if (found.has(c.name_ar)) {
      const hit = found.get(c.name_ar)
      ordered.push({ name_ar: hit.name_ar, name_en: hit.name_en || c.name_en })
      found.delete(c.name_ar)
    }
  }
  // Anything outside the fixed five is a stale dashboard name; it does not
  // belong in the site's main navigation.
  return ordered.length ? ordered : (fetchedCategories.value || [])
})

const activeBlogCategory = ref('')
// Article thumbnails in the blog menu load only once the menu is first opened (batch 2: they were
// fetched on every page).
const blogMenuSeen = ref(false)
watch(blogCategories, (list) => {
  if (list.length && !list.some(c => c.name_ar === activeBlogCategory.value)) {
    activeBlogCategory.value = list[0].name_ar
  }
}, { immediate: true })

// Services List
const servicesList = [
  { icon: '📋', title: { ar: 'دراسة المتطلبات والمعاينة الميدانية', en: 'Requirements study and site survey' }, desc: { ar: 'نعاين الموقع ونحدد المتطلبات الفنية', en: 'Site survey and technical requirements' } },
  { icon: '💡', title: { ar: 'اختيار الحل والعرض الفني والتجاري', en: 'Solution selection and proposal' }, desc: { ar: 'الحل المناسب وعرض واضح', en: 'The right solution and a clear offer' } },
  { icon: '📦', title: { ar: 'التوريد والخدمات اللوجستية', en: 'Supply and logistics' }, desc: { ar: 'الشحن والتخليص حتى الموقع', en: 'Shipping and clearance to site' } },
  { icon: '🛠️', title: { ar: 'التركيب أو الإشراف الفني', en: 'Installation or technical supervision' }, desc: { ar: 'بفريقنا الفني وفق إجراءات السلامة', en: 'By our technical team, safely' } },
  { icon: '✅', title: { ar: 'الاختبار والتشغيل والتسليم', en: 'Testing, commissioning and handover' }, desc: { ar: 'تسليم النظام جاهزاً للعمل', en: 'A working system at handover' } },
  { icon: '🎓', title: { ar: 'تدريب المشغلين', en: 'Operator training' }, desc: { ar: 'التشغيل الصحيح والآمن', en: 'Correct and safe operation' } },
  { icon: '⚙️', title: { ar: 'الصيانة الوقائية والتصحيحية', en: 'Preventive and corrective maintenance' }, desc: { ar: 'صيانة دورية واستجابة للأعطال', en: 'Scheduled maintenance and fault response' } },
  { icon: '🔩', title: { ar: 'قطع الغيار وخدمة ما بعد البيع', en: 'Spare parts and after-sales service' }, desc: { ar: 'متابعة بعد التسليم', en: 'Support after handover' } }
]

// The whole mobile list renders in the server HTML on every page, so the menu
// shows the newest four per category instead of all 42 — otherwise every page
// exports 42 internal links and dilutes the product pages.
const MENU_ARTICLES_PER_CATEGORY = 4
const getCategoryArticles = (catNameAr) => {
  return (blogArticles.value || [])
    .filter(a => articleCategoryAr(a) === catNameAr)
    .slice()
    .sort((x, y) => String(y.date || '').localeCompare(String(x.date || '')))
    .slice(0, MENU_ARTICLES_PER_CATEGORY)
}
const countCategoryArticles = (catNameAr) =>
  (blogArticles.value || []).filter(a => articleCategoryAr(a) === catNameAr).length

// Fetch live articles & categories if available
onMounted(async () => {
  try {
    const [arts, cats] = await Promise.all([
      $fetch('/api/blog', { query: { view: 'list' } }),
      $fetch('/api/blog/categories')
    ])
    if (arts && arts.length) blogArticles.value = arts
    if (cats && cats.length) fetchedCategories.value = cats
  } catch (err) {}
})

// Mobile Menu State
const isMobileMenuOpen = ref(false)
const isMobileProductsOpen = ref(false)
const isMobileServicesOpen = ref(false)
const isMobileBlogOpen = ref(false)
const expandedMobileCategoryId = ref(null)
const expandedMobileBlogCat = ref(null)

// Gold-mining pages: WhatsApp instead of "Book Appointment" (mining-campaign request, 3 Dec 2026)
const isMiningPage = useIsMiningPage()
const miningWa = computed(() => whatsappLink(locale.value === 'ar'
  ? 'السلام عليكم، أريد الاستفسار عن معدات تعدين الذهب.'
  : 'Hello, I would like to ask about gold mining equipment.'))

// Booking Modal State
const isBookingModalOpen = ref(false)

const openBookingModalMobile = () => {
  isBookingModalOpen.value = true
  isMobileMenuOpen.value = false
}

// Close mobile menu on route change
router.afterEach(() => {
  isMobileMenuOpen.value = false
})

const toggleMobileProducts = () => {
  isMobileProductsOpen.value = !isMobileProductsOpen.value
}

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
