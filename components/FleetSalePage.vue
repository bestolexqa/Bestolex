<template>
  <div class="fleet-page">

    <!-- Breadcrumb -->
    <div class="bg-white dark:bg-gray-900 border-b border-[#E1E3E3] dark:border-gray-700">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-4">
        <nav :aria-label="isAr ? 'مسار الصفحة' : 'Breadcrumb'">
          <ol class="flex items-center flex-wrap gap-2 text-sm md:text-base text-[#5E5F5F] dark:text-gray-400">
            <li><NuxtLink :to="localePath('/')" class="hover:text-[#191919] dark:hover:text-white transition">{{ isAr ? 'الرئيسية' : 'Home' }}</NuxtLink></li>
            <li aria-hidden="true">/</li>
            <li><NuxtLink :to="localePath('/products')" class="hover:text-[#191919] dark:hover:text-white transition">{{ isAr ? 'المنتجات' : 'Products' }}</NuxtLink></li>
            <li aria-hidden="true">/</li>
            <li v-if="category"><NuxtLink :to="localePath(`/products/category/${category.id}`)" class="hover:text-[#191919] dark:hover:text-white transition">{{ category.title }}</NuxtLink></li>
            <li v-if="category" aria-hidden="true">/</li>
            <li aria-current="page" class="font-bold text-[#191919] dark:text-white">{{ t(product.name) }}</li>
          </ol>
        </nav>
      </div>
    </div>

    <!-- Hero: headline, then the video and the best photos, then the two buttons -->
    <section class="bg-[#191919] text-white">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-8 md:py-14">
        <span class="block text-sm md:text-base font-bold text-[#E99E05] mb-3">{{ t(fleet.kicker) }}</span>
        <h1 class="font-display text-3xl md:text-5xl font-extrabold leading-[1.15] max-w-[30ch]">{{ t(fleet.headline) }}</h1>

        <div class="mt-7 grid gap-3" :class="fleet.video?.youtubeId ? 'lg:grid-cols-[1.35fr_1fr]' : ''">
          <!-- Video: a still with a play button; YouTube loads only after the click -->
          <div v-if="fleet.video?.youtubeId" class="relative aspect-video bg-black rounded-lg overflow-hidden">
            <iframe
              v-if="playing"
              :src="`https://www.youtube-nocookie.com/embed/${fleet.video.youtubeId}?autoplay=1&rel=0`"
              :title="t(fleet.video.title) || t(fleet.headline)"
              class="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
            <button v-else type="button" @click="playVideo" class="group absolute inset-0 w-full h-full" :aria-label="isAr ? 'شغّل الفيديو' : 'Play the video'">
              <img :src="`https://i.ytimg.com/vi/${fleet.video.youtubeId}/hqdefault.jpg`" :alt="t(fleet.video.title) || t(fleet.headline)" class="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition" loading="eager">
              <span aria-hidden="true" class="absolute inset-0 m-auto w-20 h-20 rounded-full bg-[#E99E05] flex items-center justify-center shadow-xl">
                <svg class="w-9 h-9 text-[#191919] ms-1" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </button>
          </div>

          <!-- The four trucks: the best photo of each -->
          <div class="grid grid-cols-2 gap-3" :class="fleet.video?.youtubeId ? '' : 'md:grid-cols-4'">
            <button v-for="u in units" :key="u.key" type="button" @click="openUnit(u.number)" class="group relative bg-white rounded-lg overflow-hidden text-start focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E99E05]" :aria-label="(isAr ? 'صور ومواصفات ' : 'Photos and specs of ') + t(u.label)">
              <img :src="u.card" :alt="`${t(product.name)} — ${t(u.label)}`" width="1024" height="1024" class="w-full aspect-square object-contain p-1 transition group-hover:scale-[1.03]" loading="eager" decoding="async">
              <span class="absolute top-2 start-2 bg-[#191919] text-white text-xs md:text-sm font-bold px-2.5 py-1 rounded">{{ t(u.label) }}</span>
              <span class="absolute bottom-2 end-2 bg-[#E99E05] text-[#191919] text-xs md:text-sm font-bold px-2.5 py-1 rounded bp-num"><bdi>{{ t(u.hours) }}</bdi></span>
            </button>
          </div>
        </div>

        <div class="mt-5 flex flex-col sm:flex-row flex-wrap gap-3">
          <a :href="waHref" target="_blank" rel="noopener noreferrer" @click="trackWa('hero')" class="inline-flex items-center justify-center gap-2 min-h-[56px] px-7 rounded-[10px] bg-[#25D366] text-[#191919] font-extrabold text-base md:text-lg hover:brightness-95 transition">
            <svg class="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path :d="WA_ICON" /></svg>
            {{ isAr ? 'اطلب عبر واتساب' : 'Ask on WhatsApp' }}
          </a>
          <a href="#request" class="inline-flex items-center justify-center min-h-[56px] px-7 rounded-[10px] bg-[#E99E05] text-[#191919] font-extrabold text-base md:text-lg hover:bg-[#d08f04] transition">
            {{ isAr ? 'طلب عرض سعر' : 'Request a quote' }}
          </a>
          <a href="#compare" class="inline-flex items-center justify-center min-h-[56px] px-4 font-bold text-base md:text-lg underline decoration-[#E99E05] decoration-2 underline-offset-8">
            {{ isAr ? 'قارن الشاحنات الأربع' : 'Compare the four trucks' }}
          </a>
        </div>

        <div class="mt-8 flex flex-col lg:flex-row gap-6 lg:gap-10 lg:items-start">
          <p class="lg:w-1/2 text-base md:text-lg text-[#D4D5D5] leading-relaxed">{{ t(product.summary) }}</p>
          <dl class="lg:w-1/2 grid grid-cols-2 sm:grid-cols-4 border border-[#4A4B4B]">
            <div v-for="(s, i) in stats" :key="i" class="px-4 py-3 border-[#4A4B4B]" :class="[i % 2 ? 'border-s' : '', i > 1 ? 'border-t sm:border-t-0' : '', i === 2 ? 'sm:border-s' : '']">
              <dt class="text-xs text-[#B9BABA]">{{ s.label }}</dt>
              <dd class="bp-num font-display text-lg md:text-xl font-bold mt-1"><span :dir="isAr ? 'rtl' : 'ltr'">{{ s.value }}</span></dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- Sale terms -->
    <section class="bg-[#F4F5F5] dark:bg-gray-800 border-b border-[#E1E3E3] dark:border-gray-700" aria-labelledby="fleet-terms-title">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-8 md:py-10">
        <h2 id="fleet-terms-title" class="font-display text-xl md:text-2xl font-bold text-[#191919] dark:text-white mb-5">{{ isAr ? 'شروط البيع' : 'Sale terms' }}</h2>
        <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <li v-for="(f, i) in fleet.terms" :key="i" class="flex items-start gap-3 bg-white dark:bg-gray-900 border border-[#E1E3E3] dark:border-gray-700 rounded-xl p-4">
            <span aria-hidden="true" class="mt-0.5 flex-shrink-0 w-7 h-7 rounded-md bg-[#E99E05] text-[#191919] flex items-center justify-center">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
            </span>
            <span class="flex flex-col gap-1">
              <span class="font-display text-base md:text-lg font-bold text-[#191919] dark:text-white">{{ t(f.title) }}</span>
              <span class="text-sm md:text-base text-[#444545] dark:text-gray-300 leading-relaxed">{{ t(f.text) }}</span>
            </span>
          </li>
        </ul>
      </div>
    </section>

    <!-- Choose a truck -->
    <section id="trucks" class="scroll-mt-28 bg-white dark:bg-gray-900">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-12 md:py-16">
        <h2 class="font-display text-2xl md:text-3xl font-bold text-[#191919] dark:text-white mb-2">{{ isAr ? 'الشاحنات الأربع' : 'The four trucks' }}</h2>
        <p class="text-base md:text-lg text-[#444545] dark:text-gray-300 mb-8 max-w-[70ch]">{{ isAr ? 'المواصفات الأساسية واحدة. الفرق في ساعات التشغيل وفيما يذكره سجل كل شاحنة. أضف ما يناسبك إلى طلبك، واحدة أو أكثر.' : 'The core specification is the same. They differ in hours and in what each truck\'s record lists. Add one or more to your request.' }}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          <article v-for="u in units" :key="u.key" class="flex flex-col border rounded-xl overflow-hidden transition" :class="isSelected(u.number) ? 'border-[#E99E05] ring-2 ring-[#E99E05]' : 'border-[#E1E3E3] dark:border-gray-700'">
            <button type="button" @click="openUnit(u.number)" class="block bg-white" :aria-label="(isAr ? 'صور ومواصفات ' : 'Photos and specs of ') + t(u.label)">
              <img :src="u.card" :alt="t(u.label)" width="1024" height="1024" class="w-full aspect-[4/3] object-contain" loading="lazy" decoding="async">
            </button>
            <div class="flex flex-col gap-3 p-5 flex-1 bg-white dark:bg-gray-900">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="font-display text-xl font-bold text-[#191919] dark:text-white">{{ t(u.label) }}</h3>
                <span class="text-xs font-bold text-[#191919] bg-[#FFF1D4] rounded px-2 py-1">{{ t(u.tag) }}</span>
              </div>
              <p class="bp-num font-display text-2xl font-extrabold text-[#191919] dark:text-white"><bdi>{{ t(u.hours) }}</bdi> <span class="text-sm font-medium text-[#5E5F5F] dark:text-gray-400">{{ isAr ? 'مسجلة' : 'recorded' }}</span></p>
              <p class="text-sm md:text-base text-[#444545] dark:text-gray-300 leading-relaxed flex-1">{{ t(u.highlight) }}</p>
              <a v-if="u.brochure" :href="u.brochure.url" target="_blank" rel="noopener" @click="trackBrochure(u)" class="inline-flex items-center gap-2 text-sm md:text-base font-bold text-[#191919] dark:text-white underline decoration-[#E99E05] decoration-2 underline-offset-4">
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14" /></svg>
                {{ isAr ? 'بروشور الشاحنة' : 'Truck brochure' }} <span class="font-medium text-[#5E5F5F] dark:text-gray-400" dir="ltr">PDF · {{ u.brochure.pages }} {{ isAr ? 'صفحات' : 'pages' }}</span>
              </a>
              <div class="flex flex-wrap gap-2 pt-1">
                <button type="button" @click="toggle(u.number)" :aria-pressed="isSelected(u.number) ? 'true' : 'false'" class="flex-1 min-h-[44px] px-4 rounded-[10px] font-bold text-sm md:text-base transition" :class="isSelected(u.number) ? 'bg-[#191919] text-white dark:bg-[#E99E05] dark:text-[#191919]' : 'bg-[#E99E05] text-[#191919] hover:bg-[#d08f04]'">
                  {{ isSelected(u.number) ? (isAr ? '✓ في طلبك' : '✓ In your request') : (isAr ? 'أضف إلى الطلب' : 'Add to request') }}
                </button>
                <button type="button" @click="openUnit(u.number)" class="flex-1 min-h-[44px] px-4 rounded-[10px] border border-[#191919] dark:border-gray-500 text-[#191919] dark:text-white font-bold text-sm md:text-base hover:bg-[#191919] hover:text-white transition">
                  {{ isAr ? 'الصور والمواصفات' : 'Photos & specs' }}
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Comparison table -->
    <section id="compare" class="scroll-mt-28 bg-[#F4F5F5] dark:bg-gray-800 border-y border-[#E1E3E3] dark:border-gray-700" aria-labelledby="fleet-compare-title">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-12 md:py-16">
        <h2 id="fleet-compare-title" class="font-display text-2xl md:text-3xl font-bold text-[#191919] dark:text-white mb-2">{{ isAr ? 'جدول المقارنة: كل المواصفات المسجلة' : 'Comparison: every recorded specification' }}</h2>
        <p class="text-base md:text-lg text-[#444545] dark:text-gray-300 mb-6 max-w-[70ch]">{{ isAr ? 'الصفوف المشتركة تظهر مرة واحدة للأربع. الخلية المميزة بالذهبي هي الأقل ساعات.' : 'Rows shared by all four appear once across the table. The gold cell marks the fewest hours.' }}</p>
        <div class="bp overflow-x-auto">
          <table class="min-w-[820px] table-fixed">
            <caption class="sr-only">{{ isAr ? 'مقارنة مواصفات شاحنات جارسيت الأربع' : 'Specification comparison of the four Garsite trucks' }}</caption>
            <thead>
              <tr>
                <th scope="col" class="sticky start-0 z-10 bg-white dark:bg-gray-800 w-[22%]">{{ isAr ? 'المواصفة' : 'Specification' }}</th>
                <th v-for="u in units" :key="u.key" scope="col" class="align-bottom">
                  <div class="flex flex-col gap-2 py-1">
                    <img :src="thumbOf(u.card)" :alt="''" width="96" height="96" class="w-16 h-16 object-contain bg-white border border-[#E1E3E3] rounded" loading="eager" decoding="async">
                    <a :href="unitPath(u.number)" @click.prevent="openUnit(u.number)" class="font-display text-base font-bold text-[#191919] dark:text-white underline decoration-[#E99E05] decoration-2 underline-offset-4">{{ t(u.label) }}</a>
                    <a :href="unitPath(u.number)" @click.prevent="openUnit(u.number)" class="text-xs font-bold text-[#5E5F5F] dark:text-gray-400 hover:text-[#191919]">{{ isAr ? 'صفحة الشاحنة: الصور والمواصفات' : 'Truck page: photos & specs' }}</a>
                    <a v-if="u.brochure" :href="u.brochure.url" target="_blank" rel="noopener" @click="trackBrochure(u)" class="text-xs font-bold text-[#191919] dark:text-white underline decoration-[#E99E05] decoration-2 underline-offset-4">{{ isAr ? 'البروشور (PDF)' : 'Brochure (PDF)' }}</a>
                    <button type="button" @click="toggle(u.number)" :aria-pressed="isSelected(u.number) ? 'true' : 'false'" class="self-start text-xs font-bold rounded px-2 py-1 border transition" :class="isSelected(u.number) ? 'bg-[#191919] text-white border-[#191919]' : 'border-[#191919] text-[#191919] dark:text-white dark:border-gray-400 hover:bg-[#E99E05]'">
                      {{ isSelected(u.number) ? (isAr ? '✓ مختارة' : '✓ Selected') : (isAr ? '+ اختر' : '+ Select') }}
                    </button>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody v-for="(g, gi) in fleet.compare" :key="gi">
              <tr class="pointer-events-none">
                <th :colspan="units.length + 1" scope="colgroup" class="!bg-[#191919] !text-white font-display text-sm md:text-base font-bold">{{ t(g.title) }}</th>
              </tr>
              <tr v-for="(r, ri) in g.rows" :key="ri">
                <th scope="row" class="sticky start-0 z-10 bg-white dark:bg-gray-800 font-bold text-[#191919] dark:text-gray-200">{{ t(r.label) }}</th>
                <td v-if="r.all" :colspan="units.length" class="bp-num text-[#333434] dark:text-gray-300">
                  <span :dir="isAr ? 'rtl' : 'ltr'">{{ t(r.all) }}</span>
                  <span class="ms-2 text-xs font-bold text-[#5E5F5F] dark:text-gray-400">{{ isAr ? '(الأربع)' : '(all four)' }}</span>
                </td>
                <template v-else>
                  <td v-for="(v, vi) in r.values" :key="vi" class="bp-num" :class="cellClass(r, vi, v)">
                    <span :dir="isAr ? 'rtl' : 'ltr'">{{ t(v) }}</span>
                    <span v-if="r.best === vi" class="block text-xs font-bold mt-1">{{ isAr ? 'الأقل' : 'Fewest' }}</span>
                  </td>
                </template>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="text-sm text-[#5E5F5F] dark:text-gray-400 mt-3 max-w-[90ch]">{{ t(fleet.compareNote) }}</p>
      </div>
    </section>

    <!-- Photos and full specs per truck -->
    <section id="details" class="scroll-mt-28 bg-white dark:bg-gray-900" aria-labelledby="fleet-details-title">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-12 md:py-16">
        <h2 id="fleet-details-title" class="font-display text-2xl md:text-3xl font-bold text-[#191919] dark:text-white mb-6">{{ isAr ? 'صور ومواصفات كل شاحنة' : 'Photos and full specs of each truck' }}</h2>

        <div role="tablist" :aria-label="isAr ? 'الشاحنات' : 'Trucks'" class="flex flex-wrap gap-2 border-b border-[#E1E3E3] dark:border-gray-700 mb-8">
          <button
            v-for="u in units"
            :id="`tab-${u.key}`"
            :key="u.key"
            role="tab"
            type="button"
            :aria-selected="active === u.number ? 'true' : 'false'"
            :aria-controls="`panel-${u.key}`"
            @click="setActive(u.number)"
            class="px-4 md:px-5 py-3 -mb-px border-b-[3px] font-display font-bold text-base md:text-lg transition"
            :class="active === u.number ? 'border-[#E99E05] text-[#191919] dark:text-white' : 'border-transparent text-[#6F7070] hover:text-[#191919] dark:hover:text-white'"
          >
            {{ t(u.label) }} <span class="bp-num text-sm font-medium"><bdi>· {{ t(u.hours) }}</bdi></span>
          </button>
        </div>

        <div v-for="u in units" v-show="active === u.number" :id="`panel-${u.key}`" :key="u.key" role="tabpanel" :aria-labelledby="`tab-${u.key}`" class="flex flex-col lg:flex-row gap-10 items-start">

          <!-- Gallery -->
          <div class="w-full lg:w-[55%]">
            <figure class="m-0">
              <button type="button" @click="lightbox = true" class="relative block w-full bg-[#F4F5F5] dark:bg-gray-800 border border-[#E1E3E3] dark:border-gray-700 rounded-xl overflow-hidden" :aria-label="isAr ? 'تكبير الصورة' : 'Enlarge photo'">
                <img :src="photo(u).src" :alt="`${t(u.label)} — ${t(photo(u).label)}`" :width="photo(u).w" :height="photo(u).h" class="w-full aspect-[4/3] object-contain" decoding="async">
                <span class="absolute top-3 end-3 bg-[#191919]/80 text-white text-xs font-bold rounded px-2 py-1 bp-num" dir="ltr">{{ photoIdx[u.number] + 1 }} / {{ u.gallery.length }}</span>
              </button>
              <figcaption class="flex items-center justify-between gap-3 mt-3">
                <button type="button" @click="step(u, -1)" class="w-11 h-11 rounded-lg border border-[#191919] dark:border-gray-500 text-[#191919] dark:text-white font-bold hover:bg-[#191919] hover:text-white transition" :aria-label="isAr ? 'الصورة السابقة' : 'Previous photo'"><span aria-hidden="true">{{ isAr ? '→' : '←' }}</span></button>
                <span class="text-base font-bold text-[#191919] dark:text-white text-center">{{ t(photo(u).label) }}</span>
                <button type="button" @click="step(u, 1)" class="w-11 h-11 rounded-lg border border-[#191919] dark:border-gray-500 text-[#191919] dark:text-white font-bold hover:bg-[#191919] hover:text-white transition" :aria-label="isAr ? 'الصورة التالية' : 'Next photo'"><span aria-hidden="true">{{ isAr ? '←' : '→' }}</span></button>
              </figcaption>
            </figure>
            <div class="grid grid-cols-5 sm:grid-cols-6 gap-2 mt-4">
              <button
                v-for="(g, gi) in u.gallery"
                :key="gi"
                type="button"
                @click="photoIdx[u.number] = gi"
                :aria-label="t(g.label)"
                :aria-pressed="photoIdx[u.number] === gi ? 'true' : 'false'"
                class="aspect-square bg-white rounded-md overflow-hidden border-2 transition"
                :class="photoIdx[u.number] === gi ? 'border-[#E99E05]' : 'border-[#E1E3E3] dark:border-gray-700 opacity-75 hover:opacity-100'"
              >
                <img :src="g.thumb" :alt="''" width="160" height="160" class="w-full h-full object-cover" loading="lazy" decoding="async">
              </button>
            </div>
          </div>

          <!-- Specs -->
          <div class="w-full lg:w-[45%] flex flex-col gap-5">
            <div class="border border-[#E1E3E3] dark:border-gray-700 border-s-4 border-s-[#E99E05] rounded-xl px-5 py-4">
              <h3 class="font-display text-xl font-bold text-[#191919] dark:text-white mb-1">{{ t(u.label) }} · {{ t(u.tag) }}</h3>
              <p class="text-base text-[#333434] dark:text-gray-300 leading-relaxed">{{ t(u.highlight) }}</p>
            </div>
            <div class="bp">
              <table>
                <caption class="sr-only">{{ (isAr ? 'مواصفات ' : 'Specifications of ') + t(u.label) }}</caption>
                <tbody>
                  <tr v-for="(s, si) in u.specs[loc]" :key="si">
                    <th scope="row" class="font-bold text-[#191919] dark:text-white w-1/2">{{ s.label }}</th>
                    <td class="bp-num" :class="isNR(s.value) ? 'text-[#8A8B8B] italic' : 'text-[#333434] dark:text-gray-200'"><span :dir="isAr ? 'rtl' : 'ltr'">{{ s.value }}</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="flex flex-wrap gap-3">
              <button type="button" @click="requestUnit(u.number)" class="flex-1 min-h-[52px] px-5 rounded-[10px] bg-[#E99E05] text-[#191919] font-extrabold text-base hover:bg-[#d08f04] transition">
                {{ isAr ? `اطلب عرضاً للشاحنة رقم ${u.number}` : `Request an offer for ${t(u.label)}` }}
              </button>
              <a :href="waUnit(u)" target="_blank" rel="noopener noreferrer" @click="trackWa(u.key)" class="flex-1 inline-flex items-center justify-center gap-2 min-h-[52px] px-5 rounded-[10px] border border-[#191919] dark:border-gray-500 text-[#191919] dark:text-white font-bold text-base hover:bg-[#191919] hover:text-white transition">
                <svg class="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path :d="WA_ICON" /></svg>
                {{ isAr ? 'اسأل عنها في واتساب' : 'Ask on WhatsApp' }}
              </a>
              <a v-if="u.brochure" :href="u.brochure.url" target="_blank" rel="noopener" @click="trackBrochure(u)" class="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-5 rounded-[10px] border border-[#A9AAAA] text-[#191919] dark:text-white font-bold text-base hover:border-[#191919] dark:hover:border-white transition">
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14" /></svg>
                {{ isAr ? `نزّل بروشور ${t(u.label)}` : `Download the ${t(u.label)} brochure` }}
                <span class="text-sm font-medium text-[#5E5F5F] dark:text-gray-400" dir="ltr">PDF · {{ u.brochure.pages }} {{ isAr ? 'صفحات' : 'pages' }}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How buying works -->
    <section id="how-to-buy" class="scroll-mt-28 bg-[#191919] text-white" aria-labelledby="fleet-steps-title">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-12 md:py-16">
        <h2 id="fleet-steps-title" class="font-display text-2xl md:text-3xl font-bold mb-8">{{ isAr ? 'كيف تشتري' : 'How buying works' }}</h2>
        <ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <li v-for="(s, i) in fleet.steps" :key="i" class="border-t-[3px] border-[#E99E05] pt-4">
            <span class="bp-num font-display text-3xl font-extrabold text-[#E99E05]" dir="ltr">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3 class="font-display text-xl font-bold mt-2 mb-2">{{ t(s.title) }}</h3>
            <p class="text-base text-[#D4D5D5] leading-relaxed">{{ t(s.text) }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- FAQ -->
    <section v-if="faq.length" class="bg-white dark:bg-gray-900" aria-labelledby="fleet-faq-title">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-12 md:py-16">
        <div class="max-w-3xl">
          <h2 id="fleet-faq-title" class="font-display text-2xl md:text-3xl font-bold text-[#191919] dark:text-white mb-5">{{ isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions' }}</h2>
          <details v-for="(item, i) in faq" :key="i" class="group border-b border-[#E1E3E3] dark:border-gray-700 py-4">
            <summary class="fleet-summary font-display text-lg md:text-xl font-bold text-[#191919] dark:text-white cursor-pointer flex items-start justify-between gap-4">
              <span>{{ item.q }}</span>
              <span aria-hidden="true" class="flex-shrink-0 mt-1 text-[#E99E05] transition-transform group-open:rotate-45 text-2xl leading-none">+</span>
            </summary>
            <p class="mt-3 text-base md:text-lg text-[#444545] dark:text-gray-300 leading-relaxed">{{ item.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- Request an offer -->
    <section id="request" class="scroll-mt-28 bg-[#F4F5F5] dark:bg-gray-800 border-t border-[#E1E3E3] dark:border-gray-700">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-12 md:py-16">
        <div class="bg-white dark:bg-gray-900 rounded-xl border border-[#E1E3E3] dark:border-gray-700 p-6 md:p-12 max-w-4xl mx-auto">
          <h2 class="font-display text-2xl md:text-4xl font-black text-[#191919] dark:text-white mb-3">{{ isAr ? 'اطلب عرضاً' : 'Request an offer' }}</h2>
          <p class="text-base md:text-lg text-[#5E5F5F] dark:text-gray-400 mb-8">{{ isAr ? 'اختر الشاحنات، واذكر دولة الوصول وميناءها، ونرسل لك العرض وملف كل شاحنة.' : 'Choose the trucks and give your destination country and port. We send the offer and each truck\'s file.' }}</p>

          <form @submit.prevent="submit" class="space-y-5 md:space-y-6">
            <div class="hidden" aria-hidden="true"><label>Website <input v-model="hp" type="text" name="website" tabindex="-1" autocomplete="off"></label></div>

            <fieldset>
              <legend class="mb-3 text-sm font-bold text-gray-700 dark:text-gray-300">{{ isAr ? 'الشاحنة المطلوبة* (واحدة أو أكثر)' : 'Truck(s) you want* (one or more)' }}</legend>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                <label v-for="u in units" :key="u.key" class="flex items-center gap-3 border rounded-xl px-4 py-3 cursor-pointer transition" :class="isSelected(u.number) ? 'border-[#E99E05] bg-[#FFF8E8] dark:bg-[#E99E05]/10' : 'border-gray-200 dark:border-gray-700'">
                  <input type="checkbox" :checked="isSelected(u.number)" @change="toggle(u.number)" class="w-5 h-5 accent-[#E99E05]">
                  <span class="flex flex-col">
                    <span class="font-bold text-[#191919] dark:text-white">{{ t(u.label) }}</span>
                    <span class="bp-num text-xs text-[#5E5F5F] dark:text-gray-400"><bdi>{{ t(u.hours) }}</bdi></span>
                  </span>
                </label>
              </div>
              <button type="button" @click="selectAll" class="mt-3 text-sm font-bold text-[#191919] dark:text-white underline decoration-[#E99E05] decoration-2 underline-offset-4">{{ isAr ? 'اختر الأربع' : 'Select all four' }}</button>
            </fieldset>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label for="f-name" class="fleet-label">{{ isAr ? 'الاسم*' : 'Name*' }}</label>
                <input id="f-name" v-model="form.name" type="text" required autocomplete="name" class="fleet-input">
              </div>
              <div>
                <label for="f-company" class="fleet-label">{{ isAr ? 'الشركة' : 'Company' }}</label>
                <input id="f-company" v-model="form.company" type="text" autocomplete="organization" class="fleet-input">
              </div>
              <div>
                <label for="f-country" class="fleet-label">{{ isAr ? 'الدولة*' : 'Country*' }}</label>
                <input id="f-country" v-model="form.country" type="text" required autocomplete="country-name" class="fleet-input">
              </div>
              <div>
                <label for="f-phone" class="fleet-label">{{ isAr ? 'رقم الواتساب مع رمز الدولة*' : 'WhatsApp number, with country code*' }}</label>
                <input id="f-phone" v-model="form.phone" type="tel" required dir="ltr" autocomplete="tel" placeholder="+" class="fleet-input">
              </div>
              <div>
                <label for="f-email" class="fleet-label">{{ isAr ? 'البريد الإلكتروني (اختياري)' : 'Email (optional)' }}</label>
                <input id="f-email" v-model="form.email" type="email" dir="ltr" autocomplete="email" class="fleet-input">
              </div>
              <div>
                <label for="f-port" class="fleet-label">{{ isAr ? 'ميناء الوصول (اختياري)' : 'Destination port (optional)' }}</label>
                <input id="f-port" v-model="form.port" type="text" class="fleet-input">
              </div>
            </div>
            <div>
              <label for="f-message" class="fleet-label">{{ isAr ? 'ملاحظات (اختياري)' : 'Notes (optional)' }}</label>
              <textarea id="f-message" v-model="form.message" rows="4" :placeholder="isAr ? 'موعد الاستلام، الوثائق المطلوبة، طريقة الشحن...' : 'Timeline, documents you need, preferred shipping...'" class="fleet-input resize-none"></textarea>
            </div>

            <button type="submit" :disabled="loading" class="w-full bg-[#E99E05] text-[#191919] py-4 md:py-5 rounded-[10px] font-extrabold text-lg md:text-xl hover:bg-[#d08f04] transition disabled:opacity-50">
              <span v-if="loading">{{ isAr ? 'جاري الإرسال...' : 'Sending...' }}</span>
              <span v-else>{{ submitLabel }}</span>
            </button>
            <p class="text-center text-sm text-gray-500 dark:text-gray-400">
              {{ isAr ? 'أو راسلنا على واتساب' : 'Or message us on WhatsApp' }}
              <a :href="waHref" target="_blank" rel="noopener noreferrer" @click="trackWa('form')" class="font-bold text-green-600 hover:underline" dir="ltr">+974 5150 5014</a>
            </p>
            <p v-if="status" :class="statusType === 'success' ? 'text-green-600' : 'text-red-600'" class="text-center font-bold text-base md:text-lg" role="status">{{ status }}</p>
          </form>
        </div>
      </div>
    </section>

    <!-- Selection bar (phones) -->
    <div v-if="selected.length" class="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#191919] text-white px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-4px_16px_rgba(0,0,0,0.25)]">
      <span class="text-sm font-bold">{{ selectionText }}</span>
      <a href="#request" class="min-h-[44px] inline-flex items-center px-4 rounded-[10px] bg-[#E99E05] text-[#191919] font-extrabold text-sm">{{ isAr ? 'أكمل الطلب' : 'Continue' }}</a>
    </div>

    <!-- Lightbox -->
    <div v-if="lightbox && activeUnit" class="fixed inset-0 z-[10000] bg-black/90 flex flex-col" role="dialog" aria-modal="true" :aria-label="t(activeUnit.label)" @click.self="lightbox = false">
      <div class="flex items-center justify-between px-4 py-3 text-white">
        <span class="font-bold">{{ t(activeUnit.label) }} — {{ t(photo(activeUnit).label) }} <bdi class="bp-num text-sm text-[#B9BABA]" dir="ltr">({{ photoIdx[activeUnit.number] + 1 }}/{{ activeUnit.gallery.length }})</bdi></span>
        <button ref="closeBtn" type="button" @click="lightbox = false" class="w-11 h-11 rounded-lg border border-white/50 text-2xl leading-none" :aria-label="isAr ? 'إغلاق' : 'Close'">×</button>
      </div>
      <div class="flex-1 flex items-center justify-center gap-2 px-2 pb-4 min-h-0" @click.self="lightbox = false">
        <button type="button" @click="step(activeUnit, -1)" class="w-11 h-11 flex-shrink-0 rounded-lg bg-white/10 text-white text-xl" :aria-label="isAr ? 'الصورة السابقة' : 'Previous photo'"><span aria-hidden="true">{{ isAr ? '→' : '←' }}</span></button>
        <img :src="photo(activeUnit).src" :alt="`${t(activeUnit.label)} — ${t(photo(activeUnit).label)}`" class="max-h-full max-w-full object-contain">
        <button type="button" @click="step(activeUnit, 1)" class="w-11 h-11 flex-shrink-0 rounded-lg bg-white/10 text-white text-xl" :aria-label="isAr ? 'الصورة التالية' : 'Next photo'"><span aria-hidden="true">{{ isAr ? '←' : '→' }}</span></button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { whatsappLink } from '~/utils/leads'
import { trackLead } from '~/utils/track'

// One page for a set of used units sold singly or together (data/products.json → product.fleet).
// Every figure on the page comes from that entry; the component adds no claims of its own.
const props = defineProps({
  product: { type: Object, required: true },
  category: { type: Object, default: null },
  locale: { type: String, default: 'ar' }
})

const localePath = useLocalePath()
const isAr = computed(() => props.locale === 'ar')
const loc = computed(() => (props.locale === 'ar' ? 'ar' : 'en'))
const t = (v) => (v && typeof v === 'object' ? (v[loc.value] ?? v.ar ?? '') : (v ?? ''))

const fleet = computed(() => props.product.fleet)
const units = computed(() => fleet.value.units || [])
const stats = computed(() => props.product.stats?.[loc.value] || [])
const faq = computed(() => props.product.faq?.[loc.value] || [])
const NR = ['Not recorded', 'غير مسجّل']
const isNR = (v) => NR.includes(String(v || '').trim())

// Video at the top: the YouTube player loads only after the visitor presses play.
const playing = ref(false)
const playVideo = () => {
  playing.value = true
  try {
    $fetch('/api/analytics/track', { method: 'POST', body: { event_type: 'video_play', target_name: props.product.id } })
  } catch (e) {}
}

// Selection shared by the cards, the table and the form.
const selected = ref([])
const isSelected = (n) => selected.value.includes(n)
const toggle = (n) => {
  selected.value = isSelected(n) ? selected.value.filter(x => x !== n) : [...selected.value, n].sort()
}
const selectAll = () => { selected.value = units.value.map(u => u.number) }
const unitNames = computed(() => selected.value.map(n => t(units.value.find(u => u.number === n)?.label)).join(isAr.value ? '، ' : ', '))
const selectionText = computed(() => {
  const k = selected.value.length
  if (isAr.value) return k === 1 ? 'شاحنة واحدة في طلبك' : (k === 2 ? 'شاحنتان في طلبك' : `${k} شاحنات في طلبك`)
  return k === 1 ? '1 truck in your request' : `${k} trucks in your request`
})
const submitLabel = computed(() => {
  const k = selected.value.length
  if (!k) return isAr.value ? 'أرسل الطلب' : 'Send the request'
  if (isAr.value) return `أرسل طلب ${k === 1 ? 'شاحنة واحدة' : (k === 2 ? 'شاحنتين' : `${k} شاحنات`)}`
  return `Send the request for ${k} truck${k > 1 ? 's' : ''}`
})

// Truck details: active tab, photo per truck, lightbox.
const active = ref(1)
const activeUnit = computed(() => units.value.find(u => u.number === active.value))
const photoIdx = reactive({})
units.value.forEach(u => { photoIdx[u.number] = 0 })
const photo = (u) => u.gallery[photoIdx[u.number]] || u.gallery[0]
const step = (u, d) => {
  const n = u.gallery.length
  photoIdx[u.number] = (photoIdx[u.number] + d + n) % n
}
const setActive = (n) => { active.value = n }
const lightbox = ref(false)
const closeBtn = ref(null)
watch(lightbox, async (open) => {
  if (open) { await nextTick(); closeBtn.value?.focus() }
})
const thumbOf = (src) => src.replace('.webp', '-thumb.webp')

const scrollTo = (id) => {
  if (typeof document === 'undefined') return
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
const openUnit = (n) => {
  setActive(n)
  photoIdx[n] = 0
  // The address bar shows the truck's own URL without a router navigation (no scroll jump).
  if (typeof window !== 'undefined') {
    const url = new URL(window.location.href)
    url.searchParams.set('truck', String(n))
    url.hash = ''
    window.history.replaceState({ ...window.history.state }, '', url.toString())
  }
  nextTick(() => scrollTo('details'))
}
const requestUnit = (n) => {
  if (!isSelected(n)) toggle(n)
  scrollTo('request')
}

// Each truck has its own address on this page (?truck=3): the old truck URLs redirect
// there, and ads sitelinks can point at it. The canonical URL stays the page itself.
const route = useRoute()
const unitPath = (n) => `${localePath(`/products/${props.product.id}`)}?truck=${n}`
const unitFromQuery = () => {
  const n = Number(route.query.truck)
  return units.value.some(u => u.number === n) ? n : 0
}

const onKey = (e) => {
  if (!lightbox.value || !activeUnit.value) return
  if (e.key === 'Escape') lightbox.value = false
  const fwd = isAr.value ? 'ArrowLeft' : 'ArrowRight'
  const back = isAr.value ? 'ArrowRight' : 'ArrowLeft'
  if (e.key === fwd) step(activeUnit.value, 1)
  if (e.key === back) step(activeUnit.value, -1)
}
onMounted(() => {
  window.addEventListener('keydown', onKey)
  // ?truck=3 (or the older #truck-3) opens that truck's tab and selects it in the form.
  const m = /^#truck-(\d)$/.exec(window.location.hash || '')
  const n = unitFromQuery() || (m ? Number(m[1]) : 0)
  if (n && units.value.some(u => u.number === n)) {
    if (!isSelected(n)) toggle(n)
    openUnit(n)
  }
})
onUnmounted(() => window.removeEventListener('keydown', onKey))

const cellClass = (r, vi, v) => {
  if (r.best === vi) return 'bg-[#E99E05]/20 font-bold text-[#191919] dark:text-white'
  if (isNR(t(v))) return 'text-[#8A8B8B] italic'
  return 'text-[#333434] dark:text-gray-300'
}

// WhatsApp: the message carries the page link and the trucks picked so far.
const pageUrl = () => `${SITE_URL}${localePath(`/products/${props.product.id}`)}`
const waHref = computed(() => {
  const list = selected.value.length ? unitNames.value : (isAr.value ? 'الشاحنات الأربع' : 'the four trucks')
  const text = isAr.value
    ? `مرحباً بيستوليكس، أود عرضاً لشاحنات Garsite لتزويد الطائرات بالوقود: ${list}.\n${pageUrl()}`
    : `Hello Bestolex, I would like an offer for the Garsite aircraft refuellers: ${list}.\n${pageUrl()}`
  return whatsappLink(text)
})
const waUnit = (u) => whatsappLink(isAr.value
  ? `مرحباً بيستوليكس، أود عرضاً للشاحنة رقم ${u.number} من شاحنات Garsite لتزويد الطائرات بالوقود.\n${pageUrl()}?truck=${u.number}`
  : `Hello Bestolex, I would like an offer for Garsite aircraft refueller ${t(u.label)}.\n${pageUrl()}?truck=${u.number}`)
const trackWa = (where) => {
  try {
    $fetch('/api/analytics/track', { method: 'POST', body: { event_type: 'whatsapp_click', target_name: `${props.product.id} (${where})` } })
  } catch (e) {}
}

// Each truck's brochure (Bestolex identity) is a PDF in /public/brochures.
const trackBrochure = (u) => {
  try {
    $fetch('/api/analytics/track', { method: 'POST', body: { event_type: 'brochure_download', target_name: `${props.product.id} ${u.key}${u.brochure?.fleetNo ? ` (${u.brochure.fleetNo})` : ''}` } })
  } catch (e) {}
}

// The request form posts to /api/contact like the other product forms.
const empty = () => ({ name: '', phone: '', email: '', company: '', country: '', port: '', message: '' })
const form = ref(empty())
const hp = ref('')
const loading = ref(false)
const status = ref('')
const statusType = ref('')

const submit = async () => {
  if (!selected.value.length) {
    statusType.value = 'error'
    status.value = isAr.value ? 'اختر شاحنة واحدة على الأقل.' : 'Choose at least one truck.'
    return
  }
  loading.value = true
  status.value = ''
  const nameAr = props.product.name?.ar || ''
  const nameEn = props.product.name?.en || ''
  const trucksAr = selected.value.length ? selected.value.map(n => `رقم ${n}`).join('، ') : 'لم تُحدَّد'
  const trucksEn = selected.value.length ? selected.value.map(n => `No. ${n}`).join(', ') : 'not specified'
  const lines = [
    `الشاحنات المطلوبة / Trucks: ${trucksAr} / ${trucksEn}`,
    form.value.port && `ميناء الوصول / Destination port: ${form.value.port}`,
    form.value.message
  ].filter(Boolean)
  try {
    const res = await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name: form.value.name,
        phone: form.value.phone,
        email: form.value.email,
        company: form.value.company,
        country: form.value.country,
        location: form.value.port,
        requestType: 'quote',
        message: lines.join('\n'),
        productId: props.product.id,
        productName: `${nameAr} - ${nameEn} — ${trucksEn}`,
        categoryTitle: t(props.product.categoryTitle),
        productUrl: typeof window !== 'undefined' ? window.location.href : '',
        website: hp.value,
        isQuoteRequest: true
      }
    })
    trackLead({ formName: 'product_quote', requestType: 'quote', productId: props.product.id })
    statusType.value = 'success'
    const ref_ = res?.requestId ? (isAr.value ? ` رقم الطلب: ${res.requestId}.` : ` Request number: ${res.requestId}.`) : ''
    status.value = (isAr.value ? 'وصل طلبك.' : 'Your request has been sent.') + ref_ + (isAr.value ? ' سنتواصل معك قريباً.' : ' We will contact you soon.')
    form.value = empty()
  } catch (err) {
    statusType.value = 'error'
    status.value = isAr.value ? 'تعذّر الإرسال. حاول مرة أخرى أو راسلنا على واتساب +974 51505014.' : 'Sending failed. Please try again or message us on WhatsApp +974 51505014.'
    console.error(err)
  } finally {
    loading.value = false
  }
}

const WA_ICON = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'
</script>

<style scoped>
.fleet-label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  font-weight: 700;
  color: #374151;
}
:global(.dark) .fleet-label { color: #d1d5db; }
.fleet-input {
  width: 100%;
  padding: 0.85rem 1rem;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  color: #111827;
  outline: none;
  transition: box-shadow 0.15s ease;
}
.fleet-input:focus { box-shadow: 0 0 0 2px #E99E05; }
:global(.dark) .fleet-input { background: #111827; border-color: #374151; color: #fff; }
.fleet-summary { list-style: none; }
.fleet-summary::-webkit-details-marker { display: none; }
.fleet-page :deep(.bp thead th) { white-space: normal; }
</style>
