import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const { color } = JSON.parse(readFileSync('node_modules/@jtprogru/mishka-ds/tokens/tokens.json', 'utf8'))
const css = readFileSync('styles/vars.css', 'utf8')

function luminance(hex) {
  assert.match(hex, /^#[\da-f]{6}$/i)
  const [r, g, b] = hex.slice(1).match(/../g).map((pair) => {
    const s = Number.parseInt(pair, 16) / 255
    return s <= 0.04045
      ? s / 12.92
      : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

let count = 0
for (const scheme of ['light', 'dark']) {
  const block = scheme === 'light'
    ? /:root\s*\{([^}]*)\}/
    : /html\.dark\s*\{([^}]*)\}/
  const neutral = css.match(block)?.[1].match(/--chart-neutral:\s*(#[\da-f]+);/i)?.[1]
  const palette = { ...color[scheme], 'chart-neutral': neutral }
  function check(fg, bg, threshold = 4.5) {
    const a = luminance(palette[fg])
    const b = luminance(palette[bg])
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
    assert(ratio >= threshold, `${scheme}: ${fg} / ${bg}: ${ratio.toFixed(2)} < ${threshold}`)
    count++
  }
  for (const surface of ['bg', 'bg-elev']) {
    for (const text of [
      'fg',
      'fg-muted',
      'accent',
      'accent-hover',
    ])
      check(text, surface)
    check('chart-neutral', surface, 3)
  }
  check('fg-subtle', 'bg')
  check('accent-600', 'bg', 3)
  check('c-warn-text', 'bg', 3) // Маскот
  for (const kind of [
    'note',
    'tip',
    'important',
    'warn',
    'danger',
  ])
    check(`c-${kind}-text`, 'bg-elev')
  check('fg', 'code-inline-bg')
  for (const role of [
    'code-fg',
    'syn-keyword',
    'syn-string',
    'syn-number',
    'syn-constant',
    'syn-comment',
    'syn-function',
    'syn-type',
    'syn-variable',
    'syn-operator',
    'syn-meta',
  ]) {
    check(role, 'code-bg')
    check(role, 'code-highlight-bg')
  }
}
console.log(`✓ ${count} пар WCAG AA: текст ≥ 4.5:1, метрики и графика ≥ 3:1`)
