import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import process from 'node:process'

const pkg = '@jtprogru/mishka-ds'
const { packages } = JSON.parse(readFileSync('package-lock.json', 'utf8'))
const sha = packages[`node_modules/${pkg}`].resolved.split('#')[1]
const pin = JSON.parse(readFileSync('package.json', 'utf8')).devDependencies[pkg]
if (!/^[a-f0-9]{40}$/.test(sha) || pin !== `github:jtprogru/mishka-ds#${sha}`)
  throw new Error('Проверь SHA mishka-ds в package.json и package-lock.json')
if (!process.env.MISHKA_DS)
  throw new Error('Укажи MISHKA_DS — каталог собранной дизайн-системы')
const src = resolve(process.env.MISHKA_DS)
const git = (...args) => execFileSync('git', args, { cwd: src, encoding: 'utf8' }).trim()
if (git('rev-parse', 'HEAD') !== sha || git('status', '--porcelain'))
  throw new Error(`Нужен чистый checkout mishka-ds на ${sha}`)

// Сначала читаем весь снимок. В fonts берём только файлы, на которые ссылается CSS.
const files = new Map()
function include(name) {
  files.set(name, readFileSync(join(src, 'dist', name)))
}
for (const name of [
  'styles/tokens.css',
  'styles/themes-scoped.css',
  'styles/fonts.css',
  'unocss/index.js',
  'fonts/LICENSE-ibm-plex-sans.txt',
  'fonts/LICENSE-iosevka.txt',
])
  include(name)
const fonts = files.get('styles/fonts.css').toString().matchAll(/url\(['"]?\.\.\/(fonts\/[\w-]+\/[\w-]+\.woff2)['"]?\)/g)
for (const [, name] of fonts)
  include(name)
for (const family of ['ibm-plex-sans', 'iosevka']) {
  if (![
    ...files.keys(),
  ].some(name => name.startsWith(`fonts/${family}/`))) {
    throw new Error(`В fonts.css нет локальных шрифтов ${family}`)
  }
}

const { color } = JSON.parse(readFileSync(join(src, 'tokens/tokens.json'), 'utf8'))
const roles = [
  'keyword',
  'string',
  'number',
  'constant',
  'comment',
  'function',
  'type',
  'variable',
  'operator',
  'meta',
]
const syntax = {}
for (const scheme of ['light', 'dark']) {
  syntax[scheme] = {}
  for (const key of [
    'code-bg',
    'code-fg',
    ...roles.map(role => `syn-${role}`),
  ]) {
    const value = color[scheme][key]
    if (!/^#[a-f0-9]{6}$/i.test(value))
      throw new Error(`Нет цвета ${scheme}.${key}`)
    syntax[scheme][key] = value
  }
}
files.set('syntax.json', `${JSON.stringify(syntax, null, 2)}\n`)
files.set('VERSION', `${sha}\n`)

// brand:sync проверяет и преобразует все свои входы до первой записи.
execFileSync(process.execPath, ['scripts/sync-brand.mjs'], { stdio: 'inherit' })
const out = 'vendor/mishka-ds'
rmSync(out, { recursive: true, force: true })
for (const [name, data] of files) {
  const path = join(out, name)
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, data)
}
console.log(`${out}: ${files.size} файлов из ${sha}`)
