<template>
  <!-- The gold contour lines of the catalogue covers, drawn as an inline SVG pattern behind the section's
       content. As a CSS background (or mask) the 1600px tile was the page's largest element on phones and
       held LCP back until it had loaded and painted; an inline <svg> is not an LCP candidate, so the
       heading becomes the largest element and paints with the first frame (mobile LCP, 4 Dec 2026). -->
  <svg class="gm-contour" aria-hidden="true" focusable="false">
    <defs>
      <pattern :id="pid" width="1600" height="1000" patternUnits="userSpaceOnUse" x="50%" patternTransform="translate(-800 0)">
        <use href="/gold-mining/contour.svg#c" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" :fill="`url(#${pid})`" />
  </svg>
</template>

<script setup lang="ts">
const pid = `gm-contour-${useId()}`
</script>
