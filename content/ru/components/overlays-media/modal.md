---
title: "Модальное окно"
description: "Переводит пользователя к одной задаче поверх страницы и возвращает обратно после её завершения."
profile: reference
---

# Модальное окно

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

Модальное окно переводит пользователя к одной важной задаче поверх страницы:
подтвердить действие, заполнить короткую форму. Страница за окном недоступна,
пока оно открыто. Для длинного самостоятельного процесса берите отдельную
страницу, для сообщения без выбора —
[всплывающее сообщение](/ru/components/feedback/toast/).

## Пример

:::example {id="components/modal/overview" label="Окно подтверждения публикации"}
:::

## Разметка

Окно собирает скрипт компонента из параметров — в разметке страницы остаётся
только кнопка, которая его открывает. Код примера — во вкладке JavaScript.

- Кнопка с атрибутом `data-sf-modal-open="<id>"` открывает окно с этим `id`,
  кнопка с `data-sf-modal-close="<id>"` внутри окна закрывает его.
- Окно состоит из блока `sf-modal` с ролью `dialog`, затемнения фона, панели
  и поверхности; в поверхности — шапка `sf-modal-header` с заголовком
  `sf-modal-header-content` и кнопкой закрытия `sf-modal-close-button`, затем
  тело `sf-modal-body` с прокручиваемой областью.
- Содержимое передают параметром `html` или `text` либо узлами
  `contentNodes`. Ответы кладут в подвал узлами `footerNodes` (вместе с ними
  содержимое — `contentNodes`): главный ответ первым, в начале строки, «Отмена»
  тихая рядом, между ними 8 (в плотном режиме 4).
- Окно по центру — поверхность всплывающего слоя с тенью окна; заголовок над
  содержимым, крестик — [кнопка закрытия](/ru/components/actions/close/) в углу
  рамки.

## Варианты

### Положение

Параметр `position` задаёт, где стоит окно: `center` (по умолчанию) или
`top`. Всё, что выезжает от края экрана, — боковая панель и шторка снизу —
[боковая панель](/ru/smart/overlays/drawer/) `<sf-drawer>`. Значения `left`,
`right`, `inline-start`, `inline-end` и `bottom` — её прежние имена: до
2027-01-01 они работают и один раз записываются в `SF.deprecations`.

:::example {id="components/modal/positions" label="В центре и сверху"}
:::

### Фон

По умолчанию за окном одно общее затемнение — чёрное, 64 %. Окно над другим
открытым окном своего затемнения не кладёт. `overlayPreset: 'focus'` добавляет
к затемнению лёгкое размытие страницы; `blur: true` и силы `'small'`,
`'medium'`, `'large'` — его прежние имена до 2027-01-01. `overlay: false`
убирает затемнение: страница видна как есть, но по-прежнему недоступна.

:::example {id="components/modal/backdrop" label="Затемнение, фокус и без затемнения"}
:::

### Размер

Ширину задаёт имя `size`: `question` — 28rem, окно вопроса; `form` — 36rem,
короткая задача до пяти–семи полей, это размер по умолчанию; `wide` — 48rem,
чтение, таблица, сравнение; `full` — весь экран. На телефоне (уже 32rem) окно
по центру — шторка снизу на ширину экрана, а ответы делят строку; `wide`,
`full` и форма больше чем из трёх полей занимают весь экран. `width` и
`height` задают размеры панели любой длиной CSS, если имени мало.

:::example {id="components/modal/size" label="Окна question, form, wide и full"}
:::

## Доступность

- Окно получает `role="dialog"` и `aria-modal="true"`, а имя — из заголовка
  `title` через `aria-labelledby`. Заголовок называет задачу.
- При открытии фокус переходит в окно, Tab и Shift+Tab не выходят за его
  пределы, а `aria-modal="true"` сообщает экранному диктору, что страница за
  окном недоступна. После закрытия фокус возвращается на элемент, который
  открыл окно.
- Окно закрывается по Escape, щелчку по фону и кнопке закрытия. Escape
  закрывает только верхнее окно, если открыто несколько.
- Кнопка закрытия получает имя «Закрыть» на языке страницы (`lang` у
  `<html>` или у ближайшего предка), переименовывать её не нужно.
- `unclose: true` отключает все три способа закрытия — только для
  обязательного решения, и тогда внутри окна нужны кнопки, которые завершают
  сценарий.
- Пока окно открыто, страница не прокручивается; место полосы прокрутки
  сохраняется, и содержимое не сдвигается.

## JavaScript

Компонент регистрирует класс `Modal`. `SF.Loader` появляется к событию
`sf-loader-init` на `window`; `SF.Loader.ready('Modal', callback)` передаёт
класс, когда он зарегистрирован. Конструктор сразу добавляет окно на
страницу и регистрирует его по `id`, после чего работают триггеры
`data-sf-modal-open`.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Modal', (Modal) => {
  const modal = new Modal({
    id: 'delete-project',
    param: {title: 'Удалить проект?', text: 'Действие нельзя отменить.', position: 'center'},
  });
  document.querySelector('#delete').addEventListener('click', () => modal.open());
}));
```

Параметры (`param`):

| Параметр | Что задаёт |
|:---|:---|
| `title`, `text`, `html` | заголовок и содержимое |
| `contentNodes`, `headerNodes`, `footerNodes` | узлы DOM для тела, шапки и нижней панели |
| `size`, `position`, `width`, `height`, `fullscreen` | размер и положение |
| `overlay`, `overlayPreset` | фон за окном; `blur` — прежнее имя пресета `focus` |
| `unclose`, `showClose`, `closeOnEsc`, `closeOnOverlay` | способы закрытия |
| `container` | блок, который закрывает окно: селектор (`'#stage'`) или элемент; см. ниже |
| `open` | открыть окно сразу после создания |
| `mode`, `src`, `preload` | `mode: 'ajax'` или `'iframe'` загружает содержимое по адресу `src` |
| `display: 'inline'` | окно в потоке страницы с ролью `region`, без затемнения, захвата фокуса и блокировки прокрутки; вставляется в элемент `root` |
| `beforeOpen`, `afterOpen`, `beforeClose`, `afterClose` | функции обратного вызова; `false` из `before…` отменяет переход |

**Окно внутри блока.** Обычно окно закрывает всё окно браузера и блокирует
прокрутку страницы. С `param.container` окно выводится в этот блок и закрывает
только его: блок получает атрибут `data-sf-overlay-container` (если его не
было) и с ним `contain: layout`, а страница продолжает прокручиваться. Без
`container` окно, открытое, пока фокус внутри блока с
`data-sf-overlay-container`, закрывает этот блок; это решается заново при
каждом `open()`. Поэтому, когда окно должно стоять в определённом блоке,
передавайте `container`: результат тогда не зависит от того, где был фокус.
Вне таких блоков ничего не меняется. Так же блок держит и
[смарт-окно `<sf-modal>`](/ru/smart/overlays/modal/#окно-внутри-блока).

```js
const modal = new Modal({
  id: 'preview',
  param: {container: '#editor-pane', title: 'Предпросмотр', text: 'Окно закрывает только область редактора.'},
});
```

Методы экземпляра: `open({animate})`, `close()`, `toggle()`, `setSrc(url)` и
`reloadContent()` для загружаемого содержимого, `setOverlay(value)`,
`destroy()`. Экземпляр по `id` находится в `Modal.registry`. Пока
загружаемое содержимое не пришло, окно показывает
[спиннер](/ru/components/feedback/spinner/) ступени 3 и подпись на языке
страницы: «Загрузка…» на русской,
«Loading…» на английской. Блок загрузки — область `role="status"` с этой
подписью в `aria-label`. Окно, открытое во время загрузки заранее
(`preload`), тоже показывает это состояние. Если загрузка не удалась, окно
показывает текст ошибки или «Не удалось загрузить содержимое», для `iframe` —
«Не удалось загрузить встроенную страницу». Слова берутся из словаря
`sf-modal` ([язык интерфейса](/ru/guide/size-and-type/language/)), поэтому
одна регистрация языка переводит и окно на классах, и `<sf-modal>`.

События возникают на блоке окна, всплывают и дублируются на `window`:
`modal:before-open` и `modal:before-close` — до перехода, их отменяет
`preventDefault()` на блоке; `modal:after-open` и `modal:after-close` — после;
`modal:before-content-upload` и `modal:after-content-upload` — вокруг загрузки
содержимого. `detail` несёт `modal`, `id` и `isOpen`.

В примере окно профиля не закрывается крестиком, клавишей Escape или
щелчком по затемнению, пока имя изменено и не сохранено: страница отменяет
`modal:before-close`.

:::example {id="components/modal/before-close" label="Окно с несохранёнными правками" preview=sandbox log="modal:before-close modal:after-close" log_open=true}
:::

## Классы

| Что | Классы |
|:---|:---|
| Блок | `sf-modal` |
| Части | `sf-modal-close-button`, `sf-modal-close-button--inline-end`, `sf-modal-focus-guard`, `sf-modal-footer`, `sf-modal-header`, `sf-modal-header-action`, `sf-modal-header-content`, `sf-modal-hide-button`, `sf-modal-hide-button--inline-end`, `sf-modal-hide-icon`, `sf-modal-loading`, `sf-modal-skeleton`, `sf-modal-skeleton-line`, `sf-modal-spinner`, `sf-modal-surface`, `sf-modal-surface--elevated`, `sf-modal-title` |
| Модификаторы | `sf-modal--inline` |
| Размеры | `sf-modal--size-form`, `sf-modal--size-question`, `sf-modal--size-wide` |

Классы и переменные собраны из CSS выпуска и обновляются вместе с ним.

## Переменные

### Настройка

Эти переменные — поверхность настройки компонента. Их имена стабильны: переименовать или убрать такую переменную можно только через журнал изменений, с предупреждением, как атрибут. Framework их не задаёт, поэтому значение можно поставить на сам компонент (`.sf-modal-surface`) или на любого предка. Переменные действуют на спокойный вид; наведение, фокус, нажатие, недоступность и ошибка рисуются поверх, поэтому состояния остаются видны.

| Переменная | Что задаёт | По умолчанию |
|:---|:---|:---|
| `--sf-modal-background-color` | Заливка панели; у затемнения фона — своя. | `var(--sf-surface-popup)`; зависит от вида |
| `--sf-modal-border-color` | Цвет рамки панели. | `var(--sf-outline-variant, transparent)` |
| `--sf-modal-border-width` | Толщина рамки панели со всех сторон. | `var(--sf-border-width, var(--sf-px))` |
| `--sf-modal-radius` | Скругление углов панели; панель во весь экран остаётся прямоугольной. | `var(--sf-radius--surface)` |
| `--sf-modal-padding-inline` | Отступ внутри панели до и после содержимого; атрибут `surface-padding` окна важнее. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-padding-block` | Отступ внутри панели сверху и снизу от содержимого; атрибут `surface-padding` окна важнее. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-gap` | Промежуток между шапкой, телом и подвалом. | `var(--sf-space-1)` |
| `--sf-modal-footer-gap` | Расстояние между действиями подвала, которые стоят в конце. | `var(--sf-gap--actions)` |

```css
.sf-modal-surface {
  --sf-modal-radius: 0;
}
```

### Устройство

Остальные переменные — внутренняя проводка компонента: модификаторы задают им значения, а части их читают. Их имена и устройство могут меняться в любом выпуске, поэтому проект их не задаёт. Значение по умолчанию — из базового правила блока (`.sf-modal`); переменную без него задают только модификаторы.

| Переменная | По умолчанию | Задаёт |
|:---|:---|:---|
| `--sf-modal--body-inset` | не задана; задают модификаторы, например `[data-sf-modal-surface]`: `var(--sf-focus-room)` | `--sf-modal--body-outset`, `padding`, `--sf-modal--padding-end`, `--sf-modal-surface-padding`, `--sf-modal-surface-gap`, `padding-inline`, `gap`, `padding-bottom`, `padding-block-end`, `padding-block`, `margin-bottom`, `margin-block-end` |
| `--sf-modal--body-outset` | не задана; задают модификаторы, например `[data-sf-modal-surface]`: `0` | `margin-left`, `margin-right`, `margin-inline` |
| `--sf-modal--frame` | не задана; задают модификаторы, например `.sf-modal-surface`: `var(--sf-space-2)` | `margin-top`, `margin-block`, `--sf-bar--inset`, `margin-inline`, `margin-block-start`, `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `--sf-modal-surface-padding`, `padding-top`, `padding-block-start`, `padding-inline`, `padding-bottom`, `padding-block-end`, `padding-block`, `padding-inline-end`, `padding-inline-start`, `--sf-modal--body-outset`, `--sf-modal--question-block`, `--sf-modal--question-inline`, `--sf-modal--padding-end`, `padding` |
| `--sf-modal--frame-block` | не задана; задают модификаторы, например `.sf-modal-surface`: `var(--sf-modal-padding-block, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `margin-top`, `margin-block-start`, `--sf-modal-surface-padding`, `--sf-modal--question-block` |
| `--sf-modal--frame-inline` | не задана; задают модификаторы, например `.sf-modal-surface`: `var(--sf-modal-padding-inline, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `--sf-bar--inset`, `margin-left`, `margin-right`, `margin-inline`, `--sf-modal-surface-padding`, `--sf-modal--body-outset`, `--sf-modal--question-inline`, `padding` |
| `--sf-modal--padding-end` | не задана; задают модификаторы, например `.sf-modal--size-question [data-sf-modal-surface]`: `max(0px, calc(var(--sf-modal--question-block) - var(--sf-modal--body-inset)))` | `padding-bottom`, `padding-block-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-block` | не задана; задают модификаторы, например `.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-block)` | `--sf-modal--padding-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-inline` | не задана; задают модификаторы, например `.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-inline)` | `--sf-modal-surface-padding` |
| `--sf-modal-close-right` | не задана; задают модификаторы, например `.sf-modal-close-button`: `var(--sf-space-1/3)` | `inset-inline-end` |
| `--sf-modal-close-top` | не задана; задают модификаторы, например `.sf-modal-close-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-header-gap` | не задана; задают модификаторы, например `.sf-modal-header`: `var(--sf-space-1)` | `gap` |
| `--sf-modal-hide-right` | не задана; задают модификаторы, например `.sf-modal-hide-button`: `var(--sf-space-2)` | `inset-inline-end` |
| `--sf-modal-hide-top` | не задана; задают модификаторы, например `.sf-modal-hide-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-iframe-min-height` | `var(--sf-g2)` | — |
| `--sf-modal-overlay-background` | `var(--sf-scrim-color)` | `background-color` |
| `--sf-modal-overlay-opacity` | `var(--sf-scrim-opacity, 1)` | `opacity` |
| `--sf-modal-skeleton--bar` | не задана; задают модификаторы, например `.sf-modal-skeleton`: `calc(var(--sf-text-size-1) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-block-start` |
| `--sf-modal-surface-bg` | не задана; задают модификаторы, например `.sf-modal-surface`: `var(--sf-modal-background-color, var(--sf-surface-area))` | `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-modal-surface-border-color` | не задана; задают модификаторы, например `.sf-modal-surface`: `var(--sf-modal-border-color, var(--sf-outline-variant, transparent))` | `border` |
| `--sf-modal-surface-border-style` | не задана; задают модификаторы, например `.sf-modal-surface`: `solid` | `border` |
| `--sf-modal-surface-border-width` | не задана; задают модификаторы, например `.sf-modal-surface`: `var(--sf-modal-border-width, var(--sf-border-width, var(--sf-px)))` | `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `border` |
| `--sf-modal-surface-gap` | не задана; задают модификаторы, например `.sf-modal-surface`: `var(--sf-modal-gap, var(--sf-space-1))` | `margin-bottom`, `margin-block`, `gap` |
| `--sf-modal-surface-padding` | не задана; задают модификаторы, например `.sf-modal-surface`: `var(--sf-modal--frame-block) var(--sf-modal--frame-inline)` | `padding` |
| `--sf-modal-surface-radius` | не задана; задают модификаторы, например `.sf-modal-surface`: `var(--sf-modal-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-modal-surface-shadow` | не задана; задают модификаторы, например `.sf-modal-surface`: `var(--sf-shadow-flat)` | `box-shadow` |

## См. также

- [Модальное окно — смарт-компонент](/ru/smart/overlays/modal/)
- [Всплывающие сообщения](/ru/components/feedback/toast/)
