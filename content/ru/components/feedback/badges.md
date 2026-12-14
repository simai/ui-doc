---
title: "Бейджи"
description: "Показывает рядом с объектом короткий статус, категорию или счётчик."
profile: reference
---

# Бейджи

:badge[sf-badge]{value=1.15.1 variant=outline scheme=on-surface size=1/2}

Бейдж показывает короткий статус, категорию или счётчик рядом с объектом. Он
дополняет основное содержимое и не заменяет кнопку, фильтр или
[уведомление](/ru/components/feedback/alerts/); для статуса без текста
подходит [точка состояния](/ru/components/feedback/dot/).

## Пример

:::example {id="components/badges/basic" label="Бейдж статуса"}
:::

## Разметка

Минимальную разметку показывает пример выше. Части вложены так:
`sf-badge` → `sf-badge-text-container` → `sf-badge-text`; иконка — `sf-icon`
в `sf-badge-icon-container`.

- На блоке `sf-badge` — один класс вида, один класс цвета и размер. Без
  классов вида и цвета бейдж залит вспомогательным цветом текста, без размера
  берёт ступень `1/3`.
- Текст — в `sf-badge-text`: он не переносится и обрезается многоточием, если
  бейджу не хватает места.
- Иконка необязательна и ставится до или после текста.

Ещё классы, которые меняют бейдж:

- `sf-badge--line-text` — бейдж по строке соседнего текста: высота — строка
  этого текста, число — его кегль, без своего размера. Одна цифра — круг
  высотой в строку.
- `sf-badge--disabled` — бейдж внутри элемента, которым сейчас нельзя
  пользоваться (карточка выбора, строка меню): он берёт цвета недоступного
  состояния при любом виде.
- `sf-badge--dot` — бейдж на якоре без числа: точка ступени якоря.
- `sf-badge-spinner` — место спиннера вместо иконки, пока работа идёт;
  размер бейджа при этом не меняется.

## Варианты

### Вид

`sf-badge--main`, `sf-badge--tonal`, `sf-badge--outline` • [справочник](#классы)

По умолчанию бейдж серый тональный: спокойная заливка цвета `neutral` —
так выглядит и бейдж без класса вида. `sf-badge--tonal` с ролью или статусом
красит заливку в их цвет. `sf-badge--outline` — только граница, для отметки
рядом с заголовком: версия, тип. `sf-badge--main` — сплошная заливка, только
для счётчика внимания со статусом ошибки (`sf-badge--main sf-badge--error`);
с другим цветом `main` рисуется как тональный.

:::example {id="components/badges/types" label="Виды бейджа"}
:::

### Цвет

`sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary` • [справочник](#классы)

Цвет берётся из ролей темы: `sf-badge--neutral`, `sf-badge--primary`,
`sf-badge--secondary`, `sf-badge--tertiary`, `sf-badge--on-surface` и статусы
`sf-badge--info`, `sf-badge--success`, `sf-badge--warning`, `sf-badge--error`.
Статус выбирайте по смыслу, а не по желаемому цвету. У `on-surface` нет
тонального вида.

:::example {id="components/badges/overview" label="Цвета бейджа в каждом виде"}
:::

### Цвет из палитры

`sf-badge--<оттенок>` • [справочник](#классы)

Цвет, который приходит из данных, — раздел каталога, метка проекта, — берите
только из [статической палитры](/ru/guide/colour/palettes/#статическая-палитра),
классом оттенка: `sf-badge--teal`, `sf-badge--pink`, `sf-badge--violet` — для
любого из шестнадцати имён от `red` до `gray`. Класс сам ставит заливку —
оттенок 50 на ступени заливки 24 (`--sf-teal-50--alfa-24`) — и текст
`--sf-on-surface`, так что бейдж читается одинаково в светлой и тёмной теме.
Свой код цвета (`#00838f`) в бейдж не ставьте, а статусы — успех, ошибку —
оставьте классам статуса: при классе статуса оттенок не действует. Разметка —
на вкладке HTML.

:::example {id="components/badges/palette" label="Бейджи цветом из палитры"}
:::

### Размер

`sf-badge--size-1/3`, `sf-badge--size-1/2`, `sf-badge--size-1` • [справочник](#классы)

Три ступени — `sf-badge--size-1/3`, `sf-badge--size-1/2` и `sf-badge--size-1`
— высотой 24, 28 и 32 px на компьютере и на телефоне; кегль, отступы и иконка
меняются вместе. Бейджи одного размера одной высоты в любом виде, поэтому
`tonal`, `outline` и `main` рядом стоят ровно. Берите ступень окружающих
элементов управления. Счётчик из одной цифры — всегда круг: добавьте
`sf-badge--figure`, и ширина бейджа станет равна высоте.

:::example {id="components/badges/sizes" label="Размеры бейджа"}
:::

Отступ текста от края — `--sf-space-1/2`: 12 px на компьютере и 8 px на телефоне, как у всей линейки отступов; плотный `sf-badge--tight` — свой отступ размера.

:::example {id="components/badges/tight" label="Плотный бейдж рядом с обычным"}
:::

### В строке текста

`sf-badge--line-1/2`, `sf-badge--line-1`, `sf-badge--line-2` • [справочник](#классы)

Классы `sf-badge--line-1/2`, `sf-badge--line-1` и `sf-badge--line-2` ставят
бейдж в строку текста той же ступени: бейдж получает высоту строки, а надпись —
кегль на ступень меньше и не добавляет вертикальных отступов. Так строка
таблицы или ряд полей сохраняет свою высоту.

:::example {id="components/badges/line" label="Бейдж в строке текста"}
:::

### Иконки

Иконка в `sf-badge-icon-container` стоит в логическом начале или конце бейджа
и берёт цвет и размер бейджа. Бейдж из одной иконки и сокращённый счётчик
получают полный текст в `sr-only`. `sf-badge--icon-only` оставляет одну
иконку: бейдж становится квадратным, а текст остаётся скрытой копией —
именем бейджа.

:::example {id="components/badges/icons" label="Бейджи с иконками"}
:::

### Бейдж на якоре

Счётчик или точку ставят внутрь якоря, и Framework сам ставит их на место:
утилиты положения не нужны. Якорь — аватар `sf-avatar`, кнопка-иконка
`sf-icon-button` или обёртка `sf-badge-anchor` вокруг иконки или любого
другого элемента. Бейдж — прямой потомок якоря:

```html
<span class="sf-badge sf-badge--anchored" data-count="3"></span>
```

Центр бейджа лежит в верхнем конце якоря (справа, при письме справа налево —
слева). У круглого якоря это точка окружности под 45°, у скруглённого — та же
точка дуги угла, у квадратного — сам угол. Бейдж перекрывает якорь и выходит
за него не больше чем на половину своего размера. Индикатор статуса аватара
остаётся в нижнем конце.

:::example {id="components/badges/anchored" label="Бейдж на якоре"}
:::

Иконку оборачивают в `sf-badge-anchor`: текст глифа — его лигатура, поэтому
бейдж не ставят внутрь `sf-icon`. Шаг обёртки — `sf-badge-anchor--size-1/3`,
`--size-1/2`, `--size-1`, `--size-2` или `--size-3` (без класса — `1`); форма —
`sf-badge-anchor--square` (по умолчанию), `--rounded` (радиус элементов
управления) или `--round`. Так же обёртка служит якорем для элемента пакета.

:::example {id="components/badges/anchor-wrapper" label="Обёртка вокруг иконки"}
:::

| Атрибут | Что делает |
|:---|:---|
| `data-count` | Целое число. `0`, пустое или отрицательное значение прячет бейдж. |
| `data-dot` | Точка без числа: есть новое. Показывается, когда `data-count` не задан. |
| `data-cap` | Порог, по умолчанию `99`: число больше порога показывается как `99+`. |
| `data-label` | Свои слова. Для точки — её текстовый эквивалент, для счёта — формы множественного числа через `\|` с `{count}` на месте числа: `{count} заявка\|{count} заявки\|{count} заявок`. |

Скрипт компонента `SF.AnchoredBadge` следит за такими бейджами сам, в том числе
за добавленными и изменёнными позже: странице достаточно менять атрибуты.
`SF.AnchoredBadge.init(scope)` обрабатывает поддерево сразу, `update(badge)` —
один бейдж. На странице работает один такой скрипт, сколько бы элементов его ни
подключали: имя владельца пишется, только когда меняется, и фраза не
дописывается второй раз.

Размер бейджа задаёт шаг якоря:

| Шаг якоря | Счётчик | Точка | Кольцо |
|:---|:---|:---|:---|
| `1/4`, `1/3` | рисуется точкой | 6px | 1px |
| `1/2` | рисуется точкой | 8px | 2px |
| `1` | высота 16px | 12px | 2px |
| `2` | высота 16px | 12px | 2px |
| `3` | высота 16px | 16px | 2px |

Значения — при корневом размере шрифта 16px. Шаг кнопки-иконки и обёртки —
её размер `--size-N`. Аватары `1/4` и `1/3` и аватары по строке текста
`--line-1/2` и `--line-1` получают шаг `1/3`, аватар `1/2` и `--line-2` — шаг
`1/2`. Число на якоре `1/3` и `1/2` рисуется точкой и остаётся в доступном
имени и во всплывающей подсказке. Цифры табличные: один знак — круг, два и три
— бейдж растёт вширь.

Счётчик и точка на якоре всегда окрашены ролью ошибки — заливка `--sf-error`,
цифры `--sf-on-error`, в светлой и тёмной теме: число на якоре — это
внимание. Классы цвета бейджа на якоре цвет не меняют.

От якоря бейдж отделяет кольцо
цвета поверхности под якорем. Цвет кольца — `--sf-badge-ring-color`, если её
задала страница; иначе цвет поднятой поверхности Framework — выпадающего
списка, контекстного меню, подменю, панели админ-меню, шторки, поповера,
модального окна или тоста; иначе поверхность страницы `--sf-surface-page`.
Кольцо верно в светлой и тёмной теме.

Смарт-элементы [Аватар](/ru/smart/content/avatar/),
[Иконки](/ru/smart/content/icons/) и
[Кнопки с иконкой](/ru/smart/actions/icon-buttons/) рисуют такой бейдж
по входам `badge-count`, `badge-dot`, `badge-cap` и `badge-label`. В
[меню-рейке](/ru/components/navigation/menu/#счётчик-и-рейка)
счётчик строки переходит на её иконку.

## Доступность

- Бейдж — неинтерактивный текст: он не получает фокус и не имеет роли.
- Смысл передаёт текст; цвет его только поддерживает.
- Декоративную иконку скрывайте через `aria-hidden="true"`. У бейджа из одной
  иконки или сокращения вроде «99+» полный текст лежит в `sr-only`, а видимая
  часть скрыта от экранного диктора.
- Счётчику нужен контекст: «3 новых сообщения», а не «3». Задайте его соседним
  текстом или через `sr-only`.
- Бейдж на якоре называет себя сам: цифры и точка скрыты от экранного
  диктора, а фраза добавляется к `aria-label` якоря или ссылки и кнопки вокруг:
  «Анна Белова, 3 непрочитанных». Точка читается «есть новое», на английской
  странице — "3 unread" и "new". В имени всегда точное число, и при `99+`.
- Если значение меняется на глазах у пользователя, объявление задаёт
  окружающая область с `aria-live` или `role="status"`.

## Классы

| Что | Классы |
|:---|:---|
| Блок | `sf-badge` |
| Части | `sf-badge-anchor`, `sf-badge-anchor--round`, `sf-badge-anchor--rounded`, `sf-badge-anchor--size-1`, `sf-badge-anchor--size-1/2`, `sf-badge-anchor--size-1/3`, `sf-badge-anchor--size-2`, `sf-badge-anchor--size-3`, `sf-badge-anchor--square`, `sf-badge-anchored-text`, `sf-badge-divider`, `sf-badge-icon-container`, `sf-badge-spinner`, `sf-badge-text`, `sf-badge-text-container`, `sf-badge-value`, `sf-badge-value-label` |
| Модификаторы | `sf-badge--anchored`, `sf-badge--disabled`, `sf-badge--dot`, `sf-badge--error`, `sf-badge--figure`, `sf-badge--icon-only`, `sf-badge--info`, `sf-badge--line-1`, `sf-badge--line-1/2`, `sf-badge--line-2`, `sf-badge--line-text`, `sf-badge--main`, `sf-badge--neutral`, `sf-badge--on-surface`, `sf-badge--outline`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--success`, `sf-badge--tertiary`, `sf-badge--tight`, `sf-badge--tonal`, `sf-badge--warning` |
| Размеры | `sf-badge--size-1`, `sf-badge--size-1/2`, `sf-badge--size-1/3` |

Классы и переменные собраны из CSS выпуска и обновляются вместе с ним.

## Переменные

### Настройка

Эти переменные — поверхность настройки компонента. Их имена стабильны: переименовать или убрать такую переменную можно только через журнал изменений, с предупреждением, как атрибут. Framework их не задаёт, поэтому значение можно поставить на сам компонент (`.sf-badge`) или на любого предка. Переменные действуют на спокойный вид; наведение, фокус, нажатие, недоступность и ошибка рисуются поверх, поэтому состояния остаются видны.

| Переменная | Что задаёт | По умолчанию |
|:---|:---|:---|
| `--sf-badge-background-color` | Заливка бейджа; она сильнее и класса оттенка sf-badge--<оттенок> (класс рисует тон 50 на шаге заливки 24). | `var(--sf-surface-container)`; зависит от вида, схемы, статуса, hue |
| `--sf-badge-color` | Цвет текста и значка; он сильнее и класса оттенка sf-badge--<оттенок> (класс рисует --sf-on-surface). | `var(--sf-on-surface)`; зависит от вида, схемы, статуса, hue |
| `--sf-badge-border-color` | Цвет рамки; виден, когда задана толщина рамки. В покое по умолчанию — графический цвет тонального края: он рисуется только там, где край просит место (инверсное место), а при толщине по умолчанию 0 не виден. | `var(--sf-on-neutral-container-graphic)`; зависит от вида, схемы, статуса |
| `--sf-badge-border-width` | Толщина рамки со всех сторон, длина. Рамка рисуется внутри размера бейджа: отступ уступает ей свою ширину, поэтому бейдж одного размера одной высоты с рамкой и без неё. | `0`; зависит от вида |
| `--sf-badge-radius` | Скругление углов. | `var(--sf-radius-circle)` |
| `--sf-badge-padding-inline` | Отступ до и после текста: по умолчанию --sf-space-1/2 на любом размере; sf-badge--tight (sf-badge tight) берёт --sf-space-1/3; одна цифра и счётчик на классах берут --sf-space-1/4, чтобы цифра оставалась кругом; бейдж только со значком (sf-badge--icon-only) берёт вертикальный отступ и остаётся квадратом. | `var(--sf-space-1/2)`; зависит от размера, tight |
| `--sf-badge-padding-block` | Отступ над и под текстом. | `var(--sf-ui-1/3--space-y-tightness-low)`; зависит от размера |
| `--sf-badge-gap` | Расстояние между значком и текстом; у значка с именем и значением — расстояние по обе стороны от разделителя, там это `--sf-space-1/3`. | `var(--sf-space-1/4)` |
| `--sf-badge-ring-color` | Кольцо, которое отделяет бейдж на аватаре, иконке или кнопке-иконке от якоря: цвет поверхности, на которой стоит якорь. Поверхности Framework (меню, списки, шторки, модальные окна, тосты) задают свой; задайте её там, где страница рисует собственную поверхность. | `var(--sf-surface-place)` |
| `--sf-badge-divider-color` | Разделитель толщиной в один пиксель между именем и значением в одном значке («sf-wizard | 1.5.3»): цвет рамки значка у значка с рамкой, `--sf-outline` у залитого. | `var(--sf-outline)`; зависит от вида, схемы, статуса |

```css
.sf-badge {
  --sf-badge-radius: 0;
}
```

### Устройство

Остальные переменные — внутренняя проводка компонента: модификаторы задают им значения, а части их читают. Их имена и устройство могут меняться в любом выпуске, поэтому проект их не задаёт. Значение по умолчанию — из базового правила блока (`.sf-badge`); переменную без него задают только модификаторы.

| Переменная | По умолчанию | Задаёт |
|:---|:---|:---|
| `--sf-badge--anchor-border` | не задана; задают модификаторы, например `.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-width, var(--sf-a0))` | `--sf-badge--anchored-inset`, `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchor-radius` | не задана; задают модификаторы, например `.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-right-radius, var(--sf-avatar-radius, var(--sf-radius-circle)))` | `--sf-badge--anchored-inset` |
| `--sf-badge--anchored-count` | не задана; задают модификаторы, например `.sf-badge.sf-badge--anchored`: `var(--sf-micro--count-1)` | `--sf-badge--anchored-size` |
| `--sf-badge--anchored-dot` | не задана; задают модификаторы, например `.sf-badge.sf-badge--anchored`: `var(--sf-micro--point-1)` | `--sf-badge--anchored-size`, `--sf-badge--anchored-max`, `--sf-dot-item--size` |
| `--sf-badge--anchored-font-size` | не задана; задают модификаторы, например `.sf-badge.sf-badge--anchored`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-badge--anchored-inset` | не задана; задают модификаторы, например `.sf-badge.sf-badge--anchored`: `calc(min(var(--sf-badge--anchor-radius), 50% + var(--sf-badge--anchor-border)) * 0.29289)` | `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchored-max` | не задана; задают модификаторы, например `.sf-badge.sf-badge--anchored`: `none` | `max-width`, `max-inline-size` |
| `--sf-badge--anchored-padding` | не задана; задают модификаторы, например `.sf-badge.sf-badge--anchored`: `var(--sf-a4)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-badge--anchored-size` | не задана; задают модификаторы, например `.sf-badge.sf-badge--anchored`: `var(--sf-badge--anchored-count)` | `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `line-height` |
| `--sf-badge--background-color` | `var(--sf-badge-background-color, var(--sf-surface-container))` | `background-image`, `background-color`, `--sf-dot-item--background-color` |
| `--sf-badge--border-bottom-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-bottom`, `padding-block-end`, `border-bottom-width`, `--sf-badge--line-box` |
| `--sf-badge--border-color` | `var(--sf-badge-border-color, transparent)` | `--sf-badge--divider-color`, `border-color` |
| `--sf-badge--border-inline-end-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-badge--border-inline-start-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-badge--border-style` | не задана; задают модификаторы, например `.sf-badge--outline`: `solid` | `border-style` |
| `--sf-badge--border-top-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-top`, `padding-block-start`, `border-top-width`, `--sf-badge--line-box` |
| `--sf-badge--color` | `var(--sf-badge-color, var(--sf-on-surface))` | `--sf-badge--value-color`, `--sf-icon--color`, `--sf-badge-text--color`, `--sf-badge--divider-color`, `color` |
| `--sf-badge--divider-color` | `var(--sf-badge-divider-color, var(--sf-outline))` | `background-color` |
| `--sf-badge--font-size` | `var(--sf-text-size-1/3)` | `font-size`, `--sf-icon--font-size`, `--sf-badge-text--font-size` |
| `--sf-badge--gap` | `var(--sf-badge-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-badge--line-1` | `var(--sf-c2)` | `--sf-badge--line-height` |
| `--sf-badge--line-box` | `calc(var(--sf-badge--line-height) - max(var(--sf-a0), calc(var(--sf-badge--border-top-width) - var(--sf-badge--padding-block))) - max(var(--sf-a0), calc(var(--sf-badge--border-bottom-width) - var(--sf-badge--padding-block))))` | `line-height`, `--sf-badge-text--line-height` |
| `--sf-badge--line-height` | `var(--sf-badge--line-1/3)` | `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge-spinner--size` |
| `--sf-badge--min-size` | `calc(var(--sf-badge--line-height) + 2 * var(--sf-badge--padding-block))` | `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-badge--padding-block` | `var(--sf-badge-padding-block, var(--sf-badge--space-y-1/3))` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge--padding-inline-start`, `--sf-badge--padding-inline-end` |
| `--sf-badge--padding-inline-end` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-end` |
| `--sf-badge--padding-inline-start` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-start` |
| `--sf-badge--ring` | не задана; задают модификаторы, например `.sf-badge.sf-badge--anchored`: `var(--sf-badge-ring-color, var(--sf-badge--surface, var(--sf-surface-place)))` | `box-shadow`, `outline` |
| `--sf-badge--ring-fill` | не задана; задают модификаторы, например `.sf-badge.sf-badge--anchored`: `var(--sf-surface-place-fill, transparent)` | `box-shadow` |
| `--sf-badge--ring-width` | не задана; задают модификаторы, например `.sf-badge.sf-badge--anchored`: `var(--sf-micro--ring-1)` | `box-shadow`, `outline` |
| `--sf-badge--side-room` | `var(--sf-space-1/2)` | `--sf-badge--padding-inline-end`, `--sf-badge--padding-inline-start` |
| `--sf-badge--side-tight` | `var(--sf-space-1/3)` | `--sf-badge--side-room` |
| `--sf-badge--space-y-1` | `var(--sf-a4)` | `--sf-badge--padding-block` |
| `--sf-badge--text-max` | не задана; задают модификаторы, например `.sf-badge:has(> .sf-badge-divider)`: `var(--sf-measure-28)` | `max-width`, `max-inline-size` |
| `--sf-badge--tonal-edge` | не задана; задают модификаторы, например `.sf-badge:where(.sf-badge--tonal, .sf-badge--main:not(.sf-badge--error):not(.sf-badge--danger), :not(.sf-badge--main):not(.sf-badge--tonal):not(.sf-badge--outline)):is(.sf-badge--neutral, .sf-badge--on-surface)`: `var(--sf-on-neutral-container-graphic)` | `--sf-badge--border-color` |
| `--sf-badge--value-color` | `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-anchor--radius` | не задана; задают модификаторы, например `.sf-badge-anchor`: `var(--sf-radius-square)` | `--sf-badge--anchor-radius` |
| `--sf-badge-spinner--size` | `var(--sf-text-size-1/3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-badge-text--color` | не задана; задают модификаторы, например `.sf-badge.sf-badge--tonal .sf-badge-text`: `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-text--font-size` | не задана; задают модификаторы, например `.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--font-size)` | `font-size` |
| `--sf-badge-text--line-height` | не задана; задают модификаторы, например `.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--line-box)` | `line-height` |

## См. также

- [Точка состояния](/ru/components/feedback/dot/)
- [Уведомления](/ru/components/feedback/alerts/)
- [Бейджи — смарт-компонент](/ru/smart/feedback/badges/)
