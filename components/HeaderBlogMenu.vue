<template>
  <!-- Desktop blog menu: the fixed categories with their four newest articles. Server-rendered; its code runs
       on the first hover, click or focus (AppHeader: hydrate-on-interaction). -->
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
              {{ cat.count }}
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
              {{ locale === 'ar' ? `مقالات قسم: ${activeBlogCategory}` : `Articles in: ${activeCat?.name_en || activeBlogCategory}` }}
            </p>
            <span class="text-[11px] text-gray-400 font-mono">
              {{ activeCat?.count || 0 }} {{ locale === 'ar' ? 'مقالات' : 'articles' }}
            </span>
          </div>

          <!-- Articles Cards List -->
          <div v-if="activeCat?.articles?.length" class="space-y-2.5">
            <NuxtLink
              v-for="art in activeCat.articles"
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
</template>

<script setup>
import { blogSlug } from '~/utils/blogSlug'

const props = defineProps({
  // /api/blog/menu, passed down so this part fetches nothing when it wakes up.
  categories: { type: Array, default: () => [] }
})
const { locale } = useI18n()
const localePath = useLocalePath()
const blogCategories = computed(() => props.categories)
const hovered = ref('')
const activeBlogCategory = computed({
  get: () => hovered.value || props.categories[0]?.name_ar || '',
  set: (v) => { hovered.value = v }
})
const activeCat = computed(() => props.categories.find(c => c.name_ar === activeBlogCategory.value))
// Article thumbnails load only once the menu is first opened. This part wakes up on that first hover,
// so mounting is the signal.
const blogMenuSeen = ref(false)
onMounted(() => { blogMenuSeen.value = true })
</script>
