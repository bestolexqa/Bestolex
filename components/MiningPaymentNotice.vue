<template>
  <!-- Payment warning for export buyers (mining campaign request, 3 Dec 2026): protects buyers and the company
       from anyone using the company's name to ask for a transfer. Shown on /gold-mining/quote and in the hub's shipping section. -->
  <div
    role="note"
    class="flex gap-3 rounded-[10px] border p-4 text-[15px] leading-[1.7]"
    :class="dark ? 'border-[#E99E05]/60 bg-white/5 text-white' : 'border-[#E99E05] bg-[#FFF8E8] text-[#191919] dark:bg-gray-800 dark:text-gray-100'"
  >
    <span aria-hidden="true" class="flex-none mt-0.5 w-6 h-6 rounded-full bg-[#E99E05] text-[#191919] font-extrabold text-[15px] leading-6 text-center">!</span>
    <p class="m-0">
      <strong class="font-display">{{ isAr ? 'تنبيه الدفع: ' : 'Payment notice: ' }}</strong>
      <template v-if="isAr">
        نقبل الدفع إلى حساب الشركة باسمها الرسمي فقط، ولا نطلب أي تحويل إلى حساب شخصي. إن وصلك طلب دفع إلى حساب آخر فاتصل بنا على
        <a href="tel:+97451505014" dir="ltr" class="font-bold underline underline-offset-2">+974 5150 5014</a>
        قبل أي تحويل.
      </template>
      <template v-else>
        We accept payment only to the company's account in its official name, and we never ask for a transfer to a personal account. If you receive any other payment request, call us on
        <a href="tel:+97451505014" dir="ltr" class="font-bold underline underline-offset-2">+974 5150 5014</a>
        before you pay.
      </template>
    </p>
  </div>
</template>

<script setup>
defineProps({ dark: { type: Boolean, default: false } })
const { locale } = useI18n()
const isAr = computed(() => locale.value === 'ar')
</script>
