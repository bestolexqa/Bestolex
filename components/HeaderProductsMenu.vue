<template>
  <!-- Desktop products menu. Server-rendered with all its links; its code runs on the first hover, click or focus
       (AppHeader: hydrate-on-interaction), since the panel opens with CSS alone. -->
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
</template>

<script setup>
import { categoryLink } from '~/utils/headerServices'

const props = defineProps({
  // Catalogue menu tree (/api/catalog/nav), passed down so this part fetches nothing when it wakes up.
  nav: { type: Array, default: () => [] }
})
const { locale } = useI18n()
const localePath = useLocalePath()
// Qatar products first; gold mining sits under "export and international projects" and has its own section page.
const qatarCategories = computed(() => props.nav.filter(c => c.id !== 'gold-mining'))
const exportCategories = computed(() => props.nav.filter(c => c.id === 'gold-mining'))
// The first category is open until the visitor hovers another; a computed keeps server and client in step.
const hoveredCategory = ref(null)
const activeProductCategory = computed({
  get: () => hoveredCategory.value || props.nav[0] || null,
  set: (v) => { hoveredCategory.value = v }
})
const t = (key) => ({ products: { ar: 'المنتجات', en: 'Products' } })[key][locale.value]
</script>
