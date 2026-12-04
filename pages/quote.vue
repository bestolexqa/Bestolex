<template>
  <div class="bg-[#F4F5F5] dark:bg-gray-800 min-h-[70vh] text-[#191919] dark:text-white">
    <!-- Approved board "4 · سلة طلب العرض"; batch 1 of the mining-campaign request list (3 Dec 2026) -->
    <div class="max-w-[720px] mx-auto px-4 py-8 md:py-12 flex flex-col gap-6">
      <div class="flex items-center gap-2">
        <button type="button" class="w-11 h-11 flex items-center justify-center rounded-lg hover:bg-white dark:hover:bg-gray-700" :aria-label="isAr ? 'رجوع' : 'Back'" @click="goBack">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" :class="isAr ? '' : 'rotate-180'"><path d="M9 6l6 6-6 6" /></svg>
        </button>
        <h1 class="m-0 font-display font-bold text-[26px] md:text-[32px]">{{ isAr ? 'طلب عرض سعر' : 'Quote request' }}</h1>
      </div>

      <div v-if="sent" class="bg-white dark:bg-gray-900 border border-[#E1E3E3] dark:border-gray-700 rounded-xl p-6 flex flex-col gap-3" role="status">
        <h2 class="m-0 font-display font-bold text-[22px]">{{ isAr ? 'وصل طلبك' : 'Your request is in' }}</h2>
        <p class="m-0 text-base leading-[1.8] text-[#333434] dark:text-gray-300">
          {{ isAr ? 'رقم الطلب:' : 'Request number:' }} <bdi class="font-display font-bold" data-ref>{{ sent.ref }}</bdi>
        </p>
        <p class="m-0 text-base leading-[1.8] text-[#333434] dark:text-gray-300">{{ isAr ? 'نرد عليك خلال ساعات العمل بتوقيت الدوحة (GMT+3)، ونرسل عرض السعر خلال 3 أيام عمل.' : 'We reply during Doha business hours (GMT+3), and we send the quotation within 3 working days.' }}</p>
        <p v-if="sent.channel === 'whatsapp'" class="m-0 text-[15px] leading-[1.7] text-[#444545] dark:text-gray-300">
          {{ isAr ? 'حفظنا الطلب وفتحنا واتساب برسالة الطلب نفسها. إن لم يُفتح واتساب:' : 'We saved the request and opened WhatsApp with the same message. If WhatsApp did not open:' }}
          <a :href="sent.wa" target="_blank" rel="noopener" data-wa="quote" class="gm-link">{{ isAr ? 'افتح واتساب' : 'Open WhatsApp' }}</a>
        </p>
        <NuxtLink :to="localePath('/gold-mining')" class="gm-link self-start">{{ isAr ? 'العودة إلى تعدين الذهب' : 'Back to gold mining' }}</NuxtLink>
      </div>

      <template v-else>
        <section class="flex flex-col gap-3">
          <template v-if="cart.count.value">
            <div class="flex items-baseline justify-between">
              <h2 class="m-0 font-display font-semibold text-[19px]">{{ isAr ? `الموديلات (${cart.count.value})` : `Models (${cart.count.value})` }}</h2>
              <span v-if="sections > 1" class="text-sm text-[#5E5F5F] dark:text-gray-400">{{ isAr ? (sections === 2 ? 'من قسمين مختلفين' : `من ${sections} أقسام`) : `from ${sections} sections` }}</span>
            </div>
            <ul class="list-none m-0 p-0 flex flex-col gap-2.5">
              <li v-for="it in cart.items.value" :key="it.key" class="bg-white dark:bg-gray-900 border border-[#E1E3E3] dark:border-gray-700 rounded-xl p-4 flex flex-col gap-3">
                <div class="flex justify-between items-start gap-3">
                  <div class="flex flex-col gap-0.5 min-w-0">
                    <span class="font-display font-bold text-[19px] leading-snug"><bdi>{{ it.label ? t(it.label) : it.model }}</bdi></span>
                    <NuxtLink :to="localePath(`/products/${it.familyId}`)" class="text-sm text-[#444545] dark:text-gray-300 hover:underline">{{ t(it.family) }}{{ isAr ? '، ' : ', ' }}{{ t(it.section) }}</NuxtLink>
                    <span class="text-[13px] text-[#5E5F5F] dark:text-gray-400"><bdi>{{ it.code }}</bdi></span>
                  </div>
                  <button type="button" class="w-11 h-11 flex-none flex items-center justify-center rounded-lg border border-[#E1E3E3] dark:border-gray-600" :aria-label="(isAr ? 'إزالة ' : 'Remove ') + it.model + (isAr ? ' من الطلب' : ' from the request')" @click="cart.remove(it.key)">
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                  </button>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-[15px] text-[#444545] dark:text-gray-300">{{ isAr ? 'الكمية' : 'Quantity' }}</span>
                  <div class="flex items-center border border-[#A9AAAA] rounded-[10px]">
                    <button type="button" class="w-11 h-11 text-xl" :aria-label="isAr ? 'زيادة الكمية' : 'Increase'" @click="cart.setQty(it.key, it.qty + 1)">+</button>
                    <span class="min-w-[32px] text-center font-display font-bold text-[17px]">{{ it.qty }}</span>
                    <button type="button" class="w-11 h-11 text-xl" :aria-label="isAr ? 'إنقاص الكمية' : 'Decrease'" @click="cart.setQty(it.key, it.qty - 1)">−</button>
                  </div>
                </div>
              </li>
            </ul>
            <NuxtLink :to="localePath('/gold-mining')" class="gm-btn-line self-start bg-white dark:bg-transparent">{{ isAr ? 'أضف موديلات أخرى' : 'Add more models' }}</NuxtLink>
          </template>
          <template v-else>
            <h2 class="m-0 font-display font-semibold text-[22px]">{{ isAr ? 'ماذا تحتاج؟' : 'What do you need?' }}</h2>
            <p class="m-0 text-[15px] leading-[1.7] text-[#444545] dark:text-gray-300">
              {{ isAr ? 'لا تعرف الموديل؟ اكتب المعدات والطاقة المطلوبة، ونقترح عليك الموديلات المناسبة في عرض السعر. أو' : 'Not sure which model? Tell us the equipment and the capacity you need, and we suggest the right models in the quotation. Or' }}
              <NuxtLink :to="localePath('/gold-mining')" class="gm-link">{{ isAr ? 'اختر موديلات من الجداول' : 'pick models from the tables' }}</NuxtLink>.
            </p>
          </template>
        </section>

        <form class="bg-white dark:bg-gray-900 border border-[#E1E3E3] dark:border-gray-700 rounded-xl p-5 flex flex-col gap-4" novalidate @submit.prevent="sendMail" @focusin="formStart">
          <div class="hidden" aria-hidden="true"><label>Website <input v-model="hp" type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
          <h2 class="m-0 font-display font-semibold text-[19px]">{{ isAr ? 'بياناتك' : 'Your details' }}</h2>

          <div class="flex flex-col gap-1.5">
            <label for="q-name" class="text-[15px] font-bold">{{ isAr ? 'الاسم' : 'Name' }} <span class="font-normal text-[#5E5F5F] dark:text-gray-400">{{ req }}</span></label>
            <input id="q-name" v-model.trim="form.name" type="text" autocomplete="name" class="gm-input" :aria-invalid="!!errors.name" :aria-describedby="errors.name ? 'q-name-err' : undefined">
            <p v-if="errors.name" id="q-name-err" class="gm-err">{{ errors.name }}</p>
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="q-country" class="text-[15px] font-bold">{{ isAr ? 'الدولة' : 'Country' }} <span class="font-normal text-[#5E5F5F] dark:text-gray-400">{{ req }}</span></label>
            <select id="q-country" v-model="form.country" class="gm-input" :aria-invalid="!!errors.country" :aria-describedby="errors.country ? 'q-country-err' : undefined">
              <option value="" disabled>{{ isAr ? 'اختر الدولة' : 'Choose the country' }}</option>
              <optgroup v-for="g in groups" :key="g.id" :label="g.label">
                <option v-for="c in g.countries" :key="c.id" :value="c.id">{{ countryOption(c, locale) }}</option>
              </optgroup>
              <option :value="OTHER_COUNTRY">{{ isAr ? 'بلد آخر' : 'Other country' }}</option>
            </select>
            <p v-if="errors.country" id="q-country-err" class="gm-err">{{ errors.country }}</p>
          </div>
          <div v-if="form.country === OTHER_COUNTRY" class="flex flex-col gap-1.5">
            <label for="q-other" class="text-[15px] font-bold">{{ isAr ? 'اسم البلد' : 'Country name' }} <span class="font-normal text-[#5E5F5F] dark:text-gray-400">{{ req }}</span></label>
            <input id="q-other" v-model.trim="form.otherCountry" type="text" autocomplete="country-name" class="gm-input" :aria-invalid="!!errors.otherCountry" :aria-describedby="errors.otherCountry ? 'q-other-err' : undefined">
            <p v-if="errors.otherCountry" id="q-other-err" class="gm-err">{{ errors.otherCountry }}</p>
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="q-phone" class="text-[15px] font-bold">{{ isAr ? 'واتساب مع رمز الدولة' : 'WhatsApp with country code' }} <span class="font-normal text-[#5E5F5F] dark:text-gray-400">{{ req }}</span></label>
            <input id="q-phone" v-model="form.phone" type="tel" dir="ltr" autocomplete="tel" inputmode="tel" class="gm-input" :placeholder="isAr ? '+249 …' : '+233 …'" :aria-invalid="!!errors.phone" :aria-describedby="errors.phone ? 'q-phone-err' : 'q-phone-hint'">
            <p v-if="errors.phone" id="q-phone-err" class="gm-err">{{ errors.phone }}</p>
            <p v-else id="q-phone-hint" class="m-0 text-[13px] text-[#5E5F5F] dark:text-gray-400">{{ isAr ? 'يُضاف رمز الدولة عند اختيارها.' : 'The country code is added when you choose the country.' }}</p>
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="q-equipment" class="text-[15px] font-bold">{{ isAr ? 'المعدات المطلوبة' : 'Equipment you need' }} <span class="font-normal text-[#5E5F5F] dark:text-gray-400">{{ projectMode ? req : opt }}</span></label>
            <textarea id="q-equipment" v-model="form.equipment" rows="2" class="gm-input min-h-[72px] py-3" :placeholder="isAr ? 'مثل: كسارة، طاحونة رطبة، طاولة هزازة' : 'e.g. crusher, wet pan mill, shaking table'" :aria-invalid="!!errors.equipment" :aria-describedby="errors.equipment ? 'q-equipment-err' : undefined"></textarea>
            <p v-if="errors.equipment" id="q-equipment-err" class="gm-err">{{ errors.equipment }}</p>
          </div>
          <div class="flex flex-col gap-1.5">
            <label for="q-capacity" class="text-[15px] font-bold">{{ isAr ? 'الطاقة المطلوبة' : 'Capacity you need' }} <span class="font-normal text-[#5E5F5F] dark:text-gray-400">{{ projectMode ? req : opt }}</span></label>
            <input id="q-capacity" v-model.trim="form.capacity" type="text" class="gm-input" :placeholder="isAr ? 'مثل 5 طن/ساعة أو 100 طن/يوم' : 'e.g. 5 t/h or 100 t/day'" :aria-invalid="!!errors.capacity" :aria-describedby="errors.capacity ? 'q-capacity-err' : undefined">
            <p v-if="errors.capacity" id="q-capacity-err" class="gm-err">{{ errors.capacity }}</p>
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="q-email" class="text-[15px] font-bold">{{ isAr ? 'البريد الإلكتروني' : 'E-mail' }} <span class="font-normal text-[#5E5F5F] dark:text-gray-400">{{ opt }}</span></label>
            <input id="q-email" v-model.trim="form.email" type="email" dir="ltr" autocomplete="email" class="gm-input" :aria-invalid="!!errors.email" :aria-describedby="errors.email ? 'q-email-err' : undefined">
            <p v-if="errors.email" id="q-email-err" class="gm-err">{{ errors.email }}</p>
          </div>

          <details class="border border-[#E1E3E3] dark:border-gray-700 rounded-[10px] px-4">
            <summary class="cursor-pointer py-3 text-[15px] font-bold">{{ isAr ? 'تفاصيل إضافية (اختياري)' : 'More details (optional)' }}</summary>
            <div class="flex flex-col gap-4 pb-4">
              <div class="flex flex-col gap-1.5">
                <label for="q-company" class="text-[15px] font-bold">{{ isAr ? 'الشركة' : 'Company' }}</label>
                <input id="q-company" v-model.trim="form.company" type="text" autocomplete="organization" class="gm-input">
              </div>
              <div v-for="s in selects" :key="s.key" class="flex flex-col gap-1.5">
                <label :for="`q-${s.key}`" class="text-[15px] font-bold">{{ isAr ? s.ar : s.en }}</label>
                <select :id="`q-${s.key}`" v-model="form[s.key]" class="gm-input">
                  <option value="">{{ isAr ? '—' : '—' }}</option>
                  <option v-for="o in s.options" :key="o.id" :value="o.id">{{ isAr ? o.ar : o.en }}</option>
                </select>
              </div>
              <div class="flex flex-col gap-1.5">
                <label for="q-location" class="text-[15px] font-bold">{{ isAr ? 'موقع المشروع' : 'Project location' }}</label>
                <input id="q-location" v-model.trim="form.location" type="text" class="gm-input" :placeholder="isAr ? 'الولاية أو المنطقة' : 'State or region'">
              </div>
              <div class="flex flex-col gap-1.5">
                <label for="q-license" class="text-[15px] font-bold">{{ isAr ? 'رقم ترخيص التعدين' : 'Mining licence number' }}</label>
                <input id="q-license" v-model.trim="form.licenseNumber" type="text" class="gm-input">
              </div>
            </div>
          </details>

          <div class="flex flex-col gap-1.5">
            <label for="q-notes" class="text-[15px] font-bold">{{ isAr ? 'ملاحظات' : 'Notes' }} <span class="font-normal text-[#5E5F5F] dark:text-gray-400">{{ opt }}</span></label>
            <textarea id="q-notes" v-model="form.notes" rows="3" class="gm-input min-h-[96px] py-3"></textarea>
          </div>

          <button type="button" class="min-h-[52px] rounded-[10px] bg-[#E99E05] text-[#191919] text-[17px] font-extrabold disabled:opacity-60" :disabled="busy" @click="sendWhatsapp">{{ isAr ? 'إرسال الطلب عبر واتساب' : 'Send by WhatsApp' }}</button>
          <button type="submit" class="min-h-[52px] rounded-[10px] border border-[#191919] dark:border-gray-300 text-[17px] font-bold disabled:opacity-60" :disabled="busy">{{ busy ? (isAr ? 'جارٍ الإرسال…' : 'Sending…') : (isAr ? 'أرسل الطلب' : 'Send the request') }}</button>
          <p v-if="error" class="m-0 text-[15px] text-[#B42318]" role="alert">{{ error }}</p>
          <MiningPaymentNotice />
          <p class="m-0 text-sm leading-[1.7] text-[#444545] dark:text-gray-300">{{ isAr ? 'نراجع الطلب ونرسل لك عرض السعر والتفاصيل الفنية. وتلتزم بيستوليكس بالأنظمة المعمول بها في التجارة الدولية وضوابط التصدير والاستيراد، فبعض المنتجات والمواد تخضع لمراجعة الامتثال والتراخيص اللازمة حسب نوع المنتج وبلد الوجهة والمستخدم النهائي والغرض، قبل تأكيد الطلب.' : 'We review the request and send you the quotation and technical details. Bestolex complies with applicable international trade, export and import regulations: some products and materials are subject to compliance checks and licensing based on the product, destination, end user and intended use before an order is confirmed.' }}</p>
          <!-- Mercury policy, approved by the owner on 4 Dec 2026 -->
          <p class="m-0 text-sm leading-[1.7] text-[#444545] dark:text-gray-300">{{ isAr ? 'لا نورّد أي طلب يذكر الزئبق أو الملغمة، ونوصي بالاستخلاص بالجاذبية (الطرد المركزي والطاولة الهزازة).' : 'We do not supply any request that mentions mercury or amalgamation; we recommend gravity recovery (centrifugal concentrators and shaking tables).' }}</p>
        </form>
      </template>
    </div>
  </div>
</template>

<script setup>
import { whatsappLink, requestNumber } from '~/utils/leads'
import { trackLead, trackEvent } from '~/utils/track'
import { getAttribution } from '~/utils/attribution'
import { OTHER_COUNTRY, countryGroups, countryOption, countryLabel, nextPhone } from '~/utils/countries'

const { locale } = useI18n()
const localePath = useLocalePath()
const router = useRouter()
const cart = useQuoteCart()
const isAr = computed(() => locale.value === 'ar')
const groups = computed(() => countryGroups(locale.value))
const t = (v) => (v && typeof v === 'object' ? (v[locale.value] || v.ar || '') : (v || ''))
const req = computed(() => (isAr.value ? '(مطلوب)' : '(required)'))
const opt = computed(() => (isAr.value ? '(اختياري)' : '(optional)'))
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const selects = [
  { key: 'oreType', ar: 'نوع الخام', en: 'Ore type', options: [
    { id: 'hard-rock', ar: 'عروق صخرية', en: 'Hard-rock (vein) ore' },
    { id: 'alluvial', ar: 'رواسب غرينية', en: 'Alluvial (placer) deposits' },
    { id: 'unknown', ar: 'غير معروف', en: 'Not known yet' }
  ] },
  { key: 'powerSource', ar: 'مصدر الطاقة في الموقع', en: 'Power on site', options: [
    { id: 'diesel', ar: 'ديزل', en: 'Diesel' },
    { id: 'grid', ar: 'شبكة كهرباء', en: 'Grid power' },
    { id: 'generator', ar: 'مولد', en: 'Generator set' }
  ] },
  { key: 'projectStage', ar: 'المشروع', en: 'Project', options: [
    { id: 'new', ar: 'مشروع جديد', en: 'New project' },
    { id: 'expansion', ar: 'توسعة', en: 'Expansion' }
  ] },
  { key: 'timeline', ar: 'موعد الشراء المتوقع', en: 'Expected purchase date', options: [
    { id: '1m', ar: 'خلال شهر', en: 'Within a month' },
    { id: '1-3m', ar: 'خلال 1–3 أشهر', en: 'In 1–3 months' },
    { id: '3-6m', ar: 'خلال 3–6 أشهر', en: 'In 3–6 months' },
    { id: 'later', ar: 'بعد 6 أشهر', en: 'After 6 months' },
    { id: 'undecided', ar: 'غير محدد', en: 'Not decided' }
  ] }
]
// "عروق صخرية / Hard-rock (vein) ore" for the mail and the WhatsApp message.
const optionLabel = (key) => {
  const o = selects.find(s => s.key === key)?.options.find(x => x.id === form[key])
  return o ? `${o.ar} / ${o.en}` : ''
}

const form = reactive({
  name: '', phone: '', email: '', country: '', otherCountry: '', equipment: '', capacity: '',
  company: '', oreType: '', powerSource: '', projectStage: '', timeline: '', location: '', licenseNumber: '', notes: ''
})
watch(() => form.country, (to, from) => { form.phone = nextPhone(form.phone, from || '', to || '') })

const projectMode = computed(() => cart.count.value === 0)
const formName = computed(() => (projectMode.value ? 'project_request' : 'quote_cart'))
const sections = computed(() => new Set(cart.items.value.map(i => i.section?.en)).size)
const busy = ref(false)
const hp = ref('') // honeypot: real visitors never see or fill it
const error = ref('')
const errors = reactive({})
const sent = ref(null)

let started = false
const formStart = () => {
  if (started) return
  started = true
  trackEvent('quote_form_start', { form_name: formName.value })
}

const countryText = computed(() => countryLabel(form.country, form.otherCountry))
const lines = () => cart.items.value.map((it, i) => `${i + 1}. ${it.model} — ${it.code} — ${it.family.ar} (${it.section.ar}) × ${it.qty}`)
const L = (ar, en) => (isAr.value ? ar : en)
const message = (ref) => [
  `${L('طلب عرض سعر من الموقع', 'Quote request from the website')} — ${ref}`,
  ...lines(),
  form.equipment.trim() && `${L('المعدات المطلوبة', 'Equipment')}: ${form.equipment.trim()}`,
  form.capacity && `${L('الطاقة المطلوبة', 'Capacity')}: ${form.capacity}`,
  optionLabel('oreType') && `${L('نوع الخام', 'Ore type')}: ${optionLabel('oreType')}`,
  optionLabel('powerSource') && `${L('مصدر الطاقة', 'Power')}: ${optionLabel('powerSource')}`,
  optionLabel('projectStage') && `${L('المشروع', 'Project')}: ${optionLabel('projectStage')}`,
  optionLabel('timeline') && `${L('موعد الشراء', 'Purchase date')}: ${optionLabel('timeline')}`,
  form.location && `${L('موقع المشروع', 'Project location')}: ${form.location}`,
  form.notes.trim() && `${L('ملاحظات', 'Notes')}: ${form.notes.trim()}`,
  `${L('الاسم', 'Name')}: ${form.name}`,
  form.company && `${L('الشركة', 'Company')}: ${form.company}`,
  `${L('واتساب', 'WhatsApp')}: ${form.phone.trim()}`,
  form.email && `${L('البريد', 'E-mail')}: ${form.email}`,
  `${L('الدولة', 'Country')}: ${countryText.value}`
].filter(Boolean).join('\n')

function validate () {
  for (const k of Object.keys(errors)) delete errors[k]
  error.value = ''
  if (!form.name) errors.name = L('اكتب اسمك.', 'Enter your name.')
  if (!form.country) errors.country = L('اختر الدولة.', 'Choose the country.')
  if (form.country === OTHER_COUNTRY && !form.otherCountry) errors.otherCountry = L('اكتب اسم البلد.', 'Enter the country name.')
  if (form.phone.replace(/\D/g, '').length < 8) errors.phone = L('اكتب رقم واتساب كاملاً مع رمز الدولة.', 'Enter the full WhatsApp number with the country code.')
  if (projectMode.value && !form.equipment.trim()) errors.equipment = L('اكتب المعدات التي تحتاجها.', 'Tell us the equipment you need.')
  if (projectMode.value && !form.capacity) errors.capacity = L('اكتب الطاقة المطلوبة، ولو تقريبية.', 'Enter the capacity you need, even a rough figure.')
  if (form.email && !EMAIL_RE.test(form.email)) errors.email = L('البريد الإلكتروني غير صحيح.', 'The e-mail address is not valid.')
  const first = ['name', 'country', 'otherCountry', 'phone', 'equipment', 'capacity', 'email'].find(k => errors[k])
  if (first) {
    error.value = L('أكمل الحقول المطلوبة المعلّمة أعلاه.', 'Complete the required fields marked above.')
    nextTick(() => document.getElementById(`q-${first === 'otherCountry' ? 'other' : first}`)?.focus())
    return false
  }
  return true
}

const payload = (channel, ref) => {
  const names = cart.items.value.map(i => i.model)
  return {
    requestId: ref,
    channel,
    formName: formName.value,
    name: form.name,
    phone: form.phone.trim(),
    email: form.email,
    company: form.company,
    requestType: 'quote',
    country: countryText.value,
    location: form.location,
    equipment: form.equipment.trim(),
    capacity: form.capacity,
    oreType: optionLabel('oreType'),
    powerSource: optionLabel('powerSource'),
    projectStage: optionLabel('projectStage'),
    timeline: optionLabel('timeline'),
    licenseNumber: form.licenseNumber,
    productId: cart.items.value[0]?.familyId || '',
    productName: names.length ? `${names.slice(0, 6).join('، ')}${names.length > 6 ? ` (+${names.length - 6})` : ''}` : `طلب مشروع: ${form.equipment.trim().slice(0, 120)}`,
    categoryTitle: [...new Set(cart.items.value.map(i => i.section.ar))].join('، ') || 'تعدين الذهب',
    productUrl: window.location.origin + localePath('/quote'),
    message: message(ref),
    website: hp.value,
    isQuoteRequest: true,
    attribution: getAttribution()
  }
}

// WhatsApp: the request is saved first (keepalive, no waiting, so the browser still treats the
// click as the visitor's own and opens WhatsApp), then WhatsApp opens with the same number.
const sendWhatsapp = () => {
  if (busy.value || !validate()) return
  const ref = requestNumber()
  const body = payload('whatsapp', ref)
  try {
    fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true }).catch(() => {})
  } catch (e) { /* the WhatsApp message still reaches sales */ }
  const wa = whatsappLink(body.message)
  trackEvent('quote_whatsapp_submit', { form_name: formName.value, country: form.country, items_count: cart.count.value })
  window.open(wa, '_blank', 'noopener')
  cart.clear()
  sent.value = { ref, channel: 'whatsapp', wa }
}

const sendMail = async () => {
  if (busy.value || !validate()) return
  busy.value = true
  try {
    const productId = cart.items.value[0]?.familyId
    const res = await $fetch('/api/contact', { method: 'POST', body: payload('email', requestNumber()) })
    trackLead({ formName: formName.value, requestType: 'quote', productId, method: 'email', section: 'gold_mining', country: form.country })
    cart.clear()
    sent.value = { ref: res?.requestId || '', channel: 'email' }
  } catch (e) {
    error.value = L('تعذّر الإرسال. حاول مرة أخرى أو أرسل الطلب عبر واتساب +974 51505014.', 'Sending failed. Try again or send the request by WhatsApp +974 51505014.')
  } finally {
    busy.value = false
  }
}

const goBack = () => (window.history.length > 1 ? router.back() : navigateTo(localePath('/gold-mining')))

useMiningOgLocale()
useSeoMeta({
  title: () => (isAr.value ? 'طلب عرض سعر | بيستوليكس' : 'Quote request | Bestolex'),
  description: () => (isAr.value ? 'أرسل طلب عرض سعر لمعدات تعدين الذهب: الموديلات التي اخترتها، أو المعدات والطاقة التي تحتاجها، عبر واتساب أو مباشرة من الموقع.' : 'Send a quote request for gold mining equipment: the models you picked, or the equipment and capacity you need, by WhatsApp or straight from the site.'),
  robots: 'noindex, follow'
})
</script>

<style scoped>
.gm-input { min-height: 48px; box-sizing: border-box; border: 1px solid #A9AAAA; border-radius: 10px; padding: 0 14px; font-size: 16px; font-family: inherit; background: #fff; color: #191919; width: 100%; }
.gm-err { margin: 0; font-size: 14px; color: #B42318; }
:global(.dark) .gm-input { background: #111827; color: #fff; border-color: #4b5563; }
:global(.dark) .gm-err { color: #F97066; }
.gm-input[aria-invalid="true"] { border-color: #B42318; }
</style>
