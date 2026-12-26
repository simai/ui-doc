---
title: "Blocchi di contenuto"
description: "Usa il profilo dei contenuti strutturati per gli articoli e le altre pagine editoriali. Scopri quali blocchi supporta, come vengono visualizzati e dove inserirli nel layout."
---

# Blocchi di contenuto

Articoli, istruzioni e notizie usano lo stesso schema Document v1 dei layout, con il profilo `structured-content`. Seguono le stesse regole per gli ID, la validazione, la forma canonica e il calcolo delle impronte. Ogni nuovo tipo di blocco è entrato nel registro dei tipi del framework alla versione 1.0.0. Il contratto Recipe e la sua impronta rimangono invariati.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "guide",
  "profile": "structured-content",
  "root": {
    "id": "root",
    "type": "content.document",
    "data": {"title": "Come iniziare"},
    "slots": {"default": [
      {"id": "a", "type": "content.alert", "props": {"status": "warning"},
       "data": {"title": [{"type": "text", "value": "Prima di iniziare"}]},
       "slots": {"default": [{"id": "a1", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "Salva il lavoro."}]}}]}}
    ]}
  }
}
```

Un blocco specifica il contenuto in `data` e le impostazioni in `props`. Scrivi un’impostazione solo quando il valore differisce da quello predefinito. Ove disponibili, il blocco usa i nomi delle impostazioni del corrispondente componente SIMAI Framework. Negli altri casi usa i nomi di Docara.

Utilizzare [editor di pagina](/it/sets/editor/editor/) per scrivere queste pagine.

## Tipi di blocco

| Tipo | Contenuto (`data`) | Impostazioni (`props`) | Slots | Uscita |
|:---|:---|:---|:---|:---|
| `content.document` | `title` | | `default` | `article` con titolo `h1` |
| `content.paragraph`, `content.heading` | `content` (testo), più `level` (1–6) per una voce | | | `p`, `h1`–`h6` |
| `content.list` | | `ordered`, `start` | `items`: `content.list-item` | `ul` o `ol` |
| `content.list-item` | `content` (testo) | | `default`: blocchi anidati | `li` |
| `content.quote` | | | `default` | `blockquote` |
| `content.code` | `code` | `lang`, `title`, `numbers` | | Componente `highlight` |
| `content.divider` | | | | Componente [Divisore](/it/components/content/content-divider/) |
| `content.table` | `rows` (cellule contenenti testo), `caption` | `header` (row, column, both, none), `align` (start, center, end, per colonna), `widths` (peso relativo di ogni colonna, per gli output di pagina) | | Utilità `table-frame` |
| `content.figure` | `src`, `alt`, `width`, `height`, `caption` | `ratio` (auto, 1/1, 4/3, 3/2, 16/9, 21/9, 3/4), `fit` (cover, contain) | | Componente [Figura](/it/components/content/figure/) |
| `content.file` | `href`, `label`, `mime`, `size` (byte), `value` (chiave di storage) | | | Riga [`sf-file-download`](/it/smart/actions/download-file/) con icona di tipo di file, nome e dimensione; senza indirizzo e senza nome non mostra nulla |
| `content.alert` | `title` (testo) | `status` (neutral, info, success, warning, error), `appearance` (default, outlined, flat) | `default` | Classi `sf-alert` |
| `content.details` | `summary` (testo) | `open`, `layout` (surface, lines) | `default` | `details`, espandibile senza JavaScript |
| `content.tabs` | `label` | | `tabs`: `content.tab` | Componente `tabs` |
| `content.tab` | `label` | | `default` | Pannello schede |
| `content.steps` | | `current`, `layout` (timeline, list) | `steps`: `content.step` | Componente [Procedura](/it/components/content/procedure/) |
| `content.step` | `title` (testo) | | `default` | Fase di procedura |
| `content.grid` | | `columns` (1–4), `gap` (0–4) | `default` | Utilità `grid` con una colonna sui telefoni; un blocco che non disegna nulla non riceve una cella |
| `content.card` | `title` (testo), `action_icon`, `action_label`, `action_href`. L’intestazione mostra il titolo e, se sono presenti tutti e tre i campi dell’azione, un pulsante con icona alla fine della riga. | `variant` (default, plain) | `default` | Componente [Scheda](/it/components/content/card/) |
| `content.media` | `src`, `alt`, `width`, `height` | `side` (left, right), `ratio` | `default` | Utilità `grid` e componente `figure` |
| `content.html` | `markup` | | | html@1 sottoinsieme |
| `content.diagram` | `source` | `engine` (mermaid), `title` | | Renderer registrato dall'host |
| `content.math` | `source` (TeX) | `label` | | Renderer registrato dall'host |
| `content.outlet` | | | | Punto di inserimento per una pagina in un layout |

I campi di testo (`content`, `title`, `summary`, `caption`, e celle della tabella) utilizzano [testo strutturato](/it/guide/layouts/content-and-data/structured-text/). Ogni collegamento e URL dell'immagine segue le regole URL di Document. URL non validi producono `unsafe_url`.

Un blocco senza dati non mostra nulla. Un file senza indirizzo e senza nome non
viene disegnato sulla pagina, come un paragrafo vuoto: non occupa spazio, non
diventa una cella della griglia e non sposta i margini dei blocchi vicini.
L’indirizzo di storage (`media:<id>`) non viene mai mostrato al posto del nome.
Nell’editor un file di questo tipo resta una riga con l’icona e un nome vuoto,
così si vede che cosa compilare. Le griglie (`content.grid` e `layout.grid`)
non assegnano una cella a un blocco che non disegna nulla.

## Regole oltre lo schema di tipo

- Posizionare `content.list-item`, `content.tab` e `content.step` solo all'interno dei rispettivi nodi padre. Un nodo padre non valido produce `content_parent_invalid`.
- Un layout può contenere al massimo uno `content.outlet`. Un duplicato produce `outlet_duplicate`. Solo i layout possono utilizzare questo tipo di layout.
- Per il markup esistente, usa `content.html` in modo esplicito. Durante il rendering il filtro html@1 condiviso, usato da `sf-input-rich`, ammette `p h2 h3 h4 strong em a[href] ul ol li blockquote br` e il solo attributo sicuro `href`. Conserva l’HTML in `markup`. La chiave `html` è vietata in tutto il Document. Il convertitore crea questo blocco solo su richiesta esplicita dell’autore.

## Test di conformità del renderer

L’implementazione del framework (`SF.Composition.validate` e `SF.Composition.render`) costituisce il riferimento. Per verificare un renderer in un altro linguaggio, per esempio sul server, esegui i casi di `contracts/conformance/structured-content/` disponibili in `simai/ui-source`. Ogni caso fornisce un Document di ingresso, l’HTML e la diagnostica attesi e una regola per confrontare l’HTML. Il superamento dei test conferma che il renderer produce pagine equivalenti per quei casi.

## Diagrammi e matematica

Il framework non include un motore per i diagrammi o per la composizione tipografica delle formule. L’host registra i renderer per `content.diagram` e `content.math` e carica i relativi file. L’elenco `assets` del risultato contiene rispettivamente `composition/diagram` e `composition/math`.

```js
const registry = SF.Composition.extendRegistry([], {
  'content.diagram': ({ node }) => drawDiagram(node.data.source, node.props),
  'content.math': ({ node }) => typeset(node.data.source, node.props),
});
const { html } = await SF.Composition.render(document, { registry });
```

Senza un renderizzatore registrato, `render` segnala `renderer_unavailable` e lascia il blocco vuoto.

## Una pagina all'interno di un layout

Un `layout.region` contiene blocchi che appartengono al layout. Usa `content.outlet` per inserire una pagina fornita dall’esterno. Un layout può servire più pagine e gli autori possono modificare una pagina senza intervenire sul layout.

```js
const { html } = await SF.Composition.render(layout, { content: pageDocument });
```

Il Document della pagina deve usare il profilo `structured-content`. Qualsiasi altro profilo produce `outlet_content_invalid`. Lo stesso registro viene usato per validare la pagina e generare l’HTML. La diagnostica della pagina compare sotto `$.content` e le relative risorse si aggiungono a quelle del layout. Se la pagina non è valida, il punto di inserimento rimane vuoto.

## Impostazioni nell'editor

Ogni tipo configurabile dispone di un manifest dell’editor con un campo per impostazione. Ciascun campo definisce `key`, `choices`, `default` e una condizione di visibilità e usa uno dei tipi pubblicati per i campi (scelta, intero, testo o interruttore). L’editor dei contenuti usa il manifest per generare il modulo delle impostazioni del blocco.

In `content.table` l’allineamento `align` e le larghezze `widths` si
impostano per colonna: nel manifesto sono campi con `each: "column"` e
l’editor li modifica direttamente nella tabella. Un singolo valore al posto di
un elenco (`"align": "center"`, `"widths": 40`) vale per ogni colonna, e la
verifica non riscrive il documento. I campi con l’indirizzo dell’immagine e
del file sono contrassegnati con `property.format: "media"`: l’editor può
proporre lì un caricamento, e un indirizzo normale resta valido. Per i
dettagli vedi la sezione
[Manifesto dell’editor](/it/sets/editor/blocks/#manifesto-dell-editor).
