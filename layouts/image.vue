<script setup lang="ts">
import { computed } from 'vue'
import { handleBackground } from '../layoutHelper'

// Картинка во весь экран (full-bleed). Контент слайда, если есть, ложится
// поверх; при `dim: true` под ним затемняющий градиент для читаемости.
const props = defineProps({
  image: {
    type: String,
  },
  dim: {
    type: Boolean,
    default: false,
  },
})
const style = computed(() => handleBackground(props.image, props.dim))
</script>

<template>
  <div class="slidev-layout image w-full h-full grid" :style="style">
    <div class="my-auto" :class="{ 'bear-image-caption': props.dim }">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.bear-image-caption {
  color: white;
}

.bear-image-caption :deep(:is(h1, h2, h3, h4, h1 + p, a)) {
  color: inherit;
}
</style>
