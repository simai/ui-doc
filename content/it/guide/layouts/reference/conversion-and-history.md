---
title: "Trasferimento del testo, modifiche e cronologia"
description: "Come convertire un Document in Markdown ed Editor.js e viceversa, modificarlo con operazioni pure e annullare le modifiche."
---

# Trasferimento del testo, modifiche e cronologia

[Editor.js](https://editorjs.io) è un editor a blocchi open source di terze
parti e non fa parte di SIMAI Framework. `fromEditorJs` e `toEditorJs`
convertono il suo formato JSON in una composizione SIMAI e viceversa.

Il Document di una composizione può essere ottenuto da Markdown o
dall’output di Editor.js e riscritto in quei formati, modificato con
operazioni pure e le modifiche possono essere annullate. Queste parti si
trovano nella distribuzione `ui` accanto al modulo principale
(`distr/core/js/composition/`), ognuna come modulo ESM separato; non sono in
`SF.Composition` e si importano dal loro indirizzo:

| Modulo | Contenuto |
|:---|:---|
| `markdown.mjs` | `fromMarkdown`, `toMarkdown`: da Markdown a Document e viceversa |
| `editorjs.mjs` | `fromEditorJs`, `toEditorJs`: dall’output di Editor.js a Document e viceversa |
| `operations.mjs` | operazioni di modifica e la sessione `createSession` |
| `history.mjs` | cronologia delle modifiche `createHistory` |

```js
const base = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/composition/';
const {fromMarkdown, toMarkdown} = await import(`${base}markdown.mjs`);
```

## Perdite

Nessuna conversione perde dati in silenzio. Ognuna restituisce
`{value, losses}`: `value` è il risultato, `losses` l’elenco di ciò che
l’altro formato non può registrare. Una perdita è `{code, path, what}`, dove
`path` è la posizione nel Document (`$.root.slots.default[2]`):

| `code` | Quando |
|:---|:---|
| `not_expressible` | l’altro formato non ha spazio per questo: identificatori dei blocchi, formattazione, un tipo senza rappresentazione in quel formato |
| `form_normalized` | la sorgente ha scritto la stessa cosa in un altro modo (elenco con `*`, una riga vuota in più); in scrittura resterà una sola forma |
| `docara_alert_title_required` | `content.alert` senza titolo: Docara richiede un titolo e la conversione non lo inventa |
| `foreign_hash_mismatch` | l’impronta del blocco `content.foreign` non corrisponde al sorgente; un blocco così non viene scritto |

## Markdown

`fromMarkdown(text, {id})` legge Markdown nella forma Docara: CommonMark con
tabelle e barrato GFM e le direttive Docara (`:::alert {type=warning}`,
`:kbd[K]`). `toMarkdown(document, {ids})` stampa di nuovo il Document o un
singolo nodo (un campo di testo). Entrambe le funzioni sono asincrone.

```js
const {value: document, losses} = await fromMarkdown(
  '# Notizie\n\nPrimo *paragrafo* con un [link](https://example.com).\n\n* voce\n* seconda\n',
  {id: 'news'},
);
// losses: [{code: 'form_normalized', path: '$.root.slots.default[2]', what: 'Markdown form'}]

const {value: text} = await toMarkdown(document);
// '# Notizie\n\nPrimo *paragrafo* con un [link](https://example.com).\n\n- voce\n- seconda\n'
```

Markdown è una proiezione del Document, non un formato di scambio: gli
identificatori dei blocchi non vi vengono scritti (perdita `not_expressible`),
e `{ids: true}` li scrive solo per i blocchi direttiva (`{#id}`). I nomi
Docara vengono convertiti nei nomi di SIMAI Framework: in `content.alert`
`type` ↔ `status`, `variant` ↔ `appearance`, `clear` senza stato,
`danger` ↔ `error`, il primo titolo ↔ `data.title`.

Un blocco Markdown che il Document non può conservare con precisione viene
salvato come `content.foreign` con i propri byte. Per questo un testo
restituito da `fromMarkdown` senza la perdita `form_normalized` viene
ristampato con gli stessi byte.

## Editor.js

`fromEditorJs(output, {id})` accetta l’output di Editor.js (`{blocks}`),
`toEditorJs(document)` lo restituisce. Entrambe le funzioni sono asincrone.

```js
const {value: document} = await fromEditorJs({blocks: [
  {id: 'p1', type: 'paragraph', data: {text: 'Ciao, <b>mondo</b>'}},
  {id: 'x1', type: 'checklist', data: {items: [{text: 'Comprare', checked: true}]}},
]}, {id: 'post'});
// p1 è content.paragraph, x1 è content.foreign {source: 'editorjs', raw, hash}

const {value: output} = await toEditorJs(document);
// entrambi i blocchi tornano come sono arrivati, con gli stessi id
```

- Gli strumenti standard (`paragraph`, `header`, `list`, `quote`, `code`,
  `delimiter`, `table`, `image`, `warning`, `raw`) diventano tipi di
  contenuto.
- Un nodo del Document va in uno strumento standard solo se questo lo
  restituisce senza modifiche, insieme all’identificatore. Altrimenti va nello
  strumento `sf-<tipo>` (il tipo senza `content.`), i cui dati sono il nodo
  stesso. Così il percorso Document → Editor.js → Document restituisce la
  stessa cosa.
- Qualsiasi altro blocco Editor.js viene conservato come `content.foreign` e
  restituito con lo stesso valore.
- Nel testo di un blocco vengono riconosciuti `b`, `strong`, `i`, `em`, `s`,
  `strike`, `del`, `code`, `a href`, `br` e le entità HTML. Un altro tag
  mantiene il proprio testo e finisce nelle perdite.

## Blocco esterno `content.foreign`

`content.foreign` conserva ciò che la conversione non riesce ad analizzare:
`data.source` indica la provenienza del blocco (`markdown`, `editorjs`),
`data.raw` il sorgente come stringa, `data.hash` la sua impronta (`sha256:…`).
Il blocco viene riscritto solo finché l’impronta corrisponde a `raw`; un
blocco modificato non viene scritto e finisce nelle perdite come
`foreign_hash_mismatch`. Un blocco di un’altra sorgente va in Editor.js con lo
strumento `sf-foreign`.

Nell’editor un blocco esterno è un’isola: si sposta, si copia e si elimina
per intero, senza cursore né formattazione all’interno.

## Operazioni di modifica

`operations.mjs` modifica il Document con funzioni pure. Lo stato
dell’editor è `{document, selection}`, dove `selection` è `{block, text}`: il
blocco selezionato e la posizione del cursore nel campo di testo
(`{id, key, offset}`). Un’operazione riceve lo stato e restituisce quello
nuovo, `{ok: true, state}`, oppure un rifiuto `{ok: false, reason}`; lo stato
precedente non cambia mai.

| Operazione | Cosa fa |
|:---|:---|
| `select(state, id, key, offset)` | seleziona un blocco o posiziona il cursore in un campo |
| `setText(state, id, key, content)` | sostituisce il testo del campo |
| `insertBreak(state, id, key, offset)` | a capo nel testo |
| `toggleMark(state, id, key, start, end, mark)` | attiva e disattiva un contrassegno del testo (`strong`, `em`, …) |
| `setLink(state, id, key, start, end, href)` | imposta o rimuove un link |
| `splitBlock(state, id, offset)` | divide un blocco di testo nel punto del cursore |
| `joinBack(state, id)` | unisce il blocco a quello precedente |
| `setBlockType(state, id, type, {level})` | trasforma un paragrafo in titolo e viceversa |
| `insertNode(state, node, place)` | inserisce un nodo |
| `removeNode(state, id)` | elimina un nodo |
| `moveNode(state, id, place)`, `moveBy(state, id, delta)` | sposta un nodo in un altro punto o in quello adiacente |
| `copyNodes(state, ids)`, `cutNodes(state, ids)`, `pasteNodes(state, clipboard, place)` | copia, taglia e incolla nodi |
| `duplicateNode(state, id)` | duplica un nodo accanto |

L’ultimo argomento facoltativo di ogni operazione è il contesto: `registry`
(registro dei tipi, per impostazione predefinita quelli integrati),
`lockOf(id)` e `placeLock(parentId)` (nodo e posizione che la persona non può
modificare), `idPrefix` (inizio dei nuovi identificatori). I motivi dei
rifiuti con la spiegazione sono in `REFUSALS`: `place` (la posizione non
accetta il tipo o è piena), `required` (nella posizione resterebbero meno
elementi del minimo), `island` (un’isola si modifica solo per intero),
`would-lose` (il blocco contiene più del proprio testo: eliminalo
esplicitamente), `edge`, `first`, `empty` e altri.

## Sessione e cronologia

`createSession({document, selection, context, history})` collega lo stato,
una cronologia e le operazioni. `session.apply(nome, ...argomenti)` esegue
un’operazione con il contesto della sessione e, prima della modifica, registra
un passo della cronologia; un rifiuto non cambia nulla. `undo()` e `redo()`
ripristinano lo stato precedente per intero, con gli stessi nodi e
identificatori.

```js
const {createSession} = await import(`${base}operations.mjs`);
const session = createSession({document});

session.apply('setText', 'm2', 'content', [{type: 'text', value: 'Nuovo testo.'}]);
session.apply('removeNode', 'm1');
session.undo();            // il titolo è tornato
session.apply('moveBy', 'm1', -1);
// {ok: false, reason: 'edge'}: non c’è spazio per spostarlo più in alto
```

La cronologia di `history.mjs` è comune alla digitazione del testo e alla struttura:

- una modifica della struttura o del formato è un passo;
- la digitazione in un campo è un passo per serie: un nuovo passo inizia quando
  cambia il campo o dopo una pausa (`pause`, per impostazione predefinita
  `TYPING_PAUSE`, 800 ms); `undo` e `redo` chiudono la serie;
- vengono conservati al massimo `depth` passi (per impostazione predefinita `HISTORY_DEPTH`).

`createHistory({depth, pause})` restituisce una cronologia con i metodi
`record(state, {group})`, `undo(current)`, `redo(current)`, `amend(state)`
(due modifiche della persona come un unico passo), `endRun()`, `clear()` e le
proprietà `canUndo`, `canRedo`. Una cronologia propria serve se l’editor non
usa `createSession`.

## Vedi anche

- [API di compilazione e rendering](/it/guide/layouts/reference/api/): `validate`, `normalize`, `render`.
- [Testo strutturato](/it/guide/layouts/content-and-data/structured-text/): come è organizzato il testo nel Document.
- [Spostare e inserire blocchi](/it/guide/layouts/editor/moving-blocks/): le stesse operazioni nell’editor.
