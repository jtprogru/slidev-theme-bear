/* СГЕНЕРИРОВАНО mishka-ds (scripts/gen-unocss-preset.mjs). Руками не править.
   Источник — src/styles/tokens.css. Обновляется вместе с пакетом.

   Подключение в slidev-theme-bear/uno.config.ts:

     import { defineConfig } from 'unocss'
     import { theme, shortcuts } from '@jtprogru/mishka-ds/unocss'
     export default defineConfig({ theme, shortcuts })
*/

export const theme = {
  "colors": {
    "accent": {
      "300": "var(--accent-300)",
      "400": "var(--accent-400)",
      "600": "var(--accent-600)",
      "700": "var(--accent-700)",
      "DEFAULT": "var(--accent-400)"
    },
    "paper": "var(--bg)",
    "elev": "var(--bg-elev)",
    "sunken": "var(--bg-sunken)",
    "ink": "var(--fg)",
    "muted": "var(--fg-muted)",
    "subtle": "var(--fg-subtle)",
    "hair": "var(--border)",
    "hair-strong": "var(--border-strong)",
    "note": "var(--c-note)",
    "tip": "var(--c-tip)",
    "important": "var(--c-important)",
    "warn": "var(--c-warn)",
    "danger": "var(--c-danger)",
    "chart": {
      "1": "var(--chart-1)",
      "2": "var(--chart-2)",
      "3": "var(--chart-3)",
      "4": "var(--chart-4)",
      "5": "var(--chart-5)",
      "6": "var(--chart-6)",
      "7": "var(--chart-7)",
      "8": "var(--chart-8)"
    }
  },
  "fontSize": {
    "xs": "0.75rem",
    "sm": "0.875rem",
    "base": "1rem",
    "md": "1.125rem",
    "lg": "1.25rem",
    "xl": "1.5rem",
    "2xl": "1.875rem",
    "3xl": "2.25rem",
    "4xl": "3rem",
    "display-sm": "3.75rem",
    "display-md": "4.5rem",
    "display-lg": "6rem"
  },
  "spacing": {
    "xs": "0.25rem",
    "sm": "0.5rem",
    "md": "1rem",
    "lg": "1.5rem",
    "xl": "2.5rem",
    "2xl": "4rem"
  },
  "borderRadius": {
    "sm": "4px",
    "md": "8px",
    "lg": "12px",
    "pill": "999px"
  }
}

export const shortcuts = {
  /* Ссылка с корректным контрастом в обеих темах (BRANDING §8): на светлом
     работает затемнённая ступень, на тёмном — светлая. */
  'text-link': 'text-accent-700 dark:text-accent-300',
  /* Крупный акцентный текст — заголовок раздела, цифра факта. Обычным кеглем
     этой утилитой не набирать: accent-600 проходит только AA large. */
  'text-display-accent': 'text-accent-600',
}

export default { theme, shortcuts }
