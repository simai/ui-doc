---
title: "Trascinamento"
description: "Permette di riordinare gli elementi, spostarli tra elenchi e copiarli da una libreria usando mouse, schermo tattile o tastiera."
---

# Trascinamento

:badge[sf-sortable]{variant=outline scheme=on-surface size=1/2} :badge[1.7.6]{variant=outline scheme=on-surface size=1/2}

Puoi riordinare le voci di un elenco, trasferirle in un altro elenco dello stesso gruppo e copiarle da una libreria con il mouse, la penna, il dito o la tastiera. Il componente comunica l’operazione richiesta. L’applicazione aggiorna la pagina e i dati.

## Esempio

:::example {id="smart-components/sortable/overview" label="Due colonne di attività"}
:::

## Markup

Assegna all’elenco un gruppo, un nome da usare negli annunci e voci con `id`.

```html
<sf-sortable id="todo" group="tasks" label="Da fare">
  <div data-sf-sortable-item="brief"><span data-sf-sortable-handle aria-hidden="true">⠿</span>Raccogliere i requisiti</div>
  <div data-sf-sortable-item="layout"><span data-sf-sortable-handle aria-hidden="true">⠿</span>Disegnare il layout</div>
</sf-sortable>
```

Le voci sono elementi discendenti con `data-sf-sortable-item="<id>"`. Gli eventi includono il loro `id`. Una maniglia `data-sf-sortable-handle` limita il punto di presa e offre un bersaglio per il tocco. Per la maniglia usa preferibilmente `sf-button-icon` con l’icona `drag_indicator`. Puoi trascinarla subito. Una pressione senza trascinamento apre il menu standard «Sposta su · Sposta giù · All’inizio · Alla fine» (`sf-menu-context`). Scegliere una voce emette lo stesso evento `sf-sortable-move` del trascinamento, con lo stesso annuncio. Alle estremità dell’elenco le voci non applicabili rimangono al proprio posto, disabilitate. Dopo la scelta, il focus torna alla maniglia della riga spostata.

Senza maniglia puoi trascinare l’intero elemento. Con il mouse il gesto inizia subito. Su uno schermo tattile tieni premuto per mezzo secondo. Un normale gesto del dito fa scorrere la pagina. Le voci aggiunte in seguito diventano trascinabili automaticamente. Il loader di SIMAI Framework carica il componente quando compare `sf-sortable` nella pagina.

## Varianti

### Anteprima della posizione

Durante il trascinamento con il puntatore, l’elemento si solleva dall’elenco e nella posizione di destinazione appare un contorno delle sue dimensioni. Le voci vicine si spostano per fare spazio (`preview="silhouette"`). Con `preview="line"` compare invece una linea sottile e le voci mantengono la loro posizione. In un elenco disposto su più righe, come una griglia di campi a due colonne, il contorno occupa una cella nell’ordine di lettura. I movimenti da tastiera e le destinazioni esterne mostrano sempre una linea.

:::example {id="smart-components/sortable/preview" label="Contorno e linea"}
:::

### Orientamento

`orientation="horizontal"` indica che gli elementi sono disposti su una riga. Il componente calcola quindi la posizione di inserimento sull’asse orizzontale durante il trascinamento. Il layout dell’elenco dipende dalle classi CSS.

:::example {id="smart-components/sortable/orientation" label="Tag su una riga"}
:::

## Comportamento

### Gruppi e libreria

`group` assegna all’elenco un nome di gruppo conforme a `^[a-z][a-z0-9-]{0,31}$`. Puoi spostare elementi tra elenchi dello stesso gruppo. In `accepts` indica eventuali altri gruppi accettati, separandoli con spazi.

Con `mode="copy"` l’elenco diventa una libreria. L’originale rimane al suo posto e l’evento contiene `mode: 'copy'`. Una libreria non riceve elementi trascinati. Per copiare un elemento sull’area di lavoro usa l’attributo `accepts` del [livello di modifica della composizione](/it/smart/editor/composition-overlay/).

### Evento `sf-sortable-move`

Al rilascio dell’elemento, l’elenco di destinazione emette `sf-sortable-move` con `event.detail`.

| Campo | Contenuto |
| :--- | :--- |
| `item` | `id` dell’elemento, ricavato da `data-sf-sortable-item` |
| `from` | `id` dell’elenco di origine. In assenza di `id` usa il suo `group` |
| `to` | `id` dell’elenco di destinazione. In assenza di `id` usa il suo `group` |
| `index` | Posizione finale nell’elenco di destinazione |
| `mode` | `move` oppure `copy` |

`index` contiene già la posizione finale. Quando rimuovi l’elemento dall’origine, non occorre ricalcolare l’indice. Se l’applicazione rifiuta la modifica, lascia intatto il DOM. Il componente non sposta direttamente gli elementi.

`sf-sortable-state` comunica lo stato della sessione con `{state, item}`. Il campo `state` vale `picked` alla presa dell’elemento e `dropped` o `cancelled` alla fine della sessione.

```js
document.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  // Applica la modifica alla revisione attesa del modello. In caso di rifiuto conserva lo stato corrente..
});
```

### Aggiornamento dell’elenco da parte dell’host

Il componente segnala la richiesta e l’host aggiorna l’elenco. Per conservare annunci e focus, segui queste regole.

1. **Assegna un `id` distinto a ogni elenco.** `from` e `to` contengono i rispettivi `id`. Il nome del gruppo viene usato soltanto in assenza di `id` e da solo non identifica un elenco specifico.
2. **Aggiorna soltanto le voci dell’elenco.** Tra i figli, il componente mantiene l’area degli annunci `aria-live` e le istruzioni a cui le voci fanno riferimento con `aria-describedby`. Sostituisci gli elementi con `data-sf-sortable-item`. Se l’host svuota l’intero elenco (`replaceChildren()`), il componente ripristina entrambi i nodi e conserva lo stesso `id` per le istruzioni.
3. **Dopo lo spostamento da tastiera, il focus torna automaticamente sulla voce.** Dopo due fotogrammi il componente cerca la voce con lo stesso `id` nell’elenco di destinazione e le assegna il focus se nel frattempo questo è passato a `body`. Se l’host ha già spostato il focus, conserva la scelta dell’host.

```js
list.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  if (!model.apply({item, from, to, index, mode})) return; // In caso di rifiuto conserva lo stato corrente
  for (const element of list.querySelectorAll('[data-sf-sortable-item]')) element.remove();
  list.append(...model.items(to).map(renderItem));          // L’area degli annunci rimane al suo posto
});
```

### Punto di inserimento

`inserter-items` o la proprietà `inserterItems` abilita il pulsante «+» tra le voci, prima della prima e dopo l’ultima. Il pulsante apre il selettore dei tipi consentiti. Una voce ha la struttura `{value, label, icon, caption, keywords, disabled}`. Usa `{type: "heading", label}` e `{type: "separator"}` per raggruppare le voci. La scelta emette `sf-sortable-insert` con `index`, `item` e `to`. L’applicazione crea l’elemento e aggiorna l’elenco. `preventDefault()` rifiuta la richiesta mantenendo aperto il selettore. Senza `inserter-items` non compare alcun punto di inserimento.

Il punto di inserimento occupa l’ultima posizione nella sequenza di `Tab` dell’elenco. Usa le frecce per cambiare posizione, quindi `Enter` o `Space` per aprire il selettore. Con il focus su una voce, `+` apre il selettore subito dopo di essa.

### Destinazioni esterne

Puoi estendere il trascinamento ad altri componenti della pagina. Per registrare una destinazione diversa da un elenco usa `SF.Sortable.registerSortableDropTarget({resolve, drop})`. `resolve(x, y, session)` restituisce la posizione sotto il puntatore oppure `null`. `drop(session, descriptor)` comunica l’operazione richiesta. La chiamata restituisce una funzione che scollega la destinazione. Il livello dell’editor partecipa alla sessione tramite questa API.

### Colonne di una tabella con `SF.Sortable.attach`

Non puoi racchiudere le celle di intestazione in `<sf-sortable>`. Quando sposti una colonna, devono seguirla anche le celle delle altre righe. `SF.Sortable.attach(container, options)` abilita il trascinamento con il puntatore su un contenitore qualsiasi e restituisce una funzione per disattivarlo. L’oggetto `SF.Sortable` viene registrato al caricamento di `sf-sortable`. Attendilo con `await SF.whenDefined('sf-sortable')`.

```js
await SF.whenDefined('sf-sortable');
const detach = SF.Sortable.attach(table.tHead.rows[0], {
  items: 'th[data-key]',
  extent: table,
  cellsOf: (th) => [...table.rows].map((row) => row.cells[th.cellIndex]),
  groupOf: (th) => (th.dataset.pinned ? 'pinned' : 'loose'),
  canStart: (event) => !event.target.closest('.resizer'),
  label: 'Colonne',
  onIntent: ({item, index, group}) => saveColumnOrder(item, index, group),
});
```

| Parametro | Cosa imposta |
| :--- | :--- |
| `items` | Selettore obbligatorio degli elementi trascinabili nel contenitore |
| `extent` | Elemento lungo il quale si estende in altezza il contorno, ad esempio la tabella. Per impostazione predefinita è il contenitore |
| `cellsOf` | Celle da attenuare insieme alla colonna. Per impostazione predefinita si attenua solo l’elemento |
| `groupOf` | Gruppo dell’elemento. Puoi riordinarlo solo tra elementi dello stesso gruppo |
| `canStart` | Stabilisce se la pressione corrente può avviare il trascinamento |
| `preview` | `column` (predefinito) mostra il contorno largo quanto la colonna. `line` mostra una linea sottile |
| `label` | Nome dell’elenco per gli annunci |
| `onIntent` | Riceve `{item, from, index, group}`. `index` indica la posizione tra gli elementi dello stesso gruppo, escluso quello trascinato |

Durante lo spostamento la colonna appare attenuata in tutte le righe e un contorno tratteggiato mostra la nuova posizione. Il clic di rilascio non raggiunge l’intestazione e non attiva l’ordinamento dei dati. L’applicazione applica il nuovo ordine in `onIntent`. Per riordinare da tastiera, usa un normale `<sf-sortable>`, ad esempio nell’elenco delle colonne nelle impostazioni della tabella.

## Accessibilità

- Assegna all’elenco `label`, il nome letto negli annunci, ad esempio «Da fare». In sua assenza viene usato `aria-label` o il nome del gruppo.
- Ogni voce riceve il focus e una descrizione con le istruzioni. Il nome proviene da `aria-label` o dal testo visibile, escluse le parti con `aria-hidden="true"`. Assegna quindi `aria-hidden` all’icona della maniglia.
- Se manca un ruolo esplicito, l’elemento riceve il ruolo di pulsante oppure, quando contiene una maniglia o un altro controllo, il ruolo di gruppo. La descrizione «spostabile» usa la lingua della pagina. La maniglia riceve `aria-haspopup="menu"`. Premila per aprire il menu di spostamento.
- `Space` o `Enter` afferrano la voce. Le frecce su e giù cambiano la posizione, le frecce sinistra e destra passano all’elenco adiacente o a una destinazione esterna. `Space` o `Enter` rilasciano la voce, `Escape` o `Tab` annullano lo spostamento.
- Una regione live annuncia ciascun passaggio nella lingua della pagina.
- Avvicina l’elemento trascinato ai bordi dell’area scorrevole per attivare lo scorrimento automatico.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `group` | stringa | vuoto | Schema `^[a-z][a-z0-9-]{0,31}$` | Gruppo di appartenenza. È obbligatorio per un elenco con elementi trascinabili e consente gli spostamenti tra elenchi dello stesso gruppo. |
| `accepts` | stringa | vuoto | — | Gruppi aggiuntivi da cui accettare elementi, separati da spazi. |
| `mode` | stringa | `move` | `move`, `copy` | Con copy l’elenco diventa una libreria. Puoi copiarne le voci verso l’esterno mantenendo intatti gli originali. |
| `orientation` | stringa | `vertical` | `vertical`, `horizontal` | — |
| `label` | stringa | vuoto | — | Nome dell’elenco letto negli annunci. |
| `preview` | stringa | `silhouette` | `silhouette`, `line` | silhouette riserva uno spazio delle dimensioni della voce, line mostra una linea. |
| `inserter-items` | stringa | vuoto | — | Opzioni del punto di inserimento, fornite come JSON o tramite la proprietà `inserterItems`. La struttura è `[{value, label?, icon?, caption?, keywords?, disabled?}]` e può includere righe `{type: "heading", label}` e `{type: "separator"}`. L’evento `sf-sortable-insert` riporta il valore scelto in `detail.item`. Se ometti le opzioni, il punto di inserimento rimane nascosto. |
| `aria-label` | stringa | vuoto | — | — |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Nome del template di rendering. `default` è quello integrato. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento generato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

Il componente non espone metodi pubblici.

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-sortable-move` | `{ item: string, from: string, to: string, index: number, mode: "move" \| "copy" }` | Richiesta di spostare o copiare una voce in una posizione. Per ciascuna operazione manuale comunica `{id, parent, position}` nei campi item, to e index. L’applicazione esegue la modifica. |
| `sf-sortable-state` | `{ state: "picked" \| "dropped" \| "cancelled", item: string }` | Fase del trascinamento: presa, rilascio o annullamento. |
| `sf-sortable-insert` | `{ index: integer, item: string, to: string }` | Richiesta annullabile di inserire nella posizione indicata un nuovo elemento dalla palette. |
| `sf-sortable-check` | `{ item: string, from: string, to: string, reason: string }` | Evento annullabile per consentire all’applicazione di valutare la destinazione prima dello spostamento, sia dal menu «Sposta in» della maniglia sia mediante trascinamento o tastiera. `preventDefault()` rifiuta la destinazione, `detail.reason` spiega il motivo nella voce di menu disabilitata. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-sortable>`, contratto `smart.sortable`, versione `1.7.6` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. Può cambiare nelle versioni successive. Funziona in Studio e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il componente non dichiara un ruolo specifico per il lettore di schermo. Fornisci un’etichetta o `aria-label`. Comandi da tastiera: `Spazio`, `Enter`, `↑`, `↓`, `←`, `→`, `Esc`, `Tab`, `+`, `Home`, `End`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/sortable` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-sortable` |

## Vedi anche

- [Livello di modifica della composizione](/it/smart/editor/composition-overlay/) con l’area di lavoro che riceve gli elementi della libreria.
- [Spostamento di blocchi e sezioni](/it/guide/layouts/editor/moving-blocks/) per applicare lo spostamento nell’editor di pagine.
