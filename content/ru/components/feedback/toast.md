---
title: "Всплывающие сообщения"
description: "Коротко сообщает результат действия поверх интерфейса, не блокируя работу."
profile: reference
---

# Всплывающие сообщения

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

Всплывающее сообщение коротко сообщает результат действия поверх интерфейса
и не блокирует дальнейшую работу. Для постоянного текста внутри страницы
берите [уведомление](/ru/components/feedback/alerts/), для подтверждения с
обязательным выбором — [модальное окно](/ru/components/overlays-media/modal/).

## Пример

:::example {id="components/toast/basic" label="Сообщение об успехе"}
:::

## Разметка

Минимальную разметку показывает пример выше. Части вложены так:
`sf-toast` → иконка `sf-icon` и `sf-toast-container` → `sf-toast-wrap` →
`sf-toast-text` и `sf-toast-supporting-text`; кнопки действий — в
`sf-toast-bottom` после `sf-toast-wrap`, кнопка закрытия — последним потомком
блока.

- На блоке `sf-toast` — один класс статуса.
- `sf-toast-text` — заголовок сообщения, `sf-toast-supporting-text` —
  пояснение. Обязателен только заголовок.
- Иконка необязательна; она декоративна и берёт цвет статуса.
- Кнопка действия — серая тональная `sf-button--tonal sf-button--on-surface`
  размера `1` с низкой высотой `sf-button--height-low`, в `sf-toast-bottom`.
  Одно действие стоит в строке с текстом, когда сообщение шире 24rem, а на
  более узком или с двумя действиями — под текстом. `sf-toast--actions-under`
  держит действия под текстом на любой ширине.
- Кнопка закрытия — `sf-icon-button--close` размера `1` с низкой высотой
  `sf-icon-button--height-low` и крестиком `sf-close--size-1`, как её собирает
  скрипт компонента.
- Компонент отвечает за одно сообщение. Положение на экране, порядок и число
  одновременно видимых сообщений задаёт контейнер приложения.

## Варианты

### Статус

`sf-toast--neutral`, `sf-toast--info`, `sf-toast--success` • [справочник](#классы)

Статус задаёт цвет заливки, границы, текста и иконки: `sf-toast--neutral`,
`sf-toast--info`, `sf-toast--success`, `sf-toast--warning`,
`sf-toast--error` — общий словарь статусов Framework. Выбирайте статус по
смыслу сообщения, а не по желаемому цвету.

:::example {id="components/toast/overview" label="Статусы сообщения"}
:::

### Время жизни

Без атрибута `data-duration` сообщение остаётся, пока его не закроют.
`data-duration` задаёт время в миллисекундах, после которого сообщение
закрывается само; отсчёт останавливается, пока указатель или фокус внутри
сообщения. Предупреждение и ошибка сами не уходят никогда, даже с
`data-duration`: человек закрывает их сам. Сообщение с действием тоже
оставляйте постоянным — его легко не успеть прочитать.

:::example {id="components/toast/lifetime" label="Время жизни"}
:::

## Доступность

- Сообщению, которое появляется динамически, задайте `role="status"` для
  обычного результата и `role="alert"` для срочной ошибки. Сообщению, которое
  есть на странице с первой загрузки, живая роль не нужна.
- Смысл передаёт текст; цвет и иконка его только поддерживают.
- Кнопке закрытия нужно доступное имя: `aria-label="Закрыть сообщение"`.
- Не кладите во временное сообщение обязательный шаг или сведения, без которых
  нельзя продолжить.
- Если при закрытии фокус был внутри сообщения, приложение переносит его на
  следующий осмысленный элемент: компонент удаляет блок вместе с фокусом.

## JavaScript

Скрипт компонента находит блоки `.sf-toast` при загрузке страницы и в
добавленной позже разметке и обрабатывает нажатия внутри них:

| Атрибут на кнопке | Что происходит |
|:---|:---|
| `data-action="значение"` | на блоке возникает событие `sf-toast-action`; сообщение остаётся |
| `data-close` | на блоке возникает событие `sf-toast-close`, затем блок удаляется |

Оба события всплывают. `sf-toast-action` несёт в `detail` поля `action`
(значение атрибута), `toast` и `trigger`; `sf-toast-close` — `toast` и
`trigger` (при закрытии по времени `trigger` равен `null`). Недоступная кнопка
(`disabled` или `aria-disabled="true"`) событий не вызывает. На время
удаления блок получает класс `closing` и плавно гаснет; при системной
настройке уменьшения движения блок удаляется сразу. Само действие выполняет
приложение.

:::example {id="components/toast/actions" label="Сообщение с действием «Отменить»"}
:::

Функции `SF.Toast`:

| Функция | Что делает |
|:---|:---|
| `SF.Toast.show(target, options)` | собирает сообщение и добавляет его в конец `target` (элемент или селектор); возвращает блок |
| `SF.Toast.create(options)` | собирает сообщение и возвращает блок, не добавляя его на страницу |
| `SF.Toast.dismiss(toast)` | закрывает сообщение так же, как кнопка `data-close` |

```js
SF.Toast.show('#toasts', {
  status: 'success',
  title: 'Ссылка скопирована',
  duration: 5000,
  role: 'status',
  closeLabel: 'Закрыть сообщение',
});
```

Параметры: `status`, `icon` (имя значка), `title`, `supportingText`,
`actionText` и `action` (кнопка действия и её значение), `actions` (до двух
кнопок: список `{text, action}`), `link` (одно лёгкое действие перехода
`{text, href, target}`, кнопка-ссылка на месте действия; с ним `actions` не
действуют), `actionsLayout` (`auto` или `under`), `closable` (по умолчанию
`true`), `closeLabel`, `duration` (у предупреждения и ошибки не действует),
`role` (`status` или `alert`).
`status` принимает общие значения статуса: `neutral`, `info`, `success`,
`warning` и `error`; неизвестное значение собирает нейтральное сообщение. Компонент также регистрирует класс `Toast` с
теми же параметрами: `SF.Loader.ready('Toast', callback)` передаёт его после
события `sf-loader-init`.

### Уведомления страницы

Сообщение, которое должно появиться и исчезнуть, поднимают через
`SF.notify`, а не ставят блок рядом с компонентом. У страницы одна область
уведомлений, и все сообщения попадают в неё.

### Пример уведомлений страницы

:::example {id="components/toast/notify" label="Уведомления страницы об успехе и об ошибке"}
:::

### Параметры уведомления

```js
const handle = SF.notify({
  status: 'success',         // neutral, info, success, warning, error
  title: 'Пополнение выполнено',
  text: 'Средства поступят в течение минуты.',
  action: {label: 'Открыть', onSelect: (record) => {}}, // или actions: до двух таких
  duration: 5000,            // 0 — до закрытия; без параметра — 5 с; warning и error — всегда до закрытия
  source: 'billing',         // кто поднял сообщение
  key: 'topup:42',           // сообщения с одним ключом считаются одним
});
handle.close();
```

- Область стоит у края окна в верхнем слое страницы, по умолчанию внизу в
  конце строки. Она лежит и выше открытого модального окна, поэтому ошибку
  можно показать, не закрывая окно. `SF.notifications.configure({placement: 'top-end', max: 4})`
  переносит её к другому углу (`top-start`, `top-end`, `bottom-start`,
  `bottom-end`) и задаёт, сколько сообщений видно сразу.
- Сообщения встают стопкой: новое впереди, два предыдущих выглядывают из-за
  него, каждое чуть уже. Наведение, фокус или касание раскрывают стопку в
  список, и пока она раскрыта, таймеры стоят. Escape закрывает сообщение в
  фокусе и переводит фокус на следующее. Список без стопки — настройка
  `SF.notifications.configure({layout: 'list'})`. В очереди одновременно
  не больше четырёх сообщений, остальные ждут. Повторное сообщение с тем же ключом (или тем же
  статусом, заголовком и текстом) не добавляется, а увеличивает счётчик `×2`.
- Без `duration` сообщение живёт пять секунд. Предупреждение и ошибка не
  уходят сами, даже с `duration`. Таймер останавливается, пока на сообщении
  указатель или фокус.
- `action` или `actions` — до двух кнопок `{label, onSelect}`. Одно действие с
  `href` (`{label: 'Открыть заказ', href: '/orders/42'}`) — лёгкий переход:
  кнопка-ссылка на месте действия.
- Ошибка объявляется сразу (`role="alert"`), остальные статусы — вежливо
  (`role="status"`).
- Перед показом каждое сообщение объявляется на документе событием
  `sf-notification` с `detail`: `id`, `status`, `title`, `text`, `source`,
  `time`. Центр уведомлений записывает его там; отмена события
  (`preventDefault()`) сохраняет запись, но не показывает сообщение.
  `SF.notifications.history()` возвращает последние пятьдесят записей
  страницы.

Компонент сообщений загружается при первом вызове `SF.notify`.

## Классы

| Что | Классы |
|:---|:---|
| Блок | `sf-toast` |
| Части | `sf-toast-bottom`, `sf-toast-container`, `sf-toast-supporting-text`, `sf-toast-text`, `sf-toast-wrap` |
| Модификаторы | `sf-toast--actions-under`, `sf-toast--error`, `sf-toast--info`, `sf-toast--neutral`, `sf-toast--success`, `sf-toast--warning` |

Классы и переменные собраны из CSS выпуска и обновляются вместе с ним.

## Переменные

### Настройка

Эти переменные — поверхность настройки компонента. Их имена стабильны: переименовать или убрать такую переменную можно только через журнал изменений, с предупреждением, как атрибут. Framework их не задаёт, поэтому значение можно поставить на сам компонент (`.sf-toast`) или на любого предка. Переменные действуют на спокойный вид; наведение, фокус, нажатие, недоступность и ошибка рисуются поверх, поэтому состояния остаются видны.

| Переменная | Что задаёт | По умолчанию |
|:---|:---|:---|
| `--sf-toast-background-color` | Подложка поверх приподнятой поверхности уведомления. Её задаёт класс статуса (`sf-toast--neutral`, `sf-toast--info` и другие); без статуса подложки нет, и переменная не действует. | `var(--sf-surface-container)`; зависит от статуса |
| `--sf-toast-color` | Цвет заголовка и поясняющего текста. | `var(--sf-on-surface)`; зависит от статуса |
| `--sf-toast-border-color` | Цвет рамки. | `var(--sf-outline-variant)` |
| `--sf-toast-border-width` | Ширина рамки со всех сторон. | `var(--sf-px)` |
| `--sf-toast-radius` | Скругление углов. | `var(--sf-radius--surface)` |
| `--sf-toast-padding-inline` | Отступ до и после содержимого по строчной оси. | `calc(var(--sf-space-1) - var(--sf-toast-border-width, var(--sf-px)))` |
| `--sf-toast-padding-block` | Отступ над и под содержимым: первая строка стоит в рамке низкого элемента управления. | `var(--sf-space-1/2)` |
| `--sf-toast-gap` | Промежуток между значком, текстом и кнопкой закрытия. | `var(--sf-space-1/2)` |

```css
.sf-toast {
  --sf-toast-radius: 0;
}
```

### Устройство

Остальные переменные — внутренняя проводка компонента: модификаторы задают им значения, а части их читают. Их имена и устройство могут меняться в любом выпуске, поэтому проект их не задаёт. Значение по умолчанию — из базового правила блока (`.sf-toast`); переменную без него задают только модификаторы.

| Переменная | По умолчанию | Задаёт |
|:---|:---|:---|
| `--sf-toast--background-color` | не задана; задают модификаторы, например `:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-background-color, var(--sf-surface-container))` | `background-image` |
| `--sf-toast--content-color` | не задана; задают модификаторы, например `:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-color, var(--sf-on-surface))` | `--sf-close-icon--background-color`, `color`, `--sf-button-close--ink` |
| `--sf-toast--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-block-start`, `margin-inline-end`, `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end` |
| `--sf-toast-bottom--background-color` | не задана; задают модификаторы, например `.sf-toast .sf-toast-bottom`: `transparent` | `background-color` |
| `--sf-toast-container--background-color` | не задана; задают модификаторы, например `.sf-toast .sf-toast-container`: `transparent` | `background-color` |
| `--sf-toast-container--gap` | не задана; задают модификаторы, например `.sf-toast .sf-toast-container`: `var(--sf-space-1/2)` | `gap` |
| `--sf-toast-supporting-text--color` | не задана; задают модификаторы, например `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-supporting-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-supporting-text--font-family` | не задана; задают модификаторы, например `.sf-toast .sf-toast-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-supporting-text--font-size` | не задана; задают модификаторы, например `.sf-toast .sf-toast-supporting-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-supporting-text--font-weight` | не задана; задают модификаторы, например `.sf-toast .sf-toast-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-toast-supporting-text--line-height` | не задана; задают модификаторы, например `.sf-toast .sf-toast-supporting-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-text--color` | не задана; задают модификаторы, например `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-text--font-family` | не задана; задают модификаторы, например `.sf-toast .sf-toast-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-text--font-size` | не задана; задают модификаторы, например `.sf-toast .sf-toast-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-text--font-weight` | не задана; задают модификаторы, например `.sf-toast .sf-toast-text`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-toast-text--line-height` | не задана; задают модификаторы, например `.sf-toast .sf-toast-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-wrap--background-color` | не задана; задают модификаторы, например `.sf-toast .sf-toast-wrap`: `transparent` | `background-color` |
| `--sf-toast-wrap--gap` | не задана; задают модификаторы, например `.sf-toast .sf-toast-wrap`: `var(--sf-0)` | `gap` |

## См. также

- [Уведомления](/ru/components/feedback/alerts/)
- [Всплывающие сообщения — смарт-компонент](/ru/smart/feedback/toast/)
