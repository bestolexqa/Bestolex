<template>
  <div class="bg-[#F4F5F5] dark:bg-gray-800 min-h-[70vh] text-[#191919] dark:text-white">
    <!-- Quote request for customers in Qatar (4 Dec 2026). Gold-mining export requests have their own page,
         /gold-mining/quote, so each side keeps its own message, fields and measurement. -->
    <div class="max-w-[720px] mx-auto px-4 py-8 md:py-12 flex flex-col gap-6">
      <div class="flex flex-col gap-2">
        <h1 class="m-0 font-display font-bold text-[26px] md:text-[32px]">{{ isAr ? 'طلب عرض سعر' : 'Request a quotation' }}</h1>
        <p v-if="!sent" class="m-0 text-base leading-[1.8] text-[#444545] dark:text-gray-300">
          {{ isAr
            ? 'أخبرنا بما تحتاجه، ونرسل لك عرض السعر والتفاصيل الفنية: أنظمة التحميل والمستودعات، والنفايات وإعادة التدوير، والحماية المحيطية، والأبواب الصناعية، والمعدات الثقيلة، وحلول الطاقة، والتوريد حسب الطلب.'
            : 'Tell us what you need and we send you the quotation and technical details: loading and warehouse systems, waste and recycling, perimeter protection, industrial doors, heavy equipment, energy solutions and sourcing on request.' }}
        </p>
      </div>

      <!-- Gold-mining models picked earlier stay in their own request -->
      <div v-if="!sent && cart.count.value" class="bg-white dark:bg-gray-900 border border-[#E99E05] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3" role="note">
        <p class="m-0 text-[15px] leading-[1.7]">{{ isAr ? `لديك ${cart.count.value} ${cart.count.value === 1 ? 'موديل' : 'موديلات'} في طلب معدات تعدين الذهب.` : `You have ${cart.count.value} model${cart.count.value === 1 ? '' : 's'} in your gold mining equipment request.` }}</p>
        <NuxtLink :to="localePath('/gold-mining/quote')" class="gm-link">{{ isAr ? 'راجع طلب تعدين الذهب' : 'Review the gold mining request' }}</NuxtLink>
      </div>

      <div v-if="sent" class="bg-white dark:bg-gray-900 border border-[#E1E3E3] dark:border-gray-700 rounded-xl p-6 flex flex-col gap-3" role="status">
        <h2 class="m-0 font-display font-bold text-[22px]">{{ isAr ? 'وصل طلبك' : 'Your request is in' }}</h2>
        <p class="m-0 text-base leading-[1.8] text-[#333434] dark:text-gray-300">
          {{ isAr ? 'رقم الطلب:' : 'Request number:' }} <bdi class="font-display font-bold" data-ref>{{ sent.ref }}</bdi>
        </p>
        <p class="m-0 text-base leading-[1.8] text-[#333434] dark:text-gray-300">{{ isAr ? 'نتواصل معك خلال ساعات العمل (7:00–18:00، الأحد إلى الخميس والسبت) لتأكيد التفاصيل وإرسال عرض السعر.' : 'We contact you during business hours (7:00–18:00, Sunday to Thursday and Saturday) to confirm the details and send the quotation.' }}</p>
        <p v-if="sent.channel === 'whatsapp'" class="m-0 text-[15px] leading-[1.7] text-[#444545] dark:text-gray-300">
          {{ isAr ? 'حفظنا الطلب وفتحنا واتساب برسالة الطلب نفسها. إن لم يُفتح واتساب:' : 'We saved the request and opened WhatsApp with the same message. If WhatsApp did not open:' }}
          <a :href="sent.wa" target="_blank" rel="noopener" data-wa="quote" data-no-click-log class="gm-link">{{ isAr ? 'افتح واتساب' : 'Open WhatsApp' }}</a>
        </p>
        <NuxtLink :to="localePath('/products')" class="gm-link self-start">{{ isAr ? 'العودة إلى المنتجات' : 'Back to products' }}</NuxtLink>
      </div>

      <form v-else class="bg-white dark:bg-gray-900 border border-[#E1E3E3] dark:border-gray-700 rounded-xl p-5 flex flex-col gap-4" novalidate @submit.prevent="sendMail" @focusin="formStart">
        <div class="hidden" aria-hidden="true"><label>Website <input v-model="hp" type="text" name="website" tabindex="-1" autocomplete="off"></label></div>

        <div class="flex flex-col gap-1.5">
          <label for="q-line" class="text-[15px] font-bold">{{ isAr ? 'المجال' : 'Area' }} <span class="font-normal text-[#5E5F5F] dark:text-gray-400">{{ req }}</span></label>
          <select id="q-line" v-model="form.line" class="gm-input" :aria-invalid="!!errors.line" :aria-describedby="errors.line ? 'q-line-err' : undefined">
            <option value="" disabled>{{ isAr ? 'اختر المجال' : 'Choose the area' }}</option>
            <option v-for="l in LINES" :key="l.id" :value="l.id">{{ isAr ? l.ar : l.en }}</option>
          </select>
          <p v-if="errors.line" id="q-line-err" class="gm-err">{{ errors.line }}</p>
        </div>

        <div class="flex flex-col gap-1.5">
          <label for="q-details" class="text-[15px] font-bold">{{ isAr ? 'ما الذي تحتاجه؟' : 'What do you need?' }} <span class="font-normal text-[#5E5F5F] dark:text-gray-400">{{ req }}</span></label>
          <textarea id="q-details" v-model="form.details" rows="3" class="gm-input min-h-[96px] py-3" :placeholder="isAr ? 'المنتج أو المعدات، والعدد، والمقاسات إن وُجدت' : 'The product or equipment, the quantity, and sizes if known'" :aria-invalid="!!errors.details" :aria-describedby="errors.details ? 'q-details-err' : undefined"></textarea>
          <p v-if="errors.details" id="q-details-err" class="gm-err">{{ errors.details }}</p>
        </div>

        <div class="flex flex-col gap-1.5">
          <label for="q-name" class="text-[15px] font-bold">{{ isAr ? 'الاسم' : 'Name' }} <span class="font-normal text-[#5E5F5F] dark:text-gray-400">{{ req }}</span></label>
          <input id="q-name" v-model.trim="form.name" type="text" autocomplete="name" class="gm-input" :aria-invalid="!!errors.name" :aria-describedby="errors.name ? 'q-name-err' : undefined">
          <p v-if="errors.name" id="q-name-err" class="gm-err">{{ errors.name }}</p>
        </div>

        <div class="flex flex-col gap-1.5">
          <label for="q-phone" class="text-[15px] font-bold">{{ isAr ? 'الجوال أو واتساب' : 'Mobile or WhatsApp' }} <span class="font-normal text-[#5E5F5F] dark:text-gray-400">{{ req }}</span></label>
          <input id="q-phone" v-model="form.phone" type="tel" dir="ltr" autocomplete="tel" inputmode="tel" class="gm-input" placeholder="5555 5555" :aria-invalid="!!errors.phone" :aria-describedby="errors.phone ? 'q-phone-err' : 'q-phone-hint'">
          <p v-if="errors.phone" id="q-phone-err" class="gm-err">{{ errors.phone }}</p>
          <p v-else id="q-phone-hint" class="m-0 text-[13px] text-[#5E5F5F] dark:text-gray-400">{{ isAr ? 'رقم قطري من 8 أرقام، أو الرقم مع رمز الدولة.' : 'A Qatar number of 8 digits, or the number with its country code.' }}</p>
        </div>

        <div class="flex flex-col gap-1.5">
          <label for="q-email" class="text-[15px] font-bold">{{ isAr ? 'البريد الإلكتروني' : 'E-mail' }} <span class="font-normal text-[#5E5F5F] dark:text-gray-400">{{ opt }}</span></label>
          <input id="q-email" v-model.trim="form.email" type="email" dir="ltr" autocomplete="email" class="gm-input" :aria-invalid="!!errors.email" :aria-describedby="errors.email ? 'q-email-err' : undefined">
          <p v-if="errors.email" id="q-email-err" class="gm-err">{{ errors.email }}</p>
        </div>

        <div class="flex flex-col gap-1.5">
          <label for="q-company" class="text-[15px] font-bold">{{ isAr ? 'الشركة' : 'Company' }} <span class="font-normal text-[#5E5F5F] dark:text-gray-400">{{ opt }}</span></label>
          <input id="q-company" v-model.trim="form.company" type="text" autocomplete="organization" class="gm-input">
        </div>

        <div class="flex flex-col gap-1.5">
          <label for="q-location" class="text-[15px] font-bold">{{ isAr ? 'موقع المشروع' : 'Project location' }} <span class="font-normal text-[#5E5F5F] dark:text-gray-400">{{ opt }}</span></label>
          <input id="q-location" v-model.trim="form.location" type="text" class="gm-input" :placeholder="isAr ? 'مثل: الدوحة، المنطقة الصناعية، راس لفان' : 'e.g. Doha, Industrial Area, Ras Laffan'">
        </div>

        <button type="button" class="min-h-[52px] rounded-[10px] bg-[#E99E05] text-[#191919] text-[17px] font-extrabold disabled:opacity-60" :disabled="busy" @click="sendWhatsapp">{{ isAr ? 'إرسال الطلب عبر واتساب' : 'Send by WhatsApp' }}</button>
        <button type="submit" class="min-h-[52px] rounded-[10px] border border-[#191919] dark:border-gray-300 text-[17px] font-bold disabled:opacity-60" :disabled="busy">{{ busy ? (isAr ? 'جارٍ الإرسال…' : 'Sending…') : (isAr ? 'أرسل الطلب' : 'Send the request') }}</button>
        <p v-if="error" class="m-0 text-[15px] text-[#B42318]" role="alert">{{ error }}</p>
        <p class="m-0 text-sm leading-[1.7] text-[#444545] dark:text-gray-300">
          {{ isAr ? 'أو اتصل بنا على' : 'Or call us on' }} <a href="tel:+97451505014" dir="ltr" class="font-bold">+974 5150 5014</a>{{ isAr ? '، من 7:00 إلى 18:00، الأحد إلى الخميس والسبت.' : ', 7:00 to 18:00, Sunday to Thursday and Saturday.' }}
        </p>
      </form>

      <p v-if="!sent" class="m-0 text-sm leading-[1.7] text-[#5E5F5F] dark:text-gray-400">
        {{ isAr ? 'تطلب معدات تعدين الذهب للتصدير؟' : 'Looking for gold mining equipment for export?' }}
        <NuxtLink :to="localePath('/gold-mining/quote')" class="gm-link">{{ isAr ? 'اطلب العرض من صفحة تعدين الذهب' : 'Use the gold mining quote request' }}</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { whatsappLink, requestNumber } from '~/utils/leads'
import { trackLead, trackEvent } from '~/utils/track'
import { getAttribution } from '~/utils/attribution'

const { locale } = useI18n()
const localePath = useLocalePath()
const cart = useQuoteCart()
const isAr = computed(() => locale.value === 'ar')
const req = computed(() => (isAr.value ? '(مطلوب)' : '(required)'))
const opt = computed(() => (isAr.value ? '(اختياري)' : '(optional)'))
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const L = (ar, en) => (isAr.value ? ar : en)

// The areas follow the catalogue sections. The id becomes the "section" sent with the measurement events
// (catalogue id with underscores, as gold_mining on the mining pages), so GA4 can tell the lines apart.
const LINES = [
  { id: 'docking-systems', ar: 'أنظمة التحميل والمستودعات', en: 'Loading & warehouse systems' },
  { id: 'waste-management', ar: 'النفايات وإعادة التدوير', en: 'Waste & recycling' },
  { id: 'perimeter-protection', ar: 'الحماية المحيطية', en: 'Perimeter protection' },
  { id: 'industrial-doors', ar: 'الأبواب الصناعية', en: 'Industrial doors' },
  { id: 'other-products', ar: 'المعدات الثقيلة', en: 'Heavy equipment' },
  { id: 'energy-solutions', ar: 'حلول الطاقة', en: 'Energy solutions' },
  { id: 'sourcing', ar: 'التوريد حسب الطلب', en: 'Sourcing on request' },
  { id: 'other', ar: 'أخرى', en: 'Other' }
]
const line = computed(() => LINES.find(l => l.id === form.line))
const section = computed(() => (form.line || '').replace(/-/g, '_'))

const form = reactive({ line: '', details: '', name: '', phone: '', email: '', company: '', location: '' })
const busy = ref(false)
const hp = ref('') // honeypot: real visitors never see or fill it
const error = ref('')
const errors = reactive({})
const sent = ref(null)

// Qatar numbers are the default: 8 digits, or with +974 / 00974. Another country code is kept as typed and the
// country left blank.
const digits = computed(() => form.phone.replace(/\D/g, '').replace(/^00/, ''))
const isQatarPhone = computed(() => digits.value.length === 8 || (digits.value.length === 11 && digits.value.startsWith('974')))
const phoneOut = computed(() => (digits.value.length === 8 ? `+974 ${digits.value}` : form.phone.trim()))

let started = false
const formStart = () => {
  if (started) return
  started = true
  trackEvent('quote_form_start', { form_name: 'quote_request', section: section.value })
}

const message = (ref) => [
  `${L('طلب عرض سعر من الموقع', 'Quote request from the website')} — ${ref}`,
  line.value && `${L('المجال', 'Area')}: ${line.value.ar} / ${line.value.en}`,
  `${L('المطلوب', 'Request')}: ${form.details.trim()}`,
  form.location && `${L('موقع المشروع', 'Project location')}: ${form.location}`,
  `${L('الاسم', 'Name')}: ${form.name}`,
  form.company && `${L('الشركة', 'Company')}: ${form.company}`,
  `${L('الجوال', 'Mobile')}: ${phoneOut.value}`,
  form.email && `${L('البريد', 'E-mail')}: ${form.email}`
].filter(Boolean).join('\n')

function validate () {
  for (const k of Object.keys(errors)) delete errors[k]
  error.value = ''
  if (!form.line) errors.line = L('اختر المجال.', 'Choose the area.')
  if (!form.details.trim()) errors.details = L('اكتب ما تحتاجه.', 'Tell us what you need.')
  if (!form.name) errors.name = L('اكتب اسمك.', 'Enter your name.')
  if (digits.value.length < 8) errors.phone = L('اكتب رقم الجوال كاملاً.', 'Enter the full mobile number.')
  if (form.email && !EMAIL_RE.test(form.email)) errors.email = L('البريد الإلكتروني غير صحيح.', 'The e-mail address is not valid.')
  const first = ['line', 'details', 'name', 'phone', 'email'].find(k => errors[k])
  if (first) {
    error.value = L('أكمل الحقول المطلوبة المعلّمة أعلاه.', 'Complete the required fields marked above.')
    nextTick(() => document.getElementById(`q-${first}`)?.focus())
    return false
  }
  return true
}

const payload = (channel, ref) => ({
  requestId: ref,
  channel,
  formName: 'quote_request',
  name: form.name,
  phone: phoneOut.value,
  email: form.email,
  company: form.company,
  requestType: form.line === 'sourcing' ? 'sourcing' : 'quote',
  country: isQatarPhone.value ? 'قطر / Qatar' : '',
  location: form.location,
  productName: `${line.value?.ar || ''}: ${form.details.trim().slice(0, 120)}`,
  categoryTitle: line.value?.ar || '',
  productUrl: window.location.origin + localePath('/quote'),
  message: message(ref),
  website: hp.value,
  isQuoteRequest: true,
  attribution: getAttribution()
})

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
  trackEvent('quote_whatsapp_submit', { form_name: 'quote_request', section: section.value, method: 'whatsapp', country: isQatarPhone.value ? 'QA' : '' })
  window.open(wa, '_blank', 'noopener')
  sent.value = { ref, channel: 'whatsapp', wa }
}

const sendMail = async () => {
  if (busy.value || !validate()) return
  busy.value = true
  try {
    const res = await $fetch('/api/contact', { method: 'POST', body: payload('email', requestNumber()) })
    trackLead({ formName: 'quote_request', requestType: form.line === 'sourcing' ? 'sourcing' : 'quote', method: 'email', section: section.value, country: isQatarPhone.value ? 'QA' : '' })
    sent.value = { ref: res?.requestId || '', channel: 'email' }
  } catch (e) {
    error.value = L('تعذّر الإرسال. حاول مرة أخرى أو اتصل بنا على +974 51505014.', 'Sending failed. Try again or call us on +974 51505014.')
  } finally {
    busy.value = false
  }
}

useSeoMeta({
  title: () => (isAr.value ? 'طلب عرض سعر | بيستوليكس' : 'Request a quotation | Bestolex'),
  description: () => (isAr.value
    ? 'اطلب عرض سعر من بيستوليكس في قطر: أنظمة التحميل والمستودعات، والنفايات وإعادة التدوير، والحماية المحيطية، والأبواب الصناعية، والمعدات الثقيلة.'
    : 'Request a quotation from Bestolex in Qatar: loading and warehouse systems, waste and recycling, perimeter protection, industrial doors and heavy equipment.'),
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
