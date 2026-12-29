import { defineShikiSetup } from '@slidev/types'
import catppuccinLatte from 'tm-themes/themes/catppuccin-latte.json'
import catppuccinMacchiato from 'tm-themes/themes/catppuccin-macchiato.json'
import syntax from '../vendor/mishka-ds/syntax.json'

function bearTheme(base: typeof catppuccinLatte, type: keyof typeof syntax) {
  const colors = syntax[type]
  const rule = (role: keyof typeof colors, ...scope: string[]) => ({
    scope,
    settings: { foreground: colors[role] },
  })

  // У Catppuccin комментарии и пунктуация одного цвета. Сохраняем начертания,
  // но назначаем цвета по областям TextMate, а не заменой исходных оттенков.
  return {
    name: base.name,
    type,
    colors: {
      ...base.colors,
      'editor.foreground': colors['code-fg'],
      'editor.background': colors['code-bg'],
    },
    tokenColors: [
      ...base.tokenColors
        .filter(({ settings }) => settings.fontStyle != null)
        .map(({ scope, settings }) => ({
          scope,
          settings: { fontStyle: settings.fontStyle },
        })),
      rule('syn-keyword', 'keyword', 'storage', 'entity.name.tag'),
      rule('syn-string', 'string', 'punctuation.definition.string', 'constant.character.escape'),
      rule('syn-number', 'constant.numeric'),
      rule('syn-constant', 'constant.language', 'constant.other', 'variable.other.constant', 'entity.name.constant'),
      rule('syn-comment', 'comment', 'punctuation.definition.comment'),
      rule('syn-function', 'entity.name.function', 'entity.name.command', 'support.function', 'variable.function'),
      rule('syn-type', 'entity.name.type', 'entity.name.class', 'support.type', 'support.class', 'storage.type.string', 'storage.type.numeric', 'storage.type.boolean'),
      rule('syn-variable', 'variable', 'support.variable'),
      rule('syn-operator', 'keyword.operator', 'punctuation'),
      rule('syn-meta', 'comment.line.shebang', 'punctuation.definition.comment.shebang', 'meta.shebang', 'meta.decorator', 'keyword.control.directive'),
    ],
  }
}

export default defineShikiSetup(() => ({
  themes: {
    light: bearTheme(catppuccinLatte, 'light'),
    dark: bearTheme(catppuccinMacchiato, 'dark'),
  },
}))
