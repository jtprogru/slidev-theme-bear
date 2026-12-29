<script setup lang="ts">
// Закрытие: итоги / takeaways / контакты и ссылки.
//
// Логотип (знак + словесный знак) — опционально, frontmatter'ом `logo: true`.
// Здесь он уместен: последний слайд висит на экране во время вопросов, и это
// единственное место в деке, где имеет смысл назвать себя целиком.
const props = defineProps({
  logo: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div class="slidev-layout outro h-full grid grid-cols-1 gap-x-[var(--gap-md)] relative">
    <div class="my-auto break-anywhere">
      <slot />
    </div>
    <BearLogo
      v-if="props.logo"
      :size="34"
      class="col-start-2 self-end pointer-events-none"
      :style="{ color: 'var(--fg-muted)' }"
    />
  </div>
</template>
