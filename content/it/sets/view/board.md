---
title: "Bacheca"
description: "La bacheca raggruppa i record in colonne e permette di selezionarli e spostarli secondo le regole dell’applicazione."
---

# Bacheca

:badge[sf-view-board]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

La bacheca raggruppa i record in colonne secondo il valore di un campo, come lo stato di un ordine, un’opzione, la persona responsabile o un valore sì/no. Ogni scheda rappresenta un record. Quando una scheda passa a un’altra colonna, l’applicazione salva il nuovo valore del campo. L’intestazione della colonna mostra il nome, il numero di record e i totali monetari. Nell’interfaccia questa vista si chiama Kanban. Usala quando i record passano attraverso varie fasi.

**Componente del set `view`, in anteprima.** È distribuito con [SIMAI View](/it/sets/view/) (`simai/ui-view`, pacchetto npm `@simai-studio/view`), con licenza [Pro](/it/sets/licence/). La versione del componente nella release del set è indicata in [Viste dei dati](/it/sets/view/#release-del-set).

## Esempio

Le carte rappresentano gli ordini e le colonne rappresentano il loro stato. Spostare una carta utilizzando un mouse, un tocco o una tastiera (premere Invio per raccoglierlo e i tasti freccia per spostarlo). La scheda mostra immediatamente il nuovo posizionamento. L’applicazione salva o rifiuta. In questo esempio, l’applicazione rifiuta di spedire un ordine non pagato. La carta ritorna alla sua posizione originale e un messaggio sotto l’esempio spiega perché.

:::example {id="smart-components/view-board/overview" label="Ordini raggruppati per stato" preview=sandbox}
:::

## Markup

Il  [vista dei dati](/it/sets/view/view/)  rende normalmente la scheda con  `layout="board"`. Richiede una finestra di colonne dall’applicazione, passa il risultato alla scheda e gestisce i suoi eventi.

```html
<sf-view layout="board" aria-label="Ordini" preferences-key="shop.orders"></sf-view>
```

Puoi anche posizionare la scheda su una pagina da sola e gestire i suoi eventi nel codice della pagina.

## Finestra delle colonne

La visualizzazione richiede colonne utilizzando lo stesso intento  `query.change`  della tabella, con il campo  `window`:  `{lanes: "status", per_lane: 20, totals: ["count", {sum: "amount"}]}`. L’applicazione restituisce una risposta contenente le prime carte in ogni colonna, il suo conteggio dei record e i suoi totali.

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* campi del record, come nella tabella */],
    records: [],
    total: 40,
    lanes: [
      {value: 'new', total: 12, records: [/* primi 20 */], cursor: 'new:20',
       totals: {amount: {EUR: '418000.00'}}},
      {value: 'paid', total: 3, records: [/* … */], cursor: null,
       totals: {amount: {EUR: '214500.00'}}},
    ],
    view_config: {layouts: {board: {/* impostazioni della bacheca */}}},
  },
}
```

`cursor`  è il cursore per Mostra di più nella colonna ( `null`  significa non più carte). Mostra di più invia la stessa richiesta con  `lane`  e  `cursor`  nella finestra.

## Impostazioni della bacheca

L’applicazione restituisce le impostazioni in  `view_config.layouts.board`.

| Chiave | Cosa imposta |
|:---|:---|
| `lane_field` | Campo i cui valori definiscono le colonne. Le sue opzioni forniscono i loro nomi, ordine e colori. |
| `lanes` | Ordine delle colonne, colonne nascoste e colonne crollate |
| `empty_lanes` | Indica se mostrare colonne vuote |
| `card_fields` | Fino a quattro campi sotto il titolo della carta, visualizzati dai rendering dei campi condivisi di SIMAI Framework |
| `totals` | Conta record e totali monetari in ogni intestazione di colonna |
| `limits` | Un conteggio come ”5/4” è evidenziato, ma gli utenti possono ancora spostare le carte nella colonna. |
| `order` | `sort`  utilizza l’ordine di ordinamento della vista.  `manual`  utilizza l’ordine manuale quando l’origine ha un campo di ordine e non è selezionato alcun ordinamento. |
| `per_lane` | Numero di carte per colonna nella prima finestra |

## Spostare una scheda

`board.moves`  fornisce le regole di spostamento. Mentre una carta viene spostata, le colonne non disponibili vengono oscurate e spiegano perché. Sono disabilitate nel menu Sposta della scheda. Una scheda standalone emette un evento per la mossa. Passa la risposta dell’applicazione a  `settleMove()`.

```js
board.moves = {sent: {from: ['paid'], reason: 'Un ordine può passare a «Spedito» solo dallo stato «Pagato»'}};
board.addEventListener('sf-view-board-move', async (event) => {
  const {id, field, to, revision} = event.detail;
  const answer = await save(id, field, to, revision);
  board.settleMove(id, answer.ok ? {answer: 'applied'} : {answer: 'refused', reason: answer.reason});
});
```

Se l’applicazione rifiuta la mossa, la carta ritorna nella sua posizione originale. Un messaggio e una regione in tempo reale riportano il motivo. Focus rimane sulla carta.

## Accessibilità

La scheda ha un arresto della scheda. Spostamento sinistro e destro tra le colonne. Su, giù, casa e fine navigano all’interno di una colonna. Lo spazio seleziona una scheda, Invio la raccoglie e i tasti freccia la spostano. Maiusc + F10 apre il menu della scheda e Escape cancella la selezione. Sotto 600 px, una colonna appare alla volta sotto un commutatore di colonna con conteggi.

## Vedi anche

- [Vista dei dati](/it/sets/view/view/) — `layout="board"`  e la porta dati.
- [Schede](/it/sets/view/cards/) — — Una griglia di record senza colonne di bordo.

## Riferimento API

Questo riferimento proviene dal componente del pacchetto  `view`  manifesto nella versione  `view-b3726e054f88`, costruito contro la versione di Framework  `ui-22467e65a6a9`. Si aggiorna con ogni versione. Per correggere una descrizione, modificare il manifesto.

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `search-placeholder` corrisponde `searchPlaceholder`. La proprietà di `template` si chiama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-board>` |
| Scopo | Tabella di configurazione `view`: altoparlanti su un lato, schede con campi (fino a quattro) nella sezione ”Breve”, modifica – modifica questo campo, che viene accettato dall’host. `<sf-view layout="board">` la disegna sulle colonne. |
| Contratto | `smart.view-board`, versione  `1.5.2` |
| Distribuzione | `view`  pacchetto ( `SF_BOOT_CONFIG.packages.view` ) |
| [Ciclo di vita](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. L’API può cambiare tra le versioni. |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | `host-required` |
| Placeholder prima che lo script venga caricato | Il server scrive  `data-sf-skeleton="block"`. Non c’è scheletro incorporato durante il caricamento dei dati (vedi  [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice) ). |

### Attributi

- `template`   `string`. Default:  `default`. Valori:  `default`. Nome del modello di rendering.  `default`  è integrato.
- `root-class` — `string`. Svuotare per impostazione predefinita. Classi CSS personalizzate per l’elemento reso.
- `root-style` — `string`. Vuoto per impostazione predefinita. Stili personalizzati per l’elemento reso, ad esempio  `max-width: 20rem`.
- `size`   `string`. Default:  `1/2`. Valori:  `1/2`,  `1`. Passo di dimensioni per intestazioni di colonna, schede e il loro contenuto.
- `title-field`   `string`. Default:  `title`. Chiave di registrazione per il titolo della carta, che torna a  `title`,  `name`  o  `id`.
- `order-field`   `string`. Vuoto per impostazione predefinita. Campo sorgente per l’ordinazione manuale ( `describe().order_field` ). Senza di essa la colonna segue l’ordine di ordinamento della visualizzazione.
- `sort-active`   `boolean`. Default:  `false`. Indica un ordinamento attivo, che disabilita l’ordine manuale all’interno delle colonne.
- `selectable`   `boolean`. Predefinito:  `true`. Aggiunge caselle di controllo di selezione alle carte. Spazio seleziona una scheda.
- `creatable`   `boolean`. Default:  `false`. Aggiunge ”+” all’intestazione della colonna e Nuovo record al suo menu. Emette  `create`  con il valore della colonna.
- `movable`   `boolean`. Default:  `true`. Offre mosse di carta.  `false`  rifiuta ogni mossa con ”Non hai l’autorizzazione per modificare”.
- `sums-pending`   `boolean`. Default:  `false`. Riserve una riga di totali vuoti in ogni intestazione fino a quando  `setLaneTotals`  non fornisce totali. Usalo per le pagine che calcolano i totali dopo la visualizzazione delle carte.  `sf-view`  omette questo attributo perché i totali arrivano con le carte.
- `aria-label` — `string`. Vuoto per impostazione predefinita.
- `lanes`   `array`. Default:  `[]`. Risposta dell’host contenente i primi record  `per_lane`  in ogni colonna, il suo numero totale di record filtrato, i totali monetari e un cursore Mostra più.
- `fields`   `array`. Default:  `[]`. Definizioni di campo (colonne  `sf-view` ). Le opzioni per il campo di raggruppamento determinano l’ordine, i titoli e i colori delle colonne. I rendering di campo condivisi di SIMAI Framework visualizzano i campi della scheda.
- `options`   `object`. Default:  `{}`.  `layouts.board`  in  `simai.view-config/1`:  `lane_field`,  `lanes {order, hidden, collapsed}`,  `empty_lanes`   `show|hide`,  `card_fields`  (fino a quattro),  `totals`  ( `count`,  `{sum: key}` ),  `limits {lane: n}`  (limiti morbidi),  `order`   `sort|manual`,  `per_lane`  (20),  `swimlane_field`  (riservato).
- `moves`   `object`. Default:  `{}`. Regole di spostamento dell’host:  `{<destinazione>: {from: [...], reason}}`. Mentre una scheda è tenuta, una colonna che la rifiuta viene attenuata e spiega perché. È disabilitata in Sposta in.
- `actions`   `array`. Default:  `[]`. Azioni host per le carte selezionate, elencate dopo il passaggio a.
- `selected`   `array`. Predefinito:  `[]`. Selezionato  `id`.

### Metodi

- `settleMove(args: object)` — Restituisce  `object`. La risposta dell’host a una mossa.  `{answer: applied, record?}`  mantiene la nuova posizione.  `refused`  o  `conflict`  ( `{reason, message}` ) ripristina la scheda e ne riporta il motivo.
- `appendLane(args: object)` — Restituisce  `object`. Aggiunge i record successivi dall’host a una colonna (risposta a  `more` ).
- `setLaneTotals(args: object)` — Restituisce  `object`. Applica i totali delle colonne ricevuti dopo le carte ( `[{value, totals}]`, importi per valuta). Carte e cursori rimangono in posizione.

### Eventi

Tutti gli eventi vengono attivati sull’elemento e sulla bolla. Vedere  [Nomi e vocabolario comune](/it/guide/smart-components/names/)  per i verbi utilizzati nei nomi degli eventi. Gli eventi degli elementi di base condivisi sono elencati in  [Modello del componente → Interfaccia di base](/it/guide/smart-components/model/#interfaccia-di-base).

- `sf-view-board-move`   `detail`:  `{ id: any, field: string, from: string, to: string, before: any, revision: string|null, how: string }`. Una carta spostata con trascinamento, la tastiera, il menu della carta o la barra delle azioni. La carta appare nella sua nuova posizione, dimmerata fino a quando l’host risponde con  `settleMove`. Annullando l’evento si rifiuta immediatamente la mossa.
- `sf-view-board-open`   `detail`:  `{ id: any }`. L’utente ha selezionato il titolo della carta o Apri nel suo menu (vocabolario:  `open` ). L’host apre la scheda record ( `sf-view-properties` ).
- `sf-view-board-create`   `detail`:  `{ field: string, value: string }`. L’utente ha selezionato ”+” in una colonna. L’host apre un nuovo record con il valore della colonna.
- `sf-view-board-more`   `detail`:  `{ lane: string, cursor: string|null, offset: number }`. L’utente ha selezionato Mostra di più in una colonna. L’host risponde con  `appendLane`  e i record successivi per quella colonna.
- `sf-view-board-select`   `detail`:  `{ ids: array }`. La selezione è cambiata (vocabolario:  `select` ).
- `sf-view-board-save`   `detail`:  `{ collapsed: array, hidden: array, order: array }`. Una colonna è stata collassata, espansa o nascosta. La vista persiste nelle impostazioni della scheda risultante ( `layouts.board.lanes` ).
- `sf-view-board-apply`   `detail`:  `{ action: any, ids: array, scope: string }`. È stata selezionata un’azione host per le carte selezionate dalla barra delle azioni.

### Accessibilità

- Ruolo: regione ( `region` ).
- Nome accessibile: fornito internamente.
- Chiavi:  `Tab`,  `ArrowLeft`,  `ArrowRight`,  `ArrowUp`,  `ArrowDown`,  `Home`,  `End`,  `Enter`,  `Space`,  `Escape`.
- Focus: La regione prende il nome da  `aria-label`, tornando a ”Kanban”. Ha un arresto di scheda. Spostamento sinistro e destro tra le colonne. Spostamento su e giù tra l’intestazione, le carte e Mostra di più. Una regione dal vivo educata annuncia ogni mossa e rifiuto. Focus rimane sulla carta dopo una mossa accettata.

### Origine

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-board`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-board/rule.js#name=cl-view-board`
