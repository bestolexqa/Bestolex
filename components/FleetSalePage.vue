<template>
  <div class="fleet text-[color:var(--fl-ink)] pb-20 lg:pb-0">

    <!-- ===== Hero: headline, the film, the four units with their hour meters, two actions ===== -->
    <section class="fl-hero text-white" aria-labelledby="fleet-title">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 pt-6 md:pt-7 pb-12 md:pb-16">
        <nav :aria-label="isAr ? 'مسار الصفحة' : 'Breadcrumb'" class="mb-6 md:mb-8">
          <ol class="flex items-center flex-wrap gap-2 text-sm text-[#A9AAAA]">
            <li><NuxtLink :to="localePath('/')" class="hover:text-white transition">{{ isAr ? 'الرئيسية' : 'Home' }}</NuxtLink></li>
            <li aria-hidden="true">/</li>
            <li><NuxtLink :to="localePath('/products')" class="hover:text-white transition">{{ isAr ? 'المنتجات' : 'Products' }}</NuxtLink></li>
            <li v-if="category" aria-hidden="true">/</li>
            <li v-if="category"><NuxtLink :to="localePath(`/products/category/${category.id}`)" class="hover:text-white transition">{{ category.title }}</NuxtLink></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" class="text-[#D4D5D5]">{{ isAr ? 'شاحنات Garsite' : 'Garsite refuellers' }}</li>
          </ol>
        </nav>

        <h1 id="fleet-title" class="fl-title font-display font-extrabold">{{ t(fleet.headline) }}</h1>
        <p class="mt-5 text-lg md:text-xl text-[#C9CACA] leading-relaxed max-w-[62ch]">{{ heroLine }}</p>

        <div class="mt-8 md:mt-10 grid grid-cols-[minmax(0,1fr)] gap-8 lg:gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] items-start">

          <!-- Actual photo of the trucks; opens that truck's gallery -->
          <figure v-if="hero" class="m-0">
            <button type="button" @click="openHero" class="fl-screen group relative block w-full aspect-video rounded-2xl overflow-hidden bg-[#0d0d0d] text-start" :aria-label="isAr ? 'افتح صور الشاحنة رقم ' + hero.unit : 'Open the photos of Truck No. ' + hero.unit">
              <img
                :src="hero.src"
                :srcset="heroSrcset"
                :sizes="heroSizes"
                :width="hero.w"
                :height="hero.h"
                :alt="t(hero.alt)"
                class="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-[1.02]"
                loading="eager"
                fetchpriority="high"
                decoding="async"
              >
              <span aria-hidden="true" class="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent"></span>
              <span class="absolute bottom-2.5 right-2.5 md:bottom-4 md:right-4 inline-flex items-center gap-1.5 md:gap-2 rounded-full bg-[#191919]/85 backdrop-blur px-3 py-1.5 md:px-3.5 md:py-2 text-xs md:text-sm font-bold text-white transition group-hover:bg-[#E99E05] group-hover:text-[#191919]">
                <svg class="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9a2 2 0 0 1 2-2h.93a2 2 0 0 0 1.66-.9l.82-1.2A2 2 0 0 1 10.07 4h3.86a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z" /><circle cx="12" cy="13" r="3.5" /></svg>
                {{ isAr ? 'صور الشاحنات الفعلية' : 'Photos of the actual trucks' }}
              </span>
            </button>
            <figcaption class="mt-3 text-sm text-[#A9AAAA]">{{ t(hero.caption) }}</figcaption>
          </figure>

          <!-- The four units, each with its hour meter -->
          <div>
            <h2 class="font-display text-lg font-bold text-white mb-1">{{ isAr ? 'أربع شاحنات متاحة' : 'Four trucks available' }}</h2>
            <p class="text-sm text-[#A9AAAA] mb-4">{{ isAr ? 'قراءة عداد الساعات المسجلة لكل شاحنة' : 'Each truck\'s recorded hour-meter reading' }}</p>
            <ul class="fl-lineup">
              <li v-for="u in units" :key="u.key">
                <button type="button" @click="openUnit(u.number)" class="fl-unit w-full flex items-center gap-4 py-3.5 text-start" :aria-label="(isAr ? 'صور ومواصفات ' : 'Photos and specs of ') + t(u.label)">
                  <img :src="thumbOf(u.card)" alt="" width="72" height="72" class="w-14 h-14 md:w-16 md:h-16 rounded-lg bg-white object-contain flex-shrink-0" loading="eager" decoding="async">
                  <span class="flex-1 min-w-0">
                    <span class="block font-display text-base md:text-lg font-bold text-white">{{ t(u.label) }}</span>
                    <span class="block text-sm text-[#A9AAAA] truncate">{{ t(u.tag) }}</span>
                  </span>
                  <span class="fl-meter" dir="ltr" :aria-label="(isAr ? 'عداد الساعات ' : 'Hour meter ') + u.meter">
                    <span v-for="(d, di) in meterDigits(u).whole" :key="'w' + di" class="fl-drum" aria-hidden="true"><span :style="{ animationDelay: `${(u.number - 1) * 90 + di * 60}ms` }">{{ d }}</span></span>
                    <span v-if="meterDigits(u).tenth" class="fl-drum fl-drum--tenth" aria-hidden="true"><span :style="{ animationDelay: `${(u.number - 1) * 90 + 320}ms` }">{{ meterDigits(u).tenth }}</span></span>
                    <span class="fl-unit-h" aria-hidden="true">h</span>
                  </span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div class="mt-9 flex flex-col sm:flex-row gap-3">
          <a :href="waHref" target="_blank" rel="noopener noreferrer" @click="trackWa('hero')" class="fl-btn fl-btn--light">
            <svg class="h-6 w-6 text-[#25D366] fill-current" viewBox="0 0 24 24" aria-hidden="true"><path :d="WA_ICON" /></svg>
            {{ isAr ? 'اطلب عبر واتساب' : 'Ask on WhatsApp' }}
          </a>
          <a href="#request" class="fl-btn fl-btn--gold">{{ isAr ? 'طلب عرض سعر' : 'Request a quote' }}</a>
        </div>
      </div>
    </section>

    <!-- ===== Sale terms ===== -->
    <section class="bg-[color:var(--fl-bg)] border-b border-[color:var(--fl-line)]" aria-labelledby="fleet-terms-title">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-10 md:py-12">
        <h2 id="fleet-terms-title" class="sr-only">{{ isAr ? 'شروط البيع' : 'Sale terms' }}</h2>
        <dl class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="(f, i) in fleet.terms" :key="i" class="fl-term py-4 lg:py-1 sm:px-6 lg:px-8 first:ps-0">
            <dt class="font-display text-lg md:text-xl font-bold text-[color:var(--fl-ink)]">{{ t(f.title) }}</dt>
            <dd class="mt-1.5 text-base text-[color:var(--fl-ink-2)] leading-relaxed">{{ t(f.text) }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- ===== At a glance + who buys these refuelers (plain facts that search engines and AI assistants can quote) ===== -->
    <section v-if="fleet.facts?.length" class="bg-[color:var(--fl-bg)]" aria-labelledby="fleet-facts-title">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-14 md:py-20 grid gap-12 lg:gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start">
        <div>
          <h2 id="fleet-facts-title" class="fl-h2 font-display font-bold text-[color:var(--fl-ink)]">{{ isAr ? 'الشاحنات في سطور' : 'The refuelers at a glance' }}</h2>
          <dl class="fl-facts mt-6">
            <div v-for="(f, i) in fleet.facts" :key="i">
              <dt>{{ t(f.label) }}</dt>
              <dd><span :dir="isAr ? 'rtl' : 'ltr'">{{ t(f.value) }}</span></dd>
            </div>
          </dl>
        </div>
        <div v-if="fleet.audiences?.length">
          <h2 class="fl-h2 font-display font-bold text-[color:var(--fl-ink)]">{{ isAr ? 'لمن تناسب هذه الشاحنات' : 'Who these refuelers suit' }}</h2>
          <p class="mt-3 text-lg text-[color:var(--fl-ink-2)] leading-relaxed max-w-[60ch]">{{ isAr ? 'شاحنات بسعة 10,000 جالون جاهزة للتسليم، لمن يحتاج إلى زيادة أسطول التزويد أو تجديده دون انتظار تصنيع شاحنات جديدة.' : 'Ready 10,000-gallon trucks for operators who need to add to or renew a fuelling fleet without waiting for new-build equipment.' }}</p>
          <ul class="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            <li v-for="(a, i) in fleet.audiences" :key="i" class="border-t-2 border-[#E99E05] pt-3">
              <h3 class="font-display text-lg font-bold text-[color:var(--fl-ink)]">{{ t(a.title) }}</h3>
              <p class="mt-1.5 text-[15px] text-[color:var(--fl-ink-2)] leading-relaxed">{{ t(a.text) }}</p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ===== Choose a truck ===== -->
    <section id="trucks" class="scroll-mt-24 bg-[color:var(--fl-bg-alt)]" aria-labelledby="fleet-trucks-title">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-14 md:py-20">
        <div class="max-w-[62ch] mb-10">
          <h2 id="fleet-trucks-title" class="fl-h2 font-display font-bold text-[color:var(--fl-ink)]">{{ isAr ? 'اختر شاحنة التزويد المناسبة' : 'Choose your aircraft refueler' }}</h2>
          <p class="mt-3 text-lg text-[color:var(--fl-ink-2)] leading-relaxed">{{ isAr ? 'المواصفات الأساسية واحدة في الأربع. تختلف في ساعات التشغيل وفيما يذكره سجل كل شاحنة. اطلب شاحنة أو أكثر.' : 'All four share the core specification. They differ in hours and in what each truck\'s record lists. Ask for one truck or several.' }}</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          <article v-for="u in units" :key="u.key" class="fl-card flex flex-col" :class="{ 'is-on': isSelected(u.number) }">
            <button type="button" @click="openUnit(u.number)" class="fl-plate block bg-white rounded-t-[13px] overflow-hidden" :aria-label="(isAr ? 'صور ومواصفات ' : 'Photos and specs of ') + t(u.label)">
              <img :src="u.card" :alt="`${t(product.name)}: ${t(u.label)}`" width="1024" height="1024" class="w-full aspect-[5/4] object-contain p-2" loading="lazy" decoding="async">
            </button>
            <div class="flex flex-col gap-4 p-5 md:p-6 flex-1">
              <div>
                <h3 class="font-display text-xl md:text-2xl font-bold text-[color:var(--fl-ink)]">{{ t(u.label) }}</h3>
                <p class="text-sm font-bold text-[color:var(--fl-gold-ink)] mt-0.5">{{ t(u.tag) }}</p>
              </div>
              <div class="fl-meter fl-meter--light self-start" dir="ltr" :aria-label="(isAr ? 'عداد الساعات ' : 'Hour meter ') + u.meter">
                <span v-for="(d, di) in meterDigits(u).whole" :key="'w' + di" class="fl-drum" aria-hidden="true"><span>{{ d }}</span></span>
                <span v-if="meterDigits(u).tenth" class="fl-drum fl-drum--tenth" aria-hidden="true"><span>{{ meterDigits(u).tenth }}</span></span>
                <span class="fl-unit-h" aria-hidden="true">h</span>
              </div>
              <p class="text-[15px] text-[color:var(--fl-ink-2)] leading-relaxed flex-1">{{ t(u.highlight) }}</p>
              <a v-if="u.brochure" :href="u.brochure.url" target="_blank" rel="noopener" @click="trackBrochure(u)" class="fl-link self-start">
                {{ isAr ? 'نزّل بروشور الشاحنة' : 'Download the truck brochure' }}
                <span class="text-sm font-medium text-[color:var(--fl-muted)]">{{ isAr ? `(${u.brochure.pages} صفحات، PDF)` : `(PDF, ${u.brochure.pages} pages)` }}</span>
              </a>
              <div class="grid grid-cols-2 gap-2">
                <button type="button" @click="toggle(u.number)" :aria-pressed="isSelected(u.number) ? 'true' : 'false'" class="fl-btn-sm" :class="isSelected(u.number) ? 'fl-btn-sm--on' : 'fl-btn-sm--gold'">
                  {{ isSelected(u.number) ? (isAr ? 'في طلبك ✓' : 'In your request ✓') : (isAr ? 'أضف إلى الطلب' : 'Add to request') }}
                </button>
                <button type="button" @click="openUnit(u.number)" class="fl-btn-sm fl-btn-sm--line">{{ isAr ? 'الصور والمواصفات' : 'Photos & specs' }}</button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ===== Comparison table ===== -->
    <section id="compare" class="scroll-mt-24 bg-[color:var(--fl-bg)]" aria-labelledby="fleet-compare-title">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-14 md:py-20">
        <div class="max-w-[62ch] mb-8">
          <h2 id="fleet-compare-title" class="fl-h2 font-display font-bold text-[color:var(--fl-ink)]">{{ isAr ? 'قارن شاحنات التزويد الأربع' : 'Compare the four aircraft refuelers' }}</h2>
          <p class="mt-3 text-lg text-[color:var(--fl-ink-2)] leading-relaxed">{{ isAr ? 'كل قيمة مسجلة لكل شاحنة. ما تشترك فيه الأربع يظهر في سطر واحد، والذهبي يعلّم أقل ساعات تشغيل.' : 'Every recorded value for each truck. What all four share sits on one line; gold marks the fewest hours.' }}</p>
        </div>
        <div class="fl-table-wrap overflow-x-auto">
          <table class="fl-table min-w-[860px] w-full table-fixed">
            <caption class="sr-only">{{ isAr ? 'مقارنة مواصفات شاحنات Garsite الأربع' : 'Specification comparison of the four Garsite trucks' }}</caption>
            <colgroup><col class="w-[24%]"><col v-for="u in units" :key="u.key"></colgroup>
            <thead>
              <tr>
                <th scope="col" class="fl-sticky align-bottom text-sm font-bold text-[color:var(--fl-muted)]">{{ isAr ? 'المواصفة' : 'Specification' }}</th>
                <th v-for="u in units" :key="u.key" scope="col" class="align-bottom">
                  <div class="flex flex-col items-start gap-2 pb-1">
                    <img :src="thumbOf(u.card)" alt="" width="72" height="72" class="fl-plate w-16 h-16 rounded-lg bg-white border border-[color:var(--fl-line)] object-contain" loading="lazy" decoding="async">
                    <a :href="unitPath(u.number)" @click.prevent="openUnit(u.number)" class="font-display text-lg font-bold text-[color:var(--fl-ink)] hover:text-[color:var(--fl-gold-ink)]">{{ t(u.label) }}</a>
                    <a :href="unitPath(u.number)" @click.prevent="openUnit(u.number)" class="text-xs font-bold text-[color:var(--fl-muted)] underline underline-offset-4 hover:text-[color:var(--fl-ink)]">{{ isAr ? 'صفحة الشاحنة' : 'Truck page' }}</a>
                    <a v-if="u.brochure" :href="u.brochure.url" target="_blank" rel="noopener" @click="trackBrochure(u)" class="text-xs font-bold text-[color:var(--fl-muted)] underline underline-offset-4 hover:text-[color:var(--fl-ink)]">{{ isAr ? 'البروشور (PDF)' : 'Brochure (PDF)' }}</a>
                    <button type="button" @click="toggle(u.number)" :aria-pressed="isSelected(u.number) ? 'true' : 'false'" class="mt-1 text-xs font-bold rounded-md px-2.5 py-1.5 border transition" :class="isSelected(u.number) ? 'bg-[color:var(--fl-ink)] text-[color:var(--fl-card)] border-[color:var(--fl-ink)]' : 'border-[color:var(--fl-strong)] text-[color:var(--fl-ink)] hover:bg-[#E99E05] hover:border-[#E99E05] hover:text-[#191919]'">
                      {{ isSelected(u.number) ? (isAr ? 'مختارة ✓' : 'Selected ✓') : (isAr ? 'اختر' : 'Select') }}
                    </button>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody v-for="(g, gi) in fleet.compare" :key="gi">
              <tr class="fl-group">
                <th :colspan="units.length + 1" scope="colgroup">{{ t(g.title) }}</th>
              </tr>
              <tr v-for="(r, ri) in g.rows" :key="ri">
                <th scope="row" class="fl-sticky font-bold text-[color:var(--fl-ink)]">{{ t(r.label) }}</th>
                <td v-if="r.all" :colspan="units.length" class="text-[color:var(--fl-ink-3)]">
                  <span :dir="isAr ? 'rtl' : 'ltr'">{{ t(r.all) }}</span>
                  <span class="ms-2 text-xs font-bold text-[color:var(--fl-faint)]">{{ isAr ? '(الأربع)' : '(all four)' }}</span>
                </td>
                <template v-else>
                  <td v-for="(v, vi) in r.values" :key="vi" :class="cellClass(r, vi, v)">
                    <span :dir="isAr ? 'rtl' : 'ltr'">{{ t(v) }}</span>
                    <span v-if="r.best === vi" class="block text-xs font-bold mt-1 text-[color:var(--fl-gold-ink)]">{{ isAr ? 'الأقل بين الأربع' : 'Fewest of the four' }}</span>
                  </td>
                </template>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="text-sm text-[color:var(--fl-muted)] mt-4 max-w-[90ch]">{{ t(fleet.compareNote) }}</p>
      </div>
    </section>

    <!-- ===== Photos and full specs per truck ===== -->
    <section id="details" class="scroll-mt-24 bg-[color:var(--fl-bg-alt)]" aria-labelledby="fleet-details-title">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-14 md:py-20">
        <h2 id="fleet-details-title" class="fl-h2 font-display font-bold text-[color:var(--fl-ink)] mb-7">{{ isAr ? 'كل شاحنة بصورها ومواصفاتها' : 'Each refueler, photo by photo' }}</h2>

        <div role="tablist" :aria-label="isAr ? 'الشاحنات' : 'Trucks'" class="fl-tabs mb-8">
          <button
            v-for="u in units"
            :id="`tab-${u.key}`"
            :key="u.key"
            role="tab"
            type="button"
            :aria-selected="active === u.number ? 'true' : 'false'"
            :aria-controls="`panel-${u.key}`"
            @click="setActive(u.number)"
            class="fl-tab"
          >
            <span class="font-display font-bold">{{ t(u.label) }}</span>
            <span class="text-sm opacity-75" dir="ltr">{{ t(u.hours) }}</span>
          </button>
        </div>

        <div v-for="u in units" v-show="active === u.number" :id="`panel-${u.key}`" :key="u.key" role="tabpanel" :aria-labelledby="`tab-${u.key}`" class="grid gap-10 lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] items-start">

          <!-- Gallery -->
          <div>
            <figure class="m-0">
              <button type="button" @click="lightbox = true" class="fl-plate relative block w-full bg-white rounded-2xl overflow-hidden border border-[color:var(--fl-line)]" :aria-label="isAr ? 'تكبير الصورة' : 'Enlarge photo'">
                <img :src="photo(u).src" :alt="`${t(u.label)}: ${t(photo(u).label)}`" :width="photo(u).w" :height="photo(u).h" class="w-full aspect-[4/3] object-contain" decoding="async">
                <span class="absolute top-3 end-3 bg-[#191919]/85 text-white text-xs font-bold rounded-md px-2 py-1" dir="ltr">{{ photoIdx[u.number] + 1 }} / {{ u.gallery.length }}</span>
              </button>
              <figcaption class="flex items-center justify-between gap-3 mt-3">
                <button type="button" @click="step(u, -1)" class="fl-arrow" :aria-label="isAr ? 'الصورة السابقة' : 'Previous photo'"><svg class="w-5 h-5 rtl:-scale-x-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg></button>
                <span class="text-base font-bold text-[color:var(--fl-ink)] text-center">{{ t(photo(u).label) }}</span>
                <button type="button" @click="step(u, 1)" class="fl-arrow" :aria-label="isAr ? 'الصورة التالية' : 'Next photo'"><svg class="w-5 h-5 rtl:-scale-x-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg></button>
              </figcaption>
            </figure>
            <div class="grid grid-cols-5 sm:grid-cols-7 gap-2 mt-4">
              <button
                v-for="(g, gi) in u.gallery"
                :key="gi"
                type="button"
                @click="photoIdx[u.number] = gi"
                :aria-label="t(g.label)"
                :aria-pressed="photoIdx[u.number] === gi ? 'true' : 'false'"
                class="fl-plate aspect-square bg-white rounded-lg overflow-hidden border-2 transition"
                :class="photoIdx[u.number] === gi ? 'border-[#E99E05]' : 'border-transparent opacity-75 hover:opacity-100'"
              >
                <img :src="g.thumb" alt="" width="160" height="160" class="w-full h-full object-cover" loading="lazy" decoding="async">
              </button>
            </div>
          </div>

          <!-- Specs -->
          <div class="flex flex-col gap-5">
            <div>
              <h3 class="font-display text-2xl font-bold text-[color:var(--fl-ink)]">{{ t(u.label) }}</h3>
              <p class="text-sm font-bold text-[color:var(--fl-gold-ink)] mt-0.5">{{ t(u.tag) }}</p>
              <p class="mt-3 text-base text-[color:var(--fl-ink-3)] leading-relaxed">{{ t(u.highlight) }}</p>
            </div>
            <div class="bg-[color:var(--fl-card)] rounded-2xl border border-[color:var(--fl-line)] overflow-hidden">
              <table class="fl-specs w-full">
                <caption class="sr-only">{{ (isAr ? 'مواصفات ' : 'Specifications of ') + t(u.label) }}</caption>
                <tbody>
                  <tr v-for="(s, si) in u.specs[loc]" :key="si">
                    <th scope="row">{{ s.label }}</th>
                    <td :class="isNR(s.value) ? 'is-nr' : ''"><span :dir="isAr ? 'rtl' : 'ltr'">{{ s.value }}</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button type="button" @click="requestUnit(u.number)" class="fl-btn fl-btn--gold">
                {{ isAr ? `اطلب عرضاً للشاحنة رقم ${u.number}` : `Request an offer for ${t(u.label)}` }}
              </button>
              <a :href="waUnit(u)" target="_blank" rel="noopener noreferrer" @click="trackWa(u.key)" class="fl-btn fl-btn--line">
                <svg class="h-5 w-5 text-[#25D366] fill-current" viewBox="0 0 24 24" aria-hidden="true"><path :d="WA_ICON" /></svg>
                {{ isAr ? 'اسأل عنها في واتساب' : 'Ask on WhatsApp' }}
              </a>
              <a v-if="u.brochure" :href="u.brochure.url" target="_blank" rel="noopener" @click="trackBrochure(u)" class="fl-btn fl-btn--line sm:col-span-2">
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14" /></svg>
                {{ isAr ? `نزّل بروشور الشاحنة رقم ${u.number}` : `Download the ${t(u.label)} brochure` }}
                <span class="text-sm font-medium text-[color:var(--fl-muted)]">{{ isAr ? `(${u.brochure.pages} صفحات، PDF)` : `(PDF, ${u.brochure.pages} pages)` }}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== How buying works: a real sequence, so it is numbered ===== -->
    <section id="how-to-buy" class="fl-band scroll-mt-24 bg-[color:var(--fl-band)] text-white" aria-labelledby="fleet-steps-title">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-14 md:py-20">
        <h2 id="fleet-steps-title" class="fl-h2 font-display font-bold mb-10">{{ isAr ? 'كيف تتم عملية الشراء' : 'How buying works' }}</h2>
        <ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          <li v-for="(s, i) in fleet.steps" :key="i" class="relative">
            <span class="fl-step-n font-display font-extrabold" dir="ltr">{{ i + 1 }}</span>
            <h3 class="font-display text-xl font-bold mt-3 mb-2">{{ t(s.title) }}</h3>
            <p class="text-base text-[#C9CACA] leading-relaxed">{{ t(s.text) }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- ===== Buyer's inspection checklist (general practice, not claims about these trucks) ===== -->
    <section v-if="fleet.checklist?.length" class="bg-[color:var(--fl-bg-alt)]" aria-labelledby="fleet-check-title">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-14 md:py-20">
        <div class="max-w-[62ch] mb-9">
          <h2 id="fleet-check-title" class="fl-h2 font-display font-bold text-[color:var(--fl-ink)]">{{ isAr ? 'ماذا تفحص في شاحنة تزويد وقود مستعملة' : 'What to check on a used aircraft refueler' }}</h2>
          <p class="mt-3 text-lg text-[color:var(--fl-ink-2)] leading-relaxed">{{ isAr ? 'هذه النقاط نجهّز لها في المعاينة بالدوحة، سواء حضرت بنفسك أو أرسلت فاحصاً من طرفك.' : 'We prepare for these points at the inspection in Doha, whether you attend yourself or send your own inspector.' }}</p>
        </div>
        <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="(c, i) in fleet.checklist" :key="i" class="bg-[color:var(--fl-card)] border border-[color:var(--fl-edge)] rounded-[14px] p-5 md:p-6">
            <h3 class="font-display text-lg font-bold text-[color:var(--fl-ink)]">{{ t(c.title) }}</h3>
            <p class="mt-2 text-[15px] text-[color:var(--fl-ink-2)] leading-relaxed">{{ t(c.text) }}</p>
          </li>
        </ul>
        <p v-if="fleet.guide" class="mt-8 text-base text-[color:var(--fl-ink-2)]">
          {{ isAr ? 'للمزيد عن معدات التزويد وجودة الوقود والسلامة:' : 'More on refuelling equipment, fuel quality and safety:' }}
          <NuxtLink :to="localePath(`/blog/${fleet.guide.id}`)" class="fl-link">{{ t(fleet.guide.title) }}</NuxtLink>
        </p>
      </div>
    </section>

    <!-- ===== FAQ ===== -->
    <section v-if="faq.length" class="bg-[color:var(--fl-bg)]" aria-labelledby="fleet-faq-title">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-14 md:py-20 grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div>
          <h2 id="fleet-faq-title" class="fl-h2 font-display font-bold text-[color:var(--fl-ink)]">{{ isAr ? 'أسئلة المشترين عن شاحنات تزويد الطائرات' : 'Buyers\' questions about these refuelers' }}</h2>
          <p class="mt-3 text-base text-[color:var(--fl-ink-2)] leading-relaxed">{{ isAr ? 'سؤالك غير موجود؟ راسلنا على واتساب.' : 'Question not here? Message us on WhatsApp.' }}</p>
          <a :href="waHref" target="_blank" rel="noopener noreferrer" @click="trackWa('faq')" class="fl-link mt-3 inline-flex" dir="ltr">+974 5150 5014</a>
        </div>
        <div>
          <details v-for="(item, i) in faq" :key="i" class="group border-b border-[color:var(--fl-line)] py-5 first:pt-0">
            <summary class="fl-summary font-display text-lg md:text-xl font-bold text-[color:var(--fl-ink)] cursor-pointer flex items-start justify-between gap-4">
              <span>{{ item.q }}</span>
              <span aria-hidden="true" class="flex-shrink-0 mt-1 text-[#E99E05] transition-transform group-open:rotate-45 text-2xl leading-none">+</span>
            </summary>
            <p class="mt-3 text-base md:text-lg text-[color:var(--fl-ink-2)] leading-relaxed max-w-[70ch]">{{ item.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- ===== Request an offer ===== -->
    <section id="request" class="fl-band scroll-mt-24 bg-[color:var(--fl-band)] text-white border-b border-white/10" aria-labelledby="fleet-request-title">
      <div class="container mx-auto px-4 md:px-8 lg:px-12 py-14 md:py-20 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start">
        <div>
          <h2 id="fleet-request-title" class="fl-h2 font-display font-bold">{{ isAr ? 'اطلب عرضك' : 'Request your offer' }}</h2>
          <p class="mt-4 text-lg text-[#C9CACA] leading-relaxed max-w-[48ch]">{{ isAr ? 'اختر الشاحنات واذكر دولتك، ونرسل لك العرض مع ملف كل شاحنة وشروط الشحن والدفع إلى وجهتك.' : 'Choose the trucks and tell us your country. We send the offer with each truck\'s file and the shipping and payment terms for your destination.' }}</p>
          <dl class="mt-8 space-y-4 text-base">
            <div>
              <dt class="text-sm text-[#A9AAAA]">{{ isAr ? 'واتساب والهاتف' : 'WhatsApp and phone' }}</dt>
              <dd class="mt-1 flex flex-wrap gap-x-5 gap-y-1 font-bold" dir="ltr">
                <a :href="waHref" target="_blank" rel="noopener noreferrer" @click="trackWa('request')" class="hover:text-[#E99E05]">+974 5150 5014</a>
                <a href="tel:+97451505014" class="text-[#C9CACA] font-medium hover:text-white">{{ isAr ? 'اتصال' : 'Call' }}</a>
              </dd>
            </div>
            <div>
              <dt class="text-sm text-[#A9AAAA]">{{ isAr ? 'البريد' : 'Email' }}</dt>
              <dd class="mt-1 font-bold"><a href="mailto:info@bestolex.com" class="hover:text-[#E99E05]" dir="ltr">info@bestolex.com</a></dd>
            </div>
            <div>
              <dt class="text-sm text-[#A9AAAA]">{{ isAr ? 'المعاينة' : 'Inspection' }}</dt>
              <dd class="mt-1 font-bold">{{ isAr ? 'الدوحة، قطر' : 'Doha, Qatar' }}</dd>
            </div>
          </dl>
        </div>

        <form @submit.prevent="submit" class="fl-form bg-[color:var(--fl-card)] text-[color:var(--fl-ink)] rounded-2xl p-6 md:p-10 space-y-6">
          <div class="hidden" aria-hidden="true"><label>Website <input v-model="hp" type="text" name="website" tabindex="-1" autocomplete="off"></label></div>

          <fieldset>
            <legend class="fl-label">{{ isAr ? 'الشاحنة المطلوبة* (واحدة أو أكثر)' : 'Truck(s) you want* (one or more)' }}</legend>
            <div class="grid grid-cols-2 gap-2.5">
              <label v-for="u in units" :key="u.key" class="flex items-center gap-3 border rounded-xl px-4 py-3 cursor-pointer transition" :class="isSelected(u.number) ? 'border-[#E99E05] bg-[color:var(--fl-gold-tint)]' : 'border-[color:var(--fl-line)] hover:border-[color:var(--fl-hover-line)]'">
                <input type="checkbox" :checked="isSelected(u.number)" @change="toggle(u.number)" class="w-5 h-5 accent-[#E99E05]">
                <span class="flex flex-col">
                  <span class="font-bold">{{ t(u.label) }}</span>
                  <span class="text-xs text-[color:var(--fl-muted)]" dir="ltr">{{ t(u.hours) }}</span>
                </span>
              </label>
            </div>
            <button type="button" @click="selectAll" class="mt-2.5 text-sm font-bold underline decoration-[#E99E05] decoration-2 underline-offset-4">{{ isAr ? 'اختر الأربع' : 'Select all four' }}</button>
          </fieldset>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            <div>
              <label for="f-name" class="fl-label">{{ isAr ? 'الاسم*' : 'Name*' }}</label>
              <input id="f-name" v-model="form.name" type="text" required autocomplete="name" class="fl-input">
            </div>
            <div>
              <label for="f-company" class="fl-label">{{ isAr ? 'الشركة' : 'Company' }}</label>
              <input id="f-company" v-model="form.company" type="text" autocomplete="organization" class="fl-input">
            </div>
            <div>
              <label for="f-country" class="fl-label">{{ isAr ? 'الدولة*' : 'Country*' }}</label>
              <input id="f-country" v-model="form.country" type="text" required autocomplete="country-name" class="fl-input">
            </div>
            <div>
              <label for="f-phone" class="fl-label">{{ isAr ? 'رقم الواتساب مع رمز الدولة*' : 'WhatsApp number, with country code*' }}</label>
              <input id="f-phone" v-model="form.phone" type="tel" required dir="ltr" autocomplete="tel" placeholder="+" class="fl-input">
            </div>
            <div>
              <label for="f-email" class="fl-label">{{ isAr ? 'البريد الإلكتروني (اختياري)' : 'Email (optional)' }}</label>
              <input id="f-email" v-model="form.email" type="email" dir="ltr" autocomplete="email" class="fl-input">
            </div>
            <div>
              <label for="f-port" class="fl-label">{{ isAr ? 'ميناء الوصول (اختياري)' : 'Destination port (optional)' }}</label>
              <input id="f-port" v-model="form.port" type="text" class="fl-input">
            </div>
          </div>
          <div>
            <label for="f-message" class="fl-label">{{ isAr ? 'ملاحظات (اختياري)' : 'Notes (optional)' }}</label>
            <textarea id="f-message" v-model="form.message" rows="3" :placeholder="isAr ? 'موعد الاستلام، الوثائق المطلوبة، طريقة الشحن...' : 'Timeline, documents you need, preferred shipping...'" class="fl-input resize-none"></textarea>
          </div>

          <button type="submit" :disabled="loading" class="fl-btn fl-btn--gold w-full !min-h-[60px] text-lg disabled:opacity-50">
            <span v-if="loading">{{ isAr ? 'جاري الإرسال...' : 'Sending...' }}</span>
            <span v-else>{{ submitLabel }}</span>
          </button>
          <p v-if="status" :class="statusType === 'success' ? 'text-[color:var(--fl-ok)]' : 'text-[color:var(--fl-err)]'" class="text-center font-bold text-base" role="status">{{ status }}</p>
        </form>
      </div>
    </section>

    <!-- ===== Action bar on phones: always in reach ===== -->
    <div class="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#191919]/95 backdrop-blur border-t border-white/10 px-3 py-2.5 grid grid-cols-2 gap-2">
      <a :href="waHref" target="_blank" rel="noopener noreferrer" @click="trackWa('bar')" class="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-[10px] bg-white text-[#191919] font-bold text-sm">
        <svg class="h-5 w-5 text-[#25D366] fill-current" viewBox="0 0 24 24" aria-hidden="true"><path :d="WA_ICON" /></svg>
        {{ isAr ? 'واتساب' : 'WhatsApp' }}
      </a>
      <a href="#request" class="min-h-[48px] inline-flex items-center justify-center rounded-[10px] bg-[#E99E05] text-[#191919] font-extrabold text-sm">
        {{ selected.length ? selectionText : (isAr ? 'طلب عرض سعر' : 'Request a quote') }}
      </a>
    </div>

    <!-- ===== Lightbox ===== -->
    <div v-if="lightbox && activeUnit" class="fixed inset-0 z-[10000] bg-black/90 flex flex-col" role="dialog" aria-modal="true" :aria-label="t(activeUnit.label)" @click.self="lightbox = false">
      <div class="flex items-center justify-between gap-4 px-4 py-3 text-white">
        <span class="font-bold">{{ t(activeUnit.label) }}: {{ t(photo(activeUnit).label) }} <span class="text-sm text-[#B9BABA]" dir="ltr">({{ photoIdx[activeUnit.number] + 1 }}/{{ activeUnit.gallery.length }})</span></span>
        <button ref="closeBtn" type="button" @click="lightbox = false" class="w-11 h-11 flex-shrink-0 rounded-lg border border-white/50 text-2xl leading-none" :aria-label="isAr ? 'إغلاق' : 'Close'">×</button>
      </div>
      <div class="flex-1 flex items-center justify-center gap-2 px-2 pb-4 min-h-0" @click.self="lightbox = false">
        <button type="button" @click="step(activeUnit, -1)" class="w-11 h-11 flex-shrink-0 rounded-lg bg-white/10 text-white flex items-center justify-center" :aria-label="isAr ? 'الصورة السابقة' : 'Previous photo'"><svg class="w-5 h-5 rtl:-scale-x-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg></button>
        <img :src="photo(activeUnit).src" :alt="`${t(activeUnit.label)}: ${t(photo(activeUnit).label)}`" class="max-h-full max-w-full object-contain">
        <button type="button" @click="step(activeUnit, 1)" class="w-11 h-11 flex-shrink-0 rounded-lg bg-white/10 text-white flex items-center justify-center" :aria-label="isAr ? 'الصورة التالية' : 'Next photo'"><svg class="w-5 h-5 rtl:-scale-x-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg></button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getAttribution } from '~/utils/attribution'
import { ref, reactive, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { whatsappLink } from '~/utils/leads'
import { trackLead } from '~/utils/track'

// One landing page for a set of used units sold singly or together (data/products.json → product.fleet).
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
const hero = computed(() => fleet.value.hero || null)
const heroSizes = '(min-width: 1280px) 680px, (min-width: 1024px) 56vw, calc(100vw - 2.5rem)'
const heroSrcset = computed(() => (hero.value?.widths || []).map(w => `${hero.value.pattern.replace('{w}', w)} ${w}w`).join(', '))
const faq = computed(() => props.product.faq?.[loc.value] || [])
const NR = ['Not recorded', 'غير مسجّل']
const isNR = (v) => NR.includes(String(v || '').trim())

const heroLine = computed(() => isAr.value
  ? 'أربع شاحنات وقود طيران لـ Jet A / Jet A-1 عملت في مطار حمد الدولي. موجودة في الدوحة ومتاحة للمعاينة، وتُباع منفردة أو مجتمعة، ونشحنها إلى أي دولة.'
  : 'Four refueler trucks (aviation fuel trucks) for Jet A / Jet A-1 that served at Hamad International Airport. They are in Doha, open to inspection, sold singly or together, and shipped to any country.')

// Hour meter as on the truck: five drums, plus the tenths drum when the reading has one.
const meterDigits = (u) => {
  const [whole, tenth] = String(u.meter || '').replace(/,/g, '').split('.')
  return { whole: (whole || '').padStart(5, '0').split(''), tenth: tenth || '' }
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
  if (isAr.value) return k === 1 ? 'طلب شاحنة واحدة' : (k === 2 ? 'طلب شاحنتين' : `طلب ${k} شاحنات`)
  return k === 1 ? 'Request 1 truck' : `Request ${k} trucks`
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
// The hero photo opens its truck's gallery at that photo, full screen.
const openHero = () => {
  const h = hero.value
  if (!h) return
  setActive(h.unit)
  photoIdx[h.unit] = h.galleryIndex || 0
  lightbox.value = true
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

// On phones this page has its own action bar, so the site's floating buttons step aside.
// The hero photo is the LCP element and sits ~250 KB into the HTML (header and inline CSS come first), so it
// is preloaded from <head> with the same srcset the <img> uses (mobile LCP on the Ads landing page, 8 Dec 2026).
useHead({
  bodyAttrs: { class: 'fleet-landing' },
  link: hero.value
    ? [{ key: 'preload-fleet-hero', rel: 'preload', as: 'image', href: hero.value.src, imagesrcset: heroSrcset.value, imagesizes: heroSizes, fetchpriority: 'high' }]
    : []
})

const cellClass = (r, vi, v) => {
  if (r.best === vi) return 'is-best'
  if (isNR(t(v))) return 'is-nr'
  return 'text-[color:var(--fl-ink-3)]'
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
  const trucksAr = selected.value.map(n => `رقم ${n}`).join('، ')
  const trucksEn = selected.value.map(n => `No. ${n}`).join(', ')
  const lines = [
    `الشاحنات المطلوبة / Trucks: ${trucksAr} / ${trucksEn}`,
    form.value.port && `ميناء الوصول / Destination port: ${form.value.port}`,
    form.value.message
  ].filter(Boolean)
  try {
    const res = await $fetch('/api/contact', {
      method: 'POST',
      body: {
        attribution: getAttribution(),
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
/* Hero: charcoal with a faint ramp-light glow behind the film, nothing else decorative. */
.fl-hero {
  background:
    radial-gradient(1100px 520px at 18% 78%, rgba(233, 158, 5, 0.10), transparent 62%),
    #191919;
}
.fl-title {
  font-size: clamp(2rem, 3.9vw, 3.4rem);
  line-height: 1.08;
  letter-spacing: -0.01em;
  max-width: 26ch;
}
.fl-h2 {
  font-size: clamp(1.75rem, 3vw, 2.6rem);
  line-height: 1.15;
}
.fl-screen {
  box-shadow: 0 30px 80px -30px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.08);
}

/* The four units, listed like a fleet roster. */
.fl-lineup > li + li { border-top: 1px solid rgba(255, 255, 255, 0.1); }
.fl-lineup > li:first-child { border-top: 1px solid rgba(255, 255, 255, 0.1); }
.fl-lineup > li:last-child { border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
.fl-unit { transition: background 0.15s ease; border-radius: 10px; padding-inline: 0.5rem; }
.fl-unit:hover { background: rgba(255, 255, 255, 0.04); }
.fl-unit:focus-visible { outline: 2px solid #E99E05; outline-offset: 2px; }

/* Hour meter: mechanical drums as on the trucks' meters; the tenths drum is light. */
.fl-meter {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-family: 'Changa', 'Changa AR1', 'Changa AR2', 'Changa AR3', 'Changa LA1', 'Changa LA2', 'Changa LA3', 'Tajawal', sans-serif;
  font-variant-numeric: tabular-nums;
}
.fl-drum {
  display: inline-block;
  width: 1.45rem;
  height: 2rem;
  line-height: 2rem;
  text-align: center;
  font-weight: 700;
  font-size: 1.15rem;
  color: #fff;
  background: linear-gradient(#0d0d0d, #2a2a2a 50%, #0d0d0d);
  border-radius: 3px;
  overflow: hidden;
}
.fl-drum > span { display: inline-block; animation: fl-roll 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.fl-drum--tenth { background: linear-gradient(#e9e9e9, #ffffff 50%, #e9e9e9); color: #191919; margin-inline-start: 1px; }
.fl-unit-h { margin-inline-start: 6px; font-size: 0.85rem; color: #A9AAAA; font-weight: 600; }
.fl-meter--light .fl-drum { width: 1.6rem; height: 2.2rem; line-height: 2.2rem; font-size: 1.25rem; }
.fl-meter--light .fl-drum > span { animation: none; }
.fl-meter--light .fl-drum--tenth { box-shadow: inset 0 0 0 1px #d6d8d8; }
.fl-meter--light .fl-unit-h { color: var(--fl-muted); }
@media (max-width: 639px) {
  .fl-drum { width: 1.2rem; height: 1.75rem; line-height: 1.75rem; font-size: 1rem; }
  .fl-unit-h { margin-inline-start: 4px; }
}
@keyframes fl-roll {
  from { transform: translateY(-110%); opacity: 0; }
  to { transform: none; opacity: 1; }
}

/* Buttons */
.fl-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 56px;
  padding: 0 1.75rem;
  border-radius: 10px;
  font-weight: 800;
  font-size: 1.05rem;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}
.fl-btn:focus-visible, .fl-btn-sm:focus-visible { outline: 3px solid #E99E05; outline-offset: 2px; }
.fl-btn--gold { background: #E99E05; color: #191919; }
.fl-btn--gold:hover { background: #d08f04; }
.fl-btn--light { background: #fff; color: #191919; }
.fl-btn--light:hover { background: #ececec; }
.fl-btn--line { border: 1px solid var(--fl-strong); color: var(--fl-ink); background: transparent; font-weight: 700; }
.fl-btn--line:hover { background: var(--fl-ink); color: var(--fl-card); }
.fl-btn-sm {
  min-height: 46px;
  padding: 0 0.75rem;
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.95rem;
  line-height: 1.2;
  transition: background 0.15s ease, color 0.15s ease;
}
.fl-btn-sm--gold { background: #E99E05; color: #191919; }
.fl-btn-sm--gold:hover { background: #d08f04; }
.fl-btn-sm--on { background: var(--fl-ink); color: var(--fl-card); }
.fl-btn-sm--line { border: 1px solid var(--fl-strong); color: var(--fl-ink); }
.fl-btn-sm--line:hover { background: var(--fl-ink); color: var(--fl-card); }
.fl-link { font-weight: 700; color: var(--fl-ink); text-decoration: underline; text-decoration-color: #E99E05; text-decoration-thickness: 2px; text-underline-offset: 5px; }

/* Sale terms: one band, separated by rules rather than boxes. */
@media (min-width: 640px) {
  .fl-term + .fl-term { border-inline-start: 1px solid var(--fl-line); }
  .fl-term:nth-child(3) { border-inline-start: 0; padding-inline-start: 0; }
}
@media (min-width: 1024px) {
  .fl-term:nth-child(3) { border-inline-start: 1px solid var(--fl-line); padding-inline-start: 2rem; }
}

/* Truck cards */
.fl-card {
  background: var(--fl-card);
  border: 1px solid var(--fl-edge);
  border-radius: 14px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.fl-card.is-on { border-color: #E99E05; box-shadow: 0 0 0 1px #E99E05; }

/* Comparison table */
.fl-table-wrap { border: 1px solid var(--fl-edge); border-radius: 14px; }
.fl-table { border-collapse: separate; border-spacing: 0; font-variant-numeric: tabular-nums; }
.fl-table th, .fl-table td { padding: 12px 16px; text-align: start; vertical-align: top; border-bottom: 1px solid var(--fl-line-soft); font-size: 15px; }
.fl-table thead th { background: var(--fl-bg); border-bottom: 1px solid var(--fl-strong); padding-top: 18px; }
.fl-table tbody tr:last-child th, .fl-table tbody tr:last-child td { border-bottom: 0; }
.fl-table tbody:last-of-type tr:last-child th, .fl-table tbody:last-of-type tr:last-child td { border-bottom: 0; }
.fl-group th { background: var(--fl-group); color: var(--fl-ink); font-family: 'Changa', 'Changa AR1', 'Changa AR2', 'Changa AR3', 'Changa LA1', 'Changa LA2', 'Changa LA3', 'Tajawal', sans-serif; font-weight: 700; font-size: 15px; padding-top: 14px; padding-bottom: 10px; }
.fl-sticky { position: sticky; inset-inline-start: 0; z-index: 1; background: var(--fl-bg); }
.fl-table td.is-best { background: var(--fl-best); color: var(--fl-ink); font-weight: 700; }
.fl-table td.is-nr, .fl-specs td.is-nr { color: var(--fl-faint); font-style: italic; }

/* Per-truck specs */
.fl-specs th, .fl-specs td { padding: 11px 16px; text-align: start; vertical-align: top; border-bottom: 1px solid var(--fl-line-soft); font-size: 15px; }
.fl-specs tr:last-child th, .fl-specs tr:last-child td { border-bottom: 0; }
.fl-specs th { width: 46%; font-weight: 700; color: var(--fl-ink); }
.fl-specs td { color: var(--fl-ink-3); font-variant-numeric: tabular-nums; }

/* Tabs */
.fl-tabs { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.fl-tab {
  display: inline-flex; flex-direction: column; align-items: flex-start;
  padding: 0.7rem 1.1rem; border-radius: 10px; border: 1px solid var(--fl-edge); background: var(--fl-card); color: var(--fl-ink-2);
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}
.fl-tab:hover { border-color: var(--fl-strong); color: var(--fl-ink); }
.fl-tab[aria-selected='true'] { background: var(--fl-ink); border-color: var(--fl-ink); color: var(--fl-card); }
.fl-tab:focus-visible { outline: 3px solid #E99E05; outline-offset: 2px; }
.fl-arrow {
  width: 44px; height: 44px; border-radius: 10px; border: 1px solid var(--fl-strong); color: var(--fl-ink); background: var(--fl-card);
  display: inline-flex; align-items: center; justify-content: center; transition: background 0.15s ease, color 0.15s ease;
}
.fl-arrow:hover { background: var(--fl-ink); color: var(--fl-card); }

/* Key facts: label and value on one ruled line. */
.fl-facts > div { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 1rem; padding: 0.8rem 0; border-bottom: 1px solid var(--fl-line-soft); }
.fl-facts > div:first-child { border-top: 1px solid var(--fl-strong); }
.fl-facts dt { font-weight: 700; color: var(--fl-ink); font-size: 15px; }
.fl-facts dd { color: var(--fl-ink-3); font-size: 15px; line-height: 1.6; }

/* Steps */
.fl-step-n { display: block; font-size: 3.4rem; line-height: 1; color: #E99E05; }
.fl-step-n::after { content: ''; display: block; width: 2.5rem; height: 2px; background: rgba(255, 255, 255, 0.25); margin-top: 0.9rem; }

/* FAQ */
.fl-summary { list-style: none; }
.fl-summary::-webkit-details-marker { display: none; }

/* Form */
.fl-label { display: block; margin-bottom: 0.5rem; font-size: 0.875rem; font-weight: 700; color: var(--fl-label); }
.fl-input {
  width: 100%; padding: 0.85rem 1rem; background: var(--fl-input); border: 1px solid var(--fl-input-line); border-radius: 10px; color: var(--fl-ink); outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.fl-input:focus { border-color: #E99E05; box-shadow: 0 0 0 3px rgba(233, 158, 5, 0.25); }
.fl-input::placeholder { color: var(--fl-faint); opacity: 1; }

@media (prefers-reduced-motion: reduce) {
  .fl-drum > span { animation: none; }
  .fl-btn, .fl-card, .fl-tab, .fl-unit { transition: none; }
}
</style>

<style>
/* Light and dark palettes for the landing page. Non-scoped so html.dark (set by the site's theme toggle) reaches it.
   The hero, the buying steps and the request band stay charcoal in both modes. */
.fleet {
  --fl-bg: #FFFFFF; --fl-bg-alt: #F2F3F3; --fl-card: #FFFFFF; --fl-band: #191919;
  --fl-ink: #191919; --fl-ink-2: #444545; --fl-ink-3: #333434; --fl-label: #374151;
  --fl-muted: #6F7070; --fl-faint: #767777; --fl-gold-ink: #8A5D00;
  --fl-line: #E1E3E3; --fl-line-soft: #ECEDED; --fl-edge: #DADCDC; --fl-strong: #191919; --fl-hover-line: #A9AAAA;
  --fl-group: #F2F3F3; --fl-best: #FFF1D4; --fl-gold-tint: #FFF6E2;
  --fl-input: #F7F8F8; --fl-input-line: #DADCDC; --fl-ok: #15803D; --fl-err: #DC2626;
  color-scheme: light;
}
html.dark .fleet {
  --fl-bg: #141515; --fl-bg-alt: #1B1C1C; --fl-card: #222323; --fl-band: #1E1F1F;
  --fl-ink: #F3F3F3; --fl-ink-2: #C3C4C4; --fl-ink-3: #D7D8D8; --fl-label: #D7D8D8;
  --fl-muted: #A3A4A4; --fl-faint: #959696; --fl-gold-ink: #F2B43A;
  --fl-line: #323333; --fl-line-soft: #2A2B2B; --fl-edge: #3A3B3B; --fl-strong: #D0D1D1; --fl-hover-line: #6F7070;
  --fl-group: #272828; --fl-best: rgba(233, 158, 5, 0.2); --fl-gold-tint: rgba(233, 158, 5, 0.14);
  --fl-input: #1A1B1B; --fl-input-line: #444545; --fl-ok: #4ADE80; --fl-err: #F87171;
  color-scheme: dark;
}
html.dark .fleet .fl-hero { box-shadow: inset 0 -1px 0 #2A2B2B; }
html.dark .fleet .fl-band { border-top: 1px solid #2C2D2D; }
html.dark .fleet .fl-form { border: 1px solid var(--fl-edge); }
/* Photos and white product cut-outs: plate and image dimmed together, so cut-out edges stay invisible and photos lose their glare. */
html.dark .fleet .fl-plate { background: #E8E8E8; }
html.dark .fleet .fl-plate img, html.dark .fleet img.fl-plate { filter: brightness(0.92); }

/* On phones the landing page's own action bar replaces the site's floating buttons. */
@media (max-width: 1023px) {
  body.fleet-landing .bx-float { display: none !important; }
}
</style>
