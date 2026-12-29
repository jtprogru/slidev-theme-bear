# Айдентика

Источник знака, логотипа, маскота и фавиконов — `brand/mishka-mark-source.svg` в [@jtprogru/mishka-ds](https://github.com/jtprogru/mishka-ds). Тема хранит автоматически сгенерированные копии.

## Свой бренд

В докладе можно использовать тему со знаком автора в пределах раздела 1 [лицензии](../LICENSE). В форке нужно заменить все материалы из раздела 2, включая названия, знак, логотип, маскота и фавиконы.

- Для своего маскота в докладе положи иллюстрацию в `public/` и передай путь через `<Mascot src="/my-mascot.svg" />` или `mascot: /my-mascot.svg` во frontmatter слайда.
- В форке убери `prepare` из `package.json`, чтобы установка зависимостей не возвращала исходные материалы. Замени файлы в `public/brand/` и встроенные SVG в `components/brandAssets.ts`. Одной замены маскота в слайдах недостаточно.

## Синхронизация айдентики

При каждом `npm install` и `npm ci` в репозитории темы скрипт `prepare` запускает [scripts/sync-brand.mjs](../scripts/sync-brand.mjs). Он обновляет:

- `public/brand/{mark,logo,mascot,favicon-light,favicon-dark}.svg` — файловые копии;
- `components/brandAssets.ts` — знак, логотип и маскот строками для вставки в DOM.

[Компоненты](components.md) вставляют SVG прямо в DOM по двум причинам:

1. **Цвет.** Знак и логотип наследуют цвет текста через `currentColor`. Внутри `<img>` он стал бы чёрным, и на тёмном фоне знак бы пропал. У маскота скрипт заменяет цвета светлой темы на `--mascot-ink` и `--mascot-paper`. В Macchiato бумага становится тёмной, а чернила приобретают оттенок Peach.
2. **Сборка.** Slidev копирует из `public/` темы только файлы верхнего уровня по шаблону `public/*`. Вложенные каталоги `brand/` и `demo/` в сборку доклада не попадают. В [example.md](../example.md) пути `/brand/…` и `/demo/…` работают благодаря `theme: ./`. Для компонентов пути не нужны, а нужный фавикон скопируй в `public/` своего доклада.

| Команда | Что делает |
| --- | --- |
| `npm run brand:sync` | Обновляет только SVG и встроенные копии из установленной dev-зависимости |
| `MISHKA_DS=../mishka-ds npm run brand:sync` | Берёт материалы из локального репозитория дизайн-системы вместо `node_modules` |
| `MISHKA_DS=../mishka-ds npm run ds:sync` | Обновляет весь снимок и айдентику из чистого собранного репозитория |

## Обновление дизайн-системы

Git-зависимость не содержит `dist/`. Поэтому `prepare` не собирает дизайн-систему, а тема поставляет нужные CSS, пресет, палитру Shiki и шрифты в `vendor/mishka-ds/`. Не правь эти файлы вручную. Ревизия — полный SHA в `package.json`, `package-lock.json` и [VERSION](../vendor/mishka-ds/VERSION), а не версия npm-пакета.

```bash
# В ../mishka-ds должен быть чистый checkout нужной ревизии.
sha=$(git -C ../mishka-ds rev-parse HEAD)
npm install -D "github:jtprogru/mishka-ds#$sha"
(cd ../mishka-ds && npm ci && npm run build) && MISHKA_DS=../mishka-ds npm run ds:sync
npm pack --dry-run
```

Коммить манифест, lock-файл, `vendor/mishka-ds/`, `public/brand/` и `components/brandAssets.ts` вместе. `make brand-check` быстро сверяет айдентику, `make ds-check` собирает дизайн-систему из Git во временном каталоге и проверяет весь снимок, включая новые файлы.

## Лицензия

Единой лицензии на репозиторий нет. [LICENSE](../LICENSE) описывает четыре режима:

- **Код темы** — [PolyForm Noncommercial 1.0.0](../LICENSES/PolyForm-Noncommercial-1.0.0.md). Некоммерческое использование свободно, коммерческое требует отдельной письменной лицензии.
- **Бренд** (`public/brand/`, `components/brandAssets.ts`, названия) — все права защищены. В форке замени бренд на свой.
- **Документация** — CC BY-NC-SA 4.0.
- **Шрифты, темы подсветки и иконки** — распространяются под своими лицензиями, в том числе OFL 1.1 и Apache-2.0.

Вопросы по лицензированию — jtprogru@gmail.com или [@jtprogru](https://t.me/jtprogru).
