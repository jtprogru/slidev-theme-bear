<script setup lang="ts">
import { computed } from 'vue'
import IconImportant from '~icons/carbon/flag'
import IconTip from '~icons/carbon/idea'
import IconNote from '~icons/carbon/information'
import IconWarn from '~icons/carbon/warning-alt'
import IconDanger from '~icons/carbon/warning-hex'

// Семантические callouts (BRANDING §2/§4). Тип различается НЕ только цветом,
// но и иконкой, и заголовком — цвет никогда не единственный носитель смысла
// (BRANDING §8, доступность).
type CalloutType = 'note' | 'tip' | 'important' | 'warn' | 'danger'

const props = withDefaults(defineProps<{
  type?: CalloutType
  title?: string
}>(), {
  type: 'note',
})

const meta = {
  note: { icon: IconNote, label: 'Note', color: 'var(--c-note)' },
  tip: { icon: IconTip, label: 'Tip', color: 'var(--c-tip)' },
  important: { icon: IconImportant, label: 'Important', color: 'var(--c-important)' },
  warn: { icon: IconWarn, label: 'Warning', color: 'var(--c-warn)' },
  danger: { icon: IconDanger, label: 'Danger', color: 'var(--c-danger)' },
} as const

const current = computed(() => meta[props.type] ?? meta.note)
const heading = computed(() => props.title ?? current.value.label)
</script>

<template>
  <div class="bear-callout" :style="{ '--type-color': current.color }">
    <div class="flex items-center gap-2 mb-1 font-bold">
      <component :is="current.icon" class="shrink-0 text-[1.15em]" style="color: var(--type-color)" aria-hidden="true" />
      <span>{{ heading }}</span>
    </div>
    <div class="bear-callout-body text-[0.95em]">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.bear-callout {
  margin-block: var(--gap-md);
  padding: var(--gap-md);
  background: color-mix(in srgb, var(--type-color) var(--callout-tint), var(--bg-elev));
  border: 1px solid color-mix(in srgb, var(--type-color) 28%, transparent);
  border-radius: var(--radius-md);
  color: var(--fg);
  overflow-wrap: anywhere;
}

.bear-callout-body :deep(> p) {
  margin-block: 0;
}

.bear-callout-body :deep(> :first-child) {
  margin-top: 0;
}

.bear-callout-body :deep(> :last-child) {
  margin-bottom: 0;
}

.bear-callout-body :deep(> :not(:first-child)) {
  margin-top: var(--gap-sm);
}

.bear-callout-body :deep(a) {
  color: var(--callout-link);
  border: 0;
  text-decoration: underline 1px;
  text-underline-offset: 2px;
}

.bear-callout-body :deep(a:hover) {
  text-decoration-thickness: 2px;
}

.bear-callout-body :deep(code:not(pre code)) {
  color: var(--fg);
  background: var(--code-inline-bg);
}
</style>
