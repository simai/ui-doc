---
title: "Transferencia de texto, cambios e historial"
description: "Cómo convertir un Document a Markdown y Editor.js y viceversa, editarlo con operaciones puras y deshacer los cambios."
---

# Transferencia de texto, cambios e historial

[Editor.js](https://editorjs.io) es un editor de bloques de código abierto de
terceros y no forma parte de SIMAI Framework. `fromEditorJs` y `toEditorJs`
convierten su formato JSON en una composición de SIMAI y viceversa.

El Document de una composición se puede obtener desde Markdown o desde la
salida de Editor.js y volver a escribir, editar con operaciones puras y deshacer
los cambios. Estas partes están en la distribución `ui` junto al módulo
principal (`distr/core/js/composition/`), cada una como módulo ESM propio; no
están en `SF.Composition` y se cargan por su dirección:

| Módulo | Qué contiene |
|:---|:---|
| `markdown.mjs` | `fromMarkdown`, `toMarkdown`: Markdown a Document y viceversa |
| `editorjs.mjs` | `fromEditorJs`, `toEditorJs`: salida de Editor.js a Document y viceversa |
| `operations.mjs` | operaciones de edición y la sesión `createSession` |
| `history.mjs` | historial de cambios `createHistory` |

```js
const base = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/composition/';
const {fromMarkdown, toMarkdown} = await import(`${base}markdown.mjs`);
```

## Pérdidas

Ninguna conversión pierde datos en silencio. Cada una devuelve
`{value, losses}`: `value` es el resultado y `losses`, la lista de lo que el
otro lado no puede escribir. Una pérdida es `{code, path, what}`, donde `path`
es la posición en el Document (`$.root.slots.default[2]`):

| `code` | Cuándo |
|:---|:---|
| `not_expressible` | el otro lado no tiene lugar para ello: identificadores de bloque, estilo, un tipo sin representación en ese formato |
| `form_normalized` | el origen escribió lo mismo de otra forma (lista con `*`, una línea vacía de más); al escribir habrá una sola forma |
| `docara_alert_title_required` | `content.alert` sin título: Docara exige un título y la conversión no lo inventa |
| `foreign_hash_mismatch` | la huella de un bloque `content.foreign` no coincide con su original; ese bloque no se escribe |

## Markdown

`fromMarkdown(text, {id})` lee Markdown en la forma de Docara: CommonMark con
tablas y tachado de GFM y las directivas de Docara (`:::alert {type=warning}`,
`:kbd[K]`). `toMarkdown(document, {ids})` imprime de vuelta un Document o un
solo nodo (un campo de texto). Ambas funciones son asíncronas.

```js
const {value: document, losses} = await fromMarkdown(
  '# Noticias\n\nPrimer *párrafo* con un [enlace](https://example.com).\n\n* elemento\n* segundo\n',
  {id: 'news'},
);
// losses: [{code: 'form_normalized', path: '$.root.slots.default[2]', what: 'Markdown form'}]

const {value: text} = await toMarkdown(document);
// '# Noticias\n\nPrimer *párrafo* con un [enlace](https://example.com).\n\n- elemento\n- segundo\n'
```

Markdown es una proyección del Document, no un formato de intercambio: en él
no se escriben los identificadores de bloque (pérdida `not_expressible`), y
`{ids: true}` los escribe solo en los bloques de directiva (`{#id}`). Los nombres
de Docara se traducen a nombres de SIMAI Framework: en `content.alert`, `type` ↔
`status`, `variant` ↔ `appearance`, `clear` sin estado, `danger` ↔ `error` y el
primer título ↔ `data.title`.

Un bloque de Markdown que el Document no puede guardar con exactitud se
conserva como `content.foreign` con sus propios bytes. Por eso, un texto que
volvió de `fromMarkdown` sin la pérdida `form_normalized` se imprime de vuelta
con los mismos bytes.

## Editor.js

`fromEditorJs(output, {id})` acepta la salida de Editor.js (`{blocks}`) y
`toEditorJs(document)` la devuelve. Ambas funciones son asíncronas.

```js
const {value: document} = await fromEditorJs({blocks: [
  {id: 'p1', type: 'paragraph', data: {text: 'Hola, <b>mundo</b>'}},
  {id: 'x1', type: 'checklist', data: {items: [{text: 'Comprar', checked: true}]}},
]}, {id: 'post'});
// p1 — content.paragraph, x1 — content.foreign {source: 'editorjs', raw, hash}

const {value: output} = await toEditorJs(document);
// ambos bloques vuelven tal como llegaron, con los mismos id
```

- Las herramientas estándar (`paragraph`, `header`, `list`, `quote`, `code`,
  `delimiter`, `table`, `image`, `warning`, `raw`) se convierten en tipos de
  contenido.
- Un nodo del Document va a una herramienta estándar solo si esta lo devuelve
  sin cambios, junto con su identificador. Si no, va a la herramienta
  `sf-<tipo>` (el tipo sin `content.`), cuyos datos son el propio nodo. Así, el
  camino Document → Editor.js → Document devuelve lo mismo.
- Cualquier otro bloque de Editor.js se guarda como `content.foreign` y se
  devuelve con el mismo valor.
- En el texto de un bloque se reconocen `b`, `strong`, `i`, `em`, `s`, `strike`,
  `del`, `code`, `a href`, `br` y las entidades HTML. Cualquier otra etiqueta
  conserva su texto y se registra en las pérdidas.

## Bloque ajeno `content.foreign`

`content.foreign` guarda lo que la conversión no puede analizar:
`data.source` indica de dónde viene el bloque (`markdown`, `editorjs`),
`data.raw` es el original como cadena y `data.hash`, su huella (`sha256:…`). El
bloque se escribe de vuelta solo mientras la huella coincida con `raw`; un
bloque modificado no se escribe y se registra en las pérdidas como
`foreign_hash_mismatch`. Un bloque de otro origen va a Editor.js con la
herramienta `sf-foreign`.

En el editor, un bloque ajeno es un islote: se mueve, se copia y se elimina
entero, sin cursor ni formato en su interior.

## Operaciones de edición

`operations.mjs` edita el Document con funciones puras. El estado del editor es
`{document, selection}`, donde `selection` es `{block, text}`: el bloque
seleccionado y la posición del cursor en el campo de texto (`{id, key,
offset}`). Una operación recibe el estado y devuelve uno nuevo, `{ok: true,
state}`, o un rechazo `{ok: false, reason}`; el estado anterior nunca cambia.

| Operación | Qué hace |
|:---|:---|
| `select(state, id, key, offset)` | selecciona un bloque o coloca el cursor en un campo |
| `setText(state, id, key, content)` | sustituye el texto del campo |
| `insertBreak(state, id, key, offset)` | salto de línea en el texto |
| `toggleMark(state, id, key, start, end, mark)` | activa y desactiva una marca de texto (`strong`, `em`, …) |
| `setLink(state, id, key, start, end, href)` | añade o quita un enlace |
| `splitBlock(state, id, offset)` | divide un bloque de texto en la posición del cursor |
| `joinBack(state, id)` | une el bloque al anterior |
| `setBlockType(state, id, type, {level})` | cambia un párrafo por un título y viceversa |
| `insertNode(state, node, place)` | inserta un nodo |
| `removeNode(state, id)` | elimina un nodo |
| `moveNode(state, id, place)`, `moveBy(state, id, delta)` | mueve un nodo a otro lugar o a la posición vecina |
| `copyNodes(state, ids)`, `cutNodes(state, ids)`, `pasteNodes(state, clipboard, place)` | copia, corta y pega nodos |
| `duplicateNode(state, id)` | duplica el nodo a su lado |

El último argumento opcional de cada operación es el contexto: `registry`
(registro de tipos, por defecto los integrados), `lockOf(id)` y
`placeLock(parentId)` (el nodo y el lugar que la persona no puede cambiar) e
`idPrefix` (el inicio de los nuevos identificadores). Los motivos de rechazo con
su explicación están en `REFUSALS`: `place` (el lugar no acepta el tipo o está
lleno), `required` (en el lugar quedaría menos del mínimo), `island` (un islote
solo se cambia entero), `would-lose` (el bloque guarda más que su texto:
elimínalo explícitamente), `edge`, `first`, `empty` y otros.

## Sesión e historial

`createSession({document, selection, context, history})` une el estado, un
historial y las operaciones. `session.apply(nombre, ...argumentos)` ejecuta una
operación con el contexto de la sesión y registra un paso del historial antes
del cambio; un rechazo no cambia nada. `undo()` y `redo()` devuelven el estado
anterior completo, con los mismos nodos e identificadores.

```js
const {createSession} = await import(`${base}operations.mjs`);
const session = createSession({document});

session.apply('setText', 'm2', 'content', [{type: 'text', value: 'Texto nuevo.'}]);
session.apply('removeNode', 'm1');
session.undo();            // el título ha vuelto
session.apply('moveBy', 'm1', -1);
// {ok: false, reason: 'edge'} — no se puede subir más
```

El historial de `history.mjs` es común para la escritura y para la estructura:

- un cambio de estructura o de formato es un paso;
- la escritura en un mismo campo es un paso por serie: un paso nuevo empieza
  cuando cambia el campo o tras una pausa (`pause`, por defecto `TYPING_PAUSE`,
  800 ms); `undo` y `redo` terminan la serie;
- se guardan como máximo `depth` pasos (por defecto `HISTORY_DEPTH`).

`createHistory({depth, pause})` devuelve un historial con los métodos
`record(state, {group})`, `undo(current)`, `redo(current)`, `amend(state)` (dos
cambios de la persona como un solo paso), `endRun()`, `clear()` y las
propiedades `canUndo` y `canRedo`. Un historial propio hace falta si el editor
no usa `createSession`.

## Véase también

- [API de construcción y renderizado](/es/guide/layouts/reference/api/): `validate`, `normalize`, `render`.
- [Texto estructurado](/es/guide/layouts/content-and-data/structured-text/): cómo se organiza el texto en un Document.
- [Mover e insertar bloques](/es/guide/layouts/editor/moving-blocks/): las mismas operaciones en el editor.
