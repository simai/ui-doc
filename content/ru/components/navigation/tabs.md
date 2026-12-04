---
title: "Вкладки"
description: "Переключает связанные разделы содержимого на одной странице без перехода."
profile: reference
---

# Вкладки

:badge[sf-tabs]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Вкладки показывают один из нескольких связанных разделов на месте, без
перехода на другую страницу. Пункты короткие и относятся к одному объекту;
для этапов процесса с порядком берите [шаги](/ru/components/navigation/step/).

## Пример

:::example {id="components/tabs/overview" label="Вкладки с подчёркиванием"}
:::

## Разметка

Минимальную разметку показывает пример выше. Части вложены так:
`sf-tabs` → `sf-tabs-top-container` → список `sf-tabs-top` с пунктами, и
рядом — `sf-tabs-main-container` с панелями `sf-tabs-main-tab`.

- Корень `sf-tabs` с утилитами `flex flex-col`; вид и размер задают
  модификаторы корня.
- `sf-tabs-top-container` (утилита `flex`) рисует нижнюю линию под пунктами.
- `sf-tabs-top` с утилитой `flex` и `aria-label` — список пунктов; пункты
  стоят прямо в нём.
- Пункт — кнопка `sf-button` (или `sf-icon-button`) с видом, схемой и
  размером кнопки, обычно `sf-button--default sf-button--primary
  sf-button--size-1`; подпись — в `sf-button-text-container`. Вид вкладок
  перекрашивает кнопки сам, иконку и подпись пункт раскладывает сам: утилиты
  `flex items-cross-center` на кнопке не нужны.
- Панели `sf-tabs-main-tab` в `sf-tabs-main-container` связываются с
  пунктами по порядку: пунктов и панелей поровну.
- Строка пунктов не переносится и не прокручивается: пункты, которые не
  помещаются, уходят в кнопку «Ещё (n)» в конце строки. Выбранный пункт
  всегда остаётся в строке, порядок пунктов не меняется.

## Варианты

### Вид

`sf-tabs--underline`, `sf-tabs--pills` • [справочник](#классы)

У вкладок два вида. Линия — вид по умолчанию, без модификатора
(`sf-tabs--underline` называет его явно): текстовые пункты встык, под
выбранным — линия по буквам подписи. Это основной вид для разделов страницы
и карточки. Плашка, `sf-tabs--pills`, — пункты в 4 px друг от друга;
выбранный залит мягким основным цветом (`--sf-primary-container`), остальные
— текст без заливки и рамки, который подсвечивается лишь под указателем.
Плашка подходит фильтрам и переключению периода.

Выбранная подпись полужирная, но ширину пункта не меняет: соседи при выборе
не сдвигаются.

:::example {id="components/tabs/appearance" label="Линия и плашка"}
:::

### Размер

`sf-tabs--size-1-2`, `sf-tabs--size-1`, `sf-tabs--size-2` • [справочник](#классы)

Размер вкладок — ступень лестницы кнопок: модификатор на корне задаёт
размер текста, поля и промежуток до иконки, а кнопкам пунктов дайте тот же
размер (`sf-button--size-1/2`, `sf-button--size-1`, `sf-button--size-2`).
Пункт ступени 1 — 40 px в высоту, как кнопка того же размера.

:::example {id="components/tabs/sizes" label="Три размера"}
:::

### Расположение

`sf-tabs--vertical` • [справочник](#классы)

По умолчанию пункты стоят строкой над панелями. `sf-tabs--vertical` ставит
их столбцом рядом с панелью — для настроек с длинным списком разделов. Корню
дайте утилиты `flex flex-row`, списку — `flex flex-col`; стрелки клавиатуры
тогда работают вверх и вниз.

:::example {id="components/tabs/orientation" label="Расположение"}
:::

### Только иконки

Пункт может быть кнопкой-иконкой `sf-icon-button` — для компактной панели
инструментов. У каждой обязателен `aria-label`, иконка скрыта через
`aria-hidden="true"`.

:::example {id="components/tabs/icons" label="Вкладки-иконки"}
:::

## Состояния

### Выбрана

Выбранный пункт и его панель получают класс `selected`, остальные панели —
`hidden`. Начальную вкладку задаёт атрибут `data-active-index` на корне —
номер с нуля — или класс `selected` на пункте; без них открыта первая.
Скрипт держит `data-active-index` равным открытой вкладке, а смена атрибута
переключает её.

:::example {id="components/tabs/state-selected" label="Открыта вторая вкладка"}
:::

### Недоступна

Атрибут `disabled` на кнопке (или класс `disabled`, или
`aria-disabled="true"`) запрещает выбирать пункт: клик и стрелки его
пропускают.

:::example {id="components/tabs/disabled" label="Недоступная вкладка"}
:::

### Фокус

Пункт в фокусе получает кольцо кнопки по `:focus-visible`. В примере фокус
показан классом `focus-visible`, который CSS кнопки читает наравне с
псевдоклассом.

:::example {id="components/tabs/state-focus" label="Пункт в фокусе"}
:::

## Применение

### Прежние имена

Прежние имена работают до 2027-01-01 и отмечаются в `SF.deprecations`.

| Было | Стало |
|:---|:---|
| `sf-tabs` без модификатора — залитые кнопки | Вида нет: без модификатора вкладки рисуют линию |
| `sf-tabs--full` | Линия; пункты делят строку поровну, каждый не уже своей подписи |
| `sf-tab` с `nav > ul > li` и частями `sf-tab-inactive` / `sf-tab-active` | `sf-tabs` с кнопками в `sf-tabs-top` |
| `data-active` на корне `sf-tab` | `data-active-index` на корне или класс `selected` на пункте |
| `SF.Tab` | `SF.Tabs.init()` и `SF.Tabs.activate()` |
| событие `sf:tab-change` | у классовых вкладок события нет: следите за `data-active-index` или возьмите `<sf-tabs>` с событием `sf-tabs-change` |

Прежний адрес страницы одиночной вкладки ведёт сюда.

## Доступность

Скрипт расставляет роли и связи сам:

- `sf-tabs-top` получает `role="tablist"` и `aria-orientation`
  (`vertical` у `sf-tabs--vertical`); `aria-label` с корня переносится на
  список, если у списка его нет;
- пункты получают `role="tab"`, `aria-selected`, `aria-controls` и имя из
  подписи, панели — `role="tabpanel"`, `aria-labelledby` и `tabindex="0"`;
- в порядке Tab остаётся только выбранный пункт.

Клавиши: стрелки влево и вправо (у вертикальных — вверх и вниз) выбирают
соседний доступный пункт и сразу открывают его, при письме справа налево —
зеркально; Home и End — первый и последний; Enter и пробел нажимают кнопку.
Каждой группе вкладок дайте своё имя через `aria-label`.

## JavaScript

Скрипт подключается сам и обслуживает каждый `.sf-tabs`, в том числе
добавленный позже. Он следит за пунктами и панелями: новые пары можно
добавлять без повторной инициализации. Корни, которые отрисовал
смарт-компонент `<sf-tabs>`, он пропускает. Событий переключения скрипт не
отправляет; событие `sf-tabs-change` даёт смарт-компонент.

:::example {id="components/tabs/dynamic" label="Добавление вкладки"}
:::

`SF.Tabs.activate(root, index)` открывает вкладку по номеру,
`SF.Tabs.init(target)` подключает корни внутри `target` и пересчитывает
изменённую разметку. Компонент регистрирует класс `Tabs`: `SF.Loader`
появляется к событию `sf-loader-init` на `window`, а
`SF.Loader.ready('Tabs', callback)` вызывает `callback`, когда скрипт
загружен.

:::example {id="components/tabs/activate" label="Вкладка из кода" preview=sandbox}
:::

## Классы

| Что | Классы |
|:---|:---|
| Блок | `sf-tabs` |
| Части | `sf-tabs-count`, `sf-tabs-errors`, `sf-tabs-icon-only`, `sf-tabs-main-container`, `sf-tabs-more`, `sf-tabs-more-errors`, `sf-tabs-name`, `sf-tabs-overflowed`, `sf-tabs-said`, `sf-tabs-settings`, `sf-tabs-settings-handle`, `sf-tabs-settings-label`, `sf-tabs-settings-list`, `sf-tabs-settings-pin`, `sf-tabs-settings-row`, `sf-tabs-squeezed`, `sf-tabs-top`, `sf-tabs-top-container`, `sf-tabs-top-container--tools` |
| Модификаторы | `sf-tabs--edge-fade`, `sf-tabs--overflow-more`, `sf-tabs--overflow-wrap`, `sf-tabs--pills`, `sf-tabs--sticky`, `sf-tabs--underline`, `sf-tabs--vertical` |
| Размеры | `sf-tabs--size-1`, `sf-tabs--size-1-2`, `sf-tabs--size-2` |

Классы и переменные собраны из CSS выпуска и обновляются вместе с ним.

## Переменные

### Настройка

Эти переменные — поверхность настройки компонента. Их имена стабильны: переименовать или убрать такую переменную можно только через журнал изменений, с предупреждением, как атрибут. Framework их не задаёт, поэтому значение можно поставить на сам компонент (`.sf-tabs`) или на любого предка. Переменные действуют на спокойный вид; наведение, фокус, нажатие, недоступность и ошибка рисуются поверх, поэтому состояния остаются видны.

| Переменная | Что задаёт | По умолчанию |
|:---|:---|:---|
| `--sf-tabs-color` | Цвет подписи и значка вкладки в покое у видов `underline` и `full`; у выбранной вкладки — свой. | `var(--sf-on-surface-variant)`; зависит от вида |
| `--sf-tabs-indicator-color` | Цвет линии под выбранной вкладкой у вида `underline`. | `var(--sf-primary)`; зависит от вида |
| `--sf-tabs-indicator-width` | Толщина линии под буквами выбранной вкладки в виде underline; высота вкладки не меняется. | `calc(var(--sf-px) * 2)`; зависит от вида, размера |
| `--sf-tabs-border-color` | Цвет разделителя под рядом вкладок; у видов `pills`, `full` и вертикальных вкладок его нет. | `var(--sf-outline-variant)`; зависит от вида |
| `--sf-tabs-border-width` | Толщина разделителя под рядом вкладок; ряд `underline` стоит на нём. | `var(--sf-px)`; зависит от вида |
| `--sf-tabs-gap` | Промежуток между вкладками: в виде «линия» нет — вкладки стоят вплотную, между плашками --sf-space-1, между строками вертикальных вкладок --sf-space-1/4. | `var(--sf-space-0)`; зависит от вида, размера |
| `--sf-tabs-padding-inline` | Боковой отступ вкладки в видах «линия» и vertical; у подписи его нет, поэтому линия шириной с буквы. Линия: отступ кнопки размера вкладок (--sf-ui-N--space-x, где N — размер); у первой вкладки нет отступа в начале, у последней — в конце, если строка не делится поровну (fit). Vertical: --sf-space-1, как у колонки меню. | `var(--sf-ui-1--space-x)`; зависит от вида, размера |
| `--sf-tabs-sticky-top` | На каком расстоянии от верха окна останавливается прилипающий ряд вкладок (sticky): высота закреплённой шапки над ним. | `var(--sf-0)` |

```css
.sf-tabs {
  --sf-tabs-color: var(--sf-on-surface-variant);
}
```

### Устройство

Остальные переменные — внутренняя проводка компонента: модификаторы задают им значения, а части их читают. Их имена и устройство могут меняться в любом выпуске, поэтому проект их не задаёт. Значение по умолчанию — из базового правила блока (`.sf-tabs`); переменную без него задают только модификаторы.

| Переменная | По умолчанию | Задаёт |
|:---|:---|:---|
| `--sf-tabs--bar-pad` | не задана; задают модификаторы, например `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs, .sf-tabs:has(> .sf-tabs-top-container.sf-bar)):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `calc(var(--sf-ui-1--space-y-tightness-default) + var(--sf-bar--gap, var(--sf-space-1/3)))` | `--sf-button--padding-top`, `--sf-button--padding-bottom`, `--sf-icon-button--padding-top`, `--sf-icon-button--padding-bottom` |
| `--sf-tabs--fade` | не задана; задают модификаторы, например `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-space-2)` | `--sf-tabs--fade-start`, `--sf-tabs--fade-end`, `mask-image`, `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--fade-end` | не задана; задают модификаторы, например `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-right`, `--sf-tabs--fade-left` |
| `--sf-tabs--fade-left` | не задана; задают модификаторы, например `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-start)` | `mask-image` |
| `--sf-tabs--fade-right` | не задана; задают модификаторы, например `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-end)` | `mask-image` |
| `--sf-tabs--fade-start` | не задана; задают модификаторы, например `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--focus-ink` | не задана; задают модификаторы, например `.sf-tabs-top .sf-button`: `var(--sf-on-surface)` | `--sf-focus--color` |
| `--sf-tabs--icon-gap` | не задана; задают модификаторы, например `.sf-tabs.sf-tabs--size-1-2:is(.sf-tabs--underline, .sf-tabs--vertical, :not(.sf-tabs--pills)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-ui-1/2--text-space-x)` | `-moz-column-gap`, `column-gap` |
| `--sf-tabs--icon-line` | не задана; задают модификаторы, например `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))).sf-tabs--size-1-2 > .sf-tabs-top-container > .sf-tabs-top .sf-icon-button`: `var(--sf-text-height-1/2)` | `width`, `inline-size` |
| `--sf-tabs--line-drop` | не задана; задают модификаторы, например `.sf-tabs:is(.sf-tabs--underline, :not(.sf-tabs--pills):not(.sf-tabs--vertical)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-button--padding-bottom)` | `bottom`, `inset-block-end` |
| `--sf-tabs--narrow` | не задана; задают модификаторы, например `.sf-tabs-top-container > .sf-tabs-top`: `1` | — |
| `--sf-tabs--padding-inline` | не задана; задают модификаторы, например `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-tabs-padding-inline, var(--sf-ui-1--space-x))` | `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `flex` |
| `--sf-tabs-top--gap` | не задана; задают модификаторы, например `.sf-tabs.sf-tabs--full > .sf-tabs-top-container > .sf-tabs-top`: `0` | `gap` |
| `--sf-tabs-top--margin` | не задана; задают модификаторы, например `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top`: `0 0 calc(var(--sf-tabs-border-width, var(--sf-tabs--border-width, var(--sf-px))) * -1) 0` | `margin` |
| `--sf-tabs-top-container--border-color` | не задана; задают модификаторы, например `.sf-tabs--pills > .sf-tabs-top-container`: `transparent` | `border-color` |
| `--sf-tabs-top-container--border-width` | не задана; задают модификаторы, например `.sf-tabs--pills > .sf-tabs-top-container`: `0` | `border-width` |
| `--sf-tabs-top-container--padding-bottom` | не задана; задают модификаторы, например `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-bottom` |
| `--sf-tabs-top-container--padding-inline-end` | не задана; задают модификаторы, например `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-end` |
| `--sf-tabs-top-container--padding-inline-start` | не задана; задают модификаторы, например `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-start` |
| `--sf-tabs-top-container--padding-top` | не задана; задают модификаторы, например `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-top` |

## См. также

- [Шаги](/ru/components/navigation/step/)
- [Вкладки](/ru/smart/navigation/tabs/)
