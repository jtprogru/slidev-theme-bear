---
theme: ../
layout: cover
mascot: /test.svg
themeConfig:
  primary: '#673ab7'
lineNumbers: true
---

# Что происходит с системой, когда очередь растёт быстрее обработки

---
layout: intro-image
image: /test.svg
---

# Введение

---
layout: intro-image-right
image: /test.svg
---

# Изображение справа

---
layout: bullets
---

- Первый пункт
- Второй пункт

---
layout: default
---

<Callout type="warn">

[Длинная ссылка на документацию о восстановлении сервиса после отказа](https://example.org) и `inline`.

Второй абзац.

</Callout>

<Card to="target" tone="accent" kicker="Навигация">К цели</Card>

<Flow class="mt-6" :nodes="[['A', 'Б'], [{label: 'В', to: 'target'}, 'Г']]" :edges="[{ label: 'обработка событий', dashed: true }]" />

---
layout: center
routeAlias: target
---

# Цель

<div class="text-link">Ссылка</div>

<div v-click>Новый шаг</div>

---
layout: two-cols-header
---

# Пример

::left::

```ts {2}
const x = 1
console.log(x)
```

::right::

<BarChart unit=" мс" :items="[{ label: 'p99', value: 123456 }]" />

---
layout: full
---

<div class="text-xl">20</div>
<div class="text-4xl">36</div>
<div class="text-6xl">60</div>
<div class="text-8xl">96</div>
<div class="text-display-sm px-16">60</div>

---
layout: questions
mascot: false
---

# Без маскота

---
layout: image
image: '#ffffff'
dim: true
---

# Светлый фон

Текст поверх затемнения.
