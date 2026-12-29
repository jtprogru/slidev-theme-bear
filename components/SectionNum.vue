<script setup lang="ts">
// Номер блока на разделителе (`layout: section`): крупная моно-цифра над
// заголовком. Акцент остаётся у засечки под заголовком раздела.
</script>

<template>
  <div class="bear-section-num font-mono font-bold leading-none">
    <slot />
  </div>
</template>

<style scoped>
.bear-section-num {
  margin-bottom: var(--gap-lg);
  font-size: var(--fs-display-lg);
  color: var(--fg-muted);
}
</style>
