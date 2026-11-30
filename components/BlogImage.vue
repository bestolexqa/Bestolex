<template>
  <img v-if="local" :src="src" :alt="alt" :loading="loading" decoding="async" v-bind="$attrs">
  <NuxtImg v-else :src="src" :alt="alt" :loading="loading" format="webp" v-bind="$attrs" />
</template>

<script setup>
import { computed } from 'vue'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  src: { type: String, default: '' },
  alt: { type: String, default: '' },
  loading: { type: String, default: 'lazy' }
})

// Article covers and figures under /blog/ are already sized WebP files (1200x630, made by
// tools/blog/images.py), so they are served as they are. Sending them through the image
// optimiser adds nothing and spends the plan's transformation quota: since 30 Nov 2026 new
// transformations answer 402 on the current Vercel plan, which left new covers blank.
const local = computed(() => typeof props.src === 'string' && props.src.startsWith('/blog/'))
</script>
