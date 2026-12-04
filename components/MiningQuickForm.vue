<template>
  <!-- Quick request on phones (family_quick_form): name, WhatsApp, country, capacity.
       The family name and catalogue code are sent with it. Mining-campaign request list, 3 Dec 2026.
       onsubmit="return false": a press on «أرسل الطلب» before hydration used to submit the page natively,
       reloading it and losing what was typed; after hydration the Vue handler sends the request as before. -->
  <section id="quick-quote" class="md:hidden bg-white dark:bg-gray-900 scroll-mt-20" :aria-labelledby="`qq-title-${product.id}`">
    <div class="px-4 py-8 flex flex-col gap-4">
      <div v-if="sentRef" class="border border-[#E1E3E3] dark:border-gray-700 rounded-xl p-5 flex flex-col gap-2" role="status">
        <h2 :id="`qq-title-${product.id}`" class="m-0 font-display font-bold text-[21px]">{{ isAr ? 'وصل طلبك' : 'Your request is in' }}</h2>
        <p class="m-0 text-[15px] leading-[1.7] text-[#333434] dark:text-gray-300">{{ isAr ? 'رقم الطلب:' : 'Request number:' }} <bdi class="font-display font-bold" data-ref>{{ sentRef }}</bdi></p>
        <p class="m-0 text-[15px] leading-[1.7] text-[#333434] dark:text-gray-300">{{ isAr ? 'نرد عليك عبر واتساب خلال ساعات العمل بتوقيت الدوحة (GMT+3)، ونرسل عرض السعر خلال 3 أيام عمل.' : 'We reply on WhatsApp during Doha business hours (GMT+3), and we send the quotation within 3 working days.' }}</p>
      </div>
      <form v-else class="border border-[#E1E3E3] dark:border-gray-700 rounded-xl p-5 flex flex-col gap-4" novalidate onsubmit="return false" @submit.prevent="send" @focusin="formStart">
        <div class="hidden" aria-hidden="true"><label>Website <input v-model="hp" type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
        <div class="flex flex-col gap-1">
          <h2 :id="`qq-title-${product.id}`" class="m-0 font-display font-bold text-[21px]">{{ isAr ? 'طلب عرض سعر سريع' : 'Quick quote request' }}</h2>
          <p class="m-0 text-[15px] leading-[1.6] text-[#444545] dark:text-gray-300">{{ isAr ? `${t(product.name)}: أربعة حقول ونرد عليك عبر واتساب.` : `${t(product.name)}: four fields and we reply on WhatsApp.` }}</p>
        </div>
        <div class="flex flex-col gap-1.5">
          <label :for="id('name')" class="text-[15px] font-bold">{{ isAr ? 'الاسم' : 'Name' }}</label>
          <input :id="id('name')" v-model.trim="f.name" type="text" autocomplete="name" class="qq-input" :aria-invalid="!!err.name" :aria-describedby="err.name ? id('name-err') : undefined">
          <p v-if="err.name" :id="id('name-err')" class="qq-err">{{ err.name }}</p>
        </div>
        <div class="flex flex-col gap-1.5">
          <label :for="id('country')" class="text-[15px] font-bold">{{ isAr ? 'الدولة' : 'Country' }}</label>
          <select :id="id('country')" v-model="f.country" class="qq-input" :aria-invalid="!!err.country" :aria-describedby="err.country ? id('country-err') : undefined">
            <option value="" disabled>{{ isAr ? 'اختر الدولة' : 'Choose the country' }}</option>
            <optgroup v-for="g in groups" :key="g.id" :label="g.label">
              <option v-for="c in g.countries" :key="c.id" :value="c.id">{{ countryOption(c, locale) }}</option>
            </optgroup>
            <option :value="OTHER_COUNTRY">{{ isAr ? 'بلد آخر' : 'Other country' }}</option>
          </select>
          <p v-if="err.country" :id="id('country-err')" class="qq-err">{{ err.country }}</p>
          <input v-if="f.country === OTHER_COUNTRY" v-model.trim="f.other" type="text" class="qq-input" :aria-label="isAr ? 'اسم البلد' : 'Country name'" :placeholder="isAr ? 'اسم البلد' : 'Country name'">
        </div>
        <div class="flex flex-col gap-1.5">
          <label :for="id('phone')" class="text-[15px] font-bold">{{ isAr ? 'واتساب مع رمز الدولة' : 'WhatsApp with country code' }}</label>
          <input :id="id('phone')" v-model="f.phone" type="tel" dir="ltr" inputmode="tel" autocomplete="tel" class="qq-input" :placeholder="isAr ? '+249 …' : '+233 …'" :aria-invalid="!!err.phone" :aria-describedby="err.phone ? id('phone-err') : undefined">
          <p v-if="err.phone" :id="id('phone-err')" class="qq-err">{{ err.phone }}</p>
        </div>
        <div class="flex flex-col gap-1.5">
          <label :for="id('capacity')" class="text-[15px] font-bold">{{ isAr ? 'الطاقة المطلوبة' : 'Capacity you need' }}</label>
          <input :id="id('capacity')" v-model.trim="f.capacity" type="text" class="qq-input" :placeholder="isAr ? 'مثل 5 طن/ساعة' : 'e.g. 5 t/h'" :aria-invalid="!!err.capacity" :aria-describedby="err.capacity ? id('capacity-err') : undefined">
          <p v-if="err.capacity" :id="id('capacity-err')" class="qq-err">{{ err.capacity }}</p>
        </div>
        <button type="submit" class="min-h-[52px] rounded-[10px] bg-[#E99E05] text-[#191919] text-[17px] font-extrabold disabled:opacity-60" :disabled="busy">{{ busy ? (isAr ? 'جارٍ الإرسال…' : 'Sending…') : (isAr ? 'أرسل الطلب' : 'Send the request') }}</button>
        <p v-if="error" class="m-0 text-[15px] text-[#B42318]" role="alert">{{ error }}</p>
      </form>
    </div>
  </section>
</template>

<script setup>
import { requestNumber } from '~/utils/leads'
import { trackLead, trackEvent } from '~/utils/track'
import { getAttribution } from '~/utils/attribution'
import { OTHER_COUNTRY, countryGroups, countryOption, countryLabel, nextPhone } from '~/utils/countries'

const props = defineProps({
  product: { type: Object, required: true },
  stageCode: { type: String, default: '' },
  seriesCode: { type: String, default: '' },
  locale: { type: String, default: 'ar' }
})

const isAr = computed(() => props.locale === 'ar')
const groups = computed(() => countryGroups(props.locale))
const t = (v) => (v && typeof v === 'object' ? (v[props.locale] || v.ar || '') : (v || ''))
const id = (k) => `qq-${props.product.id}-${k}`
const L = (ar, en) => (isAr.value ? ar : en)

const f = reactive({ name: '', country: '', other: '', phone: '', capacity: '' })

// The form is hydrated only once it scrolls into view (MiningFamilyPage: hydrate-on-visible), and its code
// arrives a moment later. A visitor who typed in that moment lost the values: hydration wrote the empty
// state back into the fields (ads-project test, 4 Dec 2026). Setup runs just before that, with the
// server-rendered fields still on the page, so whatever is already typed there becomes the starting state.
// This runs before the country watcher below exists, so a country picked early does not rewrite the phone.
let typedEarly = false
if (import.meta.client) {
  for (const k of ['name', 'country', 'phone', 'capacity']) {
    const v = document.getElementById(id(k))?.value || ''
    if (!v) continue
    f[k] = k === 'phone' || k === 'country' ? v : v.trim()
    typedEarly = true
  }
}

watch(() => f.country, (to, from) => { f.phone = nextPhone(f.phone, from || '', to || '') })
const err = reactive({})
const hp = ref('')
const busy = ref(false)
const error = ref('')
const sentRef = ref('')

let started = false
const formStart = () => {
  if (started) return
  started = true
  trackEvent('quote_form_start', { form_name: 'family_quick_form', section: 'gold_mining' })
}
// A visitor who started before hydration focused the form before the listener existed.
if (typedEarly) onMounted(formStart)

function validate () {
  for (const k of Object.keys(err)) delete err[k]
  error.value = ''
  if (!f.name) err.name = L('اكتب اسمك.', 'Enter your name.')
  if (!f.country || (f.country === OTHER_COUNTRY && !f.other)) err.country = L('اختر الدولة.', 'Choose the country.')
  if (f.phone.replace(/\D/g, '').length < 8) err.phone = L('اكتب رقم واتساب كاملاً مع رمز الدولة.', 'Enter the full WhatsApp number with the country code.')
  if (!f.capacity) err.capacity = L('اكتب الطاقة المطلوبة، ولو تقريبية.', 'Enter the capacity you need, even a rough figure.')
  const first = ['name', 'country', 'phone', 'capacity'].find(k => err[k])
  if (first) nextTick(() => document.getElementById(id(first))?.focus())
  return !first
}

const send = async () => {
  if (busy.value || !validate()) return
  busy.value = true
  const ref = requestNumber()
  const family = `${props.product.name.ar} / ${props.product.name.en}`
  const code = [props.seriesCode, props.stageCode].filter(Boolean).join(' · ')
  const country = countryLabel(f.country, f.other)
  try {
    const res = await $fetch('/api/contact', {
      method: 'POST',
      body: {
        requestId: ref,
        channel: 'form',
        formName: 'family_quick_form',
        name: f.name,
        phone: f.phone.trim(),
        country,
        capacity: f.capacity,
        equipment: family,
        requestType: 'quote',
        productId: props.product.id,
        productName: props.product.name.ar,
        categoryTitle: 'تعدين الذهب',
        productUrl: window.location.origin + window.location.pathname,
        message: [
          `طلب سريع من صفحة العائلة — ${ref}`,
          `العائلة: ${family}`,
          code && `الكود: ${code}`,
          `الطاقة المطلوبة: ${f.capacity}`,
          `الدولة: ${country}`
        ].filter(Boolean).join('\n'),
        website: hp.value,
        isQuoteRequest: true,
        attribution: getAttribution()
      }
    })
    trackLead({ formName: 'family_quick_form', requestType: 'quote', productId: props.product.id, method: 'form', section: 'gold_mining', country: f.country })
    sentRef.value = res?.requestId || ref
  } catch (e) {
    error.value = L('تعذّر الإرسال. حاول مرة أخرى أو راسلنا عبر واتساب +974 51505014.', 'Sending failed. Try again or message us on WhatsApp +974 51505014.')
  } finally {
    busy.value = false
  }
}
</script>

<style scoped>
.qq-input { min-height: 48px; box-sizing: border-box; border: 1px solid #A9AAAA; border-radius: 10px; padding: 0 14px; font-size: 16px; font-family: inherit; background: #fff; color: #191919; width: 100%; }
.qq-err { margin: 0; font-size: 14px; color: #B42318; }
:global(.dark) .qq-input { background: #111827; color: #fff; border-color: #4b5563; }
:global(.dark) .qq-err { color: #F97066; }
.qq-input[aria-invalid="true"] { border-color: #B42318; }
</style>
