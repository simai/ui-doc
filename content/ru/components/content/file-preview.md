---
title: "Предпросмотр файла"
description: "Показывает прикреплённый файл: тип или миниатюру, имя, размер и действия."
profile: reference
---

# Предпросмотр файла

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

Предпросмотр показывает выбранный или прикреплённый файл одной строкой:
иконку типа или миниатюру, имя, размер и действия с файлом. Берите его для
списков вложений и для файла, выбранного перед отправкой формы; ход загрузки
и повторную отправку показывает [загрузка файлов](/ru/components/forms/file-upload/).

## Пример

:::example {id="components/file-preview/overview" label="Предпросмотр файла"}
:::

## Разметка

Минимальную разметку показывает пример выше. Части `sf-file-preview` идут
в строку: держатель `sf-file-preview-holder` с иконкой `sf-icon`, основная
часть `sf-file-preview-main` с именем `sf-file-preview-name` и размером
`sf-file-preview-size`, затем действия `sf-file-preview-actions`.

- Имя файла — видимый текст. Длинное имя классовая разметка показывает в две
  строки и обрезает многоточием в конце; разрез посередине, при котором
  хвост с расширением виден всегда, рисует смарт-компонент.
- В держателе — значок своего вида файла: `picture_as_pdf` у PDF,
  `table_chart` у таблицы, `image` у картинки. Под именем — тип, размер и
  дата через « · ».
- Файл, выбранный перед отправкой формы, убирают крестиком «Убрать»; уже
  сохранённый файл удаляют кнопкой «Удалить» с вопросом.
- Действия — нативные [кнопки с иконкой](/ru/components/actions/icon-buttons/)
  с доступным именем, в котором есть имя файла.
- Блок действий необязателен: без него остаются держатель и имя.
- У компонента нет своего JavaScript: удаление и скачивание выполняет
  приложение.
- Loader сам находит разметку `sf-file-preview` и подключает стили
  компонента.

## Варианты

### Вид

`sf-file-preview--chip`, `sf-file-preview--tile` • [справочник](#классы)

Без модификатора предпросмотр — строка списка файлов. `sf-file-preview--chip`
— вложение в сообщении: плашка в рамке высотой 48 px (на телефоне 44) и не
шире 18rem, держатель 32 px, имя одной строкой, под ним тип и размер,
крестик размера 1/2. `sf-file-preview--tile` — плитка медиатеки: картинка
4:3 сверху, под ней имя в одну строку и строка с типом и кнопками размера
1/2.

:::example {id="components/file-preview/looks" label="Вложение и плитка"}
:::

### Миниатюра

В держателе стоит иконка типа файла или, для изображений, миниатюра
`<img class="sf-file-preview-thumbnail">`: она заполняет держатель с
обрезкой по краям.

:::example {id="components/file-preview/thumbnail" label="Иконка типа и миниатюра"}
:::

### Поверхность

`sf-file-preview--surface` • [справочник](#классы)

Без модификатора строка прозрачна и встраивается в список или поле.
`sf-file-preview--surface` даёт ей собственную заливку и внутренний
отступ — для отдельного файла на странице.

:::example {id="components/file-preview/surface" label="Поверхность"}
:::

### Компактный вид

`sf-file-preview--compact` • [справочник](#классы)

Компактный вид оставляет от строки один держатель с типом файла
`sf-file-preview-extension` — для плотной сетки вложений или поля ввода.
Имени на экране нет, поэтому держатель получает `role="img"` и имя файла в
`aria-label`.

:::example {id="components/file-preview/compact" label="Компактные превью трёх файлов"}
:::

## Состояния

### Недоступен

Класс `disabled` или `aria-disabled="true"` приглушают всю строку. Кнопкам
действий дополнительно ставьте нативный `disabled`: класс на строке их не
блокирует.

:::example {id="components/file-preview/disabled" label="Недоступный файл"}
:::

### Загрузка

Пока файл отправляется, под именем стоит
[прогресс](/ru/components/feedback/progress-bar/) `sf-file-preview-progress`
с долей в процентах, строка получает `aria-busy="true"`, а среди действий
остаётся одно — отменить загрузку.

:::example {id="components/file-preview/uploading" label="Файл загружается"}
:::

### Ошибка

`sf-file-preview--error` • [справочник](#классы)

Файл не загрузился: строка получает `sf-file-preview--error`, под именем —
причина в `sf-file-preview-error`, среди действий — «Повторить»
(`sf-file-preview-retry`) и «Удалить». Причину пишите словами: цвет сам по
себе её не объясняет.

:::example {id="components/file-preview/error" label="Файл не загрузился"}
:::

## Доступность

- Доступное имя каждой кнопки называет действие и файл: «Удалить:
  Отчёт.pdf».
- Иконку типа скрывайте (`aria-hidden="true"`); миниатюре рядом с видимым
  именем задайте `alt=""`.
- Список нескольких файлов размечайте списком `<ul>` с элементами `<li>`.
- После удаления файла переведите фокус на соседний файл или на кнопку
  выбора файлов и сообщите результат в области статуса.
- В режиме высокой контрастности держатель и поверхность получают рамку
  цвета текста.

## Классы

| Что | Классы |
|:---|:---|
| Блок | `sf-file-preview` |
| Части | `sf-file-preview-actions`, `sf-file-preview-badge`, `sf-file-preview-error`, `sf-file-preview-extension`, `sf-file-preview-fit`, `sf-file-preview-full`, `sf-file-preview-holder`, `sf-file-preview-holder--picture`, `sf-file-preview-list`, `sf-file-preview-list-add`, `sf-file-preview-list-hint`, `sf-file-preview-list-input`, `sf-file-preview-list-message`, `sf-file-preview-main`, `sf-file-preview-name`, `sf-file-preview-play`, `sf-file-preview-progress`, `sf-file-preview-question`, `sf-file-preview-retry`, `sf-file-preview-retry-icon`, `sf-file-preview-said`, `sf-file-preview-size`, `sf-file-preview-thumbnail` |
| Модификаторы | `sf-file-preview--chip`, `sf-file-preview--compact`, `sf-file-preview--error`, `sf-file-preview--surface`, `sf-file-preview--tile` |

Классы и переменные собраны из CSS выпуска и обновляются вместе с ним.

## Переменные

### Настройка

Эти переменные — поверхность настройки компонента. Их имена стабильны: переименовать или убрать такую переменную можно только через журнал изменений, с предупреждением, как атрибут. Framework их не задаёт, поэтому значение можно поставить на сам компонент (`.sf-file-preview`) или на любого предка. Переменные действуют на спокойный вид; наведение, фокус, нажатие, недоступность и ошибка рисуются поверх, поэтому состояния остаются видны.

| Переменная | Что задаёт | По умолчанию |
|:---|:---|:---|
| `--sf-file-preview-background-color` | Заливка строки: в покое нет, с `surface` — цвет контейнера. | `transparent`; зависит от surface |
| `--sf-file-preview-padding` | Отступ внутри строки: в покое нет, с `surface` — одна ступень. | `var(--sf-space-0)`; зависит от surface |
| `--sf-file-preview-radius` | Углы строки. | `var(--sf-radius--ui)` |
| `--sf-file-preview-gap` | Расстояние между миниатюрой, именем и действиями. | `var(--sf-space-1/2)` |
| `--sf-file-preview-holder-size` | Квадрат миниатюры. | `var(--sf-ui-2--control-height)` |
| `--sf-file-preview-holder-background-color` | Заливка миниатюры под значком. | `var(--sf-surface-container)` |
| `--sf-file-preview-holder-color` | Значок файла в миниатюре. | `var(--sf-on-surface-variant)` |

```css
.sf-file-preview {
  --sf-file-preview-radius: 0;
}
```

### Устройство

Остальные переменные — внутренняя проводка компонента: модификаторы задают им значения, а части их читают. Их имена и устройство могут меняться в любом выпуске, поэтому проект их не задаёт. Значение по умолчанию — из базового правила блока (`.sf-file-preview`); переменную без него задают только модификаторы.

| Переменная | По умолчанию | Задаёт |
|:---|:---|:---|
| `--sf-file-preview--background-color` | `var(--sf-file-preview-background-color, transparent)` | `background-color` |
| `--sf-file-preview--gap` | `var(--sf-file-preview-gap, var(--sf-space-1/2))` | `grid-gap`, `gap` |
| `--sf-file-preview--inset` | не задана; задают модификаторы, например `.sf-file-preview.sf-file-preview--chip`: `calc((var(--sf-ui-2--control-height) - var(--sf-ui-1/2--control-height)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding` |
| `--sf-file-preview--padding` | `var(--sf-file-preview-padding, var(--sf-space-0))` | `--sf-file-preview--padding-block`, `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-start`, `padding-inline-end` |
| `--sf-file-preview--padding-block` | `var(--sf-file-preview--padding)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end` |
| `--sf-file-preview--radius` | `var(--sf-file-preview-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-file-preview-holder--background-color` | не задана; задают модификаторы, например `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-file-preview-holder--color` | не задана; задают модификаторы, например `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-preview-holder--radius` | не задана; задают модификаторы, например `.sf-file-preview .sf-file-preview-holder`: `var(--sf-radius--ui)` | `border-radius` |
| `--sf-file-preview-holder--size` | не задана; задают модификаторы, например `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-size, var(--sf-ui-2--control-height))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-file-preview-list--inset` | не задана; задают модификаторы, например `.sf-file-preview-list`: `calc((var(--sf-file-preview-list--rung) - var(--sf-file-preview-list--tile)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding`, `gap`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-file-preview-list--rung` | не задана; задают модификаторы, например `.sf-file-preview-list`: `var(--sf-ui-3--control-height)` | `--sf-file-preview-list--inset`, `height`, `block-size`, `min-height`, `min-block-size` |
| `--sf-file-preview-list--tile` | не задана; задают модификаторы, например `.sf-file-preview-list`: `var(--sf-ui-1--control-height)` | `--sf-file-preview-list--inset`, `--sf-file-preview-holder--size`, `margin-inline-start` |
| `--sf-file-preview-name--color` | не задана; задают модификаторы, например `.sf-file-preview .sf-file-preview-name`: `var(--sf-on-surface)` | `color` |
| `--sf-file-preview-name--font-family` | не задана; задают модификаторы, например `.sf-file-preview .sf-file-preview-name`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-name--font-size` | не задана; задают модификаторы, например `.sf-file-preview .sf-file-preview-name`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-preview-name--font-weight` | не задана; задают модификаторы, например `.sf-file-preview .sf-file-preview-name`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-name--line-height` | не задана; задают модификаторы, например `.sf-file-preview .sf-file-preview-name`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-preview-size--color` | не задана; задают модификаторы, например `.sf-file-preview .sf-file-preview-size`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-preview-size--font-family` | не задана; задают модификаторы, например `.sf-file-preview .sf-file-preview-size`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-size--font-size` | не задана; задают модификаторы, например `.sf-file-preview .sf-file-preview-size`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-preview-size--font-weight` | не задана; задают модификаторы, например `.sf-file-preview .sf-file-preview-size`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-size--line-height` | не задана; задают модификаторы, например `.sf-file-preview .sf-file-preview-size`: `var(--sf-text-height-1/2)` | `line-height` |

## См. также

- [Скачивание файла](/ru/components/actions/download-file/)
- [Загрузка файлов](/ru/components/forms/file-upload/)
- [Предпросмотр файла — смарт-компонент](/ru/smart/content/file-preview/)
