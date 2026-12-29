# Разработка

Запускай команды из корня репозитория темы. Для разработки нужны Node.js `^22.22.2 || ^24.15 || >=26` и npm. Демо использует Slidev 54 и отдельный пакет `@slidev/export`. Для [подключения темы к докладу](getting-started.md#требования) обновлять Slidev до 54 не нужно.

## Запуск демо

```bash
npm install
npm run dev
```

При установке зависимостей `prepare` [синхронизирует айдентику](branding.md#синхронизация-айдентики). Сервер разработки откроет [example.md](../example.md) с примерами лейаутов, компонентов и кода.

## Сборка и экспорт

| Команда | Результат |
| --- | --- |
| `npm run build` | Сборка демо в `dist/` |
| `make chromium` | Установка Chromium для экспорта и браузерных проверок |
| `npm run export` | PDF в `example-export.pdf` |
| `npm run screenshot` | Отдельный PNG для каждого слайда |
| `make preview` | Обновление [превью](getting-started.md#превью) в `docs/preview/` для светлой и тёмной тем |

## Проверки и CI

| Команда | Что проверяет |
| --- | --- |
| `make check` | Быстрая локальная проверка: ESLint и контраст |
| `npm run lint` / `npm run lint:fix` | ESLint с `@antfu/eslint-config` без автоисправлений или с ними |
| `npm run contrast` | Контраст по WCAG AA |
| `make browser` | Сборка и проверки в Chromium на `example.md` и `scripts/browser.md` |
| `make ci` | Сверка бренда и снимка дизайн-системы, линтер, контраст, сборка демо, проверка в Chromium и экспорт PDF |

При push в `main` и в pull request GitHub Actions запускает `make ci` на Node.js `lts/*`. Для [пересборки дизайн-системы](branding.md#обновление-дизайн-системы) нужен доступ к GitHub. При сбое браузерной проверки скриншот сохраняется в `dist/browser-failure.png`.

Все команды [Makefile](../Makefile) — `make help`.
