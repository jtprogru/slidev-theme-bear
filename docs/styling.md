# Оформление

## Цвет

В основе темы — палитра Catppuccin с одним акцентом Sapphire. В светлом режиме используется Latte, в тёмном — Macchiato. [Сравнить на одних и тех же слайдах](getting-started.md#превью).

Токены и пресет UnoCSS берутся из [vendor/mishka-ds](../vendor/mishka-ds/). В [styles/vars.css](../styles/vars.css) остаются адаптер Slidev, тона маскота и локальный `--chart-neutral`.

| Токен | Роль |
| --- | --- |
| `--accent-300/400/600/700` | Акцентная шкала Sapphire: `400` — декор, `600` — крупные метрики. Для ссылок — `--accent` и `--accent-hover`, для фокуса — `--focus-ring` |
| `--bg` / `--bg-elev` | Фон страницы (base) / карточки и код (mantle) |
| `--fg` / `--fg-muted` | Текст / метаинформация |
| `--border` | Разделители |
| `--c-note/tip/important/warn/danger` | Цвета врезок `Callout` (Lavender/Green/Mauve/Peach/Red) |
| `--chart-neutral` | Невыделенный столбец `BarChart` (контраст ≥ 3:1 к фону и карточке) |
| `--mascot-ink` / `--mascot-paper` | Тона маскота: по умолчанию `--c-warn-text` и `--bg` |

В UnoCSS доступны `bg-paper`, `bg-elev`, `bg-sunken`, `text-ink`, `text-muted`, `text-subtle`, `border-hair`, `text-link`, `bg-chart-1`…`bg-chart-8` и `text-display-sm/md/lg`. Тема не переопределяет стандартные размеры `text-xl`, `text-4xl` и другие.

`themeConfig: { primary: '#673ab7' }` в начале `slides.md` меняет `--slidev-theme-primary` у элементов Slidev, но не всю палитру дизайн-системы. Чтобы сделать маскота монохромным, добавь в стили доклада:

```css
:root { --mascot-ink: var(--fg-muted); }
```

## Контраст

`npm run contrast` проверяет пары токенов: 4,5:1 для обычного текста, 3:1 для крупных метрик и графики. `npm run test:browser` проверяет итоговые стили в обеих схемах, в том числе с `prefers-contrast: more`. Контраст текста на своих фото проверь отдельно.

## Шрифты

**IBM Plex Sans** используется для текста, **Iosevka** — для кода и технических подписей. Оба шрифта поставляются в [vendor/mishka-ds/fonts/](../vendor/mishka-ds/fonts/) с лицензиями OFL 1.1: кириллица и латиница, 400 и 700, прямой и курсив. `provider: none` отключает Google Fonts.

## Код

[setup/shiki.ts](../setup/shiki.ts) сохраняет начертания Catppuccin и сопоставляет области TextMate с ролями `syn-*` из [syntax.json](../vendor/mishka-ds/syntax.json). В режиме повышенного контраста код белый на чёрном. Размер шрифта в блоках кода — 16 px, в `layout: code` — 18 px.
