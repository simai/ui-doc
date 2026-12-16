---
title: "Paginazione"
description: "Consente di cambiare pagina in un elenco lungo con numeri, frecce, un campo di immissione o un pulsante per caricare altri elementi."
---

# Paginazione

:badge[sf-pagination]{variant=outline scheme=on-surface size=1/2} :badge[1.10.3]{variant=outline scheme=on-surface size=1/2}

La paginazione consente di spostarsi tra le pagine di uno stesso elenco, per esempio un catalogo, i risultati di ricerca o una tabella amministrativa. Mostra la posizione corrente e permette di cambiarla. L’applicazione fornisce i conteggi e carica i record quando riceve gli eventi.

Per aprire l’articolo o il record precedente o successivo usa la [navigazione tra pagine](/it/smart/navigation/pager/). Per la versione statica vedi [Paginazione con classi](/it/components/navigation/pagination/).

## Esempio

:::example {id="smart-components/pagination/overview" label="Risultato" preview=sandbox log="sf-pagination-change sf-pagination-count sf-pagination-load-more" log_console=true log_open=false}
:::

## Markup

Indica i conteggi dell’elenco, la presentazione e il nome accessibile della navigazione:

```html
<sf-pagination appearance="numbers" aria-label="Pagine del catalogo"
  current="1" total="240" page-size="20"></sf-pagination>
```

`total` è il numero complessivo di record, `page-size` il numero per pagina e `current` la pagina corrente a partire da 1. Il componente calcola il numero di pagine e mantiene `current` entro i limiti.

## Varianti

Scegli la presentazione con `appearance`. Ai limiti dell’elenco i pulsanti restano visibili ma sono disabilitati: la larghezza dei controlli resta costante.

### Campo per il numero

`appearance` • predefinito: `field` • [attributi](#attributi)

Con `appearance="field"` una tabella compatta mostra «|‹ ‹ [3] di 12 › ›|». Scrivi il numero e premi Invio per andare alla pagina. Un numero fuori intervallo viene ricondotto alla prima o all’ultima pagina. Il campo è largo quanto la cifra più lunga da visualizzare e conserva la larghezza durante la navigazione.

:::example {id="smart-components/pagination/field" label="Campo per il numero"}
:::

### Numeri di pagina

`appearance` • predefinito: `field` • [attributi](#attributi)

Con `appearance="numbers"` la riga appare per esempio come «‹ 1 … 4 [5] 6 … 12 ›». È adatta a siti, cataloghi e risultati di ricerca. Comprende fino a sette posizioni, cinque su schermi stretti. Prima e ultima pagina restano visibili; i puntini di sospensione indicano le pagine omesse.

:::example {id="smart-components/pagination/numbers" label="Numeri di pagina"}
:::

### Indietro e Avanti

`appearance` • predefinito: `field` • [attributi](#attributi)

Con `appearance="arrows"` compare «‹ Indietro · Pagina 3 · Avanti ›». Usalo quando il totale è incerto o sconosciuto. Non compaiono né il campo numerico né l’ultima pagina. «Avanti» resta disponibile finché `has-next` indica una pagina successiva.

:::example {id="smart-components/pagination/arrows" label="Indietro e Avanti"}
:::

### Prima pagina e blocco successivo

`appearance` • predefinito: `field` • [attributi](#attributi)

Con `appearance="cursor"` la barra offre «Prima · Avanti ›». È adatta a un elenco che restituisce i dati a blocchi e indica con `has-next` solo la disponibilità del blocco successivo. Non compare un numero di pagina.

:::example {id="smart-components/pagination/cursor" label="Prima pagina e blocco successivo"}
:::

### Caricare altri elementi

`appearance` • predefinito: `field` • [attributi](#attributi)

Con `appearance="more"` il pulsante «Mostra altri 20» precede il riepilogo «40 di 240 mostrati» e una barra sottile. Al clic, `sf-pagination-load-more` chiede all’applicazione di aggiungere il blocco successivo in fondo. `current` indica quanti blocchi sono mostrati. Alla fine scompare il pulsante e resta il riepilogo. Questa presentazione occupa una riga distinta dalle frecce.

:::example {id="smart-components/pagination/more" label="Caricare altri elementi" log="sf-pagination-load-more" log_open=false}
:::

### Dimensioni

`size` • predefinito: `1` • [attributi](#attributi)

`size` controlla campi, pulsanti e numeri di pagina. Scegli `1` (predefinito) o `1/2` per i controlli compatti.

:::example {id="smart-components/pagination/sizes" label="Due misure"}
:::

## Stati

### Inizio e fine dell’elenco

Sulla prima pagina «Prima» e «Indietro» sono disabilitati. Sull’ultima, «Avanti» e «Ultima» sono disabilitati. I pulsanti rimangono al loro posto.

:::example {id="smart-components/pagination/ends" label="Prima e ultima pagina"}
:::

### Caricamento in corso

`show-more-busy` • [attributi](#attributi)

Imposta `show-more-busy` per disabilitare «Mostra altro» e visualizzare l’indicatore mentre l’applicazione carica il prossimo blocco.

:::example {id="smart-components/pagination/show-more-busy" label="Caricamento in corso"}
:::

### Totale sconosciuto

`count-known`, `has-next`, `can-count` • [attributi](#attributi)

Se l’applicazione non conta i record a ogni richiesta, indica `count-known="false"` e usa `has-next` per la pagina successiva. Il campo numerico omette così «di 12». Con `can-count` il comando per l’ultima pagina emette prima `sf-pagination-count` con il motivo in `detail.reason`. Durante il conteggio l’applicazione attiva `counting`; al termine imposta `total` e `count-known` e disattiva `counting`.

:::example {id="smart-components/pagination/unknown-count" label="Totale sconosciuto"}
:::

## Comportamento

### Navigazione ed eventi

Il componente aggiorna `current` ed emette un evento che risale nel DOM; l’applicazione lo usa per caricare i record. `event.detail` contiene solo i dati.

| Evento | Quando | Campi di `event.detail` |
|:---|:---|:---|
| `sf-pagination-change` | Al cambio di pagina. | `previous`, `current`, `total`, `pageCount`, `pageSize` |
| `sf-pagination-load-more` | Alla richiesta di altri elementi. | `direction` (sempre `after`), `current`, `total`, `pageSize`, `pageCount`, `hasNext` |
| `sf-pagination-count` | Alla richiesta del totale. | `reason`, `current`, `pageSize` |

Puoi usare `goToPage(n)` e `showMore()` da codice. Con `onPageChange(handler)` il gestore riceve come primo argomento il numero della nuova pagina.

```js
const pagination = document.querySelector('sf-pagination');

pagination.addEventListener('sf-pagination-change', async (event) => {
  const {current, pageSize} = event.detail;
  renderRows(await loadOrders({page: current, size: pageSize}));
});
```

### Link e URL della pagina

`href`, `page-param`, `page-in-title` • [attributi](#attributi)

`href` è un modello di URL con `{page}` per il numero e `{page-size}` per la dimensione, per esempio `?page={page}`. Numeri e frecce diventano link, con `rel="prev"` e `rel="next"` per la navigazione tra pagine adiacenti. Un elenco generato dal server può così essere navigato tramite URL. Annullando `sf-pagination-change` l’applicazione può aggiornare i contenuti sul posto. `page-param` conserva il numero nell’URL, anche per Indietro e Avanti del browser. `page-in-title` aggiunge il numero al titolo del documento, per esempio «Notizie — Pagina 3».

```html
<sf-pagination appearance="numbers" aria-label="Pagine delle notizie"
  current="3" total="240" page-size="20"
  href="/news/?page={page}" page-param="page" page-in-title></sf-pagination>
```

### Piè di pagina di un elenco amministrativo

Il riepilogo «41–60 di 240» e il controllo «20 per pagina» appartengono al piè di tabella della [vista dati](/it/sets/view/table/), insieme alle azioni sulle righe selezionate. Colloca qui la paginazione di tipo `field`.

### Etichette

Etichette e nomi accessibili seguono la lingua della pagina: «Indietro», «Avanti», «Prima», «Mostra altro» e «Pagina:». Per personalizzarli usa `previous-label`, `next-label`, `first-label`, `last-label`, `page-field-label` o gli altri attributi del riferimento.

## Accessibilità

- La radice è una regione di navigazione `nav`, con il nome predefinito «Pagine dei risultati». In presenza di più elenchi assegna un nome distinto a ciascuno con `aria-label`.
- Le frecce sono pulsanti con icona o link dotati di nome accessibile e suggerimento. Nella presentazione numbers la pagina attiva ha `aria-current="page"`.
- Il campo «Pagina:» accetta Invio. Tab raggiunge campo e frecce in sequenza.
- Un pulsante disabilitato rimane visibile. Un link disabilitato perde la destinazione e riceve `aria-disabled`.
- In arrows la posizione è una regione live. Se i nuovi elementi compaiono lontano dalla paginazione, annunciane il caricamento con `role="status"`.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `appearance` | stringa | `field` | `field`, `numbers`, `arrows`, `cursor`, `more` | Modalità: field per una tabella compatta con input; numbers per i numeri, fino a sette posizioni (cinque sotto sm); arrows per totale sconosciuto; cursor per elenchi a cursore; more per caricare altri elementi e mostrarne il progresso. Ai limiti i pulsanti restano al loro posto disabilitati. Fino al 1º gennaio 2027, omettere l’attributo conserva il piè di pagina precedente con intervallo, dimensione, campo, pulsante di caricamento separato e barra. |
| `middle` | booleano | vero | — | Mostra la navigazione e il riepilogo dei record. |
| `main-class` | stringa | vuoto | — | Classi CSS aggiuntive per la navigazione. |
| `page-label` | stringa | — | — | Prefisso accessibile del numero: «Pagina». |
| `previous-label` | stringa | — | — | Nome accessibile del comando precedente: «Pagina precedente». |
| `next-label` | stringa | — | — | Nome accessibile del comando successivo: «Pagina successiva». |
| `last-label` | stringa | — | — | Nome dell’ultima pagina: «Ultima». |
| `show-more-text` | stringa | — | — | Testo del comando di caricamento: «Mostra altro». |
| `total` | intero | `10` | da 0 | Totale dei record, maggiore o uguale a zero. |
| `page-size` | intero | `10` | da 1 | Numero positivo di record per pagina. |
| `page-size-label` | stringa | — | — | Etichetta visibile e accessibile del controllo per la dimensione: «Per pagina:». |
| `count-known` | booleano | vero | — | Indica se il totale è noto. Con false il controllo può offrire un comando per contare i record. |
| `total-exact` | booleano | vero | — | Con false il totale è una stima. Compare ~N, ultima pagina e numero di pagine non vengono presentati come esatti e il contatore permette di richiedere il totale. |
| `can-count` | booleano | falso | — | L’applicazione può contare i record su richiesta. |
| `counting` | booleano | falso | — | Indica che il conteggio è in corso. |
| `has-next` | booleano | falso | — | Indica se esiste una pagina successiva. Controlla Avanti e il caricamento di altri elementi quando il totale è sconosciuto. |
| `show-count-label` | stringa | — | — | Testo del comando per richiedere il conteggio: «numero». |
| `counting-label` | stringa | — | — | Nome accessibile durante l’attesa del conteggio: «Conteggio». |
| `first-label` | stringa | — | — | Nome accessibile e suggerimento del comando iniziale: «Prima». |
| `page-field-label` | stringa | — | — | Etichetta del campo per inserire il numero: «Pagina:». |
| `show-more-busy` | booleano | falso | — | Disabilita il pulsante per caricare altri elementi e mostra l’indicatore mentre il blocco è in arrivo. |
| `shown-label` | stringa | — | — | Riepilogo sotto il pulsante: `{shown}` è il numero di record visibili e `{total}` il totale. La dicitura italiana è «{shown} di {total} mostrati». La regione di stato annuncia il nuovo valore dopo il caricamento (C167 (1)). |
| `load` | stringa | `button` | `button`, `auto` | Con button si carica il blocco su richiesta. Con auto si carica anche quando l’utente scorre fino al pulsante, senza una richiesta automatica iniziale. Il pulsante resta disponibile per la tastiera e i browser privi di IntersectionObserver. Entrambi emettono sf-pagination-load-more (C167 (1)). |
| `size` | stringa | `1` | `1/2`, `1` | Dimensione dei controlli e delle etichette: 1 normale, 1/2 compatta. |
| `href` | stringa | vuoto | — | Modello dell’URL con {page} e {page-size}. Trasforma le frecce in link prev/next e consente di aprire la pagina inserita nel campo. Annullando sf-pagination-change puoi aggiornare i contenuti sul posto. In assenza dell’URL le frecce sono pulsanti. |
| `page-param` | stringa | vuoto | — | Parametro URL per il numero della pagina, per esempio page. Al montaggio e ai comandi Indietro e Avanti viene letto dall’indirizzo; ogni navigazione aggiunge una voce alla cronologia. Alla pagina 1 il parametro viene rimosso. Vuoto lascia invariato l’URL. |
| `page-in-title` | booleano | falso | — | Aggiunge «Pagina 3», per esempio, al titolo del documento. Sulla prima pagina o dopo la rimozione del componente viene ripristinato il titolo originale. Affida il titolo a un solo controllo. |
| `current` | intero | `1` | da 1 | Numero della pagina corrente, da 1. |
| `aria-label` | stringa | vuoto | — | Nome accessibile della regione, per impostazione predefinita «Pagine dei risultati». |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del template. |
| `root-class` | stringa | vuoto | — | Classi CSS da aggiungere all’elemento. |
| `root-style` | stringa | vuoto | — | Stili personalizzati, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `goToPage(args: object\|number)` | oggetto | Passa alla pagina indicata, interpretando il valore come intero da 1 a pageCount se noto, altrimenti da 1 in poi. Emette sf-pagination-change al cambio effettivo. Con zero pagine note non cambia stato. |
| `showMore()` | oggetto | Emette sf-pagination-load-more con i parametri correnti. L’applicazione effettua la richiesta e aggiorna lo stato. |
| `getTopSection()` | oggetto o null | Restituisce la sezione .sf-pagination-top oppure null quando assente. |
| `getMainSection()` | oggetto o null | Restituisce la sezione .sf-pagination-main oppure null quando assente. |
| `getBottomSection()` | oggetto o null | Restituisce la sezione .sf-pagination-bottom oppure null quando assente. |
| `setPageSize(size: number\|string)` | oggetto | Aggiorna la dimensione positiva, adegua la pagina corrente ai nuovi limiti ed emette sf-pagination-size-change. Ignora valori non positivi, non numerici o invariati. |
| `setAction(action: string)` | oggetto | Seleziona l’azione collettiva indicata; il valore vuoto annulla la selezione. Al cambio emette sf-pagination-action-change. |
| `setActionForAll(value: boolean)` | oggetto | Estende l’azione a tutti i record del filtro ed emette sf-pagination-action-for-all-change. All’attivazione richiede anche il totale se sconosciuto, con sf-pagination-count e reason action-for-all. |
| `setState(nextState: object)` | oggetto | Scrive ogni chiave come attributo kebab-case: false, null, undefined e stringa vuota lo rimuovono; true lo imposta vuoto e gli altri valori vengono convertiti in stringhe. |
| `onPageChange(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore di sf-pagination-change chiamato con (current, detail, event). Ignora argomenti che non siano funzioni. |
| `onShowMore(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore di sf-pagination-load-more chiamato con (detail, event). Ignora argomenti che non siano funzioni. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-pagination-change` | `{ previous: number, current: number, total: number, pageCount: number\|null, pageSize: number }` | Al cambio di pagina. |
| `sf-pagination-count` | `{ reason: "total" \| "last-page" \| "action-for-all", current: number, pageSize: number }` | Alla richiesta di un conteggio. |
| `sf-pagination-load-more` | `{ direction: any, current: number, total: number, pageSize: number, pageCount: number\|null, hasNext: boolean }` | Alla richiesta del blocco successivo. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-pagination>`, contratto `smart.pagination`, versione `1.10.3` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva un blocco con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Regione di navigazione con nome accessibile. Tab raggiunge i link, i pulsanti e il campo. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/pagination` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-pagination` |

## Vedi anche

- [Paginazione con classi](/it/components/navigation/pagination/) — la stessa disposizione in markup statico.
- [Elenco a discesa](/it/smart/navigation/dropdown/) — lo stesso tipo di controllo utilizzato per la dimensione della pagina.
- Ricetta: [Piè di pagina di un elenco](/it/recipes/find/list-bottom/).
