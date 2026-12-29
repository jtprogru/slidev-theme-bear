<script setup lang="ts">
import { computed } from 'vue'
import { handleBackground } from '../layoutHelper'

const props = defineProps({
  imageLeft: {
    type: String,
  },
  imageTopRight: {
    type: String,
  },
  imageBottomRight: {
    type: String,
  },
})
const left = computed(() => handleBackground(props.imageLeft))
const topRight = computed(() => handleBackground(props.imageTopRight))
const bottomRight = computed(() => handleBackground(props.imageBottomRight))
</script>

<template>
  <div class="grid grid-cols-2 grid-rows-2 w-full h-full bg-paper gap-[var(--gap-lg)] px-[var(--slide-pad-inline)] py-[var(--slide-pad-block)]">
    <div class="row-span-2" :style="left" />
    <div :style="topRight" />
    <div :style="bottomRight" />
  </div>
</template>
