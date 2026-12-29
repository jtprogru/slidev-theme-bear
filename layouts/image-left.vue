<script setup lang="ts">
import { computed } from 'vue'
import { handleBackground } from '../layoutHelper'

// Зеркало image-right: картинка слева, текст справа.
const props = defineProps({
  image: {
    type: String,
  },
  class: {
    type: String,
  },
})
const style = computed(() => handleBackground(props.image))
</script>

<template>
  <div class="grid grid-cols-2 w-full h-full bg-paper">
    <div class="my-[var(--slide-pad-block)] ml-[var(--slide-pad-inline)]" :style="style" />
    <div class="slidev-layout default image-left" :class="props.class">
      <slot />
    </div>
  </div>
</template>
