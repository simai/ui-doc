---
title: "Группа кнопок"
description: "Объединяет связанные кнопки в один элемент с общим внешним контуром."
profile: reference
---

# Группа кнопок

:badge[sf-button-group]{variant=outline scheme=on-surface size=1/2} :badge[1.7.2]{variant=outline scheme=on-surface size=1/2}

Группа объединяет несколько связанных кнопок в один компактный элемент: соседние
границы сливаются, внешние углы сохраняют радиус кнопок. Берите её для близких
по смыслу действий над одним объектом; для выбора одного значения из нескольких
есть [смарт-компонент Сегментный переключатель](/ru/smart/actions/segmented/):
кнопками или утопленной дорожкой с плашкой.

## Пример

:::example {id="components/button-group/overview" label="Группа кнопок"}
:::

## Разметка

Минимальную разметку показывает пример выше: контейнер
`<div class="sf-button-group">` и прямые дочерние
[кнопки](/ru/components/actions/buttons/) `sf-button`.

- Кнопки лежат прямыми потомками контейнера: группа соединяет только их.
  Кнопки-значки `sf-icon-button` соединяются так же, как кнопки с подписью.
- Контейнеру нужно доступное имя — `aria-label` или `aria-labelledby`.
  Роль `group` скрипт компонента ставит сам, если роли нет.
- Скрипт расставляет кнопкам классы сегментов `segment-start`,
  `segment-middle` и `segment-end` по их порядку и обновляет их при
  добавлении и удалении кнопок. Писать эти классы вручную не нужно.
- Все кнопки группы берут один размер и одну схему. Контур у группы один:
  тонкая серая рамка вокруг всех кнопок и одна линия на стыке, какой бы вид ни
  был у кнопок. Вид кнопки меняет только её заливку, поэтому прозрачная кнопка
  в группе выглядит как кнопка с рамкой.
- Кнопку с меню собирают не группой, а
  [разделённой кнопкой](/ru/components/actions/buttons/#кнопка-с-меню).

## Варианты

### Ориентация

По умолчанию кнопки стоят в строку. Атрибут `data-orientation="vertical"` на
контейнере ставит их в столбец: кнопки занимают общую ширину группы и
сохраняют один внешний контур. Вертикальная группа подходит узкой боковой
панели. Атрибут `aria-orientation="vertical"` скрипт понимает так же, но
сам переносит значение в `data-orientation`.

:::example {id="components/button-group/orientation" label="Ориентация"}
:::

### Кнопки-значки

Группа соединяет и кнопки-значки: так собирают панель форматирования. На
стыке одна линия, внутренние углы прямые, снаружи радиус кнопок. В одной
группе можно смешать кнопки-значки и кнопки с подписью одного размера.

:::example {id="components/button-group/icon-buttons" label="Кнопки-значки в группе"}
:::

### Не помещается по ширине

Если группа шире своего контейнера, она сама встаёт в столбец на всю ширину
и рисуется как вертикальная: общий контур, одна линия на стыке. Когда места
снова хватает, группа возвращается в ряд. Вбок группа не прокручивается.
Группу с заданным `data-orientation` скрипт не переставляет.

Чтобы группа оставалась в один ряд, поставьте ей `overflow="more"`: кнопки,
которые не помещаются, уходят в последний сегмент «Ещё» (⋯) того же размера и
вида. Он открывает меню со значками и названиями ушедших кнопок; пункт меню
нажимает саму кнопку. Уходят с конца. Порядок задаёт атрибут `priority` у
кнопки: `priority="1"` — самая важная, чем больше число, тем раньше уходит,
кнопка без атрибута уходит первой, `priority="pin"` не уходит никогда.
Главная и нажатая кнопки тоже остаются в ряду. Ушедшей кнопке скрипт ставит
класс `sf-button-group-out`, писать его вручную не нужно.

:::example {id="components/button-group/overflow" label="Узкий контейнер: в столбец и «Ещё»"}
:::

## Состояния

### Нажатая кнопка

Кнопка с `aria-pressed="true"` или классом `active` поднимается над соседями:
её граница рисуется поверх общих границ группы. `aria-pressed` ставьте
только настоящей кнопке-переключателю, которая включает и выключает свой
параметр независимо от остальных. Исключение — группа выбора темы из кнопок
`sf-theme-button` с `data-theme`: `aria-pressed` в ней ставит сам Framework,
нажата кнопка выбранного режима (см. [Тема](/ru/components/tools/theme/)).

:::example {id="components/button-group/state-pressed" label="Группа кнопок-переключателей"}
:::

### Фокус

При переходе клавишей Tab кольцо фокуса рисуется внутри текущей кнопки и
поверх общих границ, поэтому соседние сегменты его не обрезают. Щелчок мышью
кольца не показывает. В примере фокус показан классом `focus-visible`, который
CSS читает наравне с `:focus-visible`.

:::example {id="components/button-group/state-focus" label="Кнопка группы в фокусе"}
:::

## Доступность

- Контейнер с ролью `group` и доступным именем сообщает, что кнопки связаны.
- Каждая кнопка остаётся отдельной точкой Tab и сохраняет своё нативное
  действие: группа не перехватывает нажатия.
- Для выбора одного значения из нескольких не собирайте radio-семантику
  вручную: Smart Button Group создаёт `radiogroup` и управляет одной точкой
  Tab. Роль `toolbar` ставьте только настоящей панели инструментов с полной
  клавиатурной моделью стрелок.
- `aria-orientation` скрипт оставляет только ролям, которые его
  поддерживают (`toolbar`, `radiogroup`, `tablist`, `menu`, `listbox`,
  `tree`); у роли `group` он его снимает.
- Внешние углы и границы сегментов зеркалятся при письме справа налево.

## JavaScript

Скрипт компонента находит группы `.sf-button-group` при загрузке страницы,
расставляет роль, ориентацию и классы сегментов и следит за изменением
состава группы. Для разметки, вставленной позже, он даёт две функции:

- `SF.ButtonGroup.init(target)` — подключает все группы внутри `target`
  (по умолчанию `document`) и сам `target`, если это группа;
- `SF.ButtonGroup.sync(group)` — один раз пересчитывает роль, ориентацию и
  сегменты одной группы.

Событий компонент не отправляет. Объект `SF.ButtonGroup` появляется вместе со
скриптом компонента; Loader подключает его, когда находит `.sf-button-group`.
`SF.Loader` появляется к событию `sf-loader-init` на `window`, а
`SF.Loader.ready('ButtonGroup', callback)` вызывает функцию, когда компонент
зарегистрирован:

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ButtonGroup', () => {
  SF.ButtonGroup.init(document.querySelector('#toolbar-area'));
}));
```

## Классы

| Что | Классы |
|:---|:---|
| Блок | `sf-button-group` |
| Части | `sf-button-group-message`, `sf-button-group-message--size-1/2`, `sf-button-group-message--size-1/3`, `sf-button-group-message--size-2`, `sf-button-group-out` |
| Модификаторы | `sf-button-group--invalid` |

В том же файле стилей лежат классы дорожки [Сегментного переключателя](/ru/smart/actions/segmented/#для-разработчика): их ставит `sf-segmented`, это не настройки группы — `sf-button-group--backdrop-color`, `sf-button-group--backdrop-media`, `sf-button-group--folded`, `sf-button-group--full-width`, `sf-button-group--on-surface`, `sf-button-group--plate-raised`, `sf-button-group--primary`, `sf-button-group--radius-default`, `sf-button-group--radius-rounded`, `sf-button-group--radius-square`, `sf-button-group--secondary`, `sf-button-group--segmented`, `sf-button-group--size-1/2`, `sf-button-group--size-1/3`, `sf-button-group--size-2`, `sf-button-group--size-3`, `sf-button-group-count`, `sf-button-group-icon-only`, `sf-button-group-label--hidden`, `sf-button-group-narrow`, `sf-button-group-plate`, `sf-button-group-segment`. Группе кнопок они не нужны.

Классы и переменные собраны из CSS выпуска и обновляются вместе с ним.

## Переменные

### Настройка

Эти переменные — поверхность настройки компонента. Их имена стабильны: переименовать или убрать такую переменную можно только через журнал изменений, с предупреждением, как атрибут. Framework их не задаёт, поэтому значение можно поставить на сам компонент (`.sf-button-group`) или на любого предка. Переменные действуют на спокойный вид; наведение, фокус, нажатие, недоступность и ошибка рисуются поверх, поэтому состояния остаются видны.

| Переменная | Что задаёт | По умолчанию |
|:---|:---|:---|
| `--sf-button-group-background-color` | Заливка дорожки сегментированного вида в спокойном состоянии. | `var(--sf-surface-container)`; зависит от вида |
| `--sf-button-group-padding` | Внутренний отступ дорожки сегментированного вида со всех сторон, он же промежуток между сегментами; скругление плашки остаётся концентричным. | `var(--sf-a4)`; зависит от вида, размера |
| `--sf-button-group-radius` | Скругление углов дорожки — как у кнопки (по умолчанию системное скругление, как у кнопок рядом); сегмент и плашка под выбранным берут его за вычетом внутреннего отступа, но не меньше a2, чтобы углы оставались концентричными. Атрибут radius, если задан, сильнее. | `var(--sf-button-radius, var(--sf-radius--ui))`; зависит от вида, размера |
| `--sf-button-group-color` | Цвет подписи и иконки невыбранного сегмента в спокойном состоянии; наведение, нажатие и недоступность сохраняют свои цвета. | `var(--sf-on-surface-container-variant)`; зависит от вида |
| `--sf-button-group-plate-background-color` | Заливка плашки под выбранным сегментом; недоступность сохраняет свою. | `var(--sf-place--plate, light-dark(var(--sf-surface-raised), var(--sf-surface-container-active)))`; зависит от вида, схемы |
| `--sf-button-group-plate-color` | Цвет подписи, иконки и числа на плашке выбранного сегмента. | `var(--sf-place--on-plate, var(--sf-on-surface))`; зависит от вида, схемы |
| `--sf-button-group-count-color` | Цвет числа в невыбранном сегменте; выбранный берёт цвет содержимого плашки. | `currentColor`; зависит от вида |

```css
.sf-button-group {
  --sf-button-group-radius: 0;
}
```

### Устройство

Остальные переменные — внутренняя проводка компонента: модификаторы задают им значения, а части их читают. Их имена и устройство могут меняться в любом выпуске, поэтому проект их не задаёт. Значение по умолчанию — из базового правила блока (`.sf-button-group`); переменную без него задают только модификаторы.

| Переменная | По умолчанию | Задаёт |
|:---|:---|:---|
| `--sf-button-group--count-gap` | не задана; задают модификаторы, например `.sf-button-group.sf-button-group--segmented`: `var(--sf-ui-1--text-space-x)` | `margin-inline-start` |
| `--sf-button-group--padding` | не задана; задают модификаторы, например `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-padding, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-ui-1--space-y-tightness-low)))` | `--sf-button-group--plate-inner-radius`, `gap`, `padding`, `--sf-button-group--segment-padding-block`, `--sf-button-group--segment-padding-inline-start`, `--sf-button-group--segment-padding-inline-end` |
| `--sf-button-group--plate-fill` | не задана; задают модификаторы, например `.sf-button-group--segmented.sf-button-group--primary`: `var(--sf-button-group-plate-background-color, var(--sf-primary))` | `--sf-button--background-color`, `background-color` |
| `--sf-button-group--plate-inner-radius` | не задана; задают модификаторы, например `.sf-button-group.sf-button-group--segmented`: `max(var(--sf-a2), calc(var(--sf-button-group--plate-radius) - var(--sf-button-group--padding)))` | `border-radius` |
| `--sf-button-group--plate-radius` | не задана; задают модификаторы, например `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-radius, var(--sf-button-radius, var(--sf-radius--ui)))` | `--sf-button-group--radius`, `--sf-button-group--plate-inner-radius` |
| `--sf-button-group--plate-shadow` | не задана; задают модификаторы, например `.sf-button-group--segmented.sf-button-group--primary`: `none` | `--sf-button--box-shadow`, `box-shadow` |
| `--sf-button-group--plate-variant` | не задана; задают модификаторы, например `.sf-button-group--segmented.sf-button-group--plate-raised`: `var(--sf-on-surface-raised-variant)` | `--sf-on-surface-variant` |
| `--sf-button-group--radius` | не задана; задают модификаторы, например `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group--plate-radius)` | `border-radius` |
| `--sf-button-group--segment-padding-block` | не задана; задают модификаторы, например `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-top) - var(--sf-button-group--padding)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-button-group--segment-padding-inline-end` | не задана; задают модификаторы, например `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-end) - var(--sf-button-group--padding)))` | `padding-inline-end` |
| `--sf-button-group--segment-padding-inline-start` | не задана; задают модификаторы, например `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-start) - var(--sf-button-group--padding)))` | `padding-inline-start` |
| `--sf-button-group--text-height` | не задана; задают модификаторы, например `.sf-button-group.sf-button-group--segmented`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-button-group--text-size` | не задана; задают модификаторы, например `.sf-button-group.sf-button-group--segmented`: `var(--sf-text-size-1)` | `font-size` |

## См. также

- [Кнопки](/ru/components/actions/buttons/)
- [Сегментный переключатель — смарт-компонент](/ru/smart/actions/segmented/)
