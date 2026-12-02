<template>
  <img v-if="local" :src="src" :alt="alt" :loading="loading" decoding="async" v-bind="$attrs">
  <NuxtImg v-else :src="src" :alt="alt" :loading="loading" :format="format" :sizes="sizes" v-bind="$attrs" />
</template>

<script setup>
import { computed } from 'vue'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  src: { type: String, default: '' },
  alt: { type: String, default: '' },
  loading: { type: String, default: 'lazy' },
  format: { type: String, default: 'webp' },
  sizes: { type: String, default: undefined }
})

// Images kept in the repo under /blog/ (article covers and figures, 1200 px WebP made by
// tools/blog/images.py) and /products/ (WebP files of at most 1800 px and 400 KB) are served
// as they are. Since 30 Nov 2026 the Vercel image optimiser answers 402 for any variant it has
// not cached yet (plan quota), which left new covers and the new product photos blank.
// Remote images (cdn.bestolex.com and the other allowed hosts) still go through NuxtImg.
const local = computed(() => typeof props.src === 'string' && /^\/(blog|products)\//.test(props.src))
</script>
