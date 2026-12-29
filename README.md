# slidev-theme-bear

[![CI](https://github.com/jtprogru/slidev-theme-bear/actions/workflows/ci.yml/badge.svg)](https://github.com/jtprogru/slidev-theme-bear/actions/workflows/ci.yml)
[![Slidev](https://img.shields.io/badge/Slidev-%E2%89%A552-209fb5)](https://sli.dev)
[![License](https://img.shields.io/badge/license-PolyForm%20Noncommercial-209fb5)](LICENSE)

Тема **«Мишка на сервере»** для [Slidev](https://github.com/slidevjs/slidev): технический скелет + тёплая подача. Холодная приглушённая палитра catppuccin (Latte/Macchiato), один акцент Sapphire, подсветка Shiki, IBM Plex Sans + Iosevka (локальные шрифты с кириллицей). Теплота бренда живёт в маскоте и голосе, а не в цвете. Перенос [дизайн-кода блога jtprog.ru](https://jtprog.ru) в формат слайдов.

| Светлая тема | Тёмная тема |
| --- | --- |
| ![Обложка, светлая тема](docs/preview/cover-light.png) | ![Обложка, тёмная тема](docs/preview/cover-dark.png) |
| ![Слайд с кодом, светлая тема](docs/preview/code-light.png) | ![Слайд с кодом, тёмная тема](docs/preview/code-dark.png) |
| ![Callouts, светлая тема](docs/preview/callouts-light.png) | ![Callouts, тёмная тема](docs/preview/callouts-dark.png) |

Обе темы — не два разных дека, а одни и те же токены с двумя значениями. Слайды выше сняты с одного `example.md` и пересобираются командой `make preview`.

## Требования

- Node `^22.18 || ^24.11 || >=26`
- Slidev `>= 52`

## Установка

Тема не публикуется в npm — ставится из GitHub:

```bash
npm i -D github:jtprogru/slidev-theme-bear
```

Дальше во frontmatter `slides.md`:

```yaml
---
theme: bear
---
```

Slidev разворачивает `bear` в имя пакета `slidev-theme-bear` и находит его в `node_modules` — предложения «установить тему», как для npm-тем, не будет, потому что зависимость уже стоит. Подробнее — [как использовать тему](https://sli.dev/themes/use).

Клон дизайн-системы и React докладу не нужны. При обновлении старого доклада проверь переносы: IBM Plex Sans шире PT Sans, а встроенный маскот и логотип теперь занимают отдельную колонку. Код стал крупнее, у цитат и врезок больше нет полосы слева.

В `example.md` уже стоит `theme: ./`. После установки зависимостей и Chromium демо можно показывать и экспортировать без сети: шрифты лежат в `vendor/mishka-ds/fonts/`, иллюстрации — в `public/demo/`. Для собственных слайдов клади изображения в `public/` доклада и указывай путь от корня, например `image: /images/cover.webp`.

## Лейауты

Тема расширяет встроенный набор Slidev (`default`, `center`, `two-cols`, `two-cols-header`, `full` перекрашены под бренд) семнадцатью своими:

| Лейаут | Назначение | Особые опции |
| --- | --- | --- |
| `cover` | Обложка (тёплая зона) | `mascot: true` — показать маскота |
| `intro` / `intro-image` / `intro-image-right` | Вводные слайды | `image:` |
| `section` | Разделитель | `mascot: true` |
| `bullets` | Список тезисов | — |
| `code` | Код крупным планом (howto) | — |
| `image-right` / `image-left` | Текст + картинка сбоку | `image:` |
| `image` | Фон во весь экран | `image: /photo.webp` или `image: '#ffffff'`; `dim: true` затемняет фон под белым текстом |
| `3-images` | Три изображения | `imageLeft:`, `imageTopRight:`, `imageBottomRight:` |
| `fact` / `big-metric` | Крупная цифра/факт | — |
| `statement` | Одна мысль на весь экран | — |
| `quote` | Цитата | — |
| `outro` | Итоги, ссылки, контакты | `logo: true` — показать логотип |
| `questions` | «Вопросы?» (тёплая зона) | `mascot: true` (по умолчанию) |

## Компоненты

Автоимпортируются, доступны в любом слайде без импорта:

- **`<Callout type="…" title="…">`** — семантические callouts: `note`, `tip`, `important`, `warn`, `danger`. Каждый тип различается цветом, иконкой и заголовком (цвет — не единственный носитель смысла).
- **`<BearMark :size="24" />`** — знак (mark): упрощённый медведь для футера/шапки/мелких размеров. Одноцветный, наследует цвет текста.
- **`<BearLogo :size="40" />`** — логотип: знак + словесный знак, для титула и контактов. Тоже наследует цвет текста.
- **`<Mascot :size="200" />`** — маскот: живой медведь для тёплых зон (обложка, разделы, QA). Вставляется инлайном и перекрашивается вместе с темой; своя иллюстрация — `src="/path.svg"`.
- **`<Card title="…" kicker="…" tone="…" :to="…">`** — карточка контента на подложке блока кода. `tone`: `default`, `accent` (вывод, главное на слайде), `danger` (так нельзя). `to` делает карточку ссылкой на слайд: номер или `routeAlias`.
- **`<Kicker>01 · проблема</Kicker>`** — надзаголовок слайда: моно, мелко, приглушённо. Компонент, а не `###`, потому что первый markdown-заголовок Slidev берёт в title слайда.
- **`<SectionNum>01</SectionNum>`** — крупный номер блока над заголовком в `layout: section`.
- **`<BarChart :items="…" unit="…" />`** — горизонтальный график из одного ряда, `highlight: true` выделяет столбец, о котором говорит слайд.
- **`<Flow :nodes="…" :edges="…" />`** — простая схема потока слева направо, подробнее ниже.

Футер (`global-top.vue`) со знаком, названием доклада и номером слайда показывается на контентных слайдах и скрывается на титульных/тёплых. При экспорте с `--with-clicks` номер из футера убирается: каждый клик там становится отдельной страницей, и один и тот же номер повторялся бы на всех страницах слайда. Убрать номер из любого PDF можно в `style.css` своего доклада: `html.print .bear-footer .tabular-nums { display: none; }`.

### Схемы и графики из данных

Для простых случаев картинка не нужна: данные лежат в слайде, компонент рисует их токенами темы, в обеих темах и с проверенным контрастом.

`<Flow>` принимает колонки по порядку. Колонка — один узел или массив узлов: одиночный рисуется карточкой (`label` + `note`), массив — стопкой плашек (`label` + `tag` справа). Рёбра соединяют соседние колонки: n → 1 сходится шиной, 1 → n расходится, n → m идёт через общую шину. Узел — строка или `{ label, note, tag, tone, to }`, ребро — строка-подпись или `{ label, dashed, tone: 'accent' | 'muted' }`, `null` — ребро по умолчанию.

Данные удобно держать в YAML слайда и передавать целиком:

```md
---
flow:
  nodes:
    - [Prometheus, Loki, Git]
    - { label: ИИ-ассистент, note: MCP client · dry-run, tone: accent }
    - { label: Инженер, note: apply · только человек }
  edges:
    - read
    - { label: propose, dashed: true, tone: muted }
---

<Flow v-bind="$frontmatter.flow" />
```

Короткую схему проще написать в пропсах: `<Flow :nodes="['git push', 'CI', ['staging', 'canary'], 'prod']" :edges="[null, 'deploy', 'promote']" />`.

Геометрия считается из фиксированной высоты плашки, без замеров DOM, поэтому схема одинаково выглядит в dev, экспорте и печати. Плашки однострочные; если схема не влезает по ширине, оберни её в `<Transform :scale="0.8">`. Для сложных графов в Slidev есть встроенный Mermaid.

## Цвет

Один холодный акцент Sapphire на приглушённой базе catppuccin (Latte на свету, Macchiato в темноте). Токены и пресет UnoCSS берутся из `vendor/mishka-ds`. В `styles/vars.css` остаются адаптер Slidev, тона маскота и локальный `--chart-neutral`. Работают `bg-paper`, `bg-elev`, `bg-sunken`, `text-ink`, `text-muted`, `text-subtle`, `border-hair`, `text-link`, `bg-chart-1`…`bg-chart-8` и `text-display-sm/md/lg`. Существующие размеры `text-xl`, `text-4xl` и других классов UnoCSS не переопределяются.

| Токен | Роль |
| --- | --- |
| `--accent-300/400/600/700` | Акцентная шкала Sapphire: `400` — декор, `600` — крупные метрики. Для ссылок — `--accent` и `--accent-hover`, для фокуса — `--focus-ring` |
| `--bg` / `--bg-elev` | Фон страницы (base) / карточки и код (mantle) |
| `--fg` / `--fg-muted` | Текст / мета |
| `--border` | Разделители |
| `--c-note/tip/important/warn/danger` | Семантика callouts (Lavender/Green/Mauve/Peach/Red) |
| `--chart-neutral` | «Тихий» столбец `BarChart` (≥ 3:1 к фону и карточке) |
| `--mascot-ink` / `--mascot-paper` | Тона маскота: по умолчанию `--c-warn-text` и `--bg` |

`themeConfig: { primary: '#673ab7' }` в headmatter меняет `--slidev-theme-primary` у элементов Slidev, но не перекрашивает все роли DS. Монохромный маскот под цвет знака — `:root { --mascot-ink: var(--fg-muted); }` в стилях колоды.

`npm run contrast` проверяет пары токенов: 4,5:1 для обычного текста, 3:1 для крупных метрик и графики. `npm run test:browser` проверяет результат каскада в обеих схемах, в том числе с `prefers-contrast: more`. Контраст текста на своих фото нужно проверить отдельно.

## Шрифты

**IBM Plex Sans** для текста и **Iosevka** для кода и технических подписей. Оба шрифта поставляются в `vendor/mishka-ds/fonts/` с лицензиями OFL 1.1: кириллица и латиница, 400 и 700, прямой и курсив. `provider: none` отключает Google Fonts.

## Код

`setup/shiki.ts` сохраняет начертания Catppuccin и сопоставляет области TextMate с ролями `syn-*` из `vendor/mishka-ds/syntax.json`. В режиме повышенного контраста код белый на чёрном. Блоки набраны в 16 px, в `layout: code` — 18 px.

## Айдентика

Источник знака, логотипа, маскота и фавиконов — `brand/mishka-mark-source.svg` в [`@jtprogru/mishka-ds`](https://github.com/jtprogru/mishka-ds). Тема хранит только автоматически сгенерированные копии.

Синхронизацию делает `scripts/sync-brand.mjs`. Он висит на `prepare`, то есть отрабатывает сам на каждом `npm install` / `npm ci`:

- `public/brand/{mark,logo,mascot,favicon-light,favicon-dark}.svg` — файловые копии;
- `components/brandAssets.ts` — знак, логотип и маскот строками, для инлайна в DOM.

Инлайн нужен по двум причинам. Первая — цвет. Знак и логотип залиты `currentColor` и наследуют цвет текста, но внутри `<img>` `currentColor` резолвится в чёрный, и на тёмной теме медведь бы пропал. Маскот в файле крашен литералами светлой темы, поэтому скрипт заменяет их на `--mascot-ink` и `--mascot-paper`, и на Macchiato бумага становится тёмной, а чернила — макиатовым Peach.

Вторая — сборка. Slidev копирует `public/` темы глобом `public/*` только с файлами верхнего уровня, поэтому вложенные каталоги `brand/` и `demo/` в сборку доклада не попадают. В самой теме URL `/brand/…` и `/demo/…` работают, потому что `example.md` подключает её как `theme: ./`. Компонентам темы URL не нужен. Фавиконы — единственное, что подключается строкой: колоде, которой нужен медвежий фавикон, придётся положить копию в свой `public/`.

| Команда | Что делает |
| --- | --- |
| `npm run brand:sync` | обновить только SVG и инлайн-модуль из установленной dev-зависимости |
| `MISHKA_DS=../mishka-ds npm run brand:sync` | взять из локального чекаута дизайн-системы, а не из `node_modules` |
| `MISHKA_DS=../mishka-ds npm run ds:sync` | обновить весь снимок и айдентику из чистого собранного чекаута |

### Обновление дизайн-системы

Git-зависимость не содержит `dist/`. Поэтому `prepare` не строит DS, а тема поставляет нужные CSS, пресет, палитру Shiki и шрифты в `vendor/mishka-ds/`. Не правь эти файлы вручную. Ревизия — полный SHA в `package.json`, `package-lock.json` и [`VERSION`](vendor/mishka-ds/VERSION), а не версия npm-пакета.

```bash
# В ../mishka-ds должен быть чистый checkout нужной ревизии.
sha=$(git -C ../mishka-ds rev-parse HEAD)
npm install -D "github:jtprogru/mishka-ds#$sha"
(cd ../mishka-ds && npm ci && npm run build) && MISHKA_DS=../mishka-ds npm run ds:sync
npm pack --dry-run
```

Коммить манифест, lock, `vendor/mishka-ds/`, `public/brand/` и `components/brandAssets.ts` вместе. `make brand-check` быстро сверяет айдентику, `make ds-check` собирает DS из Git во временном каталоге и проверяет весь снимок, включая новые файлы.

### Свой бренд

Знак, логотип, маскот и фавиконы — раздел 2 [лицензии](LICENSE), все права защищены. Пользоваться темой со знаком автора можно; форк обязан заменить бренд на свой:

1. положи свои файлы в `public/`;
2. передай путь пропом (`<Mascot src="/my-mascot.svg" />`) или через frontmatter (`mascot: /my-mascot.svg`);
3. убери `prepare` из `package.json`, чтобы синхронизация не возвращала медведя обратно.

## Разработка

| Команда | Что делает |
| --- | --- |
| `npm install` | зависимости + синхронизация айдентики (`prepare`) |
| `npm run dev` | превью `example.md` — демонстрирует все лейауты, callouts, код |
| `npm run build` | сборка дека в `dist/` |
| `npm run export` | PDF |
| `npm run screenshot` | PNG по слайду |
| `npm run lint` / `lint:fix` | eslint на `@antfu/eslint-config` |
| `npm run contrast` | проверка контраста WCAG AA |
| `make browser` | сборка и проверки Chromium на `example.md` и `scripts/browser.md` |

CI проверяет бренд, линтер, контраст, сборку и PDF-экспорт на Node 22, 24 и 26. На Node 24 дополнительно пересобирает снимок DS и запускает браузерные проверки.

Для локальной работы те же команды обёрнуты в `Makefile`, список — `make help`. Цели сами ставят зависимости, когда `package.json` или лок новее `node_modules`, и сами докачивают chromium перед экспортом. Сверх npm-скриптов там есть `make ci` (все шаги CI одной командой, включая сверку айдентики с mishka-ds), `make check` (lint и контраст перед коммитом) и `make preview` (пересобрать картинки превью в `docs/preview`).

Коммиты — [Conventional Commits](https://www.conventionalcommits.org/), версии — semver. Тег релиза ставится тем же коммитом, что и бамп `version` в `package.json`, и должен быть достижим из `main`: CI проверяет оба условия.

## Лицензия

Единой лицензии на репозиторий нет — [LICENSE](LICENSE) описывает четыре режима:

- **код темы** — [PolyForm Noncommercial 1.0.0](LICENSES/PolyForm-Noncommercial-1.0.0.md): любое некоммерческое использование свободно, коммерческое требует отдельной письменной лицензии;
- **бренд** (`public/brand/`, `components/brandAssets.ts`, названия) — все права защищены, форк заменяет на своё;
- **документация** — CC BY-NC-SA 4.0;
- **шрифты, темы подсветки, иконки** — распространяются под своими лицензиями (OFL 1.1, Apache-2.0).

Вопросы по лицензированию — jtprogru@gmail.com или [@jtprogru](https://t.me/jtprogru).
