<script setup lang="ts">
import { computed } from 'vue'
import { handleBackground } from '../layoutHelper'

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
    <div class="slidev-layout default image-right grid" :class="props.class">
      <div class="my-auto">
        <slot />
      </div>
    </div>
    <div class="my-[var(--slide-pad-block)] mr-[var(--slide-pad-inline)]" :style="style" />
  </div>
</template>
