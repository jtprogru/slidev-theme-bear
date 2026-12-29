# Лейауты

Тема оформляет встроенные лейауты Slidev (`default`, `center`, `two-cols`, `two-cols-header`, `full`) и добавляет 17 своих. Укажи `layout` и его параметры во frontmatter слайда, как в [example.md](../example.md):

```md
---
layout: image-right
image: /images/cover.webp
---

# Картинка справа

Текст слева.
```

Путь `/images/cover.webp` ведёт к файлу `public/images/cover.webp` в проекте доклада.

| Лейаут | Назначение | Параметры |
| --- | --- | --- |
| `cover` | Обложка | `mascot: true` — показать маскота |
| `intro` | Вводный слайд | — |
| `intro-image` / `intro-image-right` | Вводный слайд с изображением | `image:` |
| `section` | Разделитель | `mascot: true` |
| `bullets` | Список тезисов | — |
| `code` | Код крупным планом | — |
| `image-right` / `image-left` | Текст и картинка сбоку | `image:` |
| `image` | Фон во весь экран | `image: /photo.webp` или `image: '#ffffff'`; `dim: true` затемняет фон под белым текстом |
| `3-images` | Три изображения | `imageLeft:`, `imageTopRight:`, `imageBottomRight:` |
| `fact` / `big-metric` | Крупная цифра или факт | — |
| `statement` | Одна мысль на весь экран | — |
| `quote` | Цитата | — |
| `outro` | Итоги, ссылки, контакты | `logo: true` — показать логотип |
| `questions` | «Вопросы?» | `mascot: true` по умолчанию |

Для врезок, карточек, схем и графиков используй [компоненты темы](components.md).
