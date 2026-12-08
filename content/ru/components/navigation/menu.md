---
title: "Меню"
description: "Ведёт по разделам сайта: вертикально в боковой панели или строкой в шапке, с подменю."
profile: reference
---

# Меню

:badge[sf-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.10.8]{variant=outline scheme=on-surface size=1/2}

Меню ведёт по разделам сайта, раздела или личного кабинета и раскрывает
группы вложенных разделов. Один компонент показывается вертикально в боковой
панели, строкой в шапке или деревом документации. Для действий над
выбранным объектом берите [контекстное меню](/ru/components/navigation/context-menu/).
Меню из данных, с текущей страницей и состоянием веток собирает
смарт-компонент [Меню](/ru/smart/navigation/menu/): разметку,
которую он нарисовал, скрипт классового меню не трогает.

## Пример

:::example {id="components/menu/overview" label="Вертикальное меню"}
:::

## Разметка

Минимальную разметку показывает пример выше: список `<ul class="sf-menu">`
внутри `<nav>` с `aria-label`, пункты `<li class="sf-menu-item">`.

- Обычный пункт содержит ссылку `<a class="sf-menu-element">`.
- Ветка — пункт с вложенным `<ul class="sf-menu">` и текстом подписи прямо в
  `<li>`. Скрипт превращает подпись в кнопку раскрытия
  `sf-menu-element` со стрелкой, связывает её с подменю через
  `aria-expanded` и `aria-controls` и прячет закрытое подменю. У каждого
  подменю свой `id`, и `aria-controls` называет именно его.
- Ссылка с подразделами (`<a class="sf-menu-element" href>` и вложенный
  список) при запуске делится на ссылку и отдельную кнопку со стрелкой:
  ссылка ведёт на страницу, кнопка раскрывает ветку.
- Скрипт оборачивает подпись в `sf-menu-element-wrap` и
  `sf-menu-element-text` и ставит уровень `sf-menu-element--level-1` …
  `--level-4`; писать эти классы вручную не нужно.
- Атрибуты пункта: `icon="имя"` — иконка перед подписью, `trailing-icon="имя"`
  — своя иконка вместо стрелки ветки, `text="Текст"` — подпись, если её нет
  в разметке.
- Loader подключает меню по классу `sf-menu` вместе с иконками и кнопками с
  иконкой. Публичных методов и событий у компонента нет: состояние задаёт
  разметка.

## Варианты

### Вид

`sf-menu--horizontal`, `sf-menu--documentation-tree` • [справочник](#классы)

Без модификатора меню вертикальное — для боковой панели, каталога, настроек.
Его строки рисуются как навигация (`sf-menu--navigation`, см. ниже): без
рамки, на расстоянии 4 друг от друга, текущая страница — плашка навигации.
Прежний вид по умолчанию — рамка 1 px у каждой строки, 8 между строками, без
отметки текущей страницы — называется `sf-menu--framed`; это датированное имя
до 2027-01-01, Loader отмечает его в `SF.deprecations`.
`sf-menu--horizontal` выстраивает первый уровень строкой — для основных
разделов в шапке; ставьте его только корневому списку.
`sf-menu--documentation-tree` — компактное дерево без рамок с отступом по
уровню, для навигации по документации.

:::example {id="components/menu/layouts" label="Вертикальное и горизонтальное меню"}
:::

### Навигация в шапке

`sf-menu--navigation`, `sf-menu--horizontal` • [справочник](#классы)

`sf-menu--navigation` на корневом списке — разделы сайта, как их рисует
шапка: строки без рамки и заливки, под указателем — лёгкая заливка
состояния `--sf-surface-state-select` (8 %, одна заливка наведения у всех
списков и меню), при нажатии `--sf-surface-state-active`;
открытая ветка не заливается — её показывает открытый список. Текущая
страница (`aria-current="page"` или `"true"` на пункте или ссылке) — плашка
навигации: `--sf-primary-container-active` (основной цвет, 20 % в светлой теме
и 32 % в тёмной), слова и значок `--sf-on-primary-container`, средняя
насыщенность подписи; под указателем плашка не меняется. Высота, отступы и
шрифт — обычной строки меню. Работает с `sf-menu--horizontal` и без него; в
режиме принудительных цветов текущая страница обводится рамкой.

Строка разделов не переносится. Если на узком экране она не помещается,
оберните её блоком с прокруткой по горизонтали (`overflow-x-auto`), как в
примере, или уберите разделы в меню шапки.

:::example {id="components/menu/navigation" label="Разделы сайта в шапке"}
:::

### Подменю горизонтального меню

В горизонтальном меню подменю первого уровня открывается вниз, следующие —
в сторону; внутри все подменю вертикальные. Стрелка первого уровня смотрит
вниз (вверх, пока ветка открыта), а у более глубокой ветки всегда стоит ›:
панель открывается в ту сторону, где есть место, и стрелка за ней не
поворачивается. Подменю, которое не помещается у
края экрана, сдвигается в свободную сторону. Панель подменю скруглена на 8
(`--sf-radius--surface`), открывается на 4 ниже строки, а боковая — на 4 от
родительской панели; текст её строк стоит в 16 от края панели (компактно и на
телефоне — 12). Под мышью строка открывает свою панель через 300 мс и
закрывает её через 500 мс после того, как указатель ушёл со строки и панели.
Ссылка с подразделами (`a.sf-menu-element[href]` с вложенным меню) при
запуске делится на ссылку и отдельную кнопку со стрелкой: ссылка ведёт на
страницу, кнопка открывает подменю. У каждого подменю свой id
(`<меню>--submenu-1-2`, номера позиций от корня), поэтому каждый
`aria-controls` называет свою панель. Открытие одного верхнего
раздела закрывает соседний, щелчок вне меню закрывает открытую ветку.
При письме справа налево направление раскрытия меняется само: оно задано
логическими сторонами. Пункты горизонтального меню не переносятся на вторую
строку: на узком экране показывайте те же пункты вертикальным меню в
выдвижной панели.

:::example {id="components/menu/horizontal" label="Горизонтальное"}
:::

### Уровни вложенности

Подменю — вложенный список `sf-menu`. Скрипт различает четыре уровня, пятый
и глубже оформляются как четвёртый; более глубокую структуру разделите на
несколько страниц или меню.

:::example {id="components/menu/nesting" label="Четыре уровня меню"}
:::

### Иконки

`icon` ставит иконку перед подписью пункта или ветки. `trailing-icon`
заменяет стрелку ветки своей иконкой.

:::example {id="components/menu/icons" label="Иконки"}
:::

### Плотность

В компактной плотности (`data-sf-density="compact"` на области или на
`<html>`) строки меню становятся ниже вместе с текстом: строка 32 px вместо
40, текст 14/20. Компактная плотность — это не узкая колонка: колонку из
одних значков рисует `sf-menu--rail` (см. ниже).

:::example {id="components/menu/density" label="Обычная и компактная плотность"}
:::

### Счётчик и рейка

`sf-menu--rail` • [справочник](#классы)

Счётчик строки — `.sf-badge` с `data-count` внутри `sf-menu-element-wrap`,
после `sf-menu-element-text`. Он стоит в конце строки, показывает `99+` после
порога, прячется при `0`, а его фраза завершает имя ссылки: «Входящие, 3
непрочитанных».

`sf-menu--rail` на корневом списке превращает меню в узкую колонку разделов
первого уровня: в строке видна только иконка или аватар, слова скрыты, но
остаются в имени ссылки. Счётчик переходит на иконку и встаёт в её верхний
угол так же, как [бейдж на якоре](/ru/components/feedback/badges/#бейдж-на-якоре)
шага `1`, с кольцом. Ветки в рейке не раскрываются. Компактная панель
[Меню администратора](/ru/sets/admin/admin-menu/) так же переносит
счётчик пункта на его иконку.

:::example {id="components/menu/compact" label="Счётчики и рейка"}
:::

### Группы разделов

`sf-menu-item--group`, `sf-menu-group-heading`, `sf-menu-group-label` • [классы](#классы)

Группа — заголовок над своими пунктами первого уровня, как в колонке
разделов сайта или настроек. Её пишут так:

```html
<li class="sf-menu-item sf-menu-item--group">
  <span class="sf-menu-group-heading" id="group-site">
    <span class="sf-menu-group-label">Сайт</span>
  </span>
  <ul class="sf-menu" aria-labelledby="group-site">
    <li class="sf-menu-item">…</li>
  </ul>
</li>
```

Пункты группы стоят без отступа, как строки первого уровня, а слова
заголовка — на одной линии со словами строк. В колонке заголовок высотой со
строку, тем же размером и начертанием шрифта, но приглушённым цветом
(`--sf-on-surface-variant`); между группами — небольшой зазор. Если группу можно свернуть,
заголовок — кнопка `<button class="sf-menu-group-heading">` с
`aria-expanded`: под указателем у неё лёгкая заливка, при фокусе — общее
кольцо фокуса. В конце строки может стоять цветная точка состояния
`.sf-dot` — перед счётчиком, а её слово для экранного диктора лежит рядом в
скрытом `.sf-menu-element-status`.

Скрипт классового меню групп не строит и не сворачивает: пункт с вложенным
списком он считает веткой. Группы из данных рисует и сворачивает
смарт-компонент [Меню](/ru/smart/navigation/menu/#группы-разделов), а эти
классы дают им вид.

:::example {id="components/menu/groups" label="Группы на классах"}
:::

## Состояния

### Текущий пункт

`sf-menu--documentation-tree`, `sf-menu--navigation`, `sf-menu-element--holds-current` • [справочник](#классы)

Ссылке текущей страницы добавьте `aria-current="page"`. Дерево документации
`sf-menu--documentation-tree` и навигация `sf-menu--navigation` выделяют такой
пункт плашкой навигации (`--sf-primary-container-active`) и средним
начертанием; вертикальное и горизонтальное меню без этих модификаторов его не
выделяют, атрибут нужен экранному диктору.

Путь к текущей странице отмечен одним знаком. Строка, которая ведёт к
текущей странице, но сама ею не является, — закрытая ветка, в списке которой
лежит текущая страница (её находят по разметке, а если списка в разметке нет —
по классу `sf-menu-element--holds-current`), — получает среднее начертание
подписи. Если у колонки есть своя рамка (`sf-menu--bordered` на корневом
списке: тонкая линия `--sf-outline-variant` со скруглением поверхности), на
рамке у такой строки лежит линия `--sf-primary` толщиной 2 px высотой со
строку. Стрелка ветки остаётся нейтральной: она только говорит, что под
строкой есть уровень. В рейке текущий пункт получает плашку, а пункт
со скрытой текущей страницей — ту же линию у начального края колонки.

В горизонтальном меню раздел первого уровня, который является текущей
страницей или содержит её, получает среднее начертание и линию 2 px под всем
пунктом — на нижней границе шапки, как у вкладок; с `sf-menu--indicator-fill`
на корневом списке вместо линии — плашка навигации, для шапки без нижней
границы. Открытая ветка получает нейтральную подложку выбора, никогда не
основной цвет. В панелях горизонтального меню каждая строка пути получает
среднее начертание и линию на начальной границе панели.

Столбец навигации сайта или документации держит до четырёх уровней.

В примере в середине текущая страница «Насосы» лежит в свёрнутой ветке
«Каталог»: линия на рамке колонки показывает, где она.

:::example {id="components/menu/state-current" label="Текущий пункт"}
:::

### Открытая и недоступная ветка

Класс `open` на пункте-ветке открывает подменю при загрузке; дальше его
переключает скрипт. Атрибут или класс `disabled` на ветке запрещает её
раскрывать и приглушает подпись. Недоступную ссылку лучше убрать из
навигации.

:::example {id="components/menu/states" label="Открытая и недоступная ветка"}
:::

## Доступность

- Оборачивайте меню в `<nav>` с `aria-label` или `aria-labelledby`. Не
  ставьте `role="menu"`: навигация остаётся списком ссылок.
- Ветка — кнопка с `aria-expanded` и `aria-controls`; скрипт держит их в
  актуальном состоянии.
- Текущей странице — `aria-current="page"`.

| Клавиша | Результат |
|:---|:---|
| `Enter` или `Пробел` на ветке | Открывает или закрывает подменю |
| `Escape` в горизонтальном меню | Закрывает текущую ветку и возвращает фокус на её кнопку |
| `Tab` | Переходит по ссылкам и веткам по порядку |

## Классы

| Что | Классы |
|:---|:---|
| Блок | `sf-menu` |
| Части | `sf-menu-element`, `sf-menu-element--holds-current`, `sf-menu-element--level-1`, `sf-menu-element--level-2`, `sf-menu-element--level-3`, `sf-menu-element--level-4`, `sf-menu-element-external`, `sf-menu-element-icon`, `sf-menu-element-status`, `sf-menu-element-text`, `sf-menu-element-wrap`, `sf-menu-group-heading`, `sf-menu-group-label`, `sf-menu-item`, `sf-menu-item--group`, `sf-menu-item--has-submenu`, `sf-menu-region`, `sf-menu-region-column`, `sf-menu-region-columns`, `sf-menu-region-foot`, `sf-menu-region-head`, `sf-menu-region-link`, `sf-menu-region-list`, `sf-menu-region-list--small`, `sf-menu-region-small` |
| Модификаторы | `sf-menu--documentation-tree`, `sf-menu--horizontal`, `sf-menu--rail` |

Классы и переменные собраны из CSS выпуска и обновляются вместе с ним.

## Переменные

### Настройка

Эти переменные — поверхность настройки компонента. Их имена стабильны: переименовать или убрать такую переменную можно только через журнал изменений, с предупреждением, как атрибут. Framework их не задаёт, поэтому значение можно поставить на сам компонент (`.sf-menu`) или на любого предка. Переменные действуют на спокойный вид; наведение, фокус, нажатие, недоступность и ошибка рисуются поверх, поэтому состояния остаются видны.

| Переменная | Что задаёт | По умолчанию |
|:---|:---|:---|
| `--sf-menu-background-color` | Заливка под всем списком; по умолчанию нет. | `transparent` |
| `--sf-menu-gap` | Расстояние между строками списка; у дерева документации своё, меньше. | `var(--sf-space-1/3)`; зависит от вида |
| `--sf-menu-item-color` | Цвет слов и значка строки в покое; у недоступной строки свой. | `var(--sf-on-surface)` |
| `--sf-menu-item-background-color` | Заливка строки в покое; у наведения и открытой ветки своя. | `var(--sf-transparent)` |
| `--sf-menu-item-border-color` | Цвет тонкой рамки строки в покое; у наведения и открытой ветки свой. | `var(--sf-surface-container)` |
| `--sf-menu-item-radius` | Скругление углов строки. | `var(--sf-radius--ui)` |
| `--sf-menu-submenu-background-color` | Заливка панели горизонтального меню; этим же цветом обведены счётчики в ней. | `var(--sf-surface-popup)`; зависит от orientation |
| `--sf-menu-submenu-border-color` | Цвет рамки панели горизонтального меню. | `var(--sf-outline-variant)`; зависит от orientation |
| `--sf-menu-submenu-radius` | Скругление углов панели горизонтального меню. | `var(--sf-radius--surface)`; зависит от orientation |
| `--sf-menu-sticky-top` | На каком расстоянии от верха окна останавливается закреплённое меню (`sticky`): высота закреплённой шапки над ним. | `0` |

```css
.sf-menu {
  --sf-menu-item-radius: 0;
}
```

### Устройство

Остальные переменные — внутренняя проводка компонента: модификаторы задают им значения, а части их читают. Их имена и устройство могут меняться в любом выпуске, поэтому проект их не задаёт. Значение по умолчанию — из базового правила блока (`.sf-menu`); переменную без него задают только модификаторы.

| Переменная | По умолчанию | Задаёт |
|:---|:---|:---|
| `--sf-menu--border-width` | не задана; задают модификаторы, например `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-px)` | `border-width`, `--sf-menu--line-border`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--gap` | не задана; задают модификаторы, например `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu)))`: `var(--sf-menu-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-menu--inset` | не задана; задают модификаторы, например `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--padding, calc(var(--sf-space-1/4) - var(--sf-px)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-inline`, `padding-inline-end`, `inset-inline-start`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--inset-block` | не задана; задают модификаторы, например `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--padding, var(--sf-space-1/4))` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--line-border` | не задана; задают модификаторы, например `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu)`: `var(--sf-menu--border-width, var(--sf-px))` | `inset-inline-start` |
| `--sf-menu--radius` | не задана; задают модификаторы, например `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`: `var(--sf-menu-horizontal-submenu--radius, var(--sf-menu-submenu-radius, var(--sf-radius--surface)))` | `border-radius`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--row-padding` | не задана; задают модификаторы, например `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))):not(.sf-menu--horizontal)`: `var(--sf-space-1/2)` | `--sf-menu-element--padding-inline-start`, `--sf-menu-element--padding-inline-end`, `padding-inline` |
| `--sf-menu--split-end` | не задана; задают модификаторы, например `.sf-menu-element > button.sf-icon-button`: `min(var(--sf-menu--split-grow) / 2, var(--sf-menu-element--padding-right, var(--sf-menu-element--padding-inline-end, var(--sf-space-1))))` | `margin-inline-start`, `margin-inline-end`, `padding-inline-end`, `margin-inline` |
| `--sf-menu--split-grow` | не задана; задают модификаторы, например `.sf-menu-element > button.sf-icon-button`: `calc(var(--sf-menu--split-plate) - var(--sf-menu-element--line-height, var(--sf-text-height-1)))` | `--sf-menu--split-end`, `margin-inline-start` |
| `--sf-menu--split-plate` | не задана; задают модификаторы, например `.sf-menu-element > button.sf-icon-button`: `var(--sf-ui-1--control-height)` | `--sf-menu--split-grow`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-menu--split-toggle` | не задана; задают модификаторы, например `.sf-menu.sf-menu:not(.sf-menu--horizontal):not(.sf-menu--horizontal .sf-menu) > .sf-menu-item > .sf-menu-element > a.sf-menu-element-wrap + button.sf-icon-button`: `calc(var(--sf-menu-element--line-height, var(--sf-text-height-1)) + var(--sf-menu-element--padding-top, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + var(--sf-menu-element--padding-bottom, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + 2 * var(--sf-menu--wrap-padding-block, calc(var(--sf-px) * 0)) + 2 * var(--sf-menu-element--border-width, var(--sf-px)))` | `margin-left`, `margin-right`, `min-width`, `min-inline-size`, `margin-inline` |
| `--sf-menu--step-1` | не задана; задают модификаторы, например `.sf-menu-item:has(> .sf-menu-element--level-1)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-2` | не задана; задают модификаторы, например `.sf-menu-item:has(> .sf-menu-element--level-2)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-3` | не задана; задают модификаторы, например `.sf-menu-item:has(> .sf-menu-element--level-3)`: `var(--sf-space-1)` | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--wrap-padding-block` | не задана; задают модификаторы, например `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu--wrap-padding-inline` | не задана; задают модификаторы, например `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `var(--sf-space-1/2)` | `padding-inline`, `padding-inline-start` |
| `--sf-menu-element--background-color` | не задана; задают модификаторы, например `.sf-menu-element`: `var(--sf-menu-item-background-color, var(--sf-transparent))` | `background-color`, `--sf-surface-place-fill` |
| `--sf-menu-element--border-color` | не задана; задают модификаторы, например `.sf-menu-element`: `var(--sf-menu-item-border-color, var(--sf-surface-container))` | `border-color` |
| `--sf-menu-element--border-width` | не задана; задают модификаторы, например `.sf-menu-element`: `var(--sf-px)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-end`, `padding-inline-start`, `border-top-width`, `border-block-start-width`, `border-bottom-width`, `border-block-end-width`, `border-inline-start-width`, `border-inline-end-width`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `height`, `block-size`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--color` | не задана; задают модификаторы, например `.sf-menu-element`: `var(--sf-menu-item-color, var(--sf-on-surface))` | `--sf-icon--color`, `color` |
| `--sf-menu-element--font-size` | не задана; задают модификаторы, например `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-menu-element--font-weight` | не задана; задают модификаторы, например `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-head`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-menu-element--gap` | не задана; задают модификаторы, например `.sf-menu-element`: `var(--sf-space-1/3)` | `gap`, `margin-inline-start` |
| `--sf-menu-element--line-height` | не задана; задают модификаторы, например `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`: `var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `height`, `block-size`, `--sf-menu--split-grow`, `margin-top`, `margin-bottom`, `margin-block`, `--sf-menu-element--padding-right`, `--sf-menu--wrap-padding-block`, `margin-left`, `margin-right`, `--sf-menu--split-toggle`, `margin-inline` |
| `--sf-menu-element--padding-block` | не задана; задают модификаторы, например `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-link`: `calc((var(--sf-ui-1/2--control-height) - var(--sf-text-height-1)) / 2)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-bottom` | не задана; задают модификаторы, например `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc(var(--sf-px) * 0)` | `padding-bottom`, `padding-block-end`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-inline-end` | не задана; задают модификаторы, например `.sf-menu.sf-menu--horizontal .sf-menu .sf-menu-element`: `var(--sf-space-1/2)` | `padding-inline-end`, `--sf-menu--split-end`, `padding-inline` |
| `--sf-menu-element--padding-inline-start` | не задана; задают модификаторы, например `.sf-menu-element--level-1`: `var(--sf-menu--row-padding, var(--sf-space-1))` | `padding-inline-start`, `margin-inline-start` |
| `--sf-menu-element--padding-right` | не задана; задают модификаторы, например `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)` | `padding-inline-end`, `--sf-menu--split-end` |
| `--sf-menu-element--padding-top` | не задана; задают модификаторы, например `.sf-menu.sf-menu--documentation-tree .sf-menu-element`: `calc(var(--sf-px) * 0)` | `padding-top`, `padding-block-start`, `margin-top`, `margin-block-start`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--radius` | не задана; задают модификаторы, например `.sf-menu-element`: `var(--sf-menu-item-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-menu-group-heading--border-width` | не задана; задают модификаторы, например `.sf-menu-group-heading`: `var(--sf-px)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-menu-item--background-color` | не задана; задают модификаторы, например `.sf-menu .sf-menu-item`: `transparent` | `background-color` |
| `--sf-menu-item--gap` | не задана; задают модификаторы, например `.sf-menu .sf-menu-item`: `var(--sf-space-1/3)` | `gap` |
| `--sf-menu-path--block-end` | не задана; задают модификаторы, например `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:last-child > .sf-menu-element`: `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius, calc(var(--sf-px) * 0)) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `bottom`, `inset-block` |
| `--sf-menu-path--block-start` | не задана; задают модификаторы, например `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:first-child > .sf-menu-element`: `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius-block-start, var(--sf-menu--radius, calc(var(--sf-px) * 0))) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))` | `top`, `inset-block` |

## См. также

- [Контекстное меню](/ru/components/navigation/context-menu/)
- [Хлебные крошки](/ru/components/navigation/breadcrumbs/)
- [Меню — смарт-компонент](/ru/smart/navigation/menu/)
- [Меню администратора — смарт-компонент](/ru/sets/admin/admin-menu/)
