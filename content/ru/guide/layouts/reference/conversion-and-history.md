---
title: "Перенос текста, правки и история"
description: "Как перенести Document в Markdown и Editor.js и обратно, править его чистыми операциями и отменять правки."
---

# Перенос текста, правки и история

[Editor.js](https://editorjs.io) — сторонний блочный редактор с открытым
исходным кодом, он не входит в SIMAI Framework. `fromEditorJs` и `toEditorJs`
переводят его формат JSON в композицию SIMAI и обратно.

Document композиции можно получить из Markdown или из вывода Editor.js и
записать обратно, править чистыми операциями и отменять правки. Эти части
лежат в поставке `ui` рядом с основным модулем
(`distr/core/js/composition/`), каждая своим ESM-модулем; в `SF.Composition`
их нет, их подключают по адресу:

| Модуль | Что в нём |
|:---|:---|
| `markdown.mjs` | `fromMarkdown`, `toMarkdown` — Markdown в Document и обратно |
| `editorjs.mjs` | `fromEditorJs`, `toEditorJs` — вывод Editor.js в Document и обратно |
| `operations.mjs` | операции правки и сеанс `createSession` |
| `history.mjs` | история правок `createHistory` |

```js
const base = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/composition/';
const {fromMarkdown, toMarkdown} = await import(`${base}markdown.mjs`);
```

## Потери

Ни одно преобразование не теряет данные молча. Каждое возвращает
`{value, losses}`: `value` — результат, `losses` — список того, что другая
сторона записать не может. Потеря — `{code, path, what}`, где `path` — место в
Document (`$.root.slots.default[2]`):

| `code` | Когда |
|:---|:---|
| `not_expressible` | у другой стороны нет места для этого: идентификаторы блоков, оформление, тип без записи в этом формате |
| `form_normalized` | источник записал то же другим способом (список через `*`, лишняя пустая строка); при записи будет одна форма |
| `docara_alert_title_required` | `content.alert` без заголовка: Docara требует заголовок, преобразование его не придумывает |
| `foreign_hash_mismatch` | у блока `content.foreign` отпечаток не совпадает с исходником; такой блок не записывается |

## Markdown

`fromMarkdown(text, {id})` читает Markdown в форме Docara: CommonMark с
таблицами и зачёркиванием GFM и директивы Docara (`:::alert {type=warning}`,
`:kbd[K]`). `toMarkdown(document, {ids})` печатает Document или один узел
(одно текстовое поле) обратно. Обе функции асинхронные.

```js
const {value: document, losses} = await fromMarkdown(
  '# Новости\n\nПервый *абзац* со [ссылкой](https://example.com).\n\n* пункт\n* второй\n',
  {id: 'news'},
);
// losses: [{code: 'form_normalized', path: '$.root.slots.default[2]', what: 'Markdown form'}]

const {value: text} = await toMarkdown(document);
// '# Новости\n\nПервый *абзац* со [ссылкой](https://example.com).\n\n- пункт\n- второй\n'
```

Markdown — проекция Document, а не формат обмена: идентификаторы блоков в нём
не записываются (потеря `not_expressible`), а `{ids: true}` пишет их только у
блоков-директив (`{#id}`). Названия Docara переводятся в имена SIMAI Framework: у
`content.alert` `type` ↔ `status`, `variant` ↔ `appearance`, `clear` — без
статуса, `danger` ↔ `error`, первый заголовок ↔ `data.title`.

Блок Markdown, который Document не может хранить точно, сохраняется как
`content.foreign` со своими байтами. Поэтому текст, который вернулся из
`fromMarkdown` без потери `form_normalized`, печатается обратно теми же
байтами.

## Editor.js

`fromEditorJs(output, {id})` принимает вывод Editor.js (`{blocks}`),
`toEditorJs(document)` возвращает его. Обе функции асинхронные.

```js
const {value: document} = await fromEditorJs({blocks: [
  {id: 'p1', type: 'paragraph', data: {text: 'Привет, <b>мир</b>'}},
  {id: 'x1', type: 'checklist', data: {items: [{text: 'Купить', checked: true}]}},
]}, {id: 'post'});
// p1 — content.paragraph, x1 — content.foreign {source: 'editorjs', raw, hash}

const {value: output} = await toEditorJs(document);
// оба блока вернулись такими, какими пришли, с теми же id
```

- Стандартные инструменты — `paragraph`, `header`, `list`, `quote`, `code`,
  `delimiter`, `table`, `image`, `warning`, `raw` — становятся типами
  содержимого.
- Узел Document уходит в стандартный инструмент, только если тот вернёт его
  без изменений, вместе с идентификатором. Иначе он уходит в инструмент
  `sf-<тип>` (тип без `content.`), данные которого — сам узел. Так путь
  Document → Editor.js → Document возвращает то же самое.
- Любой другой блок Editor.js хранится как `content.foreign` и возвращается
  тем же значением.
- В тексте блока понимаются `b`, `strong`, `i`, `em`, `s`, `strike`, `del`,
  `code`, `a href`, `br` и сущности HTML. Другой тег оставляет свой текст и
  попадает в потери.

## Чужой блок `content.foreign`

`content.foreign` хранит то, что преобразование не может разобрать:
`data.source` — откуда блок (`markdown`, `editorjs`), `data.raw` — исходник
строкой, `data.hash` — его отпечаток (`sha256:…`). Обратно блок записывается,
только пока отпечаток совпадает с `raw`; изменённый блок не записывается и
попадает в потери как `foreign_hash_mismatch`. Блок другого источника уходит в
Editor.js инструментом `sf-foreign`.

В редакторе чужой блок — остров: он двигается, копируется и удаляется
целиком, курсора и форматирования внутри нет.

## Операции правки

`operations.mjs` правит Document чистыми функциями. Состояние редактора —
`{document, selection}`, где `selection` — `{block, text}`: выбранный блок и
место курсора в текстовом поле (`{id, key, offset}`). Операция принимает
состояние и возвращает новое — `{ok: true, state}` — или отказ
`{ok: false, reason}`; старое состояние не меняется никогда.

| Операция | Что делает |
|:---|:---|
| `select(state, id, key, offset)` | выбирает блок или ставит курсор в поле |
| `setText(state, id, key, content)` | заменяет текст поля |
| `insertBreak(state, id, key, offset)` | перенос строки в тексте |
| `toggleMark(state, id, key, start, end, mark)` | включает и выключает отметку текста (`strong`, `em`, …) |
| `setLink(state, id, key, start, end, href)` | ставит или снимает ссылку |
| `splitBlock(state, id, offset)` | делит текстовый блок в месте курсора |
| `joinBack(state, id)` | присоединяет блок к предыдущему |
| `setBlockType(state, id, type, {level})` | меняет абзац на заголовок и обратно |
| `insertNode(state, node, place)` | вставляет узел |
| `removeNode(state, id)` | удаляет узел |
| `moveNode(state, id, place)`, `moveBy(state, id, delta)` | переносит узел в другое место или на соседнее |
| `copyNodes(state, ids)`, `cutNodes(state, ids)`, `pasteNodes(state, clipboard, place)` | копирует, вырезает и вставляет узлы |
| `duplicateNode(state, id)` | повторяет узел рядом |

Последний необязательный аргумент каждой операции — контекст: `registry`
(реестр типов, по умолчанию встроенные), `lockOf(id)` и `placeLock(parentId)`
(узел и место, которые человеку менять нельзя), `idPrefix` (начало новых
идентификаторов). Причины отказов с объяснением — в `REFUSALS`: `place` (место
не принимает тип или заполнено), `required` (в месте останется меньше
минимума), `island` (остров меняется только целиком), `would-lose` (блок
хранит больше своего текста — удалите его явно), `edge`, `first`, `empty` и
другие.

## Сеанс и история

`createSession({document, selection, context, history})` связывает состояние,
одну историю и операции. `session.apply(имя, ...аргументы)` выполняет операцию
с контекстом сеанса и перед изменением записывает шаг истории; отказ ничего не
меняет. `undo()` и `redo()` возвращают прежнее состояние целиком, с теми же
узлами и идентификаторами.

```js
const {createSession} = await import(`${base}operations.mjs`);
const session = createSession({document});

session.apply('setText', 'm2', 'content', [{type: 'text', value: 'Новый текст.'}]);
session.apply('removeNode', 'm1');
session.undo();            // заголовок вернулся
session.apply('moveBy', 'm1', -1);
// {ok: false, reason: 'edge'} — выше двигать некуда
```

История из `history.mjs` общая для набора текста и для структуры:

- изменение структуры или формата — один шаг;
- набор в одном поле — один шаг на серию: новый шаг начинается, когда меняется
  поле или после паузы (`pause`, по умолчанию `TYPING_PAUSE` — 800 мс);
  `undo` и `redo` серию заканчивают;
- хранится не больше `depth` шагов (по умолчанию `HISTORY_DEPTH`).

`createHistory({depth, pause})` возвращает историю с методами `record(state,
{group})`, `undo(current)`, `redo(current)`, `amend(state)` (две правки
человека — одним шагом), `endRun()`, `clear()` и свойствами `canUndo`,
`canRedo`. Своя история нужна, если редактор не берёт `createSession`.

## Смотрите также

- [API сборки и отрисовки](/ru/guide/layouts/reference/api/) — `validate`, `normalize`, `render`.
- [Структурированный текст](/ru/guide/layouts/content-and-data/structured-text/) — как устроен текст в Document.
- [Перенос и вставка блоков](/ru/guide/layouts/editor/moving-blocks/) — те же операции в редакторе.
