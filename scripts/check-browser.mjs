import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-chromium'

// Измеряем именно отрисованные цвета. Canvas переводит color-mix в sRGB
// и накладывает полупрозрачные слои на фон предков.
async function inspect(slide) {
  await document.fonts.ready
  const canvas = document.querySelector('#slide-content')
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  function luminance() {
    const [r, g, b, alpha] = ctx.getImageData(0, 0, 1, 1).data
    if (alpha !== 255)
      throw new Error('Нет непрозрачного фона')
    const linear = v => v <= 10
      ? v / 3294.6
      : ((v / 255 + 0.055) / 1.055) ** 2.4
    return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b) + 0.05
  }
  const errors = []
  const layout = slide.querySelector('.slidev-layout')
  const bounds = canvas.getBoundingClientRect()
  const obstacles = [
    ...canvas.querySelectorAll('.bear-footer, .bear-mascot, .bear-logo'),
  ].filter(el => el.checkVisibility())
  if (canvas.offsetWidth !== 980 || canvas.offsetHeight !== 552)
    errors.push('Холст не 980 × 552')
  const grid = slide.querySelector('.grid.grid-cols-2')
  if (grid && grid.querySelector('[style*="background-image"]')) {
    const style = getComputedStyle(grid)
    if (hex(style.backgroundColor) !== hex(style.getPropertyValue('--bg')))
      errors.push('Фон сетки изображений отличается от фона слайда')
  }
  if (!layout) {
    if (slide.querySelectorAll('[style*="background-image"]').length !== 3)
      errors.push('Нет макета или сетки 3-images')
    return errors
  }
  const style = getComputedStyle(layout)
  const token = key => hex(style.getPropertyValue(`--${key}`).trim())
  function hex(value) {
    ctx.fillStyle = value
    return ctx.fillStyle
  }
  const more = matchMedia('(prefers-contrast: more)').matches
  for (const pre of layout.querySelectorAll('pre.slidev-code')) {
    const code = getComputedStyle(pre)
    const colors = new Set([
      ...pre.querySelectorAll('.line span'),
    ].map(el => hex(getComputedStyle(el).color)))
    if (hex(code.backgroundColor) !== token('code-bg') || !code.fontFamily.includes('Iosevka'))
      errors.push(`Код: ${code.backgroundColor} вместо ${token('code-bg')} или неверный шрифт ${code.fontFamily}`)
    if (more
      ? colors.size !== 1 || !colors.has('#ffffff')
      : colors.size < 2) {
      errors.push(`Неверная палитра Shiki: ${[...colors]}`)
    }
  }
  for (const el of layout.querySelectorAll('.text-link')) {
    if (hex(getComputedStyle(el).color) !== token('accent'))
      errors.push('text-link не использует --accent')
  }
  for (const el of layout.querySelectorAll('.bear-flow__label')) {
    if (el.getComputedTextLength() > el.ownerSVGElement.viewBox.baseVal.width)
      errors.push(`Длинная подпись: ${el.textContent}`)
  }
  if (layout.querySelector('.bear-flow__line')?.getAnimations().length)
    errors.push('Анимация при reduced motion')
  for (const el of [
    layout,
    ...layout.querySelectorAll('pre, .bear-flow__row, .bear-bars'),
  ]) {
    if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1)
      errors.push(`Переполнение: ${el.className}`)
  }
  const range = document.createRange()
  const walker = document.createTreeWalker(layout, NodeFilter.SHOW_TEXT)
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const el = node.parentElement
    if (!node.data.trim() || !el.checkVisibility({ opacityProperty: true }) || el.closest('svg, .sr-only, .slidev-code-copy'))
      continue
    range.selectNodeContents(node)
    for (const rect of range.getClientRects()) {
      if (rect.left < bounds.left - 1 || rect.top < bounds.top - 1 || rect.right > bounds.right + 1 || rect.bottom > bounds.bottom + 1)
        errors.push(`Вне слайда: ${node.data}`)
      for (const obstacle of obstacles) {
        const box = obstacle.getBoundingClientRect()
        if (rect.right > box.left && rect.left < box.right && rect.bottom > box.top && rect.top < box.bottom)
          errors.push(`Перекрытие ${obstacle.className}: ${node.data}`)
      }
    }
    if (layout.style.backgroundImage)
      continue // Фото не является однородным фоном.
    const styles = []
    for (let parent = el; parent; parent = parent.parentElement)
      styles.unshift(getComputedStyle(parent))
    ctx.clearRect(0, 0, 1, 1)
    for (const style of styles) {
      ctx.fillStyle = style.backgroundColor
      ctx.fillRect(0, 0, 1, 1)
    }
    const bg = luminance()
    const text = styles.at(-1)
    ctx.globalAlpha = styles.reduce((a, s) => a * Number(s.opacity), 1)
    ctx.fillStyle = text.color
    ctx.fillRect(0, 0, 1, 1)
    ctx.globalAlpha = 1
    const fg = luminance()
    const ratio = Math.max(bg / fg, fg / bg)
    const large = Number.parseFloat(text.fontSize) >= (Number(text.fontWeight) >= 700
      ? 18.67
      : 24)
    if (ratio < (large ? 3 : 4.5))
      errors.push(`${node.data}: ${text.color}, ${ratio.toFixed(2)}:1`)
  }
  return errors
}

const browser = await chromium.launch()
const page = await browser.newPage({ reducedMotion: 'reduce', colorScheme: 'light' })
const fixture = mkdtempSync(join(tmpdir(), 'bear-test-'))
const failures = []
page.setDefaultTimeout(5000)
page.on('pageerror', e => failures.push(e.message))
page.on('requestfailed', (request) => {
  if (['font', 'image'].includes(request.resourceType()))
    failures.push(request.url())
})
await page.addInitScript(() => localStorage.setItem('slidev-wake-lock', 'false'))
await page.route('**/*', (route) => {
  const { origin, pathname } = new URL(route.request().url())
  if (origin !== 'http://localhost') {
    failures.push(`Внешний запрос: ${route.request().url()}`)
    return route.abort()
  }
  const file = pathname.replace(/^\/test\//, '/').replace(/^\/\d*$/, '/index.html')
  return route.fulfill({
    path: join(pathname.startsWith('/test/')
      ? fixture
      : 'dist', file),
  })
})

const layout = page.locator('#slide-content .slidev-layout:visible')
async function open(path) {
  await page.goto(`http://localhost/${path}`)
  await page.locator('#slide-content [data-slidev-no]:visible').waitFor()
  await page.evaluate(() => document.fonts.ready)
}
async function checkModes() {
  for (const contrast of ['no-preference', 'more']) {
    for (const colorScheme of ['light', 'dark']) {
      await page.emulateMedia({ contrast, colorScheme })
      await page.locator(`html.${colorScheme}`).waitFor({ state: 'attached' })
      const slide = page.locator('#slide-content [data-slidev-no]:visible')
      const errors = await slide.evaluate(inspect)
      assert.deepEqual(errors, [], `${page.url()} ${colorScheme}/${contrast}: ${errors.join('; ')}`)
    }
  }
}
async function press(selector) {
  const target = layout.locator(selector)
  await target.focus()
  assert(await target.evaluate(el => getComputedStyle(el).outlineStyle !== 'none'))
  await target.press('Enter')
}

try {
  execFileSync('slidev', [
    'build',
    'scripts/browser.md',
    '--base',
    '/test/',
    '--out',
    fixture,
  ], {
    stdio: ['ignore', 'ignore', 'inherit'],
  })
  for (let n = 1; n <= 23; n++) {
    await open(n)
    await checkModes()
    if ([5, 6, 7].includes(n)) {
      const code = layout.locator('pre.slidev-code')
      assert.equal(await code.evaluate(el => getComputedStyle(el).fontSize), n === 6
        ? '18px'
        : '16px')
      assert(await code.locator('.line span').count())
    }
    if (n === 9)
      assert.equal(await layout.locator('h1').evaluate(el => getComputedStyle(el).color), 'rgb(255, 255, 255)')
    if (n === 22)
      assert(await layout.locator('.bear-logo').evaluate(el => el.offsetLeft > 490))
  }
  await open(1)
  await press('button')
  await page.locator('#slide-content .intro:visible').waitFor()
  for (let n = 1; n <= 10; n++) {
    await open(`test/${n}`)
    await checkModes()
    if (n === 1) {
      assert.equal(await layout.evaluate(el => getComputedStyle(el).getPropertyValue('--slidev-theme-primary')), '#673ab7')
      await layout.locator('.bear-mascot img').evaluate(img => img.decode())
    }
    if (n === 5) {
      for (const selector of ['.bear-card', '.bear-flow__node.is-link']) {
        await layout.locator(selector).hover()
        await checkModes()
        await press(selector)
        await page.locator('#slide-content .center:visible').waitFor()
        await open('test/5')
      }
    }
    if (n === 7) {
      assert(await layout.locator('.slidev-code-highlighted').evaluate(el => getComputedStyle(el).borderLeftWidth !== '0px'))
      await layout.locator('.slidev-code-copy').focus()
      await page.waitForFunction(() => getComputedStyle(document.activeElement).opacity === '1')
    }
    if (n === 8)
      assert.deepEqual(await layout.locator('div').evaluateAll(els => els.map(el => getComputedStyle(el).fontSize)), ['20px', '36px', '60px', '96px', '60px'])
    if (n === 9)
      assert.equal(await layout.locator('.bear-mascot').count(), 0)
    if (n === 10)
      assert.equal(await layout.locator('h1').evaluate(el => getComputedStyle(el).color), 'rgb(255, 255, 255)')
  }
  assert.deepEqual(failures, [])
  console.log('✓ Chromium: обе схемы, повышенный контраст, геометрия, навигация')
}
catch (error) {
  await page.screenshot({ path: 'dist/browser-failure.png' })
  throw error
}
finally {
  await browser.close()
  rmSync(fixture, { recursive: true, force: true })
}
