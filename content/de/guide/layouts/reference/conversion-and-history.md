---
title: "Textübertragung, Änderungen und Verlauf"
description: "Wie Sie ein Document in Markdown und Editor.js und zurück übertragen, es mit reinen Operationen bearbeiten und Änderungen rückgängig machen."
---

# Textübertragung, Änderungen und Verlauf

[Editor.js](https://editorjs.io) ist ein externer blockbasierter Open-Source-Editor und gehört nicht zu SIMAI Framework. `fromEditorJs` und `toEditorJs` übersetzen sein JSON-Format in eine SIMAI-Komposition und zurück.

Das Document einer Komposition lässt sich aus Markdown oder aus der Ausgabe von Editor.js gewinnen und zurückschreiben, mit reinen Operationen bearbeiten, und Änderungen lassen sich rückgängig machen. Diese Teile liegen in der Auslieferung `ui` neben dem Hauptmodul (`distr/core/js/composition/`), jeder als eigenes ESM-Modul; in `SF.Composition` sind sie nicht enthalten, sie werden über ihre Adresse eingebunden:

| Modul | Inhalt |
|:---|:---|
| `markdown.mjs` | `fromMarkdown`, `toMarkdown` – Markdown in Document und zurück |
| `editorjs.mjs` | `fromEditorJs`, `toEditorJs` – Ausgabe von Editor.js in Document und zurück |
| `operations.mjs` | Bearbeitungsoperationen und Sitzung `createSession` |
| `history.mjs` | Änderungsverlauf `createHistory` |

```js
const base = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/composition/';
const {fromMarkdown, toMarkdown} = await import(`${base}markdown.mjs`);
```

## Verluste

Keine Umwandlung verliert Daten stillschweigend. Jede liefert `{value, losses}`: `value` ist das Ergebnis, `losses` die Liste dessen, was die andere Seite nicht speichern kann. Ein Verlust ist `{code, path, what}`, wobei `path` die Stelle im Document ist (`$.root.slots.default[2]`):

| `code` | Wann |
|:---|:---|
| `not_expressible` | die andere Seite hat keinen Platz dafür: Block-IDs, Gestaltung, ein Typ ohne Darstellung in diesem Format |
| `form_normalized` | die Quelle hat dasselbe anders geschrieben (Liste mit `*`, überflüssige Leerzeile); beim Schreiben entsteht eine einheitliche Form |
| `docara_alert_title_required` | `content.alert` ohne Titel: Docara verlangt einen Titel, die Umwandlung erfindet keinen |
| `foreign_hash_mismatch` | beim Block `content.foreign` stimmt der Fingerabdruck nicht mit der Quelle überein; ein solcher Block wird nicht geschrieben |

## Markdown

`fromMarkdown(text, {id})` liest Markdown in der Docara-Form: CommonMark mit GFM-Tabellen und -Durchstreichung sowie Docara-Direktiven (`:::alert {type=warning}`, `:kbd[K]`). `toMarkdown(document, {ids})` gibt ein Document oder einen einzelnen Knoten (ein Textfeld) zurück aus. Beide Funktionen sind asynchron.

```js
const {value: document, losses} = await fromMarkdown(
  '# Neuigkeiten\n\nErster *Absatz* mit einem [Link](https://example.com).\n\n* Punkt\n* zweiter\n',
  {id: 'news'},
);
// losses: [{code: 'form_normalized', path: '$.root.slots.default[2]', what: 'Markdown form'}]

const {value: text} = await toMarkdown(document);
// '# Neuigkeiten\n\nErster *Absatz* mit einem [Link](https://example.com).\n\n- Punkt\n- zweiter\n'
```

Markdown ist eine Projektion des Document, kein Austauschformat: Block-IDs werden darin nicht gespeichert (Verlust `not_expressible`), und `{ids: true}` schreibt sie nur bei Direktivblöcken (`{#id}`). Docara-Bezeichnungen werden in Namen von SIMAI Framework übersetzt: bei `content.alert` `type` ↔ `status`, `variant` ↔ `appearance`, `clear` – ohne Status, `danger` ↔ `error`, erste Überschrift ↔ `data.title`.

Ein Markdown-Block, den das Document nicht exakt speichern kann, wird als `content.foreign` mit seinen eigenen Bytes aufbewahrt. Deshalb wird Text, der aus `fromMarkdown` ohne den Verlust `form_normalized` zurückkam, mit denselben Bytes wieder ausgegeben.

## Editor.js

`fromEditorJs(output, {id})` nimmt die Ausgabe von Editor.js (`{blocks}`) entgegen, `toEditorJs(document)` liefert sie zurück. Beide Funktionen sind asynchron.

```js
const {value: document} = await fromEditorJs({blocks: [
  {id: 'p1', type: 'paragraph', data: {text: 'Hallo, <b>Welt</b>'}},
  {id: 'x1', type: 'checklist', data: {items: [{text: 'Kaufen', checked: true}]}},
]}, {id: 'post'});
// p1 – content.paragraph, x1 – content.foreign {source: 'editorjs', raw, hash}

const {value: output} = await toEditorJs(document);
// beide Blöcke kommen so zurück, wie sie kamen, mit denselben id
```

- Die Standardwerkzeuge – `paragraph`, `header`, `list`, `quote`, `code`,
  `delimiter`, `table`, `image`, `warning`, `raw` – werden zu Inhaltstypen.
- Ein Document-Knoten geht nur dann in ein Standardwerkzeug, wenn dieses ihn
  unverändert samt ID zurückgibt. Andernfalls geht er in das Werkzeug
  `sf-<typ>` (Typ ohne `content.`), dessen Daten der Knoten selbst sind. So liefert der Weg
  Document → Editor.js → Document dasselbe zurück.
- Jeder andere Editor.js-Block wird als `content.foreign` gespeichert und mit
  demselben Wert zurückgegeben.
- Im Blocktext werden `b`, `strong`, `i`, `em`, `s`, `strike`, `del`,
  `code`, `a href`, `br` und HTML-Entitäten verstanden. Ein anderer Tag behält seinen Text und
  landet in den Verlusten.

## Fremder Block `content.foreign`

`content.foreign` speichert, was die Umwandlung nicht zerlegen kann: `data.source` – Herkunft des Blocks (`markdown`, `editorjs`), `data.raw` – die Quelle als Zeichenkette, `data.hash` – ihr Fingerabdruck (`sha256:…`). Zurückgeschrieben wird der Block nur, solange der Fingerabdruck zu `raw` passt; ein geänderter Block wird nicht geschrieben und landet als `foreign_hash_mismatch` in den Verlusten. Ein Block einer anderen Quelle geht als Werkzeug `sf-foreign` nach Editor.js.

Im Editor ist ein fremder Block eine Insel: Er wird nur als Ganzes verschoben, kopiert und gelöscht, Cursor und Formatierung gibt es darin nicht.

## Bearbeitungsoperationen

`operations.mjs` bearbeitet ein Document mit reinen Funktionen. Der Zustand des Editors ist `{document, selection}`, wobei `selection` `{block, text}` ist: der ausgewählte Block und die Cursorposition im Textfeld (`{id, key, offset}`). Eine Operation nimmt einen Zustand entgegen und liefert einen neuen – `{ok: true, state}` – oder eine Ablehnung `{ok: false, reason}`; der alte Zustand ändert sich nie.

| Operation | Was sie tut |
|:---|:---|
| `select(state, id, key, offset)` | wählt einen Block aus oder setzt den Cursor in ein Feld |
| `setText(state, id, key, content)` | ersetzt den Text eines Felds |
| `insertBreak(state, id, key, offset)` | Zeilenumbruch im Text |
| `toggleMark(state, id, key, start, end, mark)` | schaltet eine Textauszeichnung ein und aus (`strong`, `em`, …) |
| `setLink(state, id, key, start, end, href)` | setzt oder entfernt einen Link |
| `splitBlock(state, id, offset)` | teilt einen Textblock an der Cursorposition |
| `joinBack(state, id)` | hängt einen Block an den vorherigen an |
| `setBlockType(state, id, type, {level})` | wandelt einen Absatz in eine Überschrift um und zurück |
| `insertNode(state, node, place)` | fügt einen Knoten ein |
| `removeNode(state, id)` | löscht einen Knoten |
| `moveNode(state, id, place)`, `moveBy(state, id, delta)` | verschiebt einen Knoten an eine andere Stelle oder auf die benachbarte |
| `copyNodes(state, ids)`, `cutNodes(state, ids)`, `pasteNodes(state, clipboard, place)` | kopiert, schneidet aus und fügt Knoten ein |
| `duplicateNode(state, id)` | dupliziert einen Knoten daneben |

Das letzte optionale Argument jeder Operation ist der Kontext: `registry` (Typregister, standardmäßig die eingebauten), `lockOf(id)` und `placeLock(parentId)` (Knoten und Stelle, die ein Mensch nicht ändern darf), `idPrefix` (Anfang neuer IDs). Ablehnungsgründe mit Erklärung stehen in `REFUSALS`: `place` (die Stelle nimmt den Typ nicht an oder ist voll), `required` (an der Stelle bliebe weniger als das Minimum), `island` (eine Insel ändert sich nur als Ganzes), `would-lose` (der Block enthält mehr als seinen Text – löschen Sie ihn ausdrücklich), `edge`, `first`, `empty` und weitere.

## Sitzung und Verlauf

`createSession({document, selection, context, history})` verbindet Zustand, einen Verlauf und die Operationen. `session.apply(name, ...argumente)` führt eine Operation mit dem Kontext der Sitzung aus und schreibt vor der Änderung einen Verlaufsschritt; eine Ablehnung ändert nichts. `undo()` und `redo()` stellen den früheren Zustand vollständig wieder her, mit denselben Knoten und IDs.

```js
const {createSession} = await import(`${base}operations.mjs`);
const session = createSession({document});

session.apply('setText', 'm2', 'content', [{type: 'text', value: 'Neuer Text.'}]);
session.apply('removeNode', 'm1');
session.undo();            // die Überschrift ist zurück
session.apply('moveBy', 'm1', -1);
// {ok: false, reason: 'edge'} – weiter nach oben geht es nicht
```

Der Verlauf aus `history.mjs` ist für Texteingabe und Struktur gemeinsam:

- eine Änderung der Struktur oder des Formats ist ein Schritt;
- Eingabe in einem Feld ist ein Schritt pro Serie: Ein neuer Schritt beginnt, wenn sich
  das Feld ändert oder nach einer Pause (`pause`, standardmäßig `TYPING_PAUSE` – 800 ms);
  `undo` und `redo` beenden die Serie;
- gespeichert werden höchstens `depth` Schritte (standardmäßig `HISTORY_DEPTH`).

`createHistory({depth, pause})` liefert einen Verlauf mit den Methoden `record(state, {group})`, `undo(current)`, `redo(current)`, `amend(state)` (zwei Änderungen eines Menschen als ein Schritt), `endRun()`, `clear()` und den Eigenschaften `canUndo`, `canRedo`. Einen eigenen Verlauf brauchen Sie, wenn der Editor `createSession` nicht verwendet.

## Siehe auch

- [API für Aufbau und Darstellung](/de/guide/layouts/reference/api/) – `validate`, `normalize`, `render`.
- [Strukturierter Text](/de/guide/layouts/content-and-data/structured-text/) – wie Text im Document aufgebaut ist.
- [Blöcke verschieben und einfügen](/de/guide/layouts/editor/moving-blocks/) – dieselben Operationen im Editor.
