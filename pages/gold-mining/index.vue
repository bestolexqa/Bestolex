<template>
  <div class="gm bg-white dark:bg-gray-900 text-[#191919] dark:text-white" :dir="isAr ? 'rtl' : 'ltr'">
    <!-- Hero: approved board "1 · صفحة قسم تعدين الذهب" -->
    <section class="ct-gold text-white gm-cut-64">
      <div class="flex flex-wrap items-stretch min-h-[600px] lg:min-h-[680px]">
        <div class="gm-hero-copy flex-[1_1_520px] flex flex-col justify-center">
          <div class="max-w-[580px] flex flex-col gap-[26px]">
            <nav :aria-label="isAr ? 'مسار الصفحة' : 'Breadcrumb'">
              <ol class="flex flex-wrap gap-2 text-[15px]">
                <li><NuxtLink :to="localePath('/')" class="text-[#B9BABA] hover:text-white">{{ isAr ? 'الرئيسية' : 'Home' }}</NuxtLink></li>
                <li aria-hidden="true" class="text-[#B9BABA]">/</li>
                <li aria-current="page" class="text-white font-bold">{{ isAr ? 'تعدين الذهب' : 'Gold Mining' }}</li>
              </ol>
            </nav>
            <p class="m-0 -mb-3 font-display font-bold text-[15px] md:text-[17px] leading-[1.6] text-[#E99E05]">{{ isAr ? 'شريككم المتكامل لحلول تعدين الذهب في الشرق الأوسط وأفريقيا' : 'Your Integrated Gold Mining Solutions Partner in the Middle East & Africa' }}</p>
            <h1 class="m-0 font-display font-extrabold leading-[1.15] text-[clamp(38px,5vw,64px)]">
              <template v-if="isAr">معدات تعدين الذهب<br>من التنقيب حتى السبيكة</template>
              <template v-else>Gold mining equipment<br>from exploration to bullion</template>
            </h1>
            <p class="m-0 text-[17px] md:text-[19px] leading-[1.8] text-[#D4D5D5] max-w-[520px]">
              {{ isAr
                ? 'آلات وقطع غيار ومستهلكات لكل مرحلة في خط إنتاج الذهب، للمعدّنين وشركات التعدين في الشرق الأوسط وأفريقيا. نعمل مع شبكة دولية من المصانع المتخصصة، ونحن موزّع معتمد لعدد منها بخطابات تفويض مكتوبة نرسلها عند الطلب.'
                : 'Machines, spare parts and consumables for every stage of the gold production line, for miners and mining companies in the Middle East and Africa. We work with an international network of specialised manufacturers and are an authorised distributor for several of them, under written authorisation letters available on request.' }}
            </p>
            <div class="flex flex-wrap gap-3">
              <NuxtLink :to="localePath('/quote')" class="gm-btn-gold">{{ isAr ? 'ابدأ طلب عرض سعر' : 'Start a quote request' }}</NuxtLink>
              <a :href="waLink" target="_blank" rel="noopener" data-wa="quote" class="gm-btn-ghost" :aria-label="isAr ? 'تواصل عبر واتساب على الرقم +974 5150 5014' : 'WhatsApp +974 5150 5014'">
                {{ isAr ? 'واتساب' : 'WhatsApp' }} <span dir="ltr">+974 5150 5014</span>
              </a>
            </div>
            <!-- Figures strip: catalogue totals from utils/miningCounts.ts (one source for every page) -->
            <ul class="list-none m-0 p-0 flex flex-wrap gap-x-7 gap-y-2" :aria-label="isAr ? 'أرقام كتالوجات القسم' : 'Section catalogue figures'">
              <li v-for="f in figures" :key="f.label" class="flex items-baseline gap-1.5">
                <span v-if="f.pre" class="text-[15px] text-[#D4D5D5]">{{ f.pre }}</span>
                <span class="font-display font-extrabold text-[26px] md:text-[30px] leading-none text-[#E99E05]">{{ f.n }}</span>
                <span class="text-[15px] text-[#D4D5D5]">{{ f.label }}</span>
              </li>
            </ul>
            <form role="search" class="flex flex-col gap-2.5 mt-2" @submit.prevent="runSearch">
              <label for="hub-search" class="text-[15px] text-[#D4D5D5]">
                {{ isAr ? `ابحث بين ${fmt(hub?.published?.models)} موديلاً منشوراً على الموقع في ${fmt(hub?.published?.families)} عائلة` : `Search ${fmt(hub?.published?.models)} models published on the site, in ${fmt(hub?.published?.families)} families` }}
              </label>
              <div class="flex">
                <input id="hub-search" v-model="q" type="search" autocomplete="off" :placeholder="isAr ? 'اسم الآلة أو كود BX، مثل: كسارة فكية' : 'Machine name or BX code, e.g. jaw crusher'"
                  class="flex-1 min-w-0 h-14 border-0 px-[18px] text-[17px] text-[#191919] bg-white rounded-s-[10px] rounded-e-none font-sans">
                <button type="submit" class="h-14 px-[26px] border-0 rounded-e-[10px] rounded-s-none bg-[#E99E05] text-[#191919] text-[17px] font-extrabold cursor-pointer">{{ isAr ? 'بحث' : 'Search' }}</button>
              </div>
              <div v-if="searched" aria-live="polite" class="bg-white text-[#191919] rounded-[10px] max-h-[360px] overflow-y-auto">
                <p v-if="!hits.length" class="m-0 px-4 py-3 text-[15px] text-[#444545]">
                  {{ isAr ? 'لا نتيجة على الموقع بعد. أرسل اسم الآلة أو الكود على واتساب ونرد عليك.' : 'No match on the site yet. Send us the machine name or code on WhatsApp.' }}
                </p>
                <ul v-else class="list-none m-0 p-0">
                  <li v-for="(h, i) in hits" :key="i" class="border-b border-[#EEF0F0] last:border-0">
                    <NuxtLink :to="localePath(`/products/${h.id}`) + (h.kind === 'model' ? `#${rowId(h.code, t(h.model))}` : '')" class="flex flex-col gap-0.5 px-4 py-2.5 hover:bg-[#FFF6E3]">
                      <span class="font-display font-bold text-[16px]"><bdi>{{ h.kind === 'model' ? t(h.model) : t(h.name) }}</bdi></span>
                      <span class="text-[13px] text-[#5E5F5F]">
                        <template v-if="h.kind === 'model'"><bdi>{{ h.code }}</bdi> · {{ t(h.family) }}</template>
                        <template v-else>{{ t(h.stage.title) }}</template>
                      </span>
                    </NuxtLink>
                  </li>
                </ul>
              </div>
            </form>
          </div>
        </div>
        <!-- Hero (owner's picture, 4 Dec 2026 06:05): its edges fade into the section in the file itself (alpha),
             with a strip of background added at each side so no machine is faded; mb-16 keeps it above the 64px cut -->
        <div class="relative flex-[1_1_560px] aspect-[1855/941] md:aspect-auto md:min-h-[440px] mb-16">
          <img src="/gold-mining/hero.webp" :srcset="goldSrcset('/gold-mining/hero.webp')" sizes="(min-width: 768px) 50vw, 100vw" width="1600" height="812" :alt="isAr ? 'معدات معالجة خام الذهب: مجارٍ حلزونية، وغربال أسطواني على منصته، وطاحونة كروية، وغربال اهتزازي، ووحدة معالجة بخزان ومضخة' : 'Gold ore processing equipment: spiral concentrators, a trommel screen on its platform, a ball mill, a vibrating screen and a tank-and-pump processing unit'"
            class="absolute inset-0 w-full h-full object-contain" fetchpriority="high">
        </div>
      </div>
    </section>

    <!-- Production line -->
    <section class="bg-white dark:bg-gray-900">
      <div class="max-w-[1200px] mx-auto px-6 pt-14 pb-[88px] flex flex-col gap-6">
        <div class="flex flex-col gap-3 max-w-[680px]">
          <h2 class="m-0 font-display font-bold text-[32px] md:text-[42px] leading-[1.2]">{{ isAr ? 'خط الإنتاج، مرحلة بمرحلة' : 'The production line, stage by stage' }}</h2>
          <p class="m-0 text-[17px] md:text-[18px] leading-[1.8] text-[#444545] dark:text-gray-300">
            {{ isAr ? 'سبع مراحل بترتيب العمل في الموقع، من البحث عن الخام إلى صب السبيكة. لكل مرحلة كتالوج وعائلات منتجات.' : 'Seven stages in the order of work on site, from finding the ore to pouring the bar. Each stage has its catalogue and product families.' }}
          </p>
        </div>
        <ol class="list-none m-0 p-0">
          <li v-for="(s, i) in line" :key="s.id" class="relative flex flex-wrap items-start gap-5 md:gap-7 py-6 md:py-8" :class="i < line.length - 1 ? 'border-b border-[#E4E6E6] dark:border-gray-700' : ''">
            <div aria-hidden="true" class="absolute w-0.5 bg-[#E99E05] gm-rail" :style="railStyle(i)"></div>
            <div aria-hidden="true" class="relative flex-[0_0_56px] h-14 rounded-full bg-[#191919] text-[#E99E05] flex items-center justify-center font-display font-extrabold text-2xl">{{ s.n }}</div>
            <div class="flex-[1_1_240px] min-w-0 flex flex-col gap-3 pt-1.5">
              <div class="flex items-start gap-3">
              <div class="flex-1 min-w-0 flex flex-wrap items-baseline gap-x-3.5 gap-y-1.5">
                <h3 class="m-0 font-display font-bold text-[23px] md:text-[28px] leading-[1.3]">
                  <span class="sr-only">{{ isAr ? `المرحلة ${s.n}: ` : `Stage ${s.n}: ` }}</span>{{ t(s.title) }}
                </h3>
                <span class="font-display font-medium text-base text-[#5E5F5F] dark:text-gray-400">{{ s.code }}</span>
                <span v-if="s.licensed" class="text-sm font-bold border border-[#191919] dark:border-gray-300 rounded-md px-2.5 py-0.5">{{ isAr ? 'للجهات المرخّصة فقط' : 'Licensed buyers only' }}</span>
              </div>
              <!-- Mobile: a small photo beside the title keeps each stage row short -->
              <img :src="goldSmall(s.image)" alt="" aria-hidden="true" loading="lazy" decoding="async" class="md:hidden flex-none w-[84px] h-[64px] rounded-[10px] bg-[#EEF0F0] object-cover">
              </div>
              <p class="m-0 text-[16px] md:text-[17px] leading-[1.8] text-[#444545] dark:text-gray-300 max-w-[560px]">{{ t(s.short) }}</p>
              <div class="flex flex-wrap items-baseline gap-x-7 gap-y-3">
                <div class="flex items-baseline gap-1.5"><span class="font-display font-bold text-[22px] md:text-[26px]">{{ fmt(s.families) }}</span><span class="text-[15px] text-[#5E5F5F] dark:text-gray-400">{{ isAr ? 'عائلة' : 'families' }}</span></div>
                <div class="flex items-baseline gap-1.5"><span class="font-display font-bold text-[22px] md:text-[26px]">{{ fmt(s.models) }}</span><span class="text-[15px] text-[#5E5F5F] dark:text-gray-400">{{ isAr ? 'موديلاً' : 'models' }}</span></div>
                <NuxtLink v-if="!s.licensed" :to="localePath(`/gold-mining/${s.id}`)" class="ms-auto gm-link" :aria-label="(isAr ? 'تصفّح مرحلة ' : 'Browse the stage ') + t(s.title)">{{ isAr ? 'تصفّح المرحلة' : 'Browse the stage' }}</NuxtLink>
                <NuxtLink v-else :to="localePath('/contact')" class="ms-auto gm-link">{{ isAr ? 'استفسر عن التوريد' : 'Ask about supply' }}</NuxtLink>
              </div>
            </div>
            <div class="hidden md:block flex-[0_1_320px] aspect-[16/10] rounded-[14px] overflow-hidden bg-[#EEF0F0]">
              <img :src="s.image" :srcset="goldSrcset(s.image)" sizes="320px" :alt="t(s.title)" loading="lazy" decoding="async" class="w-full h-full object-cover">
            </div>
          </li>
        </ol>
        <p class="m-0 text-sm text-[#5E5F5F] dark:text-gray-400">
          {{ isAr ? 'أعداد العائلات والموديلات من كتالوجاتنا الحالية، وصفحاتها على الموقع تُضاف مرحلة بعد مرحلة.' : 'Family and model counts come from our current catalogues; their pages are added to the site stage by stage.' }}
        </p>
      </div>
    </section>

    <!-- Support sections -->
    <section class="ct-gold text-white">
      <div class="max-w-[1200px] mx-auto px-6 py-16 md:py-[88px] flex flex-col gap-9">
        <div class="flex flex-col gap-3 max-w-[680px]">
          <h2 class="m-0 font-display font-bold text-[32px] md:text-[42px] leading-[1.2]">{{ isAr ? 'الأقسام المساندة' : 'Support sections' }}</h2>
          <p class="m-0 text-[17px] md:text-[18px] leading-[1.8] text-[#D4D5D5]">{{ isAr ? 'ما يحتاجه الموقع حول خط الإنتاج: نقل اللب، والمختبر، والأسطول، والسلامة.' : 'What the site needs around the line: slurry handling, the laboratory, the fleet and safety.' }}</p>
        </div>
        <div class="grid gap-5 grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))]">
          <NuxtLink v-for="s in support" :key="s.id" :to="localePath(`/gold-mining/${s.id}`)" class="flex flex-col text-white bg-[#222323] border border-[#343535] rounded-[14px] overflow-hidden hover:border-[#E99E05] transition">
            <img :src="s.image" :srcset="goldSrcset(s.image)" sizes="(min-width: 768px) 380px, 100vw" :alt="t(s.title)" loading="lazy" decoding="async" class="w-full aspect-video object-cover block">
            <div class="px-5 pt-5 pb-6 flex flex-col gap-2.5">
              <span class="font-display font-medium text-[15px] text-[#B9BABA]">{{ s.code.replace(' · ', isAr ? ' و ' : ' & ') }}</span>
              <h3 class="m-0 font-display font-semibold text-[23px] leading-[1.3]">{{ t(s.title) }}</h3>
              <p class="m-0 text-base leading-[1.75] text-[#C4C5C5]">{{ t(s.short) }}</p>
              <div class="flex gap-5 mt-1">
                <div class="flex items-baseline gap-1.5"><span class="font-display font-bold text-[22px]">{{ fmt(s.families) }}</span><span class="text-[15px] text-[#B9BABA]">{{ isAr ? 'عائلة' : 'families' }}</span></div>
                <div class="flex items-baseline gap-1.5"><span class="font-display font-bold text-[22px]">{{ fmt(s.models) }}</span><span class="text-[15px] text-[#B9BABA]">{{ isAr ? 'موديلاً' : 'models' }}</span></div>
              </div>
            </div>
          </NuxtLink>
        </div>
        <div class="grid gap-5 grid-cols-[repeat(auto-fit,minmax(min(480px,100%),1fr))]">
          <NuxtLink :to="localePath('/sourcing')" class="flex flex-wrap text-white bg-[#222323] border border-[#343535] rounded-[14px] overflow-hidden hover:border-[#E99E05] transition">
            <div class="flex-[1_1_260px] p-7 flex flex-col gap-3 justify-center">
              <span class="self-start text-sm font-bold text-[#191919] bg-[#E99E05] rounded-md px-2.5 py-0.5">{{ isAr ? 'عند الطلب' : 'On request' }}</span>
              <h3 class="m-0 font-display font-semibold text-[25px] leading-[1.3]">{{ isAr ? 'المعدات الثقيلة' : 'Heavy equipment' }}</h3>
              <p class="m-0 text-base leading-[1.75] text-[#C4C5C5]">{{ isAr ? 'شاحنات تعدين، ورافعات على شاحنات، ولوادر للمناجم تحت الأرض، نورّدها حسب الطلب.' : 'Mining trucks, truck-mounted cranes and underground loaders, supplied on request.' }}</p>
            </div>
            <img src="/gold-mining/support/heavy-equipment.webp" :srcset="goldSrcset('/gold-mining/support/heavy-equipment.webp')" sizes="(min-width: 768px) 300px, 100vw" decoding="async" :alt="isAr ? 'شاحنة تعدين قلابة ورافعة على شاحنة ولودر للمناجم تحت الأرض' : 'Mining dump truck, truck-mounted crane and underground mine loader'" loading="lazy" class="flex-[1_1_240px] min-w-0 h-60 object-cover block">
          </NuxtLink>
          <NuxtLink :to="localePath('/products/category/energy-solutions')" class="flex flex-wrap text-white bg-[#222323] border border-[#343535] rounded-[14px] overflow-hidden hover:border-[#E99E05] transition">
            <div class="flex-[1_1_260px] p-7 flex flex-col gap-3 justify-center">
              <span class="self-start text-sm font-bold text-[#191919] bg-[#E99E05] rounded-md px-2.5 py-0.5">{{ isAr ? 'قسم مستقل' : 'Separate section' }}</span>
              <h3 class="m-0 font-display font-semibold text-[25px] leading-[1.3]">{{ isAr ? 'الطاقة للموقع: مولدات الديزل والغاز' : 'Site power: diesel and gas generators' }}</h3>
              <p class="m-0 text-base leading-[1.75] text-[#C4C5C5]">{{ isAr ? 'مجموعات توليد ومولدات محمولة ومحركات لتشغيل الكسارات ومصانع المعالجة بعيداً عن الشبكة.' : 'Generator sets, portable generators and engines to run crushers and processing plants off the grid.' }}</p>
            </div>
            <img src="/gold-mining/support/diesel-gas-generators.webp" :srcset="goldSrcset('/gold-mining/support/diesel-gas-generators.webp')" sizes="(min-width: 768px) 300px, 100vw" decoding="async" :alt="isAr ? 'مجموعة توليد غاز مفتوحة ومولد ديزل صامت ولوحة تحكم كهربائية' : 'Open gas generator set, silent diesel generator and electrical control panel'" loading="lazy" class="flex-[1_1_240px] min-w-0 h-60 object-cover block">
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Quote in three steps, with the owner's terms (28 Nov 2026) -->
    <section class="bg-white dark:bg-gray-900">
      <div class="max-w-[1200px] mx-auto px-6 py-16 md:py-[88px] flex flex-wrap gap-10 md:gap-14 items-start">
        <div class="flex-[1_1_320px] flex flex-col gap-[18px] items-start">
          <h2 class="m-0 font-display font-bold text-[30px] md:text-[38px] leading-[1.25]">{{ isAr ? 'اطلب عرض السعر في ثلاث خطوات' : 'Request a quote in three steps' }}</h2>
          <p class="m-0 text-[17px] md:text-[18px] leading-[1.8] text-[#444545] dark:text-gray-300">{{ isAr ? 'طلب واحد يجمع موديلات من مراحل مختلفة، ومن قسم حلول الطاقة أيضاً.' : 'One request can hold models from different stages, and from the energy section too.' }}</p>
          <NuxtLink :to="localePath('/quote')" class="gm-btn-gold">{{ isAr ? 'ابدأ طلب عرض سعر' : 'Start a quote request' }}</NuxtLink>
        </div>
        <div class="flex-[2_1_560px] flex flex-col gap-10">
          <ol class="list-none m-0 p-0 grid gap-7 grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))]">
            <li v-for="(st, i) in steps" :key="i" class="border-t-[3px] border-[#E99E05] pt-5 flex flex-col gap-3">
              <span class="font-display font-extrabold text-5xl leading-none">{{ i + 1 }}</span>
              <p class="m-0 text-[17px] leading-[1.8] text-[#333434] dark:text-gray-300">{{ st }}</p>
            </li>
          </ol>
          <ul class="list-none m-0 p-0 grid gap-x-8 gap-y-3 grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] bg-[#F4F5F5] dark:bg-gray-800 rounded-[14px] p-6">
            <li v-for="(term, i) in terms" :key="i" class="flex gap-3 text-[15px] leading-[1.7] text-[#333434] dark:text-gray-300">
              <span aria-hidden="true" class="mt-2 w-2 h-2 rounded-full bg-[#E99E05] flex-none"></span>{{ term }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Export and delivery, with the compliance text (owner's approval of the merged proposal, 4 Dec 2026).
         Payment shares, warranty months and offer validity stay in each quotation, never on the page. -->
    <section class="ct-gold text-white" aria-labelledby="gm-export">
      <div class="max-w-[1200px] mx-auto px-6 py-16 md:py-[88px] flex flex-wrap gap-10 md:gap-14 items-start">
        <div class="flex-[1_1_360px] flex flex-col gap-[18px]">
          <h2 id="gm-export" class="m-0 font-display font-bold text-[30px] md:text-[38px] leading-[1.25]">{{ isAr ? 'التصدير والتسليم' : 'Export and delivery' }}</h2>
          <p class="m-0 text-[17px] md:text-[18px] leading-[1.8] text-[#D4D5D5]">{{ isAr
            ? 'نورّد المعدات من مصانع شركائنا إلى ميناء العميل أو موقع المشروع وفق قواعد Incoterms 2020، ونحدد قاعدة التسليم والعملة وطريقة الدفع ومدة التوريد في عرض السعر.'
            : 'Equipment is supplied from our partner factories to the buyer\'s port or project site under Incoterms 2020. The delivery term, currency, payment method and lead time are set in each quotation.' }}</p>
          <ul class="list-none m-0 p-0 flex flex-col gap-3">
            <li v-for="(c, i) in commitments" :key="i" class="flex gap-3 text-[16px] leading-[1.7]">
              <span aria-hidden="true" class="mt-2.5 w-2 h-2 rounded-full bg-[#E99E05] flex-none"></span>{{ c }}
            </li>
          </ul>
        </div>
        <div class="flex-[1_1_480px] flex flex-col">
          <h3 class="m-0 mb-2 font-display font-bold text-[22px]">{{ isAr ? 'أسئلة شائعة' : 'Common questions' }}</h3>
          <details v-for="(f, i) in exportFaq" :key="i" class="group border-b border-white/15">
            <summary class="flex items-center justify-between gap-4 min-h-[56px] py-3 cursor-pointer list-none font-display font-bold text-[17px] md:text-[18px] leading-[1.5]">
              <span>{{ f.q }}</span>
              <span aria-hidden="true" class="flex-none text-[#E99E05] text-[26px] leading-none transition-transform group-open:rotate-45">+</span>
            </summary>
            <p class="m-0 pb-5 text-[16px] leading-[1.8] text-[#D4D5D5]">{{ f.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- Catalogues -->
    <section class="bg-[#F4F5F5] dark:bg-gray-800">
      <div class="max-w-[1200px] mx-auto px-6 py-16 md:py-20 flex flex-col gap-7">
        <div class="flex flex-wrap justify-between items-end gap-x-6 gap-y-3">
          <h2 class="m-0 font-display font-bold text-[30px] md:text-[38px] leading-[1.25]">{{ isAr ? 'كتالوجات القسم' : 'Section catalogues' }}</h2>
          <p class="m-0 text-[17px] text-[#5E5F5F] dark:text-gray-400">{{ isAr ? `${catalogues.length} كتالوجاً بصيغة PDF` : `${catalogues.length} PDF catalogues` }}</p>
        </div>
        <ul class="list-none m-0 p-0 grid gap-x-10 grid-cols-[repeat(auto-fit,minmax(min(360px,100%),1fr))]">
          <li v-for="c in catalogues" :key="c.code" class="border-t border-[#D5D7D7] dark:border-gray-600">
            <a :href="c.file || waCatalogue(c)" :target="c.file ? undefined : '_blank'" :rel="c.file ? undefined : 'noopener'" :download="c.file ? '' : undefined"
              :data-catalogue="c.file ? c.code : undefined" :data-wa="c.file ? undefined : 'catalogue'"
              class="flex items-center gap-4 min-h-[60px] text-[#191919] dark:text-white hover:bg-white/60 dark:hover:bg-gray-700/50"
              :aria-label="c.file ? (isAr ? `تنزيل كتالوج ${t(c.title)}، الإصدار ${c.edition}، PDF` : `Download the ${t(c.title)} catalogue, edition ${c.edition}, PDF`) : (isAr ? `اطلب نسخة من كتالوج ${t(c.title)} عبر واتساب` : `Request the ${t(c.title)} catalogue on WhatsApp`)" @click="c.file && trackDownload(c)">
              <span class="flex-[0_0_76px] font-display font-bold text-[17px]">{{ c.code }}</span>
              <span class="flex-1 text-[16px] md:text-[17px] font-medium">{{ t(c.title) }}</span>
              <span class="text-sm text-[#5E5F5F] dark:text-gray-400 whitespace-nowrap">{{ isAr ? `الإصدار ${c.edition}` : `Ed. ${c.edition}` }}</span>
              <span v-if="c.file" class="text-[13px] font-bold border border-[#191919] dark:border-gray-300 rounded-[5px] px-[7px] py-0.5">PDF</span>
              <span v-else class="text-[13px] font-bold text-[#5E5F5F] dark:text-gray-400 whitespace-nowrap">{{ isAr ? 'اطلب نسخة' : 'Request' }}</span>
            </a>
          </li>
        </ul>
        <p class="m-0 text-sm text-[#5E5F5F] dark:text-gray-400">{{ isAr ? 'الكتالوجات التي عليها «اطلب نسخة» تُحدَّث إصداراتها، ونرسلها لك على واتساب أو البريد.' : 'Catalogues marked “Request” are being updated; we send them by WhatsApp or e-mail.' }}</p>
      </div>
    </section>

    <!-- Phones: quote and WhatsApp bar -->
    <MiningMobileBar :wa-href="waLink" :locale="locale" />
  </div>
</template>

<script setup>
import { whatsappLink, miningWaText } from '~/utils/leads'
import { sourceTag } from '~/utils/attribution'
import { SITE_URL } from '~/utils/seo'
import { rowId } from '~/utils/miningUi'
import { goldSrcset, goldSmall } from '~/utils/img'
import { MINING_TOTALS, thousandsBelow, fmtCount } from '~/utils/miningCounts'

const { locale } = useI18n()
const localePath = useLocalePath()
const isAr = computed(() => locale.value === 'ar')
const t = (v) => (v && typeof v === 'object' ? (v[locale.value] || v.ar || '') : (v || ''))
const fmt = (n) => (typeof n === 'number' ? n.toLocaleString('en-US') : '')

const { data: hub } = await useFetch('/api/gold-mining', { key: 'gold-mining-hub', default: () => null })
const line = computed(() => hub.value?.line || [])
const support = computed(() => hub.value?.support || [])
const catalogues = computed(() => hub.value?.catalogues || [])

const railStyle = (i) => {
  const last = line.value.length - 1
  const side = isAr.value ? { right: '27px' } : { left: '27px' }
  if (i === 0) return { ...side, top: '60px', bottom: '0' }
  if (i === last) return { ...side, top: '0', height: '60px' }
  return { ...side, top: '0', bottom: '0' }
}

// Ready-made WhatsApp message (hero button and phone bar): page link and a reference (GM · source).
const src = ref('WEB')
onMounted(() => { src.value = sourceTag() })
const waLink = computed(() => whatsappLink(miningWaText({ ar: isAr.value, item: isAr.value ? 'معدات تعدين الذهب' : 'gold mining equipment', url: `${SITE_URL}${localePath('/gold-mining')}`, ref: `GM · ${src.value}` })))
const waCatalogue = (c) => whatsappLink(isAr.value ? `السلام عليكم، أرجو إرسال كتالوج ${c.code} (${c.title.ar}).` : `Hello, please send me the ${c.code} catalogue (${c.title.en}).`)
const trackDownload = (c) => {
  try { $fetch('/api/analytics/track', { method: 'POST', body: { event_type: 'datasheet_request', target_name: `كتالوج ${c.code}` } }) } catch (e) {}
}

const steps = computed(() => isAr.value
  ? ['أضف الموديلات التي تحتاجها من أي مرحلة إلى طلب العرض.', 'اكتب اسمك وهاتفك وبلد الموقع، وأرسل الطلب عبر واتساب أو البريد.', 'نرسل لك عرض السعر والتفاصيل الفنية للموديلات المطلوبة.']
  : ['Add the models you need, from any stage, to the quote request.', 'Enter your name, phone and site country, and send the request by WhatsApp or e-mail.', 'We send you the quotation and the technical details of the models.'])
const terms = computed(() => isAr.value
  ? ['نرد على طلبك خلال ساعات العمل بتوقيت الدوحة (GMT+3).', 'نرسل عرض السعر خلال 3 أيام عمل.', 'شروط التصدير والتسليم نتفق عليها حسب كل طلب وبلد الوجهة.', 'نراجع كل طلب وفق قواعد العقوبات والتصدير قبل إرسال عرض السعر.']
  : ['We reply to your request during Doha business hours (GMT+3).', 'We send the quotation within 3 working days.', 'Export and delivery terms are agreed for each order and destination.', 'Every request is checked against the applicable sanctions and export rules before we quote.'])

// Figures strip: catalogue totals, the models rounded down ("more than 3,000").
const figures = computed(() => {
  const a = MINING_TOTALS.all
  return isAr.value
    ? [{ n: fmtCount(a.catalogues), label: 'كتالوجاً' }, { n: fmtCount(a.families), label: 'عائلة' }, { pre: 'أكثر من', n: fmtCount(thousandsBelow(a.models)), label: 'موديل' }]
    : [{ n: fmtCount(a.catalogues), label: 'catalogues' }, { n: fmtCount(a.families), label: 'families' }, { pre: 'more than', n: fmtCount(thousandsBelow(a.models)), label: 'models' }]
})

// Export and delivery (merged proposal, approved 4 Dec 2026): fixed commitments only.
const commitments = computed(() => isAr.value
  ? ['الدفع حصراً إلى الحساب البنكي الرسمي باسم الشركة.', 'صور وفيديو اختبار المعدة في المصنع قبل الشحن.', 'قائمة قطع غيار موصى بها مع كل عرض.', 'إرشاد فني عن بُعد للتركيب والتشغيل.', 'إشراف ميداني على التركيب عند الطلب، على نفقة المشتري.']
  : ['Payment only to the company\'s official bank account.', 'Photos and a video of the factory test before shipment.', 'A recommended spare-parts list with every quotation.', 'Remote technical guidance for installation and start-up.', 'On-site installation supervision on request, at the buyer\'s cost.'])
const exportFaq = computed(() => isAr.value
  ? [
      { q: 'ما قواعد التسليم التي تعملون بها؟', a: 'نعمل وفق قواعد Incoterms 2020: التسليم إلى ميناء العميل (CIF أو CFR)، أو في بلد الشحن (FOB أو FCA) لمن لديه وكيل شحن، أو إلى موقع المشروع (DAP) عند الطلب. ونحدد القاعدة والعملة ومدة التوريد في عرض السعر.' },
      { q: 'كيف يتم الدفع؟', a: 'بتحويل بنكي أو اعتماد مستندي، وحصراً إلى الحساب البنكي الرسمي باسم بيستوليكس لتجارة الآلات والمعدات الثقيلة (ذ.م.م). ونحدد الدفعات في عرض السعر. لا نطلب الدفع إلى أي حساب آخر، فإن وصلك طلب كهذا فتواصل معنا على +974 51505014 قبل أي تحويل.' },
      { q: 'ما الضمان على المعدات؟', a: 'نذكر الضمان في عرض السعر لكل معدة، وهو مطابق لضمان المصنع. ولا يشمل الضمان قطع الاستهلاك مثل البطانات والمناخل والسيور والشفرات. ونرفق مع كل عرض قائمة بقطع الغيار الموصى بها.' },
      { q: 'هل تشرفون على التركيب والتشغيل؟', a: 'نرسل لك صور وفيديو اختبار المعدة في المصنع قبل الشحن، ونقدّم إرشاداً فنياً عن بُعد للتركيب والتشغيل. ويمكن أن نرسل مشرفاً إلى الموقع عند الطلب، على نفقة المشتري.' },
      { q: 'هل تراجعون الطلبات وفق قواعد التصدير؟', a: 'نعم. تلتزم بيستوليكس بالأنظمة المعمول بها في التجارة الدولية وضوابط التصدير والاستيراد. بعض المنتجات والمواد تخضع لمراجعة الامتثال والتراخيص اللازمة حسب نوع المنتج وبلد الوجهة والمستخدم النهائي والغرض، قبل تأكيد الطلب.' }
    ]
  : [
      { q: 'Which delivery terms do you work under?', a: 'We work under Incoterms 2020: delivery to your port (CIF or CFR), in the country of shipment (FOB or FCA) if you have a freight forwarder, or to the project site (DAP) on request. The term, currency and lead time are set in the quotation.' },
      { q: 'How is payment made?', a: 'By bank transfer or letter of credit, and only to the official bank account of Bestolex Trading of Heavy Equipment and Machinery W.L.L. The payment stages are set in the quotation. We never ask for payment to any other account; if you receive such a request, call us on +974 51505014 before you pay.' },
      { q: 'What warranty do the machines carry?', a: 'The warranty is stated in the quotation for each machine and matches the manufacturer\'s warranty. Wear parts such as liners, screens, belts and blades are not covered. Every quotation comes with a list of recommended spare parts.' },
      { q: 'Do you supervise installation and start-up?', a: 'We send photos and a video of the factory test before shipment, and give remote technical guidance for installation and start-up. A supervisor can be sent to the site on request, at the buyer\'s cost.' },
      { q: 'Do you check requests against export rules?', a: 'Yes. Bestolex complies with applicable international trade, export and import regulations. Some products and materials are subject to compliance checks and licensing based on the product, destination, end user and intended use before an order is confirmed.' }
    ])

// Search: family names, model names and BX codes on the site.
const q = ref('')
const hits = ref([])
const searched = ref(false)
const runSearch = async () => {
  if (!q.value.trim()) { searched.value = false; return }
  const res = await $fetch('/api/gold-mining/search', { query: { q: q.value } }).catch(() => ({ hits: [] }))
  hits.value = res.hits || []
  searched.value = true
}

const SITE = 'https://www.bestolex.com'
const title = computed(() => isAr.value ? 'معدات تعدين الذهب من التنقيب حتى السبيكة | بيستوليكس' : 'Gold Mining Equipment from Exploration to Bullion | Bestolex')
const desc = computed(() => isAr.value
  ? 'معدات تعدين الذهب لكل مرحلة: التنقيب والحفر، والتكسير والطحن، والغسيل والتركيز، والمعالجة والصهر، مع المختبر والمضخات والسلامة. التوريد للشرق الأوسط وأفريقيا.'
  : 'Gold mining equipment for every stage, from exploration and drilling to crushing, gold concentration, processing and smelting. Supply to the Middle East and Africa.')
useSeoMeta({ title, description: desc, ogTitle: title, ogDescription: desc, ogImage: `${SITE}/gold-mining/og.jpg`, ogType: 'website', twitterCard: 'summary_large_image' })
useHead(() => ({
  // The hero is the largest element on phones: fetch it with the HTML (batch 2, LCP).
  link: [{ rel: 'preload', as: 'image', href: '/gold-mining/hero.webp', imagesrcset: goldSrcset('/gold-mining/hero.webp'), imagesizes: '(min-width: 768px) 50vw, 100vw', fetchpriority: 'high', key: 'hero-preload' }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'CollectionPage', name: title.value, description: desc.value, url: `${SITE}${localePath('/gold-mining')}`, inLanguage: isAr.value ? 'ar' : 'en' },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: isAr.value ? 'الرئيسية' : 'Home', item: `${SITE}${localePath('/')}` },
          { '@type': 'ListItem', position: 2, name: isAr.value ? 'تعدين الذهب' : 'Gold Mining', item: `${SITE}${localePath('/gold-mining')}` }
        ] },
        { '@type': 'FAQPage', mainEntity: exportFaq.value.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
        { '@type': 'ItemList', itemListElement: line.value.filter(s => !s.licensed).map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: t(s.title), url: `${SITE}${localePath(`/gold-mining/${s.id}`)}` })) }
      ]
    })
  }]
}))
</script>
