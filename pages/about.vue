<template>
  <div class="bg-white dark:bg-secondary text-ink dark:text-gray-100">

    <!-- Hero -->
    <section class="relative bg-[#191919] text-white overflow-hidden">
      <NuxtImg
        src="https://cdn.bestolex.com/bestolex/about/showroom-v2.jpg"
        alt=""
        aria-hidden="true"
        class="absolute inset-0 w-full h-full object-cover opacity-50"
        format="webp"
        loading="eager"
      />
      <div class="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-[#191919] via-[#191919]/85 to-[#191919]/40"></div>
      <div class="container mx-auto px-4 md:px-8 py-14 md:py-20 relative">
        <nav class="text-sm text-gray-400 mb-8" :aria-label="t('مسار التنقل', 'Breadcrumb')">
          <NuxtLink :to="localePath('/')" class="hover:text-primary">{{ t('الرئيسية', 'Home') }}</NuxtLink>
          <span class="mx-2">/</span>
          <span class="text-gray-200">{{ t('من نحن', 'About us') }}</span>
        </nav>
        <div class="max-w-4xl">
          <p class="text-gray-300 font-bold mb-4">{{ t('بيستوليكس لتجارة الآلات والمعدات الثقيلة (ذ.م.م)', 'Bestolex Trading of Heavy Equipment and Machinery W.L.L.') }}</p>
          <h1 class="font-display text-3xl md:text-5xl font-extrabold leading-[1.3] md:leading-[1.3] mb-5">
            {{ t('الوكيل الحصري لساب تك في قطر، ومورّد حلول المنشآت والطاقة وتعدين الذهب', 'The exclusive SAB TECH agent in Qatar, supplying facility, energy and gold-mining solutions') }}
          </h1>
          <p class="font-display text-xl md:text-2xl text-primary font-bold mb-6">
            {{ t('قوة تدفع أعمالكم... ثقة تدوم', 'Power that drives your business. Trust that lasts.') }}
          </p>
          <p class="text-lg md:text-xl text-gray-200 leading-relaxed max-w-[65ch] mb-8">
            {{ t('شركة قطرية مقرها الدوحة. نحن الوكيل الحصري لساب تك في قطر، ووكلاء وموزّعون معتمدون لدى العديد من المصانع العالمية. نقدّم التوريد، والتركيب أو الإشراف الفني على التركيب، والصيانة، لأنظمة التحميل والمستودعات، والنفايات وإعادة التدوير، والحماية المحيطية، والأبواب الصناعية. ونوفّر حلول الطاقة، ومعدات تعدين الذهب للشرق الأوسط وأفريقيا، وأي آلة حسب الطلب.',
                 'A Qatari company based in Doha. We are the exclusive SAB TECH agent in Qatar, and agents and authorised distributors for many international manufacturers. We provide supply, installation or technical supervision of installation, and maintenance for loading and warehouse systems, waste and recycling, perimeter protection and industrial doors. We also supply energy solutions, gold-mining equipment for the Middle East and Africa, and any machine on request.') }}
          </p>
          <div class="flex flex-wrap gap-3">
            <NuxtLink :to="localePath('/contact')" class="w-full sm:w-auto text-center bg-primary text-[#191919] font-bold px-7 py-3.5 rounded-lg hover:bg-[#f2b02a] transition">
              {{ t('اطلب عرض سعر', 'Request a quote') }}
            </NuxtLink>
            <a :href="PROFILE_PDF" target="_blank" rel="noopener" class="w-full sm:w-auto text-center border border-gray-400 text-white font-bold px-7 py-3.5 rounded-lg hover:border-primary hover:text-primary transition">
              {{ t('حمّل البروفايل (PDF)', 'Download the company profile (PDF)') }}
            </a>
          </div>
        </div>
        <dl class="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          <div v-for="f in heroFacts" :key="f.ar" class="border-t-2 border-primary pt-4">
            <dt class="text-sm text-gray-400">{{ t(f.lar, f.len) }}</dt>
            <dd class="font-display text-base md:text-xl font-bold mt-1">{{ t(f.ar, f.en) }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Key facts -->
    <section class="py-16 md:py-20" aria-labelledby="key-facts">
      <div class="container mx-auto px-4 md:px-8">
        <h2 id="key-facts" class="font-display text-3xl md:text-4xl font-bold mb-3">{{ t('بيستوليكس في حقائق', 'Bestolex: key facts') }}</h2>
        <p class="text-slate dark:text-gray-400 text-lg mb-8 max-w-[70ch]">{{ t('معلومات مختصرة عن الشركة، ومع كل رقم مصدره.', 'Short facts about the company, each figure with its source.') }}</p>
        <ul class="grid md:grid-cols-2 gap-x-10 gap-y-4">
          <li v-for="(f, i) in keyFacts" :key="i" class="flex gap-3 border-b border-line dark:border-gray-700 pb-4">
            <span class="w-7 h-7 shrink-0 rounded-full bg-[#191919] text-primary text-sm font-display font-bold flex items-center justify-center mt-0.5">{{ i + 1 }}</span>
            <p class="text-[17px] leading-relaxed">
              {{ t(f.ar, f.en) }}
              <span v-if="f.sar" class="block text-sm text-slate dark:text-gray-400 mt-1">{{ t(f.sar, f.sen) }}</span>
              <span v-if="f.contact" class="block mt-1">{{ t('الهاتف والبريد:', 'Phone and email:') }} <bdi dir="ltr" class="whitespace-nowrap">+974 5150 5014</bdi> · <bdi dir="ltr" class="whitespace-nowrap">+974 5070 8833</bdi> · <bdi dir="ltr" class="whitespace-nowrap">info@bestolex.com</bdi></span>
            </p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Founder's message -->
    <section class="py-16 md:py-20 bg-surface dark:bg-[#0f1216]" aria-labelledby="founder-message">
      <div class="container mx-auto px-4 md:px-8 grid lg:grid-cols-12 gap-10">
        <div class="lg:col-span-4">
          <p class="text-sm font-bold text-slate dark:text-gray-400 mb-2">{{ t('إلى عملائنا وشركائنا', 'To our clients and partners') }}</p>
          <h2 id="founder-message" class="font-display text-3xl md:text-4xl font-bold mb-6">{{ t('كلمة المؤسس والرئيس التنفيذي', 'Founder\'s message') }}</h2>
          <blockquote class="bg-[#191919] text-white rounded-2xl p-6 md:p-7 border-s-4 border-primary">
            <p class="font-display text-xl md:text-2xl font-bold leading-relaxed text-primary">{{ t('«المعدّة المناسبة، بترشيح صادق، ودعم طوال عمرها التشغيلي.»', '“The right equipment, recommended honestly and supported for its whole working life.”') }}</p>
          </blockquote>
        </div>
        <div class="lg:col-span-8">
          <div class="space-y-4 text-[17px] leading-relaxed text-ink dark:text-gray-200">
            <p v-for="(p, i) in founderMessage" :key="i">{{ t(p.ar, p.en) }}</p>
          </div>
          <div class="mt-6 border-t border-line dark:border-gray-700 pt-4">
            <p class="font-display text-lg font-bold">{{ t('المؤسس والرئيس التنفيذي', 'Founder & Chief Executive Officer') }}</p>
            <p class="text-slate dark:text-gray-400">{{ t('بيستوليكس لتجارة الآلات والمعدات الثقيلة (ذ.م.م)', 'Bestolex Trading of Heavy Equipment and Machinery W.L.L.') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- At a glance: who we are, company data, vision, mission -->
    <section class="py-16 md:py-20">
      <div class="container mx-auto px-4 md:px-8">
        <h2 class="font-display text-3xl md:text-4xl font-bold mb-10">{{ t('بيستوليكس في سطور', 'Bestolex at a glance') }}</h2>
        <div class="grid lg:grid-cols-3 gap-8 lg:gap-10">
          <div v-for="w in whoWeAre" :key="w.lar" class="border-t-2 border-primary pt-5">
            <h3 class="font-bold mb-3">{{ t(w.lar, w.len) }}</h3>
            <p class="text-[17px] leading-relaxed text-slate dark:text-gray-300">{{ t(w.ar, w.en) }}</p>
          </div>
        </div>

        <div class="grid lg:grid-cols-12 gap-8 mt-12">
          <div class="lg:col-span-7 overflow-x-auto">
            <h3 class="font-display text-xl font-bold mb-4">{{ t('بيانات الشركة', 'Company data') }}</h3>
            <table class="w-full text-start text-[15px] border-t border-line dark:border-gray-700">
              <tbody>
                <tr v-for="r in companyData" :key="r.lar" class="border-b border-line dark:border-gray-700">
                  <th scope="row" class="text-start font-bold text-slate dark:text-gray-400 py-3 pe-4 align-top w-1/3">{{ t(r.lar, r.len) }}</th>
                  <td class="py-3">{{ t(r.ar, r.en) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <dl class="lg:col-span-5 grid grid-cols-2 gap-3 content-start">
            <div v-for="s in glanceStats" :key="s.en" class="bg-[#191919] text-white rounded-xl p-4 flex flex-col-reverse justify-end">
              <dt class="text-sm text-gray-300 mt-1">{{ t(s.ar, s.en) }}</dt>
              <dd class="font-display text-2xl md:text-3xl font-extrabold text-primary"><bdi dir="ltr">{{ s.n }}</bdi></dd>
            </div>
          </dl>
        </div>

        <div class="grid md:grid-cols-2 gap-5 mt-12">
          <div class="bg-surface dark:bg-gray-800/60 rounded-2xl p-6 md:p-8">
            <h3 class="font-bold text-slate dark:text-gray-400 mb-2">{{ t('رؤيتنا', 'Our vision') }}</h3>
            <p class="font-display text-lg md:text-xl font-bold leading-relaxed">
              {{ t('أن تكون بيستوليكس الشريك الموثوق الذي تعتمد عليه المنشآت في قطر والمشاريع في الشرق الأوسط وأفريقيا، لتوفير المعدّة المناسبة وتشغيلها بكفاءة وأمان طوال عمرها.',
                   'To be the trusted partner that facilities in Qatar and projects across the Middle East and Africa rely on for the right equipment, operated safely and efficiently throughout its life.') }}
            </p>
          </div>
          <div class="bg-surface dark:bg-gray-800/60 rounded-2xl p-6 md:p-8">
            <h3 class="font-bold text-slate dark:text-gray-400 mb-2">{{ t('رسالتنا', 'Our mission') }}</h3>
            <p class="font-display text-lg md:text-xl font-bold leading-relaxed">
              {{ t('تقديم حلول هندسية وتجارية تلائم المتطلبات الفعلية لكل مشروع، من الاستشارة الفنية واختيار المعدات إلى التوريد، والتركيب أو الإشراف الفني عليه، والتشغيل والصيانة، بجودة وسلامة وخدمة يُعتمد عليها، دعماً للتنمية الصناعية في قطر وفق رؤية قطر الوطنية 2030.',
                   'To deliver engineering and commercial solutions that fit the real requirements of each project, from technical advice and equipment selection to supply, installation or its technical supervision, commissioning and maintenance, with dependable quality, safety and service, supporting Qatar\'s industrial development in line with Qatar National Vision 2030.') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Organisational structure -->
    <section class="py-16 md:py-20 bg-surface dark:bg-[#0f1216]" aria-labelledby="structure">
      <div class="container mx-auto px-4 md:px-8">
        <h2 id="structure" class="font-display text-3xl md:text-4xl font-bold mb-3">{{ t('الهيكل التنظيمي', 'Organisational structure') }}</h2>
        <p class="text-slate dark:text-gray-400 text-lg mb-10 max-w-[70ch]">{{ t('أربع إدارات تعمل تحت إدارة تنفيذية واحدة، ومعها شركاؤنا الخارجيون.', 'Four departments under one executive management, working with our external partners.') }}</p>
        <div class="flex flex-col items-center">
          <div class="bg-white dark:bg-gray-800 border border-line dark:border-gray-700 rounded-xl px-6 py-3 font-display font-bold text-center">{{ t('مجلس المديرين', 'Board of Managers') }}</div>
          <span class="w-px h-6 bg-line dark:bg-gray-600" aria-hidden="true"></span>
          <div class="bg-primary text-[#191919] rounded-xl px-6 py-3 font-display font-bold text-center">{{ t('الرئيس التنفيذي', 'Chief Executive Officer (CEO)') }}</div>
          <div class="flex flex-wrap justify-center gap-3 mt-4">
            <span v-for="s in orgStaff" :key="s.en" class="border border-dashed border-slate/60 dark:border-gray-500 rounded-lg px-4 py-2 text-sm font-bold">{{ t(s.ar, s.en) }}</span>
          </div>
          <span class="w-px h-6 bg-line dark:bg-gray-600 mt-4" aria-hidden="true"></span>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div v-for="d in orgDepartments" :key="d.en" class="bg-white dark:bg-gray-800 border border-line dark:border-gray-700 rounded-2xl overflow-hidden">
            <h3 class="bg-[#191919] text-white font-display font-bold px-4 py-3">{{ t(d.ar, d.en) }}</h3>
            <ul class="p-4 space-y-2 text-[15px]">
              <li v-for="u in d.units" :key="u.en" class="flex gap-2"><span class="text-primary" aria-hidden="true">•</span>{{ t(u.ar, u.en) }}</li>
            </ul>
          </div>
        </div>
        <h3 class="font-display text-xl font-bold mt-10 mb-4">{{ t('الشركاء الخارجيون', 'External partners') }}</h3>
        <div class="grid md:grid-cols-3 gap-4">
          <div v-for="p in orgPartners" :key="p.en" class="border-s-4 border-primary bg-white dark:bg-gray-800 rounded-e-xl px-5 py-4">
            <p class="font-display font-bold">{{ t(p.ar, p.en) }}</p>
            <p class="text-sm text-slate dark:text-gray-400 mt-1">{{ t(p.dar, p.den) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Business areas -->
    <section class="py-16 md:py-20">
      <div class="container mx-auto px-4 md:px-8">
        <div class="max-w-3xl mb-10">
          <h2 class="font-display text-3xl md:text-4xl font-bold mb-3">{{ t('مجالات عملنا', 'What we do') }}</h2>
          <p class="text-slate dark:text-gray-400 text-lg">{{ t('ثلاثة مجالات: حلول المنشآت في قطر، وحلول الطاقة لقطر والمنطقة، وحلول تعدين الذهب للشرق الأوسط وأفريقيا، مع التوريد حسب الطلب.', 'Three areas: facility solutions in Qatar, energy solutions for Qatar and the region, and gold-mining solutions for the Middle East and Africa, with sourcing on request.') }}</p>
        </div>

        <h3 class="font-display text-xl font-bold mb-5 flex items-center gap-3">
          <span class="w-2 h-6 bg-primary rounded-full" aria-hidden="true"></span>
          {{ t('حلول المنشآت في قطر: الخطوط الأربعة عبر وكالة ساب تك الحصرية', 'Facility solutions in Qatar: the four lines, through the exclusive SAB TECH agency') }}
        </h3>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 mb-12">
          <NuxtLink v-for="a in agencyLines" :key="a.link" :to="localePath(a.link)" class="group border border-line dark:border-gray-700 rounded-2xl overflow-hidden bg-white dark:bg-gray-800 hover:border-primary transition flex flex-col">
            <NuxtImg :src="a.img" :alt="t(a.ar, a.en)" class="w-full aspect-[4/3] object-cover" width="600" height="450" format="webp" loading="lazy" />
            <div class="p-4 md:p-5 flex-1 flex flex-col">
              <h4 class="font-display text-base md:text-lg font-bold mb-2 group-hover:underline">{{ t(a.ar, a.en) }}</h4>
              <p class="hidden sm:block text-[15px] text-slate dark:text-gray-400 leading-relaxed flex-1">{{ t(a.dar, a.den) }}</p>
              <span class="font-bold text-sm mt-3">{{ t('عرض المنتجات', 'View products') }} <span class="text-primary rtl:rotate-180 inline-block" aria-hidden="true">&rarr;</span></span>
            </div>
          </NuxtLink>
        </div>

        <h3 class="font-display text-xl font-bold mb-5 flex items-center gap-3">
          <span class="w-2 h-6 bg-primary rounded-full" aria-hidden="true"></span>
          {{ t('حلول الطاقة، والمعدات الثقيلة، والتوريد حسب الطلب', 'Energy solutions, heavy equipment and sourcing on request') }}
        </h3>
        <div class="grid md:grid-cols-3 gap-5 mb-12">
          <NuxtLink v-for="a in otherLines" :key="a.ar" :to="localePath(a.link)" class="group border border-line dark:border-gray-700 rounded-2xl overflow-hidden bg-white dark:bg-gray-800 hover:border-primary transition flex flex-col">
            <div v-if="a.icons" class="w-full aspect-[16/9] bg-[#191919] grid grid-cols-4 place-items-center p-5 gap-3" aria-hidden="true">
              <span v-for="ic in a.icons" :key="ic" class="w-11 h-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center"><SourcingIcon :name="ic" class="w-6 h-6" /></span>
            </div>
            <NuxtImg v-else :src="a.img" :alt="t(a.altar, a.alten)" class="w-full aspect-[16/9] object-cover" width="800" height="450" format="webp" loading="lazy" />
            <div class="p-5 flex-1 flex flex-col">
              <h4 class="font-display text-lg font-bold mb-2 group-hover:underline">{{ t(a.ar, a.en) }}</h4>
              <p class="text-[15px] text-slate dark:text-gray-400 leading-relaxed flex-1">{{ t(a.dar, a.den) }}</p>
              <p v-if="a.far" class="text-sm font-bold mt-3">{{ t(a.far, a.fen) }}</p>
              <span class="font-bold text-sm mt-4">{{ t(a.car, a.cen) }} <span class="text-primary rtl:rotate-180 inline-block" aria-hidden="true">&rarr;</span></span>
            </div>
          </NuxtLink>
        </div>

        <h3 class="font-display text-xl font-bold mb-5 flex items-center gap-3">
          <span class="w-2 h-6 bg-primary rounded-full" aria-hidden="true"></span>
          {{ t('حلول تعدين الذهب: الشرق الأوسط وأفريقيا', 'Gold mining solutions: the Middle East and Africa') }}
        </h3>
        <div class="grid md:grid-cols-12 border border-line dark:border-gray-700 rounded-2xl overflow-hidden bg-white dark:bg-gray-800">
          <NuxtImg src="/about/gold-mining-site.webp" :alt="t('منجم ذهب مفتوح مع حفارة وشاحنة تعدين ومحطة معالجة الخام', 'Open-pit gold mine with an excavator, a mining truck and an ore-processing plant')" class="md:col-span-5 w-full h-full min-h-[220px] max-h-[360px] object-cover" width="1200" height="900" format="webp" loading="lazy" />
          <div class="md:col-span-7 p-6 md:p-8">
            <h4 class="font-display text-xl md:text-2xl font-bold mb-3">{{ t('وكلاء وموزّعون معتمدون لدى العديد من المصانع العالمية', 'Agents and authorised distributors for many international manufacturers') }}</h4>
            <p class="text-[15px] md:text-base text-slate dark:text-gray-300 leading-relaxed mb-5">
              {{ t('موقع تعدين الذهب يحتاج عادةً عدة مورّدين: للحفر، والتكسير، والغسيل، والمعالجة، والصهر، والمختبر. وبصفتنا وكلاء وموزّعين معتمدين لدى العديد من المصانع العالمية في الشرق الأوسط وأفريقيا، نجمعها لكم في مورّد واحد، من التنقيب حتى صبّ السبائك، مع قطع الغيار والمستهلكات.',
                   'A gold-mining site usually needs several suppliers: for drilling, crushing, washing, processing, smelting and the laboratory. As agents and authorised distributors for many international manufacturers in the Middle East and Africa, we bring them together as one supplier, from exploration to the gold bar, with spare parts and consumables.') }}
            </p>
            <dl class="grid grid-cols-3 gap-3 mb-6 max-w-xl">
              <div v-for="g in goldStats" :key="g.en" class="bg-[#191919] text-white rounded-xl px-3 py-3 text-center">
                <dt class="sr-only">{{ t(g.ar, g.en) }}</dt>
                <dd><span class="block font-display text-2xl font-extrabold text-primary" dir="ltr">{{ g.n }}</span><span class="block text-xs text-gray-300 mt-1">{{ t(g.ar, g.en) }}</span></dd>
              </div>
            </dl>
            <a href="#gold-chain" class="inline-block w-full sm:w-auto text-center bg-[#191919] text-white font-bold px-6 py-3 rounded-lg hover:bg-black transition">
              {{ t('السلسلة كاملة ومراحلها', 'The whole chain, stage by stage') }}
            </a>
            <NuxtLink :to="localePath('/gold-mining')" class="inline-block w-full sm:w-auto text-center mt-3 sm:mt-0 sm:ms-3 border border-[#191919] dark:border-gray-500 font-bold px-6 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
              {{ t('تصفّح معدات تعدين الذهب', 'Browse gold-mining equipment') }}
            </NuxtLink>
          </div>
        </div>

        <!-- Mid-page call to action -->
        <div class="mt-12 flex flex-col md:flex-row md:items-center justify-between gap-5 bg-[#191919] text-white rounded-2xl p-6 md:p-8">
          <p class="font-display text-xl font-bold">{{ t('تحتاج حلاً لمنشأتك في قطر؟ اطلب عرض سعر أو معاينة لموقعك.', 'Need a solution for your facility in Qatar? Request a quote or a site survey.') }}</p>
          <div class="flex flex-wrap gap-3">
            <NuxtLink :to="localePath('/contact')" class="bg-primary text-[#191919] font-bold px-6 py-3 rounded-lg hover:bg-[#f2b02a] transition w-full sm:w-auto text-center">{{ t('اطلب عرض سعر', 'Request a quote') }}</NuxtLink>
            <NuxtLink :to="localePath('/contact') + '?type=site-survey'" class="border border-gray-400 font-bold px-6 py-3 rounded-lg hover:border-primary hover:text-primary transition w-full sm:w-auto text-center">{{ t('اطلب معاينة ميدانية', 'Request a site survey') }}</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Gold-mining chain -->
    <section id="gold-chain" class="py-16 md:py-20 bg-surface dark:bg-[#0f1216] scroll-mt-20" aria-labelledby="gold-chain-title">
      <div class="container mx-auto px-4 md:px-8">
        <h2 id="gold-chain-title" class="font-display text-3xl md:text-4xl font-bold mb-3">{{ t('سلسلة تعدين الذهب كاملة من مورّد واحد', 'The whole gold-mining chain from one supplier') }}</h2>
        <p class="text-slate dark:text-gray-400 text-lg mb-8 max-w-[70ch]">{{ t('من المنجم حتى السبيكة: المعدات والمستهلكات وقطع الغيار لكل مرحلة في الموقع.', 'From the pit to the gold bar: equipment, consumables and spare parts for every stage on site.') }}</p>

        <figure class="rounded-2xl overflow-hidden bg-[#191919]">
          <div class="relative">
            <NuxtImg src="/about/gold-mining-chain.webp" :alt="t('مراحل تعدين الذهب من التنقيب والحفر إلى الصهر وصبّ السبائك', 'Gold-mining stages from exploration and drilling to smelting and pouring the gold bar')" class="w-full h-auto block" width="1921" height="819" format="webp" loading="lazy" />
            <span v-for="(s, i) in chainMarks" :key="i" class="absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 md:w-8 md:h-8 rounded-full bg-primary text-[#191919] border-2 border-white shadow font-display font-bold text-xs md:text-sm flex items-center justify-center" :style="{ left: s.x + '%', top: s.y + '%' }" aria-hidden="true">{{ i + 1 }}</span>
          </div>
          <figcaption class="p-4 md:p-5">
            <ol class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 text-white">
              <li v-for="(s, i) in chainMarks" :key="i" class="flex gap-2 items-start">
                <span class="w-5 h-5 shrink-0 rounded-full bg-primary text-[#191919] text-xs font-bold flex items-center justify-center mt-0.5">{{ i + 1 }}</span>
                <span class="text-sm font-bold leading-snug">{{ t(s.ar, s.en) }}</span>
              </li>
            </ol>
            <p class="text-xs text-gray-400 mt-3">{{ t('صورة توضيحية', 'Illustrative image') }}</p>
          </figcaption>
        </figure>

        <div class="overflow-x-auto mt-10">
          <table class="w-full sm:min-w-[460px] text-[14px] sm:text-[15px] bg-white dark:bg-gray-800 rounded-2xl overflow-hidden">
            <caption class="text-start font-display text-xl font-bold mb-4">{{ t('كتالوجات تعدين الذهب وأعداد منتجاتها', 'Gold-mining catalogues and their product counts') }}</caption>
            <thead class="bg-[#191919] text-white">
              <tr>
                <th scope="col" class="hidden sm:table-cell text-start px-4 py-3">#</th>
                <th scope="col" class="text-start px-3 sm:px-4 py-3">{{ t('الكتالوج', 'Catalogue') }}</th>
                <th scope="col" class="text-start px-3 sm:px-4 py-3">{{ t('المرحلة أو القسم', 'Stage or section') }}</th>
                <th scope="col" class="text-start px-3 sm:px-4 py-3">{{ t('عائلات', 'Families') }}</th>
                <th scope="col" class="text-start px-3 sm:px-4 py-3">{{ t('موديلات وأنواع', 'Models & types') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(c, i) in chain" :key="c.code" class="border-b border-line dark:border-gray-700">
                <td class="hidden sm:table-cell px-4 py-3">{{ i + 1 }}</td>
                <td class="px-3 sm:px-4 py-3 font-bold whitespace-nowrap"><bdi dir="ltr">{{ c.code }}</bdi></td>
                <td class="px-3 sm:px-4 py-3">{{ t(c.ar, c.en) }}</td>
                <td class="px-3 sm:px-4 py-3"><bdi dir="ltr">{{ c.families }}</bdi></td>
                <td class="px-3 sm:px-4 py-3"><bdi dir="ltr">{{ c.models.toLocaleString('en-US') }}</bdi></td>
              </tr>
              <tr class="font-bold bg-surface dark:bg-gray-700/50">
                <td class="hidden sm:table-cell px-4 py-3"></td><td class="px-3 sm:px-4 py-3" colspan="2">{{ t('المجموع', 'Total') }}</td>
                <td class="px-4 py-3"><bdi dir="ltr">{{ chainTotals.families }}</bdi></td>
                <td class="px-4 py-3"><bdi dir="ltr">{{ chainTotals.models.toLocaleString('en-US') }}</bdi></td>
              </tr>
            </tbody>
          </table>
          <p class="text-sm text-slate dark:text-gray-400 mt-3">{{ t('المصدر: أغلفة كتالوجات بيستوليكس BXC-02 إلى BXC-10 بإصداراتها الحالية، دون كتالوج الكيماويات BXC-11 المخصص للجهات المرخّصة. الكتالوجات تُحدَّث باستمرار.', 'Source: covers of Bestolex catalogues BXC-02 to BXC-10, current editions, excluding the BXC-11 process-chemicals catalogue for licensed buyers. Catalogues are updated continuously.') }}</p>
        </div>

        <div class="grid lg:grid-cols-2 gap-8 mt-10">
          <div>
            <h3 class="font-display text-xl font-bold mb-4">{{ t('كيف نتعامل مع طلبك', 'How we handle your request') }}</h3>
            <ul class="divide-y divide-line dark:divide-gray-700 border-y border-line dark:border-gray-700">
              <li v-for="h in goldHandling" :key="h.en" class="py-3 flex gap-3"><span class="text-primary font-bold" aria-hidden="true">✓</span>{{ t(h.ar, h.en) }}</li>
            </ul>
          </div>
          <div>
            <h3 class="font-display text-xl font-bold mb-4">{{ t('مساندة الموقع', 'Supporting the site') }}</h3>
            <div class="space-y-3">
              <div v-for="s in goldSupport" :key="s.en" class="bg-[#191919] text-white rounded-xl px-5 py-4">
                <p class="font-display font-bold text-primary">{{ t(s.ar, s.en) }} <span class="text-xs text-gray-400 font-normal ms-2" dir="ltr">{{ s.code }}</span></p>
                <p class="text-sm text-gray-300 mt-1">{{ t(s.dar, s.den) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sourcing on request -->
    <section class="py-16 md:py-20" aria-labelledby="sourcing-title">
      <div class="container mx-auto px-4 md:px-8">
        <h2 id="sourcing-title" class="font-display text-3xl md:text-4xl font-bold mb-3">{{ t('التوريد حسب الطلب', 'Sourcing on request') }}</h2>
        <p class="text-slate dark:text-gray-400 text-lg mb-8 max-w-[75ch]">{{ t('تحتاجون آلة أو معدّة ليست ضمن أقسام منتجاتنا؟ أخبرونا بما تحتاجونه. يبحث مهندسونا وخبراء المشتريات لدينا لدى المصانع والمورّدين حول العالم، ويقارنون الخيارات، ونورّد لكم الأنسب لعملكم وميزانيتكم.', 'Need a machine or equipment that is not in our product sections? Tell us what you need. Our engineers and procurement specialists search manufacturers and suppliers worldwide, compare the options, and supply the one that fits your work and budget.') }}</p>
        <div class="grid md:grid-cols-3 gap-5">
          <div v-for="(m, i) in sourcingTeam" :key="m.en" class="border border-line dark:border-gray-700 rounded-2xl p-6 bg-white dark:bg-gray-800">
            <span class="w-9 h-9 rounded-lg bg-[#191919] text-primary font-display font-bold flex items-center justify-center mb-4">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3 class="font-display text-lg font-bold mb-2">{{ t(m.ar, m.en) }}</h3>
            <p class="text-[15px] text-slate dark:text-gray-400 leading-relaxed">{{ t(m.dar, m.den) }}</p>
          </div>
        </div>
        <h3 class="font-display text-xl font-bold mt-10 mb-4">{{ t('كيف تعمل الخدمة', 'How it works') }}</h3>
        <ol class="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <li v-for="(s, i) in sourcingSteps" :key="s.en" class="bg-surface dark:bg-gray-800 rounded-xl p-4">
            <span class="font-display text-2xl font-extrabold text-primary">{{ i + 1 }}</span>
            <p class="font-bold mt-1">{{ t(s.ar, s.en) }}</p>
            <p class="text-sm text-slate dark:text-gray-400 mt-1">{{ t(s.dar, s.den) }}</p>
          </li>
        </ol>
        <NuxtLink :to="localePath('/sourcing')" class="inline-block mt-6 w-full sm:w-auto text-center bg-primary text-[#191919] font-bold px-6 py-3 rounded-lg hover:bg-[#f2b02a] transition">
          {{ t('ابدأ طلب التوريد', 'Start a sourcing request') }}
        </NuxtLink>
      </div>
    </section>

    <!-- SAB TECH partnership, crash ratings and terms -->
    <section class="py-16 md:py-20 bg-surface dark:bg-[#0f1216]">
      <div class="container mx-auto px-4 md:px-8">
        <div class="grid lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-8">
            <h2 class="font-display text-3xl md:text-4xl font-bold mb-5">{{ t('ساب تك: شريكنا الاستراتيجي المصنِّع', 'SAB TECH: our strategic manufacturing partner') }}</h2>
            <p class="text-lg text-slate dark:text-gray-300 leading-relaxed mb-6">
              {{ t('بيستوليكس هي الوكيل الحصري في قطر لشركة أساس السعودية لأعمال التقنية المحدودة (ساب تك) في أربعة خطوط. لساب تك خبرة تتجاوز 25 عاماً في التصنيع والحلول الهندسية، وهي حاصلة على شهادة إدارة الجودة ISO 9001:2015. وتحمل علامةَ CE منتجاتُها المشمولة بوثائقها الفنية.',
                   'Bestolex is the exclusive agent in Qatar for Saudi Basis for Technical Works Ltd. (SAB TECH) in four lines. SAB TECH brings more than 25 years of manufacturing and engineering experience and holds ISO 9001:2015 quality management certification. Products covered by its technical documentation carry CE marking.') }}
            </p>
            <ul class="flex flex-wrap gap-3 text-sm font-bold">
              <li class="bg-white dark:bg-gray-800 border border-line dark:border-gray-700 rounded-lg px-4 py-2">{{ t('ساب تك: أكثر من 25 عاماً', 'SAB TECH: 25+ years') }}</li>
              <li class="bg-white dark:bg-gray-800 border border-line dark:border-gray-700 rounded-lg px-4 py-2"><bdi>{{ t('ساب تك: ISO 9001:2015', 'SAB TECH: ISO 9001:2015') }}</bdi></li>
              <li class="bg-white dark:bg-gray-800 border border-line dark:border-gray-700 rounded-lg px-4 py-2">{{ t('علامة CE على منتجات ساب تك المشمولة', 'CE marking on covered SAB TECH products') }}</li>
            </ul>
          </div>
          <div class="lg:col-span-4">
            <div class="bg-white rounded-2xl border border-line p-8 text-center">
              <NuxtImg src="/partners/sabtech-logo.png" :alt="t('شعار ساب تك، الشريك المصنّع', 'SAB TECH logo, manufacturing partner')" class="h-16 mx-auto object-contain mb-4" format="webp" loading="lazy" />
              <p class="text-ink font-bold">{{ t('الوكيل الحصري في قطر: بيستوليكس', 'Exclusive agent in Qatar: Bestolex') }}</p>
            </div>
          </div>
        </div>

        <div class="overflow-x-auto mt-12">
          <table class="w-full min-w-[640px] text-[15px] bg-white dark:bg-gray-800 rounded-2xl overflow-hidden">
            <caption class="text-start font-display text-xl font-bold mb-4">{{ t('تصنيفات التصادم: للموديلات الحاصلة على شهادة فقط', 'Crash ratings: certified models only') }}</caption>
            <thead class="bg-[#191919] text-white">
              <tr>
                <th scope="col" class="text-start px-4 py-3">{{ t('الموديل', 'Model') }}</th>
                <th scope="col" class="text-start px-4 py-3">{{ t('التصنيف', 'Rating') }}</th>
                <th scope="col" class="text-start px-4 py-3">{{ t('رقم الشهادة', 'Certificate') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="c in crashRatings" :key="c.model" class="border-b border-line dark:border-gray-700 align-top">
                <td class="px-4 py-3"><bdi dir="ltr" class="font-bold">{{ c.model }}</bdi><span class="block text-sm text-slate dark:text-gray-400">{{ t(c.ar, c.en) }}</span></td>
                <td class="px-4 py-3"><span v-for="r in c.ratings" :key="r" class="block"><bdi dir="ltr">{{ r }}</bdi></span></td>
                <td class="px-4 py-3"><bdi dir="ltr">{{ c.cert }}</bdi></td>
              </tr>
            </tbody>
          </table>
          <p class="text-sm text-slate dark:text-gray-400 mt-3">{{ t('الاختبار لدى crashtest-service.com GmbH (CTS) في ألمانيا. يخص التصنيف الموديل والعرض (3 م) وقاعدة التثبيت المختبَرة فقط، ولا يحمل أي موديل آخر تصنيف تصادم.', 'Tested by crashtest-service.com GmbH (CTS), Germany. Ratings apply to the tested model, width (3 m) and foundation only; no other model carries a crash rating.') }}</p>
        </div>

        <h3 class="font-display text-xl font-bold mt-12 mb-5">{{ t('الشروط التجارية والخدمة', 'Commercial and service terms') }}</h3>
        <dl class="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          <div v-for="tm in terms" :key="tm.en" class="border-t-2 border-[#191919] dark:border-gray-500 pt-3">
            <dt class="font-display font-bold">{{ t(tm.ar, tm.en) }}</dt>
            <dd class="text-[15px] text-slate dark:text-gray-400 leading-relaxed mt-1">{{ t(tm.dar, tm.den) }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Why Bestolex + values -->
    <section class="py-16 md:py-20">
      <div class="container mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-12">
        <div>
          <h2 class="font-display text-3xl font-bold mb-8">{{ t('لماذا بيستوليكس؟', 'Why Bestolex?') }}</h2>
          <ol class="space-y-5">
            <li v-for="(w, i) in whyUs" :key="w.ar" class="flex gap-4">
              <span class="w-9 h-9 shrink-0 rounded-lg bg-[#191919] text-primary font-display font-bold flex items-center justify-center">{{ i + 1 }}</span>
              <div>
                <h3 class="font-display text-lg font-bold">{{ t(w.ar, w.en) }}</h3>
                <p class="text-slate dark:text-gray-400 leading-relaxed mt-1">{{ t(w.dar, w.den) }}</p>
              </div>
            </li>
          </ol>
        </div>
        <div>
          <h2 class="font-display text-3xl font-bold mb-8">{{ t('قيمنا', 'Our values') }}</h2>
          <dl class="space-y-5">
            <div v-for="v in values" :key="v.ar" class="border-s-4 border-primary ps-5">
              <dt class="font-display text-lg font-bold">{{ t(v.ar, v.en) }}</dt>
              <dd class="text-slate dark:text-gray-400 leading-relaxed mt-1">{{ t(v.dar, v.den) }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- How we work + what to send + sectors -->
    <section class="py-16 md:py-20 bg-surface dark:bg-[#0f1216]">
      <div class="container mx-auto px-4 md:px-8">
        <h2 class="font-display text-3xl md:text-4xl font-bold mb-3">{{ t('كيف نعمل', 'How we work') }}</h2>
        <p class="text-slate dark:text-gray-400 text-lg mb-8 max-w-[70ch]">{{ t('ثماني مراحل، من دراسة المتطلبات إلى خدمة ما بعد البيع، تتابعها جهة واحدة من البداية إلى النهاية. ويتحدد نطاق كل مرحلة حسب المنتج ونطاق العمل المتفق عليه.', 'Eight stages, from the requirements study to after-sales service, followed by one company from start to finish. The scope of each stage depends on the product and the agreed scope of work.') }}</p>
        <ol class="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          <li v-for="(s, i) in stages" :key="i" class="border border-line dark:border-gray-700 rounded-2xl p-4 md:p-6 bg-white dark:bg-gray-800">
            <div class="flex items-center gap-3 sm:mb-3">
              <span class="w-9 h-9 shrink-0 rounded-full bg-[#191919] text-primary font-display font-bold flex items-center justify-center">{{ i + 1 }}</span>
              <h3 class="font-bold leading-snug">{{ t(s.ar, s.en) }}</h3>
            </div>
            <p class="hidden sm:block text-[15px] text-slate dark:text-gray-400 leading-relaxed">{{ t(s.dar, s.den) }}</p>
          </li>
        </ol>
        <div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <NuxtLink :to="localePath('/services')" class="font-bold underline underline-offset-4 decoration-primary hover:text-primary">{{ t('تفاصيل خدماتنا', 'Our services in detail') }}</NuxtLink>
          <NuxtLink :to="localePath('/training')" class="font-bold underline underline-offset-4 decoration-primary hover:text-primary">{{ t('برامج تدريب المشغلين', 'Operator training programmes') }}</NuxtLink>
          <span class="text-slate dark:text-gray-400">{{ t('الخدمات الهيدروليكية متاحة عند الطلب عبر شريك فني.', 'Hydraulic services are available on request through a technical partner.') }}</span>
        </div>

        <div class="mt-12 bg-[#191919] text-white rounded-2xl p-6 md:p-8">
          <h3 class="font-display text-xl font-bold text-primary mb-4">{{ t('ما الذي ترسله لنا لنعدّ العرض', 'What to send us for a quotation') }}</h3>
          <ul class="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
            <li v-for="s in sendList" :key="s.en" class="flex gap-2 border-b border-gray-700 pb-3"><span class="text-primary" aria-hidden="true">•</span>{{ t(s.ar, s.en) }}</li>
          </ul>
        </div>

        <h3 class="font-display text-xl font-bold mt-14 mb-5">{{ t('القطاعات التي نخدمها', 'Sectors we serve') }}</h3>
        <ul class="flex flex-wrap gap-2">
          <li v-for="s in sectors" :key="s.ar" class="bg-white dark:bg-gray-800 border border-line dark:border-gray-700 rounded-full px-4 py-2 font-bold text-sm">{{ t(s.ar, s.en) }}</li>
        </ul>
      </div>
    </section>

    <!-- FAQ -->
    <section class="py-16 md:py-20">
      <div class="container mx-auto px-4 md:px-8 max-w-4xl">
        <h2 class="font-display text-3xl font-bold mb-8">{{ t('أسئلة عن بيستوليكس', 'Questions about Bestolex') }}</h2>
        <div class="divide-y divide-line dark:divide-gray-700 border-y border-line dark:border-gray-700">
          <details v-for="(f, i) in faq" :key="f.q.ar" class="group py-5" :open="i === 0">
            <summary class="flex justify-between items-center gap-4 cursor-pointer list-none">
              <h3 class="font-bold text-lg">{{ t(f.q.ar, f.q.en) }}</h3>
              <span class="text-primary text-2xl leading-none group-open:rotate-45 transition" aria-hidden="true">+</span>
            </summary>
            <p class="mt-3 text-slate dark:text-gray-400 leading-relaxed">{{ t(f.a.ar, f.a.en) }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- Company profile download -->
    <section class="py-12 md:py-14 bg-surface dark:bg-[#0f1216]" aria-labelledby="profile-download">
      <div class="container mx-auto px-4 md:px-8">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white dark:bg-gray-800 border border-line dark:border-gray-700 rounded-2xl p-6 md:p-8">
          <div>
            <h2 id="profile-download" class="font-display text-2xl md:text-3xl font-bold mb-2">{{ t('الملف التعريفي لبيستوليكس', 'Bestolex company profile') }}</h2>
            <p class="text-slate dark:text-gray-400">{{ t('16 صفحة، عربي وإنجليزي، PDF. الإصدار الثالث، ديسمبر 2026.', '16 pages, Arabic and English, PDF. Edition 3, December 2026.') }}</p>
          </div>
          <a :href="PROFILE_PDF" target="_blank" rel="noopener" class="w-full md:w-auto text-center bg-[#191919] text-white font-bold px-7 py-3.5 rounded-lg hover:bg-black transition">
            {{ t('حمّل البروفايل', 'Download the profile') }}
          </a>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-16 md:py-20 bg-[#191919] text-white">
      <div class="container mx-auto px-4 md:px-8 grid lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-7">
          <h2 class="font-display text-3xl md:text-4xl font-bold mb-4">{{ t('اطلب عرض سعر أو معاينة لموقعك', 'Request a quote or a site survey') }}</h2>
          <p class="text-gray-300 text-lg leading-relaxed">{{ t('أرسل لنا نوع المعدّة والكمية ومقاسات الموقع أو المخططات والموعد المطلوب، ونعود إليك بعرض فني وتجاري. نردّ خلال ساعات العمل: 7:00–18:00، الأحد إلى الخميس والسبت.', 'Send us the equipment type, quantity, site dimensions or drawings and the date you need it, and we come back with a technical and commercial proposal. We reply during working hours: 7:00–18:00, Sunday to Thursday and Saturday.') }}</p>
        </div>
        <div class="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
          <NuxtLink :to="localePath('/contact')" class="w-full sm:w-auto text-center bg-primary text-[#191919] font-bold px-7 py-3.5 rounded-lg hover:bg-[#f2b02a] transition">{{ t('اطلب عرض سعر', 'Request a quote') }}</NuxtLink>
          <NuxtLink :to="localePath('/contact') + '?type=site-survey'" class="w-full sm:w-auto text-center border border-gray-400 font-bold px-7 py-3.5 rounded-lg hover:border-primary hover:text-primary transition">{{ t('اطلب معاينة ميدانية', 'Request a site survey') }}</NuxtLink>
          <a :href="waLink" target="_blank" rel="noopener" class="w-full sm:w-auto text-center border border-gray-400 font-bold px-7 py-3.5 rounded-lg hover:border-primary hover:text-primary transition">
            {{ t('واتساب', 'WhatsApp') }} <span dir="ltr" class="font-normal">+974 5150 5014</span>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { whatsappLink } from '~/utils/leads'
import { SOURCING_SECTORS } from '~/utils/sourcing'

const { locale } = useI18n()
const localePath = useLocalePath()
const isAr = computed(() => locale.value === 'ar')
const t = (ar, en) => (isAr.value ? ar : en)

// Company profile BXP-00 (Edition 3, Dec 2026). A stable file name, replaced in place by later editions.
const PROFILE_PDF = '/downloads/bestolex-company-profile-ar-en.pdf'

const waLink = computed(() => whatsappLink(t('مرحباً بيستوليكس، ', 'Hello Bestolex, ')))
const { data: navData } = await useCatalogNav()
const catImage = id => ((navData.value || []).find(c => c.id === id) || {}).image

const heroFacts = [
  { lar: 'الوكالة', len: 'Agency', ar: 'الوكيل الحصري لساب تك في قطر', en: 'Exclusive SAB TECH agent in Qatar' },
  { lar: 'التوزيع', len: 'Distribution', ar: 'وكلاء وموزّعون معتمدون لمصانع عالمية', en: 'Agents and authorised distributors for international manufacturers' },
  { lar: 'تعدين الذهب', len: 'Gold mining', ar: '2,899 موديلاً ونوعاً في 9 كتالوجات', en: '2,899 models and types in 9 catalogues' },
  { lar: 'الأسواق', len: 'Markets', ar: 'قطر، والشرق الأوسط وأفريقيا', en: 'Qatar, the Middle East and Africa' }
]

// Short, quotable facts for search and AI answers; every figure names its source.
const keyFacts = [
  { ar: 'بيستوليكس لتجارة الآلات والمعدات الثقيلة (ذ.م.م) شركة قطرية ذات مسؤولية محدودة، مقرها المنتزه، الدوحة. سجل تجاري 248416، وعضو غرفة قطر.', en: 'Bestolex Trading of Heavy Equipment and Machinery W.L.L. is a Qatari limited liability company based in Al Muntazah, Doha. C.R. 248416, member of Qatar Chamber.' },
  { ar: 'الوكيل الحصري في قطر لمنتجات ساب تك في أربعة خطوط: أنظمة التحميل والمستودعات، والنفايات وإعادة التدوير، والحماية المحيطية، والأبواب الصناعية.', en: 'The exclusive agent in Qatar for SAB TECH products in four lines: loading and warehouse systems, waste and recycling, perimeter protection and industrial doors.' },
  { ar: 'وكيل وموزّع معتمد لدى العديد من المصانع العالمية، بخطابات تفويض مكتوبة.', en: 'An agent and authorised distributor for many international manufacturers, under written authorisation letters.' },
  { ar: 'ثلاثة مجالات عمل: حلول المنشآت في قطر، وحلول الطاقة لقطر والشرق الأوسط وأفريقيا، وحلول تعدين الذهب للشرق الأوسط وأفريقيا.', en: 'Three business areas: facility solutions in Qatar, energy solutions for Qatar, the Middle East and Africa, and gold-mining solutions for the Middle East and Africa.' },
  { ar: 'تعدين الذهب: 9 كتالوجات، و158 عائلة منتجات، و2,899 موديلاً ونوعاً، من التنقيب حتى صبّ السبائك.', en: 'Gold mining: 9 catalogues, 158 product families and 2,899 models and types, from exploration to the gold bar.', sar: 'المصدر: كتالوجات بيستوليكس BXC-02 إلى BXC-10، الإصدارات الحالية.', sen: 'Source: Bestolex catalogues BXC-02 to BXC-10, current editions.' },
  { ar: 'الطاقة: ألواح شمسية حتى 740 واط، ومولدات حتى 2,750 kVA، و8 فئات منتجات شمسية.', en: 'Energy: solar panels up to 740 W, generator sets up to 2,750 kVA, and 8 solar product categories.', sar: 'المصدر: كتالوجات بيستوليكس BXSC-01 وBXE-01 وسلسلة BXSC.', sen: 'Source: Bestolex catalogues BXSC-01, BXE-01 and the BXSC series.' },
  { ar: 'التوريد حسب الطلب: أي آلة أو معدّة ليست في أقسامنا، لأي نشاط، من مصانع حول العالم.', en: 'Sourcing on request: any machine or equipment outside our sections, for any activity, from manufacturers worldwide.' },
  { ar: 'خدمة من ثماني مراحل، من المعاينة إلى قطع الغيار، مع التركيب أو الإشراف الفني عليه حسب المنتج ونطاق العمل.', en: 'An eight-stage service from site survey to spare parts, with installation or technical supervision according to the product and scope.' },
  { ar: 'طلبات تعدين الذهب: الرد خلال 3 أيام عمل، وفحص العقوبات قبل إرسال أي عرض.', en: 'Gold-mining requests: a reply within 3 working days, and sanctions screening before any quotation is sent.' },
  { ar: 'ساعات العمل: 7:00–18:00، الأحد إلى الخميس والسبت.', en: 'Working hours: 7:00–18:00, Sunday to Thursday and Saturday.', contact: true }
]

const founderMessage = [
  { ar: 'حين أسّسنا بيستوليكس في الدوحة، أردنا أن نقدّم للمنشآت في قطر وللمشاريع في المنطقة شريكاً واحداً يُعتمد عليه: شركة ترشّح المعدّة المناسبة، وتورّدها في موعدها، وتبقى معها طوال عمرها التشغيلي.', en: 'When we founded Bestolex in Doha, we set out to give facilities in Qatar and projects across the region one partner they can rely on: a company that recommends the right equipment, supplies it on time, and stays with it for its whole working life.' },
  { ar: 'ونعمل اليوم في ثلاثة مجالات. في قطر نحن الوكيل الحصري لساب تك، ونورّد أنظمة التحميل والنفايات وإعادة التدوير والحماية المحيطية والأبواب الصناعية. وفي الطاقة نورّد الأنظمة الشمسية والمولدات والمحركات. وفي تعدين الذهب بالشرق الأوسط وأفريقيا، نحن وكلاء وموزّعون معتمدون لدى العديد من المصانع العالمية، ونغطي السلسلة كاملة من التنقيب حتى صبّ السبائك.', en: 'Today we work in three areas. In Qatar, we are the exclusive agent for SAB TECH and supply loading, waste and recycling, perimeter protection and industrial door systems. In energy, we supply solar systems, generators and engines. In gold mining across the Middle East and Africa, we are agents and authorised distributors for many international manufacturers, covering the whole chain from exploration to the gold bar.' },
  { ar: 'وخلف كل عرض سعر فريق من المهندسين وخبراء المشتريات. ندرس موقعكم، ونقارن الخيارات مع المصانع، ونقول لكم بصراحة متى يكفيكم حل أصغر. وما لا تشمله أقسامنا نوفّره لكم من المصانع حول العالم.', en: 'Behind every quotation is a team of engineers and procurement specialists. We study your site, compare options with manufacturers, and tell you plainly when a smaller solution will do. When a machine is not in our sections, we source it for you from manufacturers worldwide.' },
  { ar: 'ووعدنا بسيط: مواصفات قابلة للتحقق، والتزامات واضحة في الرد والتوريد، ودعم بعد التسليم. شكراً لاهتمامكم ببيستوليكس، ونتطلع إلى العمل معكم.', en: 'Our promise is simple: specifications you can check, clear commitments on response and delivery, and support after handover. Thank you for considering Bestolex. We look forward to working with you.' }
]

const whoWeAre = [
  { lar: 'في قطر: وكالة حصرية', len: 'In Qatar: an exclusive agency', ar: 'بيستوليكس لتجارة الآلات والمعدات الثقيلة (ذ.م.م) شركة قطرية مقرها الدوحة، تخدم المنشآت الصناعية واللوجستية والتجارية والحكومية. ونحن الوكيل الحصري في قطر لشركة ساب تك، شريكنا الاستراتيجي المصنِّع، في خطوطها الأربعة: أنظمة التحميل والمستودعات، والنفايات وإعادة التدوير، والحماية المحيطية، والأبواب الصناعية.', en: 'Bestolex Trading of Heavy Equipment and Machinery W.L.L. is a Qatari company based in Doha that serves industrial, logistics, commercial and government facilities. We are the exclusive agent in Qatar for SAB TECH, our strategic manufacturing partner, across its four lines: loading and warehouse systems, waste and recycling, perimeter protection and industrial doors.' },
  { lar: 'وما بعد الوكالة', len: 'Beyond the agency', ar: 'نقدّم حلول الطاقة من أنظمة شمسية ومولدات ديزل وغاز ومحركات وحلول هجينة، ونورّد المعدات الثقيلة عند الطلب. وما لا تشمله أقسامنا نوفّره لأي نشاط، من المقاولات والمصانع والورش إلى المطاعم والفنادق والمزارع: يدرس مهندسونا الخيارات مع الجهات المصنِّعة ويرشّحون الأنسب، ثم نتولّى الشراء والشحن، والتركيب أو الإشراف عليه، والتدريب والصيانة.', en: 'We supply energy solutions (solar systems, diesel and gas generators, engines and hybrid systems) and heavy equipment on request. Anything outside our sections we source for any activity, from contracting, factories and workshops to restaurants, hotels and farms: our engineers study the options with the manufacturers and recommend the best fit, then we handle purchasing, shipping, installation or its supervision, training and maintenance.' },
  { lar: 'خارج قطر', len: 'Beyond Qatar', ar: 'بيستوليكس وكيل وموزّع معتمد لدى العديد من المصانع العالمية، ولها شراكات تجارية قوية مع شركات ومصانع عالمية كبرى في تعدين الذهب وحلول الطاقة. وتورّد معدات تعدين الذهب والطاقة إلى مشاريع الشرق الأوسط وأفريقيا، وتغطي سلسلة تعدين الذهب كاملة من مورّد واحد، من التنقيب والحفر إلى الصهر والمختبر.', en: 'Bestolex is an agent and authorised distributor for many international manufacturers, with strong commercial partnerships with major international companies and manufacturers in gold mining and energy. It supplies gold-mining and energy equipment to projects in the Middle East and Africa, covering the whole gold-mining chain from one supplier, from exploration and drilling to smelting and the laboratory.' }
]

const companyData = [
  { lar: 'الاسم القانوني', len: 'Legal name', ar: 'بيستوليكس لتجارة الآلات والمعدات الثقيلة (ذ.م.م)', en: 'Bestolex Trading of Heavy Equipment and Machinery W.L.L.' },
  { lar: 'الشكل القانوني', len: 'Legal form', ar: 'شركة قطرية ذات مسؤولية محدودة (ذ.م.م)', en: 'Qatari limited liability company (W.L.L.)' },
  { lar: 'المقر الرئيسي', len: 'Head office', ar: 'المنتزه، المنطقة 24، شارع 830، مبنى 16، الطابق 7، مكتب 714، الدوحة، قطر', en: 'Al Muntazah, Zone 24, Street 830, Building 16, Floor 7, Office 714, Doha, Qatar' },
  { lar: 'السجل التجاري', len: 'Commercial registration', ar: '248416 · عضو غرفة قطر', en: '248416 · Member of Qatar Chamber' },
  { lar: 'الأسواق', len: 'Markets', ar: 'قطر · الشرق الأوسط · أفريقيا', en: 'Qatar · Middle East · Africa' },
  { lar: 'ساعات العمل', len: 'Working hours', ar: '7:00–18:00، الأحد إلى الخميس والسبت', en: '7:00–18:00, Sunday to Thursday and Saturday' }
]

const glanceStats = [
  { n: '3', ar: 'مجالات عمل', en: 'business areas' },
  { n: '4', ar: 'خطوط ساب تك في قطر', en: 'SAB TECH lines in Qatar' },
  { n: '2,899', ar: 'موديلاً ونوعاً لتعدين الذهب', en: 'gold-mining models and types' },
  { n: '2,750 kVA', ar: 'مولدات حتى', en: 'generator sets up to' }
]

const orgStaff = [
  { ar: 'الامتثال وضوابط التصدير', en: 'Compliance & export control' },
  { ar: 'التسويق والقنوات الرقمية', en: 'Marketing & digital channels' }
]

const orgDepartments = [
  { ar: 'المبيعات وتطوير الأعمال', en: 'Sales & Business Development', units: [{ ar: 'حلول المنشآت – قطر', en: 'Facility solutions – Qatar' }, { ar: 'حلول الطاقة', en: 'Energy solutions' }, { ar: 'التصدير والمشاريع الدولية', en: 'Export & international projects' }] },
  { ar: 'المشتريات والتوريد', en: 'Procurement & Sourcing', units: [{ ar: 'التوريد الدولي', en: 'International sourcing' }, { ar: 'علاقات الموردين والوكالات', en: 'Supplier relations & agencies' }, { ar: 'اللوجستيات والشحن والتخليص', en: 'Logistics, shipping & clearance' }] },
  { ar: 'الهندسة والدعم الفني', en: 'Engineering & Technical', units: [{ ar: 'المعاينة وتصميم الحل', en: 'Site survey & solution design' }, { ar: 'التركيب أو الإشراف', en: 'Installation or supervision' }, { ar: 'الصيانة وقطع الغيار', en: 'Maintenance & spare parts' }] },
  { ar: 'المالية والإدارة', en: 'Finance & Administration', units: [{ ar: 'الحسابات والمالية', en: 'Accounts & finance' }, { ar: 'الموارد البشرية والإدارة', en: 'HR & administration' }, { ar: 'العقود والمستندات', en: 'Contracts & documentation' }] }
]

const orgPartners = [
  { ar: 'ساب تك', en: 'SAB TECH', dar: 'الشريك المصنّع، ووكالة حصرية في قطر', den: 'Manufacturing partner, exclusive agency in Qatar' },
  { ar: 'المصانع العالمية', en: 'International manufacturers', dar: 'وكالات وتوزيع معتمد', den: 'Agency and authorised distribution' },
  { ar: 'شريك فني', en: 'Technical partner', dar: 'الخدمات الهيدروليكية عند الطلب', den: 'Hydraulic services on request' }
]

const agencyLines = [
  { link: '/products/category/docking-systems', img: catImage('docking-systems'), ar: 'أنظمة التحميل والمستودعات', en: 'Loading and warehouse systems', dar: 'أرصفة التحميل الهيدروليكية، ومظلات الأرصفة، وأرصفة ومنحدرات التحميل المتحركة، والرافعات المقصية، ومصاعد البضائع.', den: 'Hydraulic dock levellers, dock shelters, mobile loading docks and ramps, scissor lifts and goods lifts.' },
  { link: '/products/category/waste-management', img: catImage('waste-management'), ar: 'النفايات وإعادة التدوير', en: 'Waste and recycling', dar: 'مكابس الكرتون والبلاستيك والمعادن والأقمشة، وضواغط النفايات، ومنها حاوية ضاغطة تعمل بالطاقة الشمسية.', den: 'Cardboard, plastic, metal and textile balers, and waste compactors, including a solar-powered compacting bin.' },
  { link: '/products/category/perimeter-protection', img: catImage('perimeter-protection'), ar: 'الحماية المحيطية', en: 'Perimeter protection', dar: 'مصدات الطريق ومفجرات الإطارات والأعمدة الهيدروليكية (البولارد) والبوابات الدوارة وأنظمة الفحص أسفل المركبات.', den: 'Road blockers, tyre killers, hydraulic bollards, turnstiles and under-vehicle inspection systems.' },
  { link: '/products/category/industrial-doors', img: catImage('industrial-doors'), ar: 'الأبواب الصناعية', en: 'Industrial doors', dar: 'الأبواب السريعة، والأبواب المقطعية المعزولة، والشتر الصناعي، والأبواب الخاصة للفتحات الكبيرة.', den: 'High-speed doors, insulated sectional doors, industrial roller shutters and special doors for large openings.' }
]

const otherLines = [
  { link: '/products/category/energy-solutions', img: '/products/solar-mounting-cables-protection/bxs-0020-01-003.webp', altar: 'ألواح شمسية على هيكل تثبيت', alten: 'Solar panels on a mounting structure', ar: 'حلول الطاقة', en: 'Energy solutions', dar: 'أنظمة طاقة شمسية متكاملة، ومولدات ديزل وغاز، ومحركات، وحلول هجينة، للمنشآت في قطر والمشاريع في الشرق الأوسط وأفريقيا. نحدد قدرة النظام من أحمالكم، ونورّده مفتوحاً أو صامتاً أو في حاوية.', den: 'Complete solar systems, diesel and gas generators, engines and hybrid systems for facilities in Qatar and projects in the Middle East and Africa. We size each system from your loads and supply it open, silent or containerised.', far: 'ألواح حتى 740 واط · مولدات حتى 2,750 kVA', fen: 'Panels up to 740 W · generator sets up to 2,750 kVA', car: 'منتجات الطاقة', cen: 'Energy products' },
  { link: '/contact', img: '/about/heavy-equipment-card.webp', altar: 'معدات ثقيلة في موقع عمل', alten: 'Heavy equipment on a work site', ar: 'المعدات الثقيلة عند الطلب', en: 'Heavy equipment on request', dar: 'الحفارات واللوادر وشاحنات القلاب والرافعات ومعدات الأنفاق والمناجم، نورّدها حسب المواصفة المطلوبة.', den: 'Excavators, loaders, dump trucks, cranes and tunnelling and mining equipment, supplied to the required specification.', car: 'اطلب معدّة', cen: 'Request equipment' },
  { link: '/sourcing', icons: SOURCING_SECTORS.slice(0, 8).map(x => x.icon), ar: 'التوريد حسب الطلب', en: 'Sourcing on request', dar: 'أي آلة أو معدّة ليست في أقسامنا، لأي نشاط: معدات البناء والسقالات، وقطع الغيار، والمضخات والضواغط، ومكائن الورش، ومعدات المطاعم والفنادق والمزارع، من مصانع حول العالم.', den: 'Any machine or equipment outside our sections, for any activity: construction equipment and scaffolding, spare parts, pumps and compressors, workshop machines, and equipment for restaurants, hotels and farms, from manufacturers worldwide.', car: 'التوريد حسب الطلب', cen: 'Sourcing on request' }
]

// Gold-mining counts from the covers of the current catalogue editions (BXC-02 to BXC-10), the same
// figures as server/utils/goldMining.ts and company profile BXP-00 Ed3; BXC-11 (licensed chemicals) excluded.
const chain = [
  { code: 'BXC-02', ar: 'التنقيب والحفر', en: 'Exploration & drilling', families: 15, models: 163 },
  { code: 'BXC-03', ar: 'مستهلكات الحفر', en: 'Drilling consumables', families: 13, models: 270 },
  { code: 'BXC-04', ar: 'التكسير والطحن والغربلة', en: 'Crushing, grinding & screening', families: 51, models: 1128 },
  { code: 'BXC-05', ar: 'الغسيل وتركيز الذهب', en: 'Washing & gold concentration', families: 16, models: 200 },
  { code: 'BXC-06', ar: 'معالجة الخام ومحطاتها', en: 'Ore processing & plants', families: 12, models: 325 },
  { code: 'BXC-07', ar: 'المضخات ونقل اللب', en: 'Pumps & slurry handling', families: 17, models: 174 },
  { code: 'BXC-08', ar: 'الصهر والتنقية', en: 'Smelting & refining', families: 6, models: 144 },
  { code: 'BXC-09', ar: 'المختبر والتحليل', en: 'Laboratory & assay', families: 16, models: 294 },
  { code: 'BXC-10', ar: 'دعم الأسطول', en: 'Fleet support', families: 12, models: 201 }
]
const chainTotals = {
  families: chain.reduce((s, c) => s + c.families, 0),
  models: chain.reduce((s, c) => s + c.models, 0)
}

const goldStats = [
  { n: String(chain.length), ar: 'كتالوجات', en: 'catalogues' },
  { n: String(chainTotals.families), ar: 'عائلة منتجات', en: 'product families' },
  { n: chainTotals.models.toLocaleString('en-US'), ar: 'موديلاً ونوعاً', en: 'models and types' }
]

// Numbered markers on /about/gold-mining-chain.webp (positions in % of the 1921 x 819 image).
const chainMarks = [
  { x: 5.7, y: 17.1, ar: 'التنقيب والحفر', en: 'Exploration & drilling' },
  { x: 6.8, y: 40.3, ar: 'الاستخراج والنقل', en: 'Extraction & haulage' },
  { x: 31.2, y: 40.3, ar: 'التكسير', en: 'Crushing' },
  { x: 70.8, y: 40.9, ar: 'الطحن', en: 'Grinding' },
  { x: 70.5, y: 14.7, ar: 'التركيز بالجاذبية', en: 'Gravity concentration' },
  { x: 85.4, y: 36.6, ar: 'الإذابة والمعالجة', en: 'Leaching & processing' },
  { x: 78.3, y: 66.5, ar: 'الصهر والتنقية', en: 'Smelting & refining' }
]

const goldHandling = [
  { ar: 'الرد على طلبات العروض خلال 3 أيام عمل', en: 'Reply to quotation requests within 3 working days' },
  { ar: 'فريق مبيعات يُخصَّص للطلب من الساعة الأولى', en: 'A sales team assigned to the request from the first hour' },
  { ar: 'فحص العقوبات قبل إرسال أي عرض', en: 'Sanctions screening before any quotation is sent' },
  { ar: 'شروط التصدير يُتفق عليها لكل طلب ولكل مشترٍ', en: 'Export terms agreed per request and per buyer' },
  { ar: 'الشحن إلى ميناء الوصول', en: 'Shipping to the destination port' }
]

const goldSupport = [
  { ar: 'المعدات الثقيلة', en: 'Heavy equipment', code: 'BXH-01', dar: 'الحفارات وشاحنات التعدين واللوادر والرافعات', den: 'Excavators, mining trucks, loaders and cranes' },
  { ar: 'الطاقة في الموقع', en: 'Power on site', code: 'BXE-01 · BXSC', dar: 'مولدات الديزل والأنظمة الشمسية', den: 'Diesel generators and solar systems' },
  { ar: 'السلامة والمرافق', en: 'Safety & facilities', code: 'BXS-01 · BXS-02', dar: 'معدات الوقاية ومباني المعسكرات والأسوار', den: 'PPE, camp buildings and fencing' }
]

const sourcingTeam = [
  { ar: 'المهندسون', en: 'Engineers', dar: 'يحوّلون حاجتكم إلى مواصفة فنية واضحة، ويطابقون كل عرض معها، ويرشّحون المقاس والخيارات المناسبة.', den: 'They turn your need into a clear technical specification, check every offer against it, and advise on the right size and options.' },
  { ar: 'خبراء المشتريات', en: 'Procurement specialists', dar: 'يبحثون عن المصانع والمورّدين حول العالم ويتواصلون معهم، ويطلبون العروض ويفاوضون، ويقارنون العروض جنباً إلى جنب.', den: 'They find and contact manufacturers and suppliers worldwide, request quotations, negotiate, and compare the offers side by side.' },
  { ar: 'التعامل مع المصانع العالمية', en: 'Working with international suppliers', dar: 'آليات واضحة: التحقق من المورّد والعرض، وتثبيت المواصفات كتابياً، ومتابعة الطلب حتى الشحن.', den: 'Set procedures: checking the supplier and the offer, confirming specifications in writing, and following the order to shipping.' }
]

const sourcingSteps = [
  { ar: 'أرسلوا طلبكم', en: 'Send your request', dar: 'الوصف والصور والقدرة والكمية', den: 'Description, photos, capacity, quantity' },
  { ar: 'نحدد المواصفة', en: 'We define the specification', dar: 'مع مهندسينا', den: 'With our engineers' },
  { ar: 'نبحث ونقارن', en: 'We source and compare', dar: 'عروض من مصانع حول العالم', den: 'Offers from manufacturers worldwide' },
  { ar: 'تعتمدون العرض', en: 'You approve the quotation', dar: 'عرض واحد واضح من بيستوليكس', den: 'One clear offer from Bestolex' },
  { ar: 'نورّد ونسلّم', en: 'We supply and deliver', dar: 'الشحن والتخليص، والتركيب أو الإشراف عليه، والتدريب', den: 'Shipping, clearance, installation or its supervision, and training' }
]

// Crash ratings only for models backed by an official test certificate (tools/blog/certifications.json).
const crashRatings = [
  { model: 'RB3M1000CT', ar: 'مصد طريق عالي الأمان، 3 م', en: 'High-security road blocker, 3 m', ratings: ['PAS 68:2013 V/7500[N3]/80/90:-1.5/4.6', 'IWA 14-1:2013 V/7200[N3C]/80/90:-0.9'], cert: 'TC-12055-3532-19475-EN' },
  { model: 'RBS3MCT', ar: 'مصد طريق عالي الأمان بحفرة ضحلة، 3 م', en: 'High-security shallow road blocker, 3 m', ratings: ['PAS 68:2013 V/7500[N3]/80/90:-1.4/16.2'], cert: 'TC-12055-4574-19988-2-EN' }
]

const terms = [
  { ar: 'عروض الأسعار', en: 'Quotations', dar: 'لا أسعار منشورة. يُعدّ كل عرض من متطلباتك، وبعد المعاينة عند الحاجة.', den: 'No published prices. Each quotation is prepared from your requirements and, where needed, a site survey.' },
  { ar: 'الضمان', en: 'Warranty', dar: 'منتجات ساب تك: سنة ضد عيوب التصنيع من تاريخ فاتورة بيستوليكس. والمنتجات الأخرى حسب ضمان المصنّع.', den: "SAB TECH products: one year against manufacturing defects from the date of Bestolex's invoice. Other products: per the manufacturer's warranty." },
  { ar: 'مدد التوريد', en: 'Lead times', dar: 'تقديرية لكل منتج، وتُؤكَّد في العرض.', den: 'Estimated for each product and confirmed in the quotation.' },
  { ar: 'التغذية الكهربائية', en: 'Power supply', dar: 'موديلات ساب تك المورَّدة في قطر: 240/415 فولت، 50 هرتز حسب شبكة قطر.', den: 'SAB TECH models supplied in Qatar: 240/415 V, 50 Hz, to the Qatar grid.' },
  { ar: 'ما بعد البيع', en: 'After-sales', dar: 'صيانة وقائية وتصحيحية وقطع غيار حسب المنتج واتفاقية الخدمة.', den: 'Preventive and corrective maintenance, and spare parts, according to the product and the service agreement.' },
  { ar: 'التصدير', en: 'Export', dar: 'طلبات تعدين الذهب: الرد خلال 3 أيام عمل، وفحص العقوبات، وشروط لكل طلب.', den: 'Gold-mining requests: a reply within 3 working days, sanctions screening, and terms per request.' }
]

const stages = [
  { ar: 'دراسة المتطلبات والمعاينة الميدانية', en: 'Requirements study and site survey', dar: 'نعاين الموقع ونفهم ظروف التشغيل والمتطلبات الفنية قبل أي عرض.', den: 'We survey the site and understand operating conditions and technical requirements before any proposal.' },
  { ar: 'اختيار الحل والعرض الفني والتجاري', en: 'Solution selection, technical and commercial proposal', dar: 'نختار الحل المناسب للموقع ونقدّم عرضاً فنياً وتجارياً واضحاً.', den: 'We select the right solution for the site and submit a clear technical and commercial proposal.' },
  { ar: 'التوريد والخدمات اللوجستية', en: 'Supply and logistics', dar: 'ننسّق التوريد والشحن والتخليص الجمركي حتى وصول المعدات إلى الموقع.', den: 'We coordinate supply, shipping and customs clearance until the equipment reaches the site.' },
  { ar: 'التركيب أو الإشراف الفني', en: 'Installation or technical supervision', dar: 'يركّب فريقنا الفني المعدات أو يشرف على تركيبها وفق إجراءات السلامة.', den: 'Our technical team installs the equipment or supervises its installation following safety procedures.' },
  { ar: 'الاختبار والتشغيل والتسليم', en: 'Testing, commissioning and handover', dar: 'نختبر النظام ونشغّله ونسلّمه جاهزاً للعمل.', den: 'We test, commission and hand over a working system.' },
  { ar: 'تدريب المشغلين', en: 'Operator training', dar: 'ندرّب فريقك على التشغيل الصحيح والاستخدام الآمن وإجراءات الطوارئ.', den: 'We train your team on correct operation, safe use and emergency procedures.' },
  { ar: 'الصيانة الوقائية والتصحيحية', en: 'Preventive and corrective maintenance', dar: 'نجري صيانة دورية ونستجيب للأعطال حفاظاً على استمرارية التشغيل.', den: 'We carry out scheduled maintenance and respond to faults to keep operations running.' },
  { ar: 'قطع الغيار وخدمة ما بعد البيع', en: 'Spare parts and after-sales service', dar: 'نوفّر قطع الغيار ونتابع المعدات بعد التسليم.', den: 'We supply spare parts and support the equipment after handover.' }
]

const sendList = [
  { ar: 'موقع المنشأة ونوعها', en: 'Site location and facility type' },
  { ar: 'المنتج المطلوب أو المشكلة التي تريد حلها', en: 'The product you need, or the problem to solve' },
  { ar: 'المقاسات أو الأحمال أو الكميات', en: 'Sizes, loads or quantities' },
  { ar: 'مصدر الكهرباء المتاح', en: 'Available power supply' },
  { ar: 'صور الموقع أو المخططات', en: 'Site photos or drawings' },
  { ar: 'موعد التوريد المطلوب', en: 'Required delivery date' }
]

const sectors = [
  { ar: 'المقاولون والبنية التحتية', en: 'Contractors and infrastructure' },
  { ar: 'المصانع والمنشآت الصناعية', en: 'Factories and industrial facilities' },
  { ar: 'المستودعات والخدمات اللوجستية', en: 'Warehouses and logistics' },
  { ar: 'الموانئ والمرافق والنقل', en: 'Ports, utilities and transport' },
  { ar: 'الجهات الحكومية والمنشآت الحساسة', en: 'Government and critical facilities' },
  { ar: 'المراكز التجارية والفنادق', en: 'Malls, hotels and commercial sites' }
]

// Values and working principles merged into one list (expert review, 27 Nov 2026)
const values = [
  { ar: 'احتياج العميل أولاً', en: 'The customer\'s need first', dar: 'نبني كل قرار تجاري وهندسي على ما يحتاجه تشغيلك فعلاً.', den: 'We base every commercial and engineering decision on what your operation actually needs.' },
  { ar: 'الجودة', en: 'Quality', dar: 'نختار ونورّد حلولاً ومعدات تلبي المتطلبات الفنية ومعايير الجودة ذات الصلة.', den: 'We select and supply solutions and equipment that meet the relevant technical and quality requirements.' },
  { ar: 'النزاهة', en: 'Integrity', dar: 'نقدّم معلومات فنية وتجارية واضحة ودقيقة.', den: 'We give clear, accurate technical and commercial information.' },
  { ar: 'السلامة', en: 'Safety', dar: 'نراعي متطلبات السلامة في الحلول والمعدات والخدمات التي نقدّمها.', den: 'We build safety requirements into the solutions, equipment and services we provide.' },
  { ar: 'الالتزام', en: 'Commitment', dar: 'نحترم نطاق العمل والمتطلبات التعاقدية ومواعيد التوريد المتفق عليها.', den: 'We respect the agreed scope of work, contractual requirements and delivery dates.' },
  { ar: 'الشراكة طويلة الأمد', en: 'Long-term partnership', dar: 'نبني علاقات مستدامة مع العملاء والمصنِّعين والشركاء على أساس الثقة والقيمة المتبادلة.', den: 'We build lasting relationships with customers, manufacturers and partners based on trust and mutual value.' }
]

const whyUs = [
  { ar: 'حضور محلي في الدوحة', en: 'Local presence in Doha', dar: 'فهم مباشر لمتطلبات السوق القطري والمنشآت والمشاريع، وفريق هندسي وفني يصل إلى موقعك.', den: "A direct understanding of Qatar's market, facilities and projects, and an engineering and technical team that comes to your site." },
  { ar: 'وكالة حصرية وتوزيع معتمد', en: 'Exclusive agency and authorised distribution', dar: 'الوكيل الحصري لساب تك في قطر، ووكيل وموزّع معتمد للعديد من المصانع العالمية بخطابات تفويض مكتوبة.', den: 'The exclusive SAB TECH agent in Qatar, and an agent and authorised distributor for many international manufacturers under written authorisation letters.' },
  { ar: 'جهة واحدة لاحتياجات متعددة', en: 'One company for many needs', dar: 'الخطوط الأربعة وحلول الطاقة والمعدات الثقيلة والتوريد حسب الطلب، في عرض واحد ومتابعة واحدة.', den: 'The four lines, energy solutions, heavy equipment and sourcing on request, in one proposal with one point of follow-up.' },
  { ar: 'ترشيح على قدر حاجتك', en: 'Recommendations sized to your need', dar: 'نرشّح ما يناسب تشغيلك وميزانيتك، ونقول لك صراحة متى يكفيك حل أصغر.', den: 'We recommend what suits your operation and budget, and tell you plainly when a smaller solution will do.' },
  { ar: 'مواصفات قابلة للتحقق', en: 'Specifications you can check', dar: 'جداول مواصفات لكل موديل، وتغذية كهربائية حسب شبكة قطر، وتصنيفات اختبار التصادم للموديلات الحاصلة على شهادة فقط.', den: 'Specification tables for every model, power supply stated for the Qatar grid, and crash-test ratings only for models that hold a test certificate.' },
  { ar: 'دعم بعد التسليم', en: 'Support after handover', dar: 'يتولّى فريقنا الفني التدريب والصيانة وتوفير قطع الغيار وفق طبيعة المنتج ونطاق المشروع.', den: 'Our technical team handles training, maintenance and spare parts according to the product and project scope.' }
]

const faq = [
  { q: { ar: 'ما هي بيستوليكس؟', en: 'What is Bestolex?' }, a: { ar: 'بيستوليكس لتجارة الآلات والمعدات الثقيلة (ذ.م.م) شركة قطرية في الدوحة، وهي الوكيل الحصري لساب تك في قطر، ووكيل وموزّع معتمد لدى العديد من المصانع العالمية. تعمل في حلول المنشآت والطاقة وتعدين الذهب، والتوريد حسب الطلب.', en: 'Bestolex Trading of Heavy Equipment and Machinery W.L.L. is a Qatari company in Doha. It is the exclusive SAB TECH agent in Qatar and an agent and authorised distributor for many international manufacturers, working in facility, energy and gold-mining solutions and sourcing on request.' } },
  { q: { ar: 'ما علاقة بيستوليكس بساب تك؟', en: 'How is Bestolex related to SAB TECH?' }, a: { ar: 'ساب تك (شركة أساس السعودية لأعمال التقنية المحدودة) هي الشريك الاستراتيجي المصنِّع، وبيستوليكس وكيلها الحصري في قطر لخطوطها الأربعة. والخبرة التي تتجاوز 25 عاماً وشهادة ISO 9001:2015 وعلامة CE تخص ساب تك ومنتجاتها.', en: 'SAB TECH (Saudi Basis for Technical Works Ltd.) is the strategic manufacturing partner, and Bestolex is its exclusive agent in Qatar for its four lines. The 25+ years of experience, ISO 9001:2015 certification and CE marking belong to SAB TECH and its products.' } },
  { q: { ar: 'هل تتولى بيستوليكس التركيب؟', en: 'Does Bestolex install equipment?' }, a: { ar: 'نتولى التركيب أو الإشراف الفني على التركيب حسب المنتج ونطاق العمل، ثم الاختبار والتشغيل وتدريب المشغلين والصيانة.', en: 'We handle installation or technical supervision of installation according to the product and scope, followed by testing, commissioning, operator training and maintenance.' } },
  { q: { ar: 'هل تورّد بيستوليكس معدات غير موجودة في موقعها؟', en: 'Does Bestolex supply equipment that is not on its website?' }, a: { ar: 'نعم. خدمة التوريد حسب الطلب تغطي أي آلة أو معدّة لأي نشاط، من مصانع حول العالم، مع الشحن والتخليص الجمركي والتدريب.', en: 'Yes. The sourcing on request service covers any machine or equipment for any activity, from manufacturers worldwide, with shipping, customs clearance and training.' } },
  { q: { ar: 'هل تعمل بيستوليكس خارج قطر؟', en: 'Does Bestolex work outside Qatar?' }, a: { ar: 'السوق الأساسي قطر. وتورّد بيستوليكس معدات تعدين الذهب والطاقة إلى مشاريع الشرق الأوسط وأفريقيا.', en: 'Qatar is the main market. Bestolex also supplies gold-mining and energy equipment to projects in the Middle East and Africa.' } },
  { q: { ar: 'ما الذي تغطيه بيستوليكس في تعدين الذهب؟', en: 'What does Bestolex cover in gold mining?' }, a: { ar: 'السلسلة كاملة من مورّد واحد في 9 كتالوجات: التنقيب والحفر، ومستهلكات الحفر، والتكسير والطحن والغربلة، والغسيل وتركيز الذهب، ومعالجة الخام، والمضخات، والصهر والتنقية، والمختبر، ودعم الأسطول. والمجموع 158 عائلة و2,899 موديلاً ونوعاً.', en: 'The whole chain from one supplier in 9 catalogues: exploration and drilling, drilling consumables, crushing, grinding and screening, washing and gold concentration, ore processing, pumps, smelting and refining, laboratory, and fleet support, with 158 families and 2,899 models and types in total.' } },
  { q: { ar: 'كم يستغرق الرد على طلب عرض السعر؟', en: 'How fast do you reply to a quotation request?' }, a: { ar: 'طلبات تعدين الذهب: خلال 3 أيام عمل. وطلبات المنشآت في قطر: نعود إليك بعرض فني وتجاري بعد دراسة المتطلبات، وبعد المعاينة عند الحاجة.', en: 'Gold-mining requests: within 3 working days. Facility requests in Qatar: we return a technical and commercial proposal after studying your requirements and, where needed, a site survey.' } },
  { q: { ar: 'هل تنشر بيستوليكس أسعاراً؟', en: 'Does Bestolex publish prices?' }, a: { ar: 'لا. يُعدّ كل عرض من متطلبات العميل.', en: 'No. Each quotation is prepared from the customer\'s requirements.' } },
  { q: { ar: 'ما ضمان المنتجات؟', en: 'What warranty applies?' }, a: { ar: 'منتجات ساب تك: سنة ضد عيوب التصنيع من تاريخ فاتورة بيستوليكس. والمنتجات الأخرى حسب ضمان المصنّع.', en: "SAB TECH products: one year against manufacturing defects from the date of Bestolex's invoice. Other products: per the manufacturer's warranty." } },
  { q: { ar: 'هل منتجات الحماية المحيطية حاصلة على شهادات تصادم؟', en: 'Do your perimeter protection products hold crash ratings?' }, a: { ar: 'موديلان فقط: مصد الطريق RB3M1000CT (وفق PAS 68 وIWA 14-1) وRBS3MCT (وفق PAS 68)، باختبار لدى CTS في ألمانيا. ولا يحمل أي موديل آخر تصنيف تصادم.', en: 'Two models only: the RB3M1000CT road blocker (PAS 68 and IWA 14-1) and the RBS3MCT (PAS 68), tested by CTS in Germany. No other model carries a crash rating.' } }
]

const pageTitle = computed(() => t('من نحن | بيستوليكس، وكيل ساب تك الحصري في قطر', 'About Bestolex | Exclusive SAB TECH Agent in Qatar'))
const pageDesc = computed(() => t(
  'بيستوليكس شركة قطرية، الوكيل الحصري لساب تك في قطر، ووكيل وموزّع معتمد لمصانع عالمية: حلول المنشآت والطاقة وتعدين الذهب، والتوريد حسب الطلب.',
  'Qatari company, exclusive SAB TECH agent in Qatar and authorised distributor for global manufacturers: facility, energy and gold-mining solutions.'
))

useSeoMeta({
  title: pageTitle,
  description: pageDesc,
  ogTitle: pageTitle,
  ogDescription: pageDesc,
  ogImage: BUSINESS.image
})

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      key: 'ld-about',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'AboutPage',
            '@id': `${SITE_URL}${localePath('/about')}#webpage`,
            name: pageTitle.value,
            description: pageDesc.value,
            url: `${SITE_URL}${localePath('/about')}`,
            inLanguage: isAr.value ? 'ar' : 'en',
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': ORG_ID },
            mainEntity: { '@id': ORG_ID },
            breadcrumb: { '@id': `${SITE_URL}${localePath('/about')}#breadcrumb` },
            mentions: { '@id': `${SITE_URL}/#sabtech` },
            hasPart: { '@id': `${SITE_URL}/#company-profile` }
          },
          {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#sabtech`,
            name: 'SAB TECH',
            alternateName: ['SABTECH', 'ساب تك', 'Saudi Basis for Technical Works Ltd.', 'شركة أساس السعودية لأعمال التقنية المحدودة'],
            description: t('الشريك الاستراتيجي المصنِّع، وبيستوليكس وكيلها الحصري في قطر.', 'Strategic manufacturing partner; Bestolex is its exclusive agent in Qatar.')
          },
          {
            '@type': 'DigitalDocument',
            '@id': `${SITE_URL}/#company-profile`,
            name: 'Bestolex Company Profile BXP-00 (Edition 3, December 2026)',
            alternateName: 'الملف التعريفي لبيستوليكس BXP-00، الإصدار الثالث',
            url: `${SITE_URL}${PROFILE_PDF}`,
            encodingFormat: 'application/pdf',
            inLanguage: ['ar', 'en'],
            about: { '@id': ORG_ID },
            publisher: { '@id': ORG_ID }
          },
          {
            '@type': 'FAQPage',
            '@id': `${SITE_URL}${localePath('/about')}#faq`,
            mainEntity: faq.map(f => ({ '@type': 'Question', name: t(f.q.ar, f.q.en), acceptedAnswer: { '@type': 'Answer', text: t(f.a.ar, f.a.en) } }))
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${SITE_URL}${localePath('/about')}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: t('الرئيسية', 'Home'), item: `${SITE_URL}${localePath('/')}` },
              { '@type': 'ListItem', position: 2, name: t('من نحن', 'About us'), item: `${SITE_URL}${localePath('/about')}` }
            ]
          }
        ]
      })
    }
  ]
}))
</script>
