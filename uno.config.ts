import { defineConfig } from 'unocss'
import { shortcuts, theme } from './vendor/mishka-ds/unocss/index.js'

export default defineConfig({
  theme: {
    ...theme,
    // В старых колодах text-xl…4xl — размеры Uno, а не одноимённые ступени DS.
    fontSize: Object.fromEntries(Object.entries(theme.fontSize).filter(([key]) => key === 'md' || key.startsWith('display-'))),
  },
  shortcuts: {
    ...shortcuts,
    // В повышенном контрасте --accent не всегда совпадает с 700/300.
    'text-link': 'color-$accent',
  },
})
