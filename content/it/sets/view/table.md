---
title: "Tabella"
description: "La tabella presenta record in righe e colonne con ordinamento, selezione e azioni."
---

# Tabella

:badge[sf-view]{variant=outline scheme=on-surface size=1/2} :badge[1.41.1]{variant=outline scheme=on-surface size=1/2} :badge[sf-view-table]{variant=outline scheme=on-surface size=1/2} :badge[1.40.1]{variant=outline scheme=on-surface size=1/2}

La tabella presenta i record del database, ad esempio prodotti, ordini e utenti. In alto si trovano ricerca e filtri, nelle righe selezione e azioni, in basso la paginazione. L’utente può configurare le colonne. Usa la tabella amministrativa quando occorre confrontare molti record per colonna. L’applicazione gestisce i dati, le autorizzazioni e le azioni. La tabella `<sf-view-table>` mostra i dati ricevuti e comunica le richieste dell’utente tramite eventi. Il componente `<sf-view>` contiene la tabella e la collega all’applicazione tramite la sua porta. Entrambi appartengono al set `view`.

**Componente del set `view`.** Il componente è distribuito con [SIMAI View](/it/sets/view/) (`simai/ui-view`, pacchetto npm `@simai-studio/view`) e usa la licenza [Pro](/it/sets/licence/). Le versioni dei componenti inclusi nella release si trovano in [Viste dei dati](/it/sets/view/#release-del-set).

## Esempio

:::example {id="smart-components/table/overview" label="Raccolta di progetti"}
:::

## Utilizzo

### Collegare un set

Gli elementi `<sf-view-table>` e `<sf-view>` non forniscono un intero framework, bensì un insieme di `view` (licenza Pro: PolyForm Small Business 1.0.0 o PolyForm Noncommercial 1.0.0, su richiesta – licenza commerciale SIMAI). Sono integrati tramite una singola riga nel codice del kernel.

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

Il set include anche  [`<sf-view-properties>`](/it/sets/view/properties/), scheda, schede e calendario. Vedi  [Collegare un set](/it/sets/connect/). I progetti appuntati al pacchetto legacy  `pro`  caricano le loro copie come descritto in  [Pro](/it/pro/).

### Nome e chiave delle impostazioni

`aria-label`  fornisce il nome accessibile richiesto per l’area della tabella.  `table-settings-key`  identifica le impostazioni della colonna dell’utente. Senza di essa, l’elemento  `id`  funge da chiave. Senza  `id`, viene utilizzato il numero di istanza nella pagina. Imposta una chiave esplicita per una tabella utilizzata su più pagine.

### Colonne e righe

Fornire i dati con i metodi.  `setColumns(columns)`  imposta le colonne consentite dall’applicazione,  `setRows(rows)`  imposta i record correnti,  `setTableData(patch)`  aggiorna più parti contemporaneamente e  `addRows(rows)`  aggiunge la pagina successiva in modalità Mostra più. Ogni colonna ha bisogno di una  `key`  stabile e ogni riga di una  `id`  stabile.

Una colonna con  `sortable: true`  supporta l’ordinamento facendo clic sull’intestazione. La tabella emette  `sf-view-table-sort-change`  con  `{key, direction}`  ( `asc`,  `desc`, o  `null` ). L’applicazione carica i record ordinati e riflette lo stato dell’ordinamento tramite  `setSort(key, direction)`.

### Stato dei dati

`data-state` o `setDataState(state)` indica lo stato dei dati: `loading`, `populated`, `empty` o `error`. Con il valore predefinito `auto`, la presenza di righe determina se la tabella è piena o vuota. Durante un nuovo caricamento le righe già presenti restano visibili ma attenuate. Nello stato `error` compare un pulsante per riprovare, che emette `sf-view-table-refresh`. Per impostare i testi degli stati usa `loading-text`, `empty-text`, `error-text` e `retry-text`; altrimenti il componente usa la lingua della pagina. `loading-text` viene annunciato dal lettore di schermo mentre è visibile il segnaposto.

### Parti della struttura

Gli attributi logici attivano e disattivano le parti della rappresentazione: `toolbar` – la barra degli strumenti, `selectable` – la selezione delle righe e le operazioni di massa, `settings` – le impostazioni delle colonne, `actions` – le azioni sulla riga e il pulsante ”Crea”, `row-actions` – solo la colonna delle azioni sulla riga (il pulsante ”Crea” rimane). La paginazione integrata è attivata da `pagin`; `pagination-total`, `pagination-page-size` e `page-sizes`, che definiscono il numero totale di record, la dimensione della pagina e le dimensioni selezionate. I suoi eventi `sf-pagination-change`, `sf-pagination-size-change` e `sf-pagination-load-more` provengono da [Paginazione](/it/smart/navigation/pagination/). `vertical-scroll="page"` gestisce lo scorrimento della pagina invece della tabella stessa, e `context-menu-columns` (da 1 a 4) divide il menu delle impostazioni in colonne.

In `<sf-view>` l’attributo `chrome` elenca le parti disponibili: `toolbar`, `pagination`, `select` e `settings`. Senza l’attributo sono tutte attive. `toolbar` è la barra di ricerca predefinita della vista. Se nello slot `content` inserisci un `<sf-view-table>` con una propria barra degli strumenti, la ricerca predefinita resta nascosta. Senza `toolbar` in `chrome`, la vista imposta `layout="table"` sulla tabella. Sugli schermi stretti l’elenco conserva `layout="auto"` se specificato direttamente sulla tabella.

L’area di visualizzazione indica `aria-label` il `<sf-view>`; senza di esso, si riferisce al termine generale ”Visualizzazione dei dati”. La riga ”Totale” appare dopo la prima risposta dell’applicazione e viene nascosta finché l’elenco non è stato caricato, in caso di errore o di mancato accesso.

### Ricerca e filtro

La ricerca emette  `sf-view-table-search-change`  con una stringa di query in  `event.detail.search`  dopo una pausa di digitazione.  `setFilterFields(fields)`  fornisce i campi consentiti e gli operatori di filtri. L’applicazione di un filtro emette  `sf-view-table-filter-change`. Il suo  `event.detail`  contiene il modello ( `templateKey`,  `templateLabel` ), i valori  `values`  ed etichette  `tags`.  `getFilterPayload()`  restituisce questo oggetto in qualsiasi momento.

Le opzioni  `multi-select`  e  `single-select`  possono visualizzare etichette colorate come le celle di tabella. Utilizzare  `templateParams: {badge: true}`  con uno schema di Framework o un colore esadecimale in  `option.color`  e un’icona in  `option.icon`.

Il filtro del campo del file offre immagini, documenti, archivi e altre categorie di file. Il filtro del campo colore mostra campioni di tavolozza. Entrambi inviano valori selezionati con  `in`. L’applicazione definisce il contenuto di ciascuna categoria. I colori senza tavolozza utilizzano la ricerca di testo. Il filtro di testo è etichettato ”Contiene...”.

Le celle delle colonne e i controlli dei filtri vengono visualizzati in base al tipo di proprietà usando i componenti comuni descritti in [Campi per tipo di proprietà](/it/guide/smart-components/field-renderers/).

### Azioni e creazione

L’azione applicata a una riga o alle righe selezionate invia `sf-view-table-apply` con `{action, scope, ids, revisions}`: `scope` – `entry` per una singola riga e `selection` per le righe selezionate, `revisions` – revisioni deli record in base ai loro identificatori. Le azioni integrate della riga – `view` (occhio), `edit` (matita) e `delete` –  prelevano i dati dal catalogo della tabella, e l’opzione ”Elimina” nel menu della riga è colorata in rosso, anche se l’host non ha specificato tale azione nel proprio catalogo. `setBulkActions(actions)` definisce le azioni di massa; finché non vengono selezionate, sono disabilitate. `getSelectedRecordIds()` restituisce gli identificatori selezionati.

Crea emetti  `sf-view-table-create`  con  `{item: null}`.  `setCreateItems([{id, name}])`  aggiunge un menu e una selezione arriva come  `{item: id}`.  `setToolbarActions(items)`  aggiunge azioni personalizzate al menu della barra degli strumenti. Selezionandone una emette un  `sf-view-table-toolbar-action`  cancellabile con  `{action, href}`. A meno che la pagina non chiami  `preventDefault()`, il componente segue lo stesso sito  `href`.

In  `<sf-view>`, la capacità dell’adattatore  `create-record`  abilita Create. La porta non ha autorizzazioni utente separate per la creazione. L’host dichiara  `create-record`  nell’adattatore creato per quell’utente e risponde a  `view.create_record`  non autorizzato con  `refused`.

### Tabella o elenco

`layout` definisce come mostrare i record: `table` usa una tabella (valore predefinito), `list` un elenco compatto e `auto` una tabella che diventa un elenco quando il contenitore scende sotto la soglia `list-below`. Conta la larghezza del contenitore, quindi anche una tabella accanto a un pannello aperto può diventare un elenco. `<sf-view>` con la barra degli strumenti imposta `auto` sulla tabella. Senza barra, un elenco incorporato rimane in modalità tabella, salvo il valore `layout` che l’applicazione imposta direttamente su `<sf-view-table>`.

Ogni record di elenco compatto è un blocco con una casella di controllo opzionale ( `selectable` ), un titolo, diversi campi etichettati e un menu di riga. La colonna con  `role: 'title'`  fornisce il titolo, tornando alla prima colonna di dati. I campi vengono ordinati da  `priority`, valori inferiori prima. Colonne senza  `priority`  seguono nel loro ordine originale.  `list-fields`  imposta il numero di campi (predefinito tre). Apri il record per i dettagli rimanenti dalla tabella come si farebbe con una tabella.

:::example {id="smart-components/table/list" label="Elenco compatto con due campi in ordine di priorità"}
:::

La barra degli strumenti di elenco si adatta a una riga con i pulsanti di ricerca e icona per il filtraggio, l’ordinamento (quando esistono colonne selezionabili) e la creazione. Il pulsante filtro mostra il conteggio delle condizioni attive. Ogni condizione viene visualizzata come un’etichetta rimovibile in una riga scorrevole orizzontale sottostante. Il filtro si apre in un foglio a schermo intero.

### Albero

Se l’adattatore dichiara `tree` può restituire un albero e `<sf-view>` visualizza i record per livello. La risposta iniziale include `tree: {mode: 'tree', parent: null}` e i soli record radice; ogni record indica `has_children`. Aprendo un nodo viene inviata la richiesta `tree.expand` con `id`. L’adattatore restituisce i figli, indicando in `tree.parent` il valore di `id`. I livelli lunghi sono paginati: `tree.has_next` e `tree.cursor` aggiungono in fondo al livello la riga «Mostra altri», che richiede la pagina seguente di quel livello. L’albero non usa la paginazione ordinaria. La modalità `flat` mostra un elenco semplice. `flattened` identifica i risultati di una ricerca o di un filtro sull’albero: ogni record contiene il percorso dalla radice in `path`, che l’elenco compatto mostra sotto il titolo.

L’albero utilizza la colonna del titolo ( `role: 'title'` ) o la prima colonna di dati. Le righe sono rientrate per livello e mostrano un pulsante di espansione se hanno figli. L’icona utilizza il record  `icon`  e  `icon_expanded`, tornando a una cartella per rami e un documento per foglie. La porta 1.9.0 definisce  `icon`  e  `icon_expanded`.

La funzionalità `tree-move` permette di spostare un nodo. L’azione `move`, elencata in `actions` del record, apre la scelta della destinazione. La vista richiede all’adattatore i genitori ammessi tramite `node.targets` e mostra solo questi, con la radice se consentita. Invia quindi `node.move` con il nuovo `parent`, la posizione `index` se si può modificare l’ordine e la revisione del record. L’azione `create` crea un record sotto il nodo inviando `view.create_record` con `parent`. Entrambe le azioni compaiono soltanto sui record che le elencano in `actions`.

`<sf-view-table>` visualizza l’albero. `<sf-view>` fornisce le righe con `__tree`. Il pulsante di un nodo invia `sf-view-table-expand` con `{id, expanded}`. La riga «Mostra altri» invia `sf-view-table-load-more` con `{direction, parent, cursor}`. La vista risponde a entrambi. Le richieste dell’albero generano l’evento `sf-data-view-tree` con `{intent, payload}`. I metodi `expandNode(id)`, `collapseNode(id)`, `loadMoreNodes(parent, cursor)` e `openMoveDialog(record)` permettono di eseguire le stesse operazioni dal codice.

### Larghezza e ordine delle colonne

**Width.** Trascinare il confine tra intestazioni. Una maniglia invisibile circonda il confine, il puntatore cambia in  `col-resize`, e una linea si estende attraverso le righe in hover e durante il trascinamento. La maniglia è un pulsante denominato ”Ridimensiona colonna:...”. Utilizzare  `Tab`  per mettere a fuoco e  `ArrowLeft`  e  `ArrowRight`  per ridimensionare. La colonna  `minWidth`  e  `maxWidth`  definiscono i limiti.

**Order.** Trascinare un’intestazione di colonna per riordinarlo. La colonna trascinata si attenua su tutte le righe e un contorno tratteggiato a tutta altezza contrassegna la destinazione. Le colonne appuntate possono spostarsi solo all’interno del gruppo bloccato e altre colonne all’interno del gruppo non appuntato. Il dropping di una colonna non attiva l’ordinamento dell’intestazione. Gli utenti della tastiera possono riordinare le colonne nell’elenco delle impostazioni della tabella. La colonna delle azioni di sistema non può essere spostata o ridimensionata.

Il trascinamento dell’intestazione utilizza  `SF.Sortable.attach`  (vedi  [Colonne della tabella](/it/smart/editor/sortable/#colonne-di-una-tabella-con-sf-sortable-attach) ). La tabella carica  `sf-sortable`  sul primo trascinamento. Ogni modifica di larghezza o ordine emette  `sf-view-table-save`  con  `kind: 'columns'`, come descritto di seguito.

### Trascinamento di righe e file

- `drag-rows`  consente agli utenti di trascinare un record fuori dalla tabella o tutti i record selezionati se la riga trascinata è selezionata. L’avvio di un trascinamento emette  `sf-view-table-rows-drag`  con  `{ids, source}`. Un  [albero](/it/smart/navigation/tree/)  con  `accept-records`  può accettare i record, ad esempio per spostarli in cartelle.
- `row-reorder` consente di riordinare le righe trascinandole nell’elenco. Durante il trascinamento viene evidenziato il punto di inserimento. Al rilascio, `sf-view-table-move` con `{ids, before, order}` indica gli identificatori spostati, la riga di destinazione davanti alla quale inserirli (`null` per la fine) e il nuovo ordine completo. Se l’ordine non cambia, non viene emesso alcun evento. L’applicazione salva l’ordine; in `<sf-view>` lo fa tramite la porta ([Riordinare le righe e scrivere in una cella](#riordinare-le-righe-e-scrivere-in-una-cella)).
- `accept-files`  su  `<sf-view>`  consente di eliminare i file dal computer dell’utente. Una zona di rilascio viene visualizzata durante il trascinamento e rilascia  `sf-data-view-files-drop`  con  `{files}`. L’applicazione carica i file.

### Caselle di controllo nelle celle

Con  `inline-edit`, una cella booleana in una colonna con  `type: 'boolean'`  diventa una casella di controllo quando il suo record elenca il campo della colonna in  `editable`.

```js
table.setColumns([
  {key: 'title', label: 'Nome'},
  {key: 'published', label: 'Pubblicato', type: 'boolean'}
]);
table.setRows([
  {id: 7, title: 'Rapporto trimestrale', published: true, editable: ['published'], revision: 'r12'},
  {id: 8, title: 'Bozza', published: false, editable: []}
]);
```

Selezionando la casella viene inviato `sf-view-table-cell-set` con `{id, key, value, revision}`. La casella resta disabilitata in attesa della risposta. L’applicazione salva il valore e la tabella ridisegna la riga con il dato ricevuto. In `<sf-view>` la modifica della cella passa dalla porta dell’applicazione ([Riordinare le righe e scrivere in una cella](#riordinare-le-righe-e-scrivere-in-una-cella)).

I pulsanti di azione di riga vengono visualizzati sulla riga in hover, messa a fuoco o corrente ( `row-actions-visible="hover"` ). Impostare  `always`  per visualizzarli su ogni riga.

### Stati vuoti

Quando una risposta non contiene righe, la tabella visualizza un  [stato vuoto](/it/smart/feedback/empty-state/)  alla propria dimensione. Distingui gli errori di accesso negato ( `refused` ), con Retry, senza corrispondenze con un pulsante per cancellare la ricerca attiva, i filtri o entrambi e senza record con Crea quando consentito. Mostra uno scheletro durante il caricamento.  `empty-text`  e  `error-text`  sovrascrivono i no record e le intestazioni di errore. Lo slot  `empty`  sostituisce l’intero blocco di Retry, inclusi i relativi a qualsiasi motivo.

Nel suo primo rendering, la tabella rimuove l’elemento in slot dal documento. Una successiva ricerca di  `id`  restituisce  `null`, anche dopo  `customElements.whenDefined('sf-view')`. Cattura il riferimento dell’elemento a livello superiore dello script alla fine di  `body`, prima che il codice del pacchetto carichi. Aggiornalo su  `sf-data-view-state`. La tabella scrive il motivo a  `emptyContext`  prima che la visualizzazione dei dati emetta l’evento.

| `detail.state` | Contenuto di  `table.emptyContext` |
|:---|:---|
| `empty` | `{kind, reset}`: `kind` può valere `no-access`, `nothing-found` o `no-data`; `reset` di `nothing-found` può valere `search`, `filters` o `both`. |
| `error` | `{caused}`:  `true`  quando la ricerca o il filtro dell’utente ha causato l’errore |

La tabella gestisce le azioni  `id`   `retry`,  `create`  e  `reset-query`  all’interno dello slot. Ricerca la query, richiede la creazione (controllata con  `create-record`  proprio come Crea nella barra degli strumenti), o cancella i criteri specificati da  `reset`. Il codice della pagina non deve inviare una seconda richiesta.

```html
<sf-view id="solutions" preferences-key="cms.solutions" aria-label="Soluzioni">
  <sf-view-table slot="content" aria-label="Soluzioni">
    <sf-empty-state slot="empty" id="solutions-empty" heading-level="2"></sf-empty-state>
  </sf-view-table>
</sf-view>
<script>
  const view = document.getElementById('solutions');
  const empty = document.getElementById('solutions-empty'); // subito, prima del caricamento del codice
  const words = {
    'no-data': ['Ancora nessuna soluzione', [{id: 'create', text: 'Crea'}]],
    'nothing-found': ['Nessuna soluzione trovata', [{id: 'reset-query', text: 'Cancella la ricerca', appearance: 'outline'}]],
    'no-access': ['Nessun accesso alle soluzioni', []],
    error: ['Impossibile caricare le soluzioni', [{id: 'retry', text: 'Riprova', appearance: 'outline'}]],
  };
  view.addEventListener('sf-data-view-state', ({detail}) => {
    if (detail.state !== 'empty' && detail.state !== 'error') return;
    const context = view.querySelector('sf-view-table').emptyContext ?? {};
    const kind = detail.state === 'error' ? 'error' : context.kind;
    const [heading, actions] = words[kind] ?? words['no-data'];
    empty.setAttribute('kind', kind);
    empty.setAttribute('title', heading);
    empty.setAttribute('live', context.caused ? 'alert' : 'auto');
    empty.actions = actions;
  });
</script>
```

Una tabella autonoma senza `<sf-view>` mostra solo lo stato senza record e quello di errore. Per i dettagli vedi [Stato vuoto](/it/guide/smart-components/data/#stato-vuoto).

### Scorrimento nella pagina dell’elenco

`vertical-scroll` su `<sf-view-table>` determina lo scorrimento verticale: con `self` scorre la tabella nel proprio riquadro, con `page` scorre la pagina. La vista dati imposta `page` sulla propria tabella, salvo diversa scelta dell’applicazione. In questo caso la tabella cresce con le righe e lo scorrimento verticale è unico per l’intera pagina. Lo scorrimento orizzontale rimane interno alla tabella, con una guida fissa lungo il bordo inferiore della finestra. La barra degli strumenti resta in alto e l’intestazione della tabella si posiziona subito sotto. Nella scheda «Vista» delle impostazioni, l’opzione «Fissa filtro e intestazione» controlla questo comportamento ed è attiva per impostazione predefinita.

### Vista personale

Se imposti `preferences-key` su `<sf-view>` (in genere con il nome della raccolta), layout della tabella, ordinamento e righe per pagina vengono salvati come [vista personale](/it/guide/smart-components/view-preferences/) con la chiave `sf-table/<preferences-key>`. Le preferenze si applicano prima della prima richiesta, che contiene già l’ordinamento e il numero di righe scelti. Le colonne appaiono subito nel layout corretto; il segnaposto non mostra le colonne dei dati prima della risposta. Senza chiave le preferenze non vengono salvate. La tabella dichiara nel manifesto (`persistence.view_preference`) i campi `columnSettings`, `widths`, `view`, `sort` e `pageSize`. Il server può inserirli tutti nella pagina per il primo rendering. Vedi il riferimento a `<sf-view-table>` più avanti e [Vista personale → Campi del valore](/it/guide/smart-components/view-preferences/#campi-del-valore) per la descrizione dei campi.

### Modelli e impostazioni delle colonne

Larghezza, ordine, visibilità e fissaggio delle colonne sono impostazioni della vista. Una modifica emette `sf-view-table-save` con `kind: 'columns'`, `reason`, `tableSettingsKey` e le impostazioni complete `columnSettings`. Una tabella autonoma le restituisce all’applicazione, che le riapplica al caricamento successivo tramite `setTableSettings(settings)`. In `<sf-view>` la stessa modifica viene sempre salvata nel livello personale con `settings.save_personal` e `base_revision`, la revisione del livello `data.column_settings.layers.personal`. Se il livello non è ancora disponibile, viene usata la revisione di `data.column_settings.target`. Se mancano entrambe, la vista risponde localmente con `unavailable`. Includi quindi nella risposta alla query il livello personale con la revisione, oppure `target` con la revisione.

La risposta `conflict` include, accanto a `answer`, la revisione corrente del livello `current_revision` e le colonne aggiornate `columns`. La vista mostra `message` come notifica e aggiorna la revisione di riferimento. Legge le impostazioni delle colonne da `data.column_settings` se presenti, altrimenti usa `current_revision` e `columns`. Se mancano, rilegge l’elenco e riceve il livello con la revisione corrente. La scrittura successiva da questo dispositivo userà quindi la nuova revisione.

`saveColumnSettings(columnSettings, {shared, base_revision})` salva il layout dal codice. Con `shared: true` salva nel livello condiviso mediante `settings.save_shared` (funzionalità `shared-column-settings`), altrimenti in quello personale. La tabella non propone la scelta del livello all’utente: solo il codice della pagina può usare questa chiamata per scrivere nel livello condiviso. `base_revision` sostituisce la revisione che la vista leggerebbe dal livello. `resetColumnSettings()` equivale a «Ripristina» nelle impostazioni della tabella: salva nel livello personale un layout vuoto `{}` rispetto alla sua revisione. L’applicazione fornisce i valori predefiniti. Per la posizione del salvataggio vedi [Vista personale → Layout della tabella](/it/guide/smart-components/view-preferences/#preferenze-di-layout-della-tabella-e-livello-delle-porte). `setTemplates(templates)` fornisce le viste salvate. Le modifiche nella scheda «Modelli» generano gli eventi `sf-view-table-template-save`, `sf-view-table-template-select` (`{key}`) e `sf-view-table-template-delete` (`{key}`, uno per modello). `sf-view-table-template-save` contiene un modello del modulo o un array se «Applica» ha modificato più modelli (ordine, fissaggio o scelta predefinita). `<sf-view>` salva ogni modello con `key` mediante una richiesta `view.save` distinta.

Per salvare una vista condivisa, il codice della pagina invia a `<sf-view>` l’evento `sf-data-view-saved-view-intent` con `{key, label, revision, roles}` (`revision` e `roles` sono facoltativi). La vista trasmette `view.save_shared` all’applicazione con la query, le colonne e le impostazioni correnti. Sono richieste la funzionalità `shared-saved-views` e la porta 1.1.0 o successiva. Con la 1.0.0 la vista risponde localmente con `unavailable`. `saveView({key, label, level: 'shared'})` esegue la stessa operazione.

```js
view.dispatchEvent(new CustomEvent('sf-data-view-saved-view-intent', {
  detail: {key: 'overdue', label: 'Scaduti'},
}));
```

### Porta dell’applicazione

`<sf-view-table>` riceve i dati tramite metodi e comunica le richieste con eventi. Non espone `setHostPort()`. L’adattatore dell’applicazione si collega a `<sf-view>`: `setHostPort(host)` accetta un oggetto con i campi `version` e `capabilities` e il metodo `raise(intent, payload, {signal})`, che restituisce `{answer: 'applied' | 'conflict' | 'refused' | 'unavailable', …}`. Il componente `<sf-view>` implementa la porta `simai.dataview-port` nella versione 1.16.0 e accetta adattatori dalla 1.0.0 alla 1.16.0. Il manifesto `<sf-view-table>` dichiara la versione 1.0.0 della porta. Se l’adattatore non è fornito, `<sf-view>` lo richiede una sola volta tramite l’evento `sf-host-port-request`.

L’applicazione dichiara le funzionalità in `capabilities`. La vista propone soltanto quelle dichiarate. La creazione di record (`create-record`) e le impostazioni personali delle colonne (`personal-column-settings`) sono due funzionalità distinte. Con la porta 1.10.0 la vista nasconde i rispettivi comandi quando mancano le dichiarazioni. Per compatibilità, le versioni precedenti della porta offrono entrambi anche senza dichiarazione. Dalla 1.11.0 l’applicazione può dichiarare la scrittura dei campi booleani nelle celle (`inline-edit`) e il riordinamento delle righe (`row-reorder`). La 1.12.0 precisa il formato di risposta (`sequence`, contenuto dei conflitti e motivi noti) senza aggiungere nuove richieste o funzionalità. Richiede `column_settings` soltanto a chi dichiara `personal-column-settings` o `shared-column-settings`. In loro assenza si può omettere `column_settings` e la vista mostra le colonne ricevute. La 1.16.0 introduce i livelli delle viste salvate e lo stato personale. Ogni vista dichiara `system` (vista del prodotto), `shared` (condivisa) o `personal` (personale). Il menu le raggruppa per livello. Una modifica a una vista di sistema viene salvata come nuova vista personale. Se l’applicazione dichiara `personal-preferences`, la prima risposta a `query.change` include `data.preferences` (righe per pagina, apertura dell’area della vista, ultima vista aperta e revisione). `preferences.save` invia solo le modifiche. Per un ospite senza questa funzionalità la vista conserva lo stato nel browser. Tutte le aggiunte sono facoltative. Sulla tabella, gli attributi `creatable`, `settings-menu` e `filter-templates` controllano le stesse parti.

L’adattatore restituisce una risposta strutturata con i dati nel campo `data`. La porta descrive sia il formato esterno (`answer`) sia i dati previsti per ciascuna richiesta (`answer_data`). L’adattatore inoltra la richiesta al server e restituisce la risposta senza modificarla. Il server sceglie `applied`, `conflict` o `refused`. L’adattatore converte un errore HTTP in `unavailable` e il server rifiuta una richiesta non supportata con `unavailable` e il motivo `capability-not-provided`:

```js
const host = {
  version: '1.12.0',
  capabilities: ['row-actions', 'create-record'],
  async raise(intent, payload, {signal}) {
    const response = await fetch('/api/projects/port', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({intent, payload}),
      signal,
    });
    if (!response.ok) {
      return {answer: 'unavailable', reason: `http-${response.status}`, sequence: payload.sequence};
    }
    return response.json();   // {answer, reason?, message?, sequence?, data?}
  },
};
document.querySelector('sf-view').setHostPort(host);
```

L’applicazione gestisce il trasporto, le sessioni e la protezione da falsificazione incrociata delle richieste (CSRF). La porta definisce l’intento, il suo  `payload`  e la busta di risposta.

- `answer` può valere `applied`, `conflict`, `refused` o `unavailable`. `message` è il testo per l’utente. Quando l’elenco viene rifiutato (`refused`) o non è disponibile (`unavailable`) e la risposta a `query.change` contiene `message`, il testo diventa il titolo dello stato vuoto («Accesso negato») o dello stato di errore e viene annunciato dalla regione di stato. Viene visualizzato come testo semplice. `unavailable` con `message` non mostra un’ulteriore notifica di errore: il motivo è già indicato nello stato, ad esempio «Preparazione dell’elenco…». Senza `message` la vista usa il messaggio predefinito («Dati temporaneamente non disponibili») e mostra una notifica.

Un rifiuto ( `refused` ) significa un accesso negato solo quando  `reason`  è assente o è  `forbidden`,  `access_denied`,  `scope_denied`, o una ragione host che termina in  `_access_denied`  o  `_scope_denied`. Questo rimuove righe, barra degli strumenti, selezione e Crea. Altri motivi indicano un problema di query, ad esempio  `query_invalid`  per una ricerca troppo lunga o un filtro non valido. L’elenco visualizza la barra degli strumenti host  `message`  o la richiesta non riuscita.
- `reason`  è un rifiuto leggibile dalla macchina o un motivo di indisponibilità. L’host può aggiungere le proprie stringhe. Senza un host  `message`, la visualizzazione utilizza i messaggi localizzati per i motivi della porta di seguito. Il host  `message`  ha la precedenza.

  | `reason` | Messaggio della vista |
  |:---|:---|
  | `capability-not-provided` | L’applicazione non supporta questa azione. |
  | `confirm_required` | Conferma l’azione prima di procedere. |
  | `not-confirmed` | Azione annullata. |
  | `port-not-connected` | La fonte dati non è collegata. |
  | `no-base-revision` | Impossibile salvare le impostazioni senza la revisione corrente. Aggiorna la vista. |
  | `record_invalid` | Record non trovato. |
  | `forbidden` | Autorizzazioni insufficienti per questa azione. |
  | `stale-revision` | I dati sono cambiati. Aggiorna la vista e riprova. |

Per altri motivi, la visualizzazione utilizza un messaggio generico basato sul tipo di risposta, ad esempio ”Azione rifiutata” per  `refused`.
- `sequence`  in una risposta  `query.change`  o  `query.count`  riecheggia il numero di richiesta. La visualizzazione scarta le risposte alle richieste obsolete. Il caso di conformità  `query-answer-names-its-sequence`  verifica questo.
- Una risposta di conflitto include `current_revision`, la revisione rispetto alla quale si sarebbe dovuto scrivere, accanto a `answer` e fuori da `data`. Per le impostazioni delle colonne include anche `columns`, lo stato aggiornato delle colonne del livello. Per un’azione in blocco include `conflicts` con una voce `{id, current_revision}` per ogni record obsoleto. Senza `current_revision` la vista richiede nuovamente l’elenco.
- `data` contiene i dati della porta: `columns`, `records`, `total`, `has_next`, `echo`, `column_settings` (obbligatori solo nelle applicazioni con impostazioni personali o condivise delle colonne) e gli altri campi descritti nella specifica. Una risposta alla query (`query.change`) senza `data` viene considerata un errore. Ogni risposta alla query deve includere `records` e `echo`. `columns` serve nella prima risposta per costruire le colonne: la vista le conserva finché una risposta non ne invia di nuove. `total` è obbligatorio se l’applicazione non dichiara `count-on-request`. Con quella funzionalità può omettere il conteggio e inviare `has_next` al posto di `total`. Una modifica può restituire solo i record cambiati in `data.records` oppure omettere `data`: in quest’ultimo caso la vista richiede di nuovo l’elenco.
- Un rifiuto con motivo  `confirm_required`  include  `data.confirm`  con  `digest`  e  `summary`. La vista richiede conferma e ripete l’intento con conferma allegata.

La prima query  `query.change`  viene eseguita non appena  `setHostPort()`  riceve l’adattatore, con  `reason: 'host-connected'`. Il suo  `payload`  è  `{sequence, query, reason}`, e la vista  `query`  contiene sempre cinque campi. I casi di conformità inviano solo i campi che esercitano (ad esempio  `page`  e  `per_page` ), quindi l’host fornisce i valori predefiniti per i valori mancanti.

| Campo `query` | Contenuto |
|:---|:---|
| `search` | Stringa di ricerca, vuota per impostazione predefinita |
| `filters` | Oggetto valori filtro, predefinito  `{}` |
| `sort` | Array di  `[{key, direction}]`, o un array vuoto quando non è ordinato |
| `page` | Numero di pagina, a partire da 1 |
| `per_page` | Dimensione della pagina, default 25 |

La paginazione offre dimensioni da  `page-sizes`, con default a 10, 20, 30 e 40. La vista aggiunge la dimensione attiva, quindi è disponibile anche 25. Per fornire altre dimensioni, metti la paginazione personalizzata nello slot:  `<sf-pagination slot="pagination" page-sizes="25,50,100">`. Impostazione  `page-sizes`  su  `<sf-view-table>`  all’interno della vista non ha effetto.

La ricerca, il filtraggio e l’ordinamento del reset  `page`  a 1.  `reason`  identifica il trigger di query:  `search`,  `filter`,  `sort`,  `page-change`,  `page-size-change`,  `show-more`,  `retry`  o  `after-write`  (ricarica dopo una mutazione).

Le azioni di riga mappano le intenzioni come segue.

| Selezione utente | Intento |
|:---|:---|
| `view`  per un record | `record.open` |
| Un’altra azione per un record | `record.mutate`  con la revisione del record in  `revisions`, digitata dall’ID record come stringa:  `{"1": "r1"}` |
| Azione dalla barra degli strumenti di selezione o su più record insieme | `bulk.apply_selected` |
| Crea pulsante | `view.create_record` |
| Casella di controllo cellulare (capacità  `inline-edit` ) | `record.set` |
| Trascinamento delle righe all’interno di una lista piatta (capacità  `row-reorder` ) | `record.reorder` |

Un’azione di riga (`sf-view-table-apply`) assente dall’elenco `actions` del record viene respinta localmente con `action-not-allowed`. Un’azione di gruppo sui record selezionati (`sf-pagination-apply` dalla barra di selezione) usa sempre `bulk.apply_selected`, anche per un solo record. Può avere un identificatore proprio, ad esempio `bulk_delete`, assente da `actions` nei record. L’applicazione verifica l’autorizzazione. La vista controlla solo che ogni record selezionato sia nella risposta corrente e ne allega la revisione; respinge sul posto i record assenti. Solo `view`, `edit` e `delete` hanno etichette predefinite. Per le altre azioni l’applicazione fornisce etichetta e icona tramite il catalogo `data.row_actions: [{id, label, icon}]` nella risposta. Se manca la voce, la vista mostra «Azione» e scrive nella console un avviso con l’identificatore. Dopo `record.open` e `view.create_record` la navigazione è gestita dall’applicazione.

La porta non fornisce i campi del filtro. La tabella mostra «Filtro» quando la pagina ha definito campi filtrabili, sono presenti modelli salvati o un filtro è già attivo. La pagina inserisce il proprio `<sf-view-table>` nello slot `content` della vista e chiama `setFilterFields(fields)` (vedi [Ricerca e filtro](#ricerca-e-filtro)). La vista trasmette il filtro applicato in `query.filters`.

Richiamare `setHostPort()` sostituisce l’adattatore e richiede di nuovo l’elenco. Se `raise` genera un errore o se la richiesta viene interrotta tramite `signal`, la vista segnala l’errore. Le risposte a richieste superate vengono ignorate. Un rifiuto `refused` per `query.change` indica accesso negato. La vista rimuove righe e paginazione precedenti, nasconde la barra degli strumenti (ricerca, filtri e «Crea») e la selezione delle righe. Il testo `message` viene mostrato come notifica, separato dal blocco «Accesso negato». La successiva risposta `applied` ripristina barra e selezione come configurate. Con `unavailable` la vista mostra il proprio errore e ignora `message`. Anche le risposte `refused` e `unavailable` devono indicare `sequence`. Una risposta che lo omette viene associata alla richiesta corrente.

La porta della scheda record ( `<sf-view-properties>` ) restituisce il record direttamente nella risposta senza  `data`.

La porta definisce l’integrazione indipendentemente dal componente.

| Sezione porta | Contenuto |
|:---|:---|
| Dati | Colonne, record con revisioni, azioni consentite e campi modificabili in linea ( `editable` ), conteggio totale, eco query e impostazioni di colonna stratificate |
| Echo di query | Cosa ha selezionato l’utente, cosa ha applicato o rifiutato l’applicazione, ricerca, ordinamento, finestra e valori persi quando si passa a visualizzazioni |
| Intenzioni | Query, azioni di registrazione, modifiche in linea, riordino dei record, azioni di massa su record selezionati o filtrati, impostazioni personali e condivise, preset e creazione |
| Capacità | L’applicazione dichiara il supporto per le visualizzazioni salvate, le impostazioni di colonna condivisa, le azioni di massa filtrate, le azioni di registrazione, la creazione, le impostazioni di colonna personale, le modifiche in linea e il riordino delle righe. |
| Impostazioni | Livelli  `package`,  `shared`  e  `personal`. Le scritture utilizzano la revisione del livello. Reset scrive un layout vuoto  `{}`  rispetto a tale revisione. |
| Vocabolario delle colonne | Visibilità, ordine, larghezza, larghezza minima, priorità quando lo spazio è limitato e pinning |

Le autorizzazioni arrivano con i dati: ogni record elenca le azioni consentite dall’applicazione per quel record e la vista propone solo queste. La versione corrente è [porta 1.12.0](/ai/ports/simai.dataview-port/1.12.0/port.json) con il relativo [kit di verifica](/ai/ports/simai.dataview-port/1.12.0/kit/manifest.json); accanto sono disponibili le versioni precedenti. L’applicazione dichiara il supporto di una versione della porta dopo aver superato tutti i controlli del relativo kit. Per le regole dell’interfaccia vedi [standard della porta dell’applicazione](/it/guide/standards/map/#porta-dell-host-simai-composite-host-port).

### Richieste ed eventi per il codice della pagina

`changeQuery(patch, reason)` unisce `patch` alla query corrente e richiede l’elenco. In `patch` trovi i campi di `query`: `search`, `filters`, `sort`, `page` e `per_page`. Il valore `reason` viene trasmesso in `payload.reason`, con il valore predefinito `query-change`. Solo i motivi `page-change`, `page-size-change` e `show-more` mantengono `page`; con gli altri si torna alla pagina 1. `search` e `filter` indicano un’azione dell’utente e un errore nella risposta viene annunciato immediatamente. Il campo di ricerca della barra riflette sempre la query, indipendentemente da chi l’ha impostata: dopo `changeQuery({search: 'contratto'})` mostra il termine cercato. `refresh(reason)` ripete la query corrente.

| Evento | `detail` |
|:---|:---|
| `sf-data-view-state` | `{state, message, instance_id}`:  `state`  è  `loading`,  `populated`,  `empty`, o  `error`.  `message`  contiene il testo di caricamento, errore o notifica host per i lettori di schermo. |
| `sf-data-view-answer` | Risposta host a qualsiasi intento:  `{intent, answer, reason, message, data, sequence, effects, instance_id}`. I campi omessi dalla risposta sono assenti. |
| `sf-view-table-column-settings-reset` | `{target: 'personal', tableSettingsKey}`. La vista risponde con  `resetColumnSettings()`. |

### Esempio di collegamento all’applicazione

L’esempio collega `<sf-view>` all’applicazione tramite la porta. Qui l’applicazione è un array di record e poche righe di JavaScript che simulano un ritardo. In una pagina reale `raise()` inoltra le stesse richieste al server e ne restituisce la risposta nello stesso formato. Il selettore sopra la tabella simula dati, accesso negato o errore del server. In caso di rifiuto la vista nasconde righe, paginazione e barra degli strumenti, mostra «Accesso negato» e usa il testo `message` come notifica. Per un errore offre il pulsante «Riprova».

:::example {id="smart-components/table/application" label="Vista dei dati collegata all’applicazione"}
:::

L’adattatore di esempio funziona come segue:

- Dichiara la versione port  `1.12.0`  e le funzionalità  `row-actions`  e  `personal-column-settings`. La vista nasconde funzionalità non dichiarate e non invia i loro intenti.
- Per un intento non supportato restituisce  `unavailable`  con la ragione  `capability-not-provided`. Le risposte alle query, inclusi rifiuti ed errori, riecheggiano la richiesta  `sequence`.
- Per  `query.change`  restituisce  `applied`  con  `data`: colonne, record di pagina,  `total`, echo di query,  `row_actions`  catalogo azioni e impostazioni di colonna con il livello personale.
- Esso inserisce i valori di record direttamente sotto i tasti di colonna:  `{id, revision, actions, name, owner, status, updated_at}`.
- Per  `record.mutate`  restituisce solo record modificati, quindi la vista ridisegna solo quelle righe.
- Per  `settings.save_personal`  controlla  `base_revision`  rispetto alla revisione personale del livello e restituisce  `conflict`  in corrispondenza della mancata corrispondenza.
- Renderizza le date delle celle usando  `formatFieldValue(field, value)`  sullo stesso oggetto (vedi  [Campi per tipo di proprietà](/it/guide/smart-components/field-renderers/) ). Senza di essa la cella mantiene il valore raw  `2026-10-01T09:00:00Z`.

Registrare e interrogare i campi di eco:

| Campo | Contenuto |
|:---|:---|
| `id`, `revision` | Registra ID e revisione. La revisione è inclusa in  `revisions`  per  `record.mutate`. |
| `actions` | Azioni consentite su questo particolare record |
| `<chiave della colonna>` | Valore della cella, con il tipo specificato dalla colonna  `property_type` |
| `echo.search`, `echo.sort`, `echo.page`, `echo.per_page` | Parti della query applicata |
| `echo.filters_chosen`, `echo.filters`, `echo.filters_rejected` | Filtri selezionati, filtri applicati e campi rifiutati |

### Riordinare le righe e scrivere in una cella

La porta 1.11.0 aggiunge entrambe le funzionalità come funzionalità opzionali. Gli host che dichiarano 1.10.0 continuano a funzionare e non sono offerti. Su 1.11.0, abilitali in  `capabilities`.

**Modifica in linea ( `inline-edit` ).** Un record può elencare i tasti di campo che l’utente può modificare in linea in  `editable`. Senza un elenco, nessun campo è modificabile. La visualizzazione imposta  `inline-edit`  sulla tabella e trasforma ogni campo booleano in  `editable`  in una casella di controllo. Selezionando uno si alza  `record.set`:

| Campo | Contenuto |
|:---|:---|
| `record_id` | Registra ID, una stringa o un intero |
| `key` | Chiave campo |
| `value` | Nuovo valore, sia  `true`  che  `false` |
| `revision` | Ultima revisione record osservata |
| `confirm` | Conferma digerire se richiesto dall’host |

L’applicazione rilegge il valore salvato e confronta la revisione. La risposta `applied` può includere in `data.records` il record corrente: in tal caso la vista ridisegna solo quella riga. Se lo omette, la vista richiede di nuovo l’elenco. Se la scrittura influisce su altri record, ad esempio rendendo obbligatorio un campo, l’applicazione può prima rifiutarla con il motivo `confirm_required` e `data.confirm`. La vista chiede conferma e ripete la richiesta con `confirm`. Qualsiasi risposta diversa da `applied` (`conflict`, `refused`, `unavailable`) mantiene nella cella il valore salvato nel record.

**Riordinamento delle righe ( `row-reorder` ).** Questo vale solo per le liste piatte. Le mosse degli alberi usano  `node.move`. La vista imposta  `row-reorder`  sulla tabella, mostra immediatamente il nuovo ordine e solleva  `record.reorder`:

| Campo | Contenuto |
|:---|:---|
| `record_ids` | ID record spostati in ordine di trascinamento, almeno uno, senza duplicati |
| `before` | Registrare da inserire prima, o  `null`  per la fine |
| `revision` | Revisione del primo record spostato |
| `confirm` | Conferma digerire se richiesto dall’host |

Una risposta  `applied`  può includere record spostati in  `data.records`. Altrimenti la vista ricarica l’elenco. Qualsiasi altra risposta, come  `conflict`  con la revisione corrente, ripristina l’ordine precedente.

Il kit di conformità alla porta 1.12.0 ha 44 casi. Tre modifiche in linea di copertina che restituiscono un record, modifiche confermate e riordino contro una revisione stantia.  `query-answer-names-its-sequence`  controlla che una risposta di query identifichi il suo  `sequence`.

### Verifica sul server

Riconvalida ID record, azioni, ordinamento, filtri e limiti sul server anche quando il componente li ha forniti.

```js
const table = document.querySelector('sf-view-table');
table.setDataState('loading');
const page = await api.listProjects({sort: table.getSort()});
table.setTableData({columns: page.columns, rows: page.rows});
table.setDataState('auto');

table.addEventListener('sf-view-table-apply', async (event) => {
  const {action, ids, revisions} = event.detail;
  await api.runAction(action, ids, revisions);
});
```

## Accessibilità

- La tabella è una regione denominata ( `role="region"` ). Impostare  `aria-label`  per identificare la raccolta.  `<sf-view>`  richiede il proprio nome.
- Ogni azione e menu solo icona ha un nome accessibile.  `Escape`  chiude menu, filtri e finestre di dialogo e ripristina la messa a fuoco sul grilletto.
- Utilizzare  `ArrowLeft`  e  `ArrowRight`  sul pulsante di ridimensionamento della colonna per cambiarne la larghezza.
- L’albero è una tabella con ruolo  `treegrid`. Le righe espongono il loro livello, la posizione tra fratelli e lo stato espanso. Su una riga,  `ArrowRight`  espande un nodo collassato e  `ArrowLeft`  collassa un nodo espanso. Il pulsante è chiamato Expand o Collapse.
- I pulsanti delle icone della barra degli strumenti hanno nomi accessibili e Filter annuncia anche il numero di condizioni attive.
- L’aggiornamento dei dati mantiene la messa a fuoco. Il caricamento viene annunciato come stato e un errore come messaggio urgente.
- Per schermi ristretti, regola la visibilità e la priorità delle colonne preservando il testo leggibile e le dimensioni di destinazione utilizzabili.

## Riferimento API

Questo riferimento proviene dal componente manifesta nel pacchetto  `view`, release  `view-576ff3348e33`, costruito sulla versione di Framework  `ui-da57c86bfa12`. Si aggiorna con la versione. Per correggere una descrizione, aggiornare il manifesto.

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `search-placeholder` corrisponde `searchPlaceholder`. La proprietà di `template` si chiama `templateName`.

### `<sf-view>`

| | |
|:---|:---|
| Tag | `<sf-view>` |
| Scopo | Visualizzazione dei dati gestita da elementi con una barra degli strumenti, un’area di contenuto e una paginazione attorno a una porta dati dedicata. |
| Contratto | `smart.view`, versione  `1.41.1` |
| Distribuzione | `view`  pacchetto ( `SF_BOOT_CONFIG.packages.view` ) |
| [Ciclo di vita](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. L’API può cambiare tra le versioni. |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | `host-required` |
| Placeholder prima che lo script venga caricato | Il server scrive  `data-sf-skeleton="rows"`  e rende il proprio scheletro mentre i dati vengono caricati (vedi  [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice) ). |

#### Attributi

- `template`   `string`. Default:  `default`. Nome del modello di rendering.  `default`  è integrato.
- `root-class` — `string`. Svuotare per impostazione predefinita. Classi CSS personalizzate per l’elemento reso.
- `root-style` — `string`. Vuoto per impostazione predefinita. Stili personalizzati per l’elemento reso, ad esempio  `max-width: 20rem`.
- `chrome` — `string`, valore predefinito `toolbar pagination select settings`. Indica, separandole con spazi, le parti visibili dell’elenco. `toolbar` e `pagination` appartengono all’elemento; `select` e `settings` corrispondono alle due colonne di servizio della tabella. Le caselle di controllo alimentano la barra delle azioni di gruppo; la colonna con l’ingranaggio apre le impostazioni. L’elenco incorporato non le include di sua iniziativa. Il valore vuoto omette tutte queste parti, ad esempio se l’elemento contenitore fornisce già l’intestazione. Il consumatore può così richiedere anche la sola selezione. `status` non compare fra le parti facoltative: un errore di caricamento deve restare distinguibile da un elenco vuoto. Da `sf-view` 1.32.0 si possono scegliere le parti interne alle righe: `search`, `filter` (con segnalibro e campi) e `look` («Vista» e «Colonne» nella tabella) in `toolbar`; `page-size` per il numero di righe per pagina in `pagination`. Se non nomini alcuna parte interna restano tutte, per compatibilità. Se ne nomini almeno una, vengono mostrate solo quelle indicate. Ad esempio `chrome="toolbar search pagination"` mostra solo la ricerca nell’intestazione e omette la scelta delle righe per pagina nel piè di pagina. Puoi passare lo stesso elenco nel documento della vista come `head.chrome` (solo le parti) o tramite `view.chrome = [...]` o `view.setChrome([...])`. Se l’applicazione non fornisce campi filtrabili, «Filtro» resta nascosto.
- `head` — `string`, inizialmente vuoto. Valori: vuoto o `list`. Se vuoto, la tabella usa la propria barra degli strumenti. `list` attiva l’intestazione dell’elenco. La prima riga contiene titolo, menu delle viste, modalità tramite `sf-segmented`, «Colonne» nella tabella, «Vista» e il menu ⋯ quando `describe().permissions` lo consente. La seconda offre «Filtro» con segnalibro, campi, «Cancella», ricerca larga fino a 20rem e «Crea» con menu. Sul telefono la modalità passa a un menu con icona; l’intestazione mostra «Filtro», ricerca e «+». I campi dei filtri scorrono orizzontalmente su una riga e le finestre si aprono dal basso. L’intestazione appare quando `chrome` include `toolbar`. In questo caso la tabella nasconde la propria barra e l’ingranaggio ma mantiene il menu di riga.
- `heading` — `string`. Vuoto per impostazione predefinita. Nome elenco nella riga del titolo dell’intestazione di elenco ( `head="list"` ). Defaults to the view’s  `aria-label`.
- `row-cap`   `integer`. Default:  `0`. Valori: 0 o superiore. Le righe massime visualizzate in un elenco incorporato. Se le righe sono nascoste, Mostra tutto appare sotto. Zero è illimitato, come in una pagina di elenco. Questo limita le righe da una pagina già caricata indipendentemente dalla paginazione dell’applicazione tramite  `page-size`.
- `expected-columns` — `integer`, valore predefinito `4`, minimo 1. Numero di colonne del segnaposto prima della prima risposta dell’applicazione. Definisce solo la forma del segnaposto: le colonne effettive arrivano nella risposta. La pagina o il server che presenta la raccolta conosce il numero corretto. Indicarlo evita che l’elenco si sposti quando arrivano i dati.
- `list-shape` — `string`, inizialmente vuoto. L’applicazione indica la forma del record nell’elenco compatto su telefono specificando il numero di righe di ciascuna parte, a partire dal titolo, separato da spazi o virgole. Ad esempio «1 1 2 1» significa titolo su una riga e tre campi, di cui il secondo su due righe. Il segnaposto usa queste dimensioni per evitare spostamenti quando arrivano i dati. Con il valore vuoto il titolo e i campi `list-fields` occupano una riga ciascuno: va bene per valori lunghi una frase. I valori brevi, come stato, importo e città, vengono affiancati a gruppi di due o tre. Per un titolo e tre campi brevi su due righe, indica «1 1 1»: a 390 px il record occupa 85 px anziché i 109 del segnaposto predefinito. Sono ammesse fino a 12 parti da 1–8 righe. `resource` indica la riga di un elenco di risorse con titolo e sottotitolo. Gli altri valori equivalgono all’assenza di un suggerimento. La vista legge l’impostazione da sé oppure dal proprio `sf-view-table`.
- `port-owner` — `string`, inizialmente vuoto. Identifica il componente composito che incorpora l’elenco. Viene trasmesso nella richiesta alla porta così l’applicazione sa a quale interazione rispondere. Il valore identifica il componente composito e può quindi rimanere lo stesso quando l’elenco viene inserito altrove.
- `port-record` — `string`. Vuoto per impostazione predefinita. Record mostrato dal composito contenente, incluso nella query della porta dell’applicazione.
- `port-group` — `string`. Vuoto per impostazione predefinita. Raggruppare all’interno del composito rappresentato da questo elenco, incluso nella query della porta dell’applicazione.
- `size`   `string`. Default:  `1`. Valori:  `1/2`,  `1`. Dimensione del pulsante e del campo, utilizzato anche dalla tabella, dalla paginazione e dalla barra di selezione:  `1`  o dal compatto  `1/2`  utilizzato nelle interfacce di amministrazione.
- `layout` — `string`, predefinito `auto`. Valori: `auto`, `table`, `list`, `board`, `cards` e `calendar`. `auto` mostra una tabella quando c’è spazio e un elenco sotto `list-below`. Anche `table` e `list` vengono trasmessi alla tabella. `board` usa le colonne di `sf-view-board` (`kanban` equivale a `board`); `cards` usa la griglia di `sf-view-cards`; `calendar` visualizza mese, settimana, giorno o elenco tramite `sf-view-calendar`. Se l’applicazione imposta `layout` direttamente sulla tabella, il valore viene conservato. Una vista incorporata senza barra e senza questo attributo continua a usare una tabella.
- `layout-switch`   `boolean`. Default:  `false`. Interruttore elenco/tabella nella barra degli strumenti della tabella ( `layout-switch`  su  `sf-view-table` ). La scelta viene salvata in  `preferences-key`  e nelle impostazioni di visualizzazione salvate ( `settings.layout` ) e ripristinata quando la visualizzazione si apre. Sotto  `list-below`, viene visualizzato solo l’elenco. Una visualizzazione senza barra degli strumenti non ha interruttore.
- `list-below`   `number`. Default:  `600`. Larghezza del contenitore della tabella in pixel sotto il quale  `auto`  visualizza un elenco ( `list-below`  su  `sf-view-table` ). Inoltrato quando impostato.
- `quick-actions` — `string`. Vuoto per impostazione predefinita. Fino a tre ID azione riga da visualizzare come pulsanti icona ( `quick-actions`  su  `sf-view-table` ). Le azioni rimanenti vanno in Altro. Gli ID provengono dalle azioni di riga dell’applicazione e dalle icone da  `row_actions`.
- `row-open`   `string`. Default:  `title`. Valori:  `title`,  `row`.  `row`: cliccando una riga al di fuori dei controlli si apre il record tramite  `record.open`, come il link al titolo ( `row-open`  su  `sf-view-table` ).
- `column-search-placeholder` — `string`. Vuoto per impostazione predefinita. Inoltrato come colonna-ricerca-placeholder alla tabella. Defaults to its label in the page language.
- `column-search-empty-text` — `string`. Vuoto per impostazione predefinita. Inoltrato come testo vuoto di ricerca di colonna alla tabella. Defaults to its label in the page language.
- `column-move-label` — `string`. Vuoto per impostazione predefinita. Inoltrato come etichetta di spostamento di colonna alla tabella. Defaults to its label in the page language.
- `filter-apply-text` — `string`. Vuoto per impostazione predefinita. Inoltro come testo-filtro-applicazione alla tabella. Defaults to its label in the page language.
- `show-more-text` — `string`. Vuoto per impostazione predefinita. Inoltro come testo-mostra al componente di paginazione. Defaults to its label in the page language.
- `selected-label` — `string`. Vuoto per impostazione predefinita. Inoltro come etichetta selezionata al componente di paginazione. Defaults to its label in the page language.
- `total-label` — `string`. Vuoto per impostazione predefinita. Inoltro come etichetta totale al componente di paginazione. Defaults to its label in the page language.
- `pages-label` — `string`. Vuoto per impostazione predefinita. Inoltro come etichetta di pagine al componente di paginazione. Defaults to its label in the page language.
- `first-label` — `string`. Vuoto per impostazione predefinita. Inoltro come prima etichetta al componente di paginazione. Defaults to its label in the page language.
- `previous-label` — `string`. Vuoto per impostazione predefinita. Inoltro come etichetta precedente al componente di paginazione. Defaults to its label in the page language.
- `page-label` — `string`. Vuoto per impostazione predefinita. Inoltro come etichetta di pagina al componente di paginazione. Defaults to its label in the page language.
- `next-label` — `string`. Vuoto per impostazione predefinita. Inoltro come etichetta successiva al componente di paginazione. Defaults to its label in the page language.
- `last-label` — `string`. Vuoto per impostazione predefinita. Inoltro come ultima etichetta al componente di paginazione. Defaults to its label in the page language.
- `page-field-label` — `string`. Vuoto per impostazione predefinita. Inoltro come etichetta di campo pagina al componente di paginazione. Defaults to its label in the page language.
- `action-choose-label` — `string`. Vuoto per impostazione predefinita. Inoltro come etichetta action-chose al componente pagination. Defaults to its label in the page language.
- `actions-label` — `string`. Vuoto per impostazione predefinita. Inoltro come etichetta delle azioni al componente di paginazione. Defaults to its label in the page language.
- `actions-region-label` — `string`. Vuoto per impostazione predefinita. Inoltro come etichetta di regione-azione al componente di paginazione. Defaults to its label in the page language.
- `clear-selection-label` — `string`. Vuoto per impostazione predefinita. Inoltrato come etichetta di selezione chiara al componente di paginazione. Defaults to its label in the page language.
- `page-size-label` — `string`. Vuoto per impostazione predefinita. Inoltro come etichetta di dimensioni pagina al componente di paginazione. Defaults to its label in the page language.
- `pagination-aria-label` — `string`. Vuoto per impostazione predefinita. Inoltro come etichetta aria al componente di paginazione. La visualizzazione stessa dell’etichetta aria indica la visualizzazione.
- `paging` — `string`, per impostazione predefinita `both`, valori: `pages`, `more`, `both`, `endless`. Il modo in cui le righe della tabella vengono visualizzate pagina dopo pagina: `pages` (solo i numeri di pagina), `more` («Mostra altro» per tutta la larghezza sotto l’ultima riga), `both` (un pulsante, sotto il quale sono visualizzati i numeri di pagina e accanto «1–20 da 48»; per impostazione predefinita), `endless` (la pagina successiva viene caricata quando si raggiunge la fine dell’elenco; disponibile, ma per le tabelle non è consigliato). La scelta dell’utente nella sezione «Visualizzazione» viene memorizzata per ogni tipo; `layouts.table.paging` il tipo è più importante di questo attributo.
- `preferences-key`   `string`. Svuota per impostazione predefinita. Chiave per la visualizzazione personale di questo elenco ( SF.Preferences,  `sf-table/<key>` ): layout della tabella, ordine di ordinamento e dimensione della pagina. Applicato prima della prima pittura e query. Di solito il nome della raccolta.
- `accept-files`   `boolean`. Default:  `false`. Consente la rimozione di file desktop. La vista mostra una zona di rilascio durante il trascinamento ed emette  sf-data-view-files-drop — files — in drop. L’applicazione carica i file.
- `collection`   `string`. Vuoto per impostazione predefinita. ID raccolta applicazioni. Fornisce la chiave di preferenza di visualizzazione predefinita (component.json settings.collection).
- `current`   `string`. Vuoto per impostazione predefinita. ID del record aperto sulla pagina. La sua riga ha  `aria-current`. Impostazione di questo valore non emette alcun evento (component.json settings.current).
- `record-card`   `string`. Vuoto per impostazione predefinita.  `id`  del pannello  `sf-view-properties`  della pagina. I record aperti dall’elenco o dalla scheda appaiono lì accanto all’elenco. La navigazione segue l’ordine di visualizzazione ( `recordBeside` ) e la chiusura ripristina la messa a fuoco. Quando vuoto, utilizza il  `record.open`  dell’host.
- `aria-label` — `string`. Default:  `Vista dei dati`.
- `bulk-actions` — `array`.
- `first-answer` — `object`.

#### Proprietà nel documento di layout

Un nodo  `smart.view`  in un  [documento di layout](/it/guide/layouts/building/smart-component/)  ( `simai.composition.document.v1` ) accetta quanto segue:

- Proprietà: `template`, `chrome`, `head`, `heading`, `row-cap`, `expected-columns`, `list-shape`, `port-owner`, `port-record`, `port-group`, `size`, `layout`, `layout-switch`, `list-below`, `quick-actions`, `row-open`, `list-roles`, `column-search-placeholder`, `column-search-empty-text`, `column-move-label`, `filter-apply-text`, `show-more-text`, `selected-label`, `total-label`, `pages-label`, `first-label`, `previous-label`, `page-label`, `next-label`, `last-label`, `page-field-label`, `action-choose-label`, `actions-label`, `actions-region-label`, `clear-selection-label`, `page-size-label`, `pagination-aria-label`, `paging`, `preferences-key`, `accept-files`, `collection`, `current`, `record-card`, `aria-label`.

Utilizzare gli stessi valori e tipi degli attributi corrispondenti. Fornire stringhe come stringhe, ad esempio  `"size": "1"`. Un numero come  `1`  viene rifiutato con  `schema_enum`  o  `schema_type`. Usare  `true`  o  `false`  per i booleani.

#### Metodi

- `refresh(args?: object|string)` — Restituisce  `object`. Richiede il risultato corrente impostato con un nuovo numero di sequenza.
- `changeQuery(args: object)` — Restituisce  `object`. Cambia ricerca, filtri, ordinamento o la finestra richiesta.
- `openView(args: object|string)` — Restituisce  `object`. Apre una visualizzazione salvata.
- `saveView(args: object)` — Restituisce  `object`. Salva una vista personale o condivisa usando view.save o view.save_shared sulla porta 1.1.0 o successiva. Lancia TypeError senza chiave ed etichetta o per un livello non supportato.
- `deleteView(args: object|string)` — Restituisce  `object`. Elimina una visualizzazione salvata.
- `applyUnderFilter(args: object)` — Restituisce  `object`. Applica un’azione di bulk.apply_under_filter confermata a tutti i record corrispondenti ai filtri correnti. Lancia TypeError se confirmatedTotal differisce dal totale corrente.
- `resetColumnSettings()` — Restituisce  `object`. Reimposta il layout della colonna dell’utente scrivendo un livello personale vuoto rispetto alla sua revisione. L’applicazione fornisce i valori predefiniti.
- `clearSelection()` — Restituisce  `object`. L’azione  `clear-selection`.
- `notify(args: object)` — Restituisce  `object`. Mostra una notifica sulla scheda o la cancella con testo vuoto. Rifiuti, conflitti e indisponibilità dell’applicazione lo mostrano automaticamente.
- `applyProjection(data: object)` — Restituisce  `null`. Visualizza la risposta dell’applicazione in tutti e tre gli slot.
- `saveColumnSettings(columnSettings: object, options?: object)` — Restituisce  `object`. Scrive le impostazioni personali o condivise delle colonne contro la loro revisione tramite  `settings.save_personal`  o  `settings.save_shared`. Utilizza la revisione di base fornita, quindi la revisione del livello, quindi la revisione dell’obiettivo della porta. In conflitto, legge  `current_revision`  e le colonne del livello accanto a  `answer`, come richiesto da  `simai.dataview-port`  1.12.0. Legge anche  `data.current_revision`  e  `data.column_settings`. Senza una revisione nella risposta al conflitto, ricarica.
- `setHostPort(host: object)` — Restituisce  `object`. Collega un adattatore specifico per l’applicazione.
- `updateRecord(id: string|integer, patch?: object)` — Restituisce  `boolean`. Sostituisce una riga localmente senza richiesta. Le risposte contenenti solo record utilizzano automaticamente questo percorso.
- `expandNode(id: string|integer)` – restituisce `object`. Apre un nodo che, secondo l’applicazione, ha figli: basati su ciò che è già presente nella rappresentazione, o tramite una richiesta all’applicazione tramite tree.expand.
- `collapseNode(id: string|integer)` — Restituisce  `null`. Contrassegna un nodo aperto localmente.
- `loadMoreNodes(parent: string|integer|null, cursor?: string|null)` — Restituisce  `object`. Carica la pagina successiva a un livello: i nodi radice usano una query, i bambini usano tree.expand con il cursore padre.
- `openMoveDialog(record: object)` — Restituisce  `object`. Richieste di destinazioni consentite tramite node.target, consente all’utente di sceglierne una e sposta il record tramite node.move.

#### Eventi

Tutti gli eventi vengono attivati sull’elemento e sulla bolla. Vedere  [Nomi e vocabolario comune](/it/guide/smart-components/names/)  per i verbi utilizzati nei nomi degli eventi. Gli eventi degli elementi di base condivisi sono elencati in  [Modello del componente → Interfaccia di base](/it/guide/smart-components/model/#interfaccia-di-base).

- `sf-view-open`   `detail`:  `{ id: any }`. L’azione di riga di visualizzazione richiede l’apertura di  `{id}`. Questa richiesta è annullabile. Se accettata, è seguita dal  `record.open`  dell’applicazione.
- `sf-view-deleted`   `detail`:  `{ ids: array }`. Notifica dopo una cancellazione riuscita:  `{ids}`.
- `sf-view-answer` — `detail`: `{ intent: string, answer: string, reason?: string, message?: string, data?: object, sequence?: integer, effects?: array, instance_id: string }`. L’evento viene emesso dopo ogni risposta che determina il comportamento della vista, comprese quelle generate dalla vista stessa quando manca la porta, la funzionalità non è dichiarata o l’azione non è consentita. La pagina può così conoscere gli esiti senza avvolgere la porta. L’evento trasmette l’intero oggetto risposta dell’applicazione, inclusi i campi aggiuntivi.
- `sf-view-state`   `detail`:  `{ state: string, message: string, instance_id: string }`. Si accende su ogni cambiamento di stato dei dati (caricamento, popolamento, vuoto, errore), con il testo annunciato dalla regione in tempo reale per le pagine che visualizzano lo stato altrove.
- `sf-view-tree`   `detail`:  `{ intent: string, payload?: object }`. Intenzioni dichiarate della porta ad albero,  `{intent, payload}`. L’eredità  `sf-table-tree-intent`  si accende una volta fino al 2027-01-01 (aliases.json).
- `sf-view-files-drop`   `detail`:  `{ files: array }`. I file desktop sono stati eliminati in una vista con file di accettazione. L’applicazione li carica indipendentemente dalla porta.
- `sf-pagination-count`   `detail`:  `{ component: object, tagName: string, template: string, reason: string, current: integer, pageSize: integer }`. La paginazione richiede un conteggio totale, l’ultima pagina o un’azione filtrata mentre il conteggio non è noto. La visualizzazione genera query.count. L’applicazione non deve gestire questo evento.
- `sf-view-save` — `detail`: `{ kind?: any, key: string, label: string, revision?: string|integer, roles?: object }`. La pagina emette l’evento sulla vista per salvare una vista condivisa (vocabolario 1.1.5, sezione 9 di `save`, `kind: view`; porta 1.1.0 o successiva). La vista invia `view.save_shared` con la chiave e il nome contenuti nei dati dell’evento, senza modificare i dati delle altre viste. I nomi precedenti `sf-view-saved-view-intent` e `sf-data-view-saved-view-intent` restano disponibili fino al 1° gennaio 2027 e sono segnalati in `SF.deprecations`.
- `sf-table-action-intent`   `detail`:  `{ action_id: string, record_ids: array }`. Evento della tabella gestito dalla vista: è stata selezionata un’azione di riga o di massa. La vista controlla le azioni consentite della riga e invia record.open (visualizza), record.mutate (singola riga) o bulk.apply_selected con revisioni. Tree sposta aprire il picker di destinazione e la creazione di albero invia view.create_record.
- `sf-table-column-settings-change`   `detail`:  `{ reason: string, columnSettings: object, tableSettingsKey: string, target?: string, base_revision?: string|number }`. Evento della tabella gestito dalla vista: una colonna è stata ridimensionata, riordinata, appuntata o nascosta. La vista scrive settings.save_personal. La sua tabella non invia target e non offre selettore di livelli. Il codice pagina salva il livello condiviso tramite saveColumnSettings(settings, — shared: true — ).
- `sf-table-column-settings-reset`   `detail`:  `{ target: string, tableSettingsKey: string|null }`. Evento della tabella gestito dalla vista: l’utente ha richiesto colonne predefinite. La visualizzazione richiama resetColumnImpostazioni per scrivere un livello personale vuoto rispetto alla sua revisione. L’applicazione fornisce le impostazioni predefinite.
- `sf-table-create-intent`   `detail`:  `{ item: string|null }`. Evento della tabella gestito dalla vista: è stata selezionata la creazione o un elemento nel menu. Invia view.create_record con dettagli invariati.
- `sf-table-query-intent`   `detail`:  `{ reason: any, context: object, sequence: integer }`. Evento della tabella gestito dalla visualizzazione: la porta di input contestuale della tabella è cambiata. La visualizzazione si ricarica utilizzando il proprio numero di query.change e sequenza.
- `sf-table-template-delete`   `detail`:  `{ key: string }`. Evento della tabella gestito dalla vista: un preset salvato è stato eliminato nella scheda Preset. Invia view.delete con la sua chiave, una volta per preset.
- `sf-table-template-save`   `detail`:  `{ templates: array }`. Evento della tabella gestito dalla vista: sono stati salvati i preset dei filtri (dettaglio — templates — ). Ogni preset con una chiave diventa un saveView separato (visualizza.salva) usando chiave, etichetta, revisione, livello, ruoli, layout e impostazioni. Le voci senza una chiave vengono saltate.
- `sf-table-template-select`   `detail`:  `{ key: string }`. Evento della tabella gestito dalla vista: nella scheda Preset è stato applicato un predefinito diverso. Invia view.open con la sua chiave e ripristina i campi filtro salvati.
- `sf-host-port-request`   `detail`:  `{ component?: object, context?: object }`. Richiede una porta dell’applicazione dalla pagina una volta per ogni connessione mentre non è collegata. I componenti che accettano  `setHostPort`  seguono questa convenzione in modo che un componente incorporato non debba individuare l’elemento e chiamare un metodo. Rispondi chiamando  `setHostPort`  sull’obiettivo dell’evento immediatamente o successivamente.
- `sf-view-list-open`   `detail`:  `{ reason: "row-cap", query: object }`. Richiede l’elenco completo quando un limite di riga nasconde alcuni record. Include la query in modo che l’applicazione possa aprire la visualizzazione completa con gli stessi record. Il componente non costruisce un URL.
- `sf-table-cell-set`   `detail`:  `{ id: string|integer, key: string, value: any, revision: string|integer|null }`. Evento della tabella gestito dalla vista: è stata attivata una casella di controllo cella. Invia record.set tramite simai.dataview-port 1.11.0 (modifica in linea) con record_id, chiave, valore e revisione. Ripristina la casella di controllo se la risposta non viene applicata.
- `sf-table-rows-reorder`   `detail`:  `{ ids: array, before: string|null, order: array }`. Evento della tabella gestito dalla vista: le righe sono state riordinate con il trascinamento. La visualizzazione mostra immediatamente il nuovo ordine e invia record.reorder tramite simai.dataview-port 1.11.0 (row-reorder). Il rifiuto o il conflitto ripristina l’ordine precedente.
- `sf-view-display-change`   `detail`:  `{ kind: "table" | "board" | "cards" | "calendar" | "list" | "tree", previous: string }`. Selezione cancellabile di una nuova modalità di visualizzazione nell’intestazione di elenco ( `head="list"` ). A meno che non venga annullata, la vista scrive  `data-display`, cambia layout ( `switchLayout`: tabella — scheda, preserva selezione e scheda di registrazione) e richiede il nuovo layout dall’host una volta con  `query.view {id, type}`. Le modalità non supportate sono disabilitate.
- `sf-view-settings-open`   `detail`:  `{ id: "rights" | "export" | "record-field-add" }`. L’intestazione dell’elenco richiedeva un’impostazione gestita dall’host: autorizzazioni di accesso o esportazione in ” — ” o Aggiungi campo nelle impostazioni del campo di record. L’host apre la pagina richiesta.

#### Accessibilità

- Ruolo: regione ( `region` ).
- Nome accessibile: obbligatorio.
- Chiavi: controlli di modulo standard e componenti nidificati.
- Focus: l’aggiornamento dei dati preserva l’attenzione.

#### Markup minimo

```html
<sf-view aria-label="Record"><sf-view-table slot="content" aria-label="Record"></sf-view-table><sf-pagination slot="pagination"></sf-pagination></sf-view>
```

#### Origine

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view/rule.js#name=cl-view`

### `<sf-view-table>`

| | |
|:---|:---|
| Tag | `<sf-view-table>` |
| Scopo | Visualizzazione completa della raccolta supportata dal server con ricerca, filtri, impostazioni della tabella, azioni di riga e di massa e impaginazione. |
| Contratto | `smart.view-table`, versione  `1.40.1` |
| Distribuzione | `view`  pacchetto ( `SF_BOOT_CONFIG.packages.view` ) |
| [Ciclo di vita](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. L’API può cambiare tra le versioni. |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | `host-required` |
| Placeholder prima che lo script venga caricato | Il server scrive  `data-sf-skeleton="rows"`  e rende il proprio scheletro mentre i dati vengono caricati (vedi  [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice) ). |

#### Attributi

- `template`   `string`. Default:  `default`. Valori:  `default`. Nome del modello di rendering.  `default`  è integrato.
- `root-class` — `string`. Svuotare per impostazione predefinita. Classi CSS personalizzate per l’elemento reso.
- `root-style` — `string`. Vuoto per impostazione predefinita. Stili personalizzati per l’elemento reso, ad esempio  `max-width: 20rem`.
- `selectable` — `boolean`. Default:  `true`.
- `settings` — `boolean`. Default:  `true`.
- `actions` — `boolean`. Default:  `true`.
- `row-actions` — `boolean`. Default:  `true`.
- `creatable`   `boolean`. Default:  `true`. Crea e il suo menu di tipi all’interno di  `actions`. La visualizzazione dei dati lo disabilita per la porta 1.10.0 host senza  `create-record`. Questa impostazione di tabella legacy ora appartiene al contenitore ( `sf-view`,  `sf-pagination`,  `sf-bulk-actions` ). Rimane disponibile fino al 2027-01-01. Una tabella standalone riporta il suo utilizzo una volta in  `SF.deprecations`.
- `filter-templates`   `boolean`. Default:  `true`. Salva filtro come pulsante predefinito. La visualizzazione dati lo disabilita quando l’host non memorizza le visualizzazioni salvate. Questa impostazione della tabella legacy ora appartiene al contenitore ( `sf-view`,  `sf-pagination`,  `sf-bulk-actions` ). Rimane disponibile fino al 2027-01-01. Una tabella standalone riporta il suo utilizzo una volta in  `SF.deprecations`.
- `settings-menu`   `boolean`. Default:  `true`. Ingranaggio nell’intestazione della colonna delle impostazioni che apre le impostazioni della colonna. Senza di essa la colonna contiene ancora il menu di ogni riga. La visualizzazione dei dati lo disabilita per gli host di porta 1.10.0 senza  `personal-column-settings`.
- `pagin`   `boolean`. Default:  `false`. Impostazione della tabella legacy ora gestita dal contenitore ( `sf-view`,  `sf-pagination`,  `sf-bulk-actions` ). Supportato fino al 2027-01-01. Le tabelle standalone ne riportano l’utilizzo una volta in  `SF.deprecations`.
- `filter-text`   `string`. Impostazione della tabella legacy ora gestita dal contenitore ( `sf-view`,  `sf-pagination`,  `sf-bulk-actions` ). Supportato fino al 2027-01-01. Le tabelle standalone ne riportano l’uso una volta in  `SF.deprecations`.
- `clear-text`   `string`. Impostazione della tabella legacy ora gestita dal contenitore ( `sf-view`,  `sf-pagination`,  `sf-bulk-actions` ). Supportato fino al 2027-01-01. Le tabelle standalone ne riportano l’uso una volta in  `SF.deprecations`.
- `search-placeholder`   `string`. Impostazione della tabella legacy ora gestita dal contenitore ( `sf-view`,  `sf-pagination`,  `sf-bulk-actions` ). Supportato fino al 2027-01-01. Le tabelle standalone ne riportano l’uso una volta in  `SF.deprecations`.
- `create-text`   `string`. Impostazione della tabella legacy ora gestita dal contenitore ( `sf-view`,  `sf-pagination`,  `sf-bulk-actions` ). Supportato fino al 2027-01-01. Le tabelle standalone ne riportano l’uso una volta in  `SF.deprecations`.
- `pagination-total`   `integer`. Default:  `10`. Valori: 0 o superiore. Impostazione della tabella legacy ora gestita dal contenitore ( `sf-view`,  `sf-pagination`,  `sf-bulk-actions` ). Supportato fino al 2027-01-01. Le tabelle autonome ne riportano l’uso una volta in  `SF.deprecations`.
- `pagination-page-size`   `integer`. Default:  `10`. Valori: 1 — 100. Impostazione della tabella legacy ora gestita dal contenitore ( `sf-view`,  `sf-pagination`,  `sf-bulk-actions` ). Supportato fino al 2027-01-01. Le tabelle autonome ne riportano l’utilizzo una volta in  `SF.deprecations`.
- `page-sizes`   `string`. Default:  `10,20,30,40`. Impostazione della tabella legacy ora gestita dal contenitore ( `sf-view`,  `sf-pagination`,  `sf-bulk-actions` ). Supportato fino al 2027-01-01. Le tabelle standalone ne riportano l’utilizzo una volta in  `SF.deprecations`.
- `context-menu-columns` — `integer`, valore predefinito `1`, intervallo da 1 a 4. Indica in quante colonne il menu delle impostazioni distribuisce le voci. Il menu usa una colonna finché l’applicazione non ne richiede altre. In precedenza il menu leggeva direttamente il valore, perciò non riceveva né il valore predefinito dichiarato né quello specificato dall’applicazione.
- `remember-widths`   `boolean`. Default:  `false`. Ricorda le larghezze delle colonne come visualizzazione personale ( SF.Preferences  sotto la chiave delle preferenze o la chiave delle impostazioni della tabella) quando l’applicazione non le memorizza. Fare doppio clic su un bordo della colonna per cancellarne la larghezza.
- `table-settings-key` — `string`. Vuoto per impostazione predefinita. Lunghezza minima: 1. Chiave che identifica le impostazioni salvate della tabella. Vuoto ricade sull’ID elemento, quindi sull’ID istanza, mantenendo separate le impostazioni di ogni tabella. Una chiave predefinita condivisa sovrascriverebbe le impostazioni di altre tabelle.
- `data-state`   `string`. Default:  `auto`. Valori:  `auto`,  `loading`,  `ready`,  `populated`,  `empty`,  `error`.
- `loading-text` — `string`.
- `empty-text` — `string`.
- `empty-description` — `string`. Vuoto per impostazione predefinita.
- `error-text` — `string`.
- `retry-text` — `string`.
- `toolbar`   `boolean`. Default:  `true`. Mostra la barra degli strumenti integrata. Un composito può fornire il proprio slot per la barra degli strumenti. Questa impostazione della tabella legacy ora appartiene al contenitore ( `sf-view`,  `sf-pagination`,  `sf-bulk-actions` ). Rimane disponibile fino al 2027-01-01. Una tabella standalone riporta il suo utilizzo una volta in  `SF.deprecations`.
- `stripes`   `boolean`. Default:  `false`. Alternando righe per un ampio rapporto di sola lettura, scelto dal suo autore. Impostazioni di aspetto personale non offrono più questa opzione. La tabella fornisce i propri divisori di riga, riempimento hover e riempimento selezione.
- `pin-column-label` — `string`. Etichetta e suggerimento per la colonna Pin.
- `unpin-column-label` — `string`. Etichetta e suggerimento per la colonna Unpin.
- `column-move-label` — `string`. Nome accessibile per la maniglia di riordino della colonna nelle impostazioni. L’etichetta della colonna è aggiunta.
- `column-search-placeholder`   `string`. Nome del segnaposto e accessibile del campo di ricerca sopra l’elenco delle impostazioni della colonna.
- `column-search-empty-text`   `string`. Messaggio mostrato al posto dell’elenco delle impostazioni della colonna quando non corrispondono campi.
- `vertical-scroll`   `string`. Default:  `self`. Valori:  `self`,  `page`. Scegliere se la tabella o la pagina scorre verticalmente. Accetta una delle due stringhe.
- `filter-apply-text`   `string`. Finestra di dialogo Filtro Applica etichetta. Con una bozza, l’etichetta include il numero di condizioni che cambierebbero. Questa impostazione della tabella legacy appartiene al contenitore ( `sf-view`,  `sf-pagination`,  `sf-bulk-actions` ). Supportato fino al 2027-01-01. Le tabelle standalone ne riportano l’uso una volta in  `SF.deprecations`.
- `layout` — `string`, per impostazione predefinita `auto`, valori: `auto`, `table`, `list`. Il modo in cui vengono visualizzate i record: tabella, elenco compatto di registrazioni o `auto` (per impostazione predefinita, a partire dalla versione 1.19.0) — tabella, finché il contenitore della tabella non raggiunge `list-below` pixel, e elenco successivamente. `table` mantiene la tabella a qualsiasi larghezza; in un’area stretta, viene scorrevole lateralmente, e la prima colonna si posiziona all’inizio. Con `layout-switch`, il primo passaggio è la selezione della persona.
- `layout-switch` — `boolean`, predefinito `false`. Selettore tra elenco e tabella quando `sf-segmented` lo consente. La scelta viene salvata con le impostazioni della tabella (`preferences-key`, `table-settings-key` o `remember-widths`, altrimenti per la pagina) e con quelle della vista salvata. Con il selettore attivo `layout="table"` equivale a `auto`. Sotto `list-below` è disponibile solo l’elenco e il selettore viene nascosto. Questa impostazione della tabella è transitoria: la responsabilità passa al contenitore (`sf-view`, `sf-pagination` e `sf-bulk-actions`). Fino al 1° gennaio 2027 mantiene il comportamento precedente; su una tabella autonoma l’uso viene segnalato una volta in `SF.deprecations`.
- `list-below`   `number`. Default:  `600`. Larghezza del contenitore in pixel sotto la quale la modalità automatica utilizza un elenco compatto.
- `list-fields`   `number`. Default:  `3`. Numero di campi sotto il titolo in un record di elenco compatto, selezionato per priorità di colonna.
- `quick-actions` — `string`. Vuoto per impostazione predefinita. Fino a tre ID azione di riga separati da virgole per visualizzare come pulsanti icona sempre visibili. Le azioni rimanenti appaiono sotto Altro ( `more_horiz` ) al posto dell’icona del menu. Sotto 37.5rem, le azioni rapide si spostano anche nel menu. Un’azione senza un’icona viene visualizzata come pulsante di testo.
- `row-open`   `string`. Default:  `title`. Valori:  `title`,  `row`. Attivazione riga.  `title`  apre il record dal link del titolo, un doppio clic o Invio. Con  `row`, facendo clic ovunque tranne un controllo di riga apre il record tramite lo stesso intento di visualizzazione ( `sf-view-table-apply view` ) in modalità tabella e elenco.
- `size`   `string`. Default:  `1`. Valori:  `1/2`,  `1`. Tasto e dimensione della riga:  `1`  o compatto  `1/2`  (32 pulsanti px, testo 14/20).  `size="1"`  su un elemento all’interno della tabella prende la dimensione della tabella.
- `preferences-key`   `string`. Vuoto per impostazione predefinita. Chiave per il layout della tabella personale ( SF.Preferences,  `sf-table/<key>` ): ordine, visibilità, pinning e larghezze. La visualizzazione dei dati avanza la propria chiave. Rientra nella chiave delle impostazioni della tabella. Senza una delle due chiavi la tabella non persiste il layout.
- `row-actions-visible`   `string`. Default:  `hover`. Valori:  `hover`,  `always`. Dove appaiono i pulsanti di azione riga: su righe in hover, focalizzate o correnti (hover, default), o su ogni riga (sempre).
- `drag-rows`   `boolean`. Default:  `false`. Abilita il trascinamento delle righe come record (applicazione/x- sf-records +json). Trascinando una riga selezionata si porta l’intera selezione. Altrimenti si porta solo quella riga.
- `row-reorder`   `boolean`. Default:  `false`. Abilita il riordino delle righe con il trascinamento. Il dropping emette  sf-table-rows-reorder — ids, prima, order —. La visualizzazione dei dati imposta questo quando l’applicazione offre il riordino delle righe.
- `inline-edit` — `boolean`, di default `false`. L’autore consente all’utente di modificare i dati nella cella. Il campo logico, che identifica un elemento con `editable`, è un flag; il campo breve è una selezione, con opzioni, data, numero o denaro – accessibile facendo doppio clic o premendo F2: si apre un menu con le opzioni o una piccola finestra con il campo del tipo e i pulsanti ”Salva” / ”Annulla”. Entrambi inviano `sf-view-table-cell-set {id, key, value, revision}` e la cella attende il server. I campi lunghi sono gestiti dalla scheda della registrazione. La rappresentazione dei dati imposta un attributo quando il server propone `inline-edit`.
- `total` — `number`, di default `0`. Il numero di record visualizzati con il filtro è determinato dal sistema: `aria-rowcount`, la griglia lo indica (`total + 1`, con intestazione), mentre la barra degli strumenti offre ”tutti N”. 0 o nessun valore – tutte le righe disegnate rappresentano l’intero elenco.
- `row-offset` — `number`, di default `0`. Quante righe del filtro sono presenti prima della prima riga disegnata (pagine successive della visualizzazione dei dati): insieme a `total` e `aria-rowindex` di ogni riga – la sua posizione nell’elenco. 0 – le righe disegnate iniziano l’elenco. `sf-view` lo indica insieme a `total`.
- `current`   `string`. Vuoto per impostazione predefinita. ID del record aperto sulla pagina. La sua riga riceve  `aria-current`  e  `data-current`. Impostazione segna la riga senza spostare la messa a fuoco o emettere un evento (component.json settings.current).
- `aria-label`   `string`. Default:  `Data table`. Lunghezza minima: 1. Nome della tabella accessibile. Leggilo da props. La piattaforma riflette  `aria-label`, quindi element.ariaLabel restituisce null senza l’attributo e maschera il valore calcolato del componente.
- `active-filter-fields` — `array`  di  `object`.
- `bulk-actions`   `array`. Azioni di massa per una tabella standalone ( `{id, name}` ). Se la coppia di versioni della pagina include  `sf-bulk-actions`, la barra di selezione segue le righe con un conteggio, una selezione chiara e ”all N”. I pulsanti di azione altrimenti delineati rimangono sopra le righe. All’interno di  `sf-view`, la visualizzazione rende la barra. Il nome dell’azione legacy  `setBulkActions`  funziona fino al 2027-01-01.
- `columns` — `array`.
- `create-items` — `array`.
- `filter-fields` — `array`.
- `rows` — `array`  di  `object`.
- `table-data` — `object`.
- `table-settings` — `object`.
- `templates` — `array`.
- `toolbar-actions` — `array`.
- `sort` — `array`.
- `totals`   `object`. Il piè di pagina totalizza la riga fornita dall’host.
- `selection` — `array`. Default:  `[]`. ID di riga selezionati in ordine di riga.

#### Proprietà nel documento di layout

Un nodo  `smart.view-table`  in un  [documento di layout](/it/guide/layouts/building/smart-component/)  ( `simai.composition.document.v1` ) accetta quanto segue:

- Proprietà: `template`, `selectable`, `settings`, `actions`, `row-actions`, `creatable`, `filter-templates`, `settings-menu`, `pagin`, `filter-text`, `clear-text`, `search-placeholder`, `create-text`, `pagination-total`, `pagination-page-size`, `page-sizes`, `context-menu-columns`, `remember-widths`, `table-settings-key`, `data-state`, `loading-text`, `empty-text`, `empty-description`, `error-text`, `retry-text`, `toolbar`, `stripes`, `pin-column-label`, `unpin-column-label`, `column-move-label`, `column-search-placeholder`, `column-search-empty-text`, `vertical-scroll`, `filter-apply-text`, `layout`, `layout-switch`, `list-below`, `list-fields`, `quick-actions`, `row-open`, `size`, `preferences-key`, `row-actions-visible`, `drag-rows`, `row-reorder`, `inline-edit`, `total`, `row-offset`, `current`, `aria-label`;
- Dati:  `columns`,  `rows`.

Utilizzare gli stessi valori e tipi degli attributi corrispondenti. Fornire stringhe come stringhe, ad esempio  `"size": "1"`. Un numero come  `1`  viene rifiutato con  `schema_enum`  o  `schema_type`. Usare  `true`  o  `false`  per i booleani.

#### Metodi

- `addRows(args: object|list)` — Restituisce  `object`. Aggiunge una pagina di backend in Mostra più modalità.
- `applyQueryResult(args: object)` — Restituisce  `boolean`. Applica le righe per l’ultima richiesta di contesto in sospeso. Restituisce  `false`  e non apporta modifiche per una sequenza stantia, duplicata o sconosciuta.
- `clearSelection()` — Restituisce  `object`. Cancella la selezione esplicita di questa istanza. Emette la porta di selezione una volta se è cambiata.
- `requestActionIntent(args: object)` — Restituisce  `object`. Emette una riga digitata o una richiesta di azione di massa. L’applicazione gestisce l’autorizzazione e l’esecuzione. Gli argomenti non validi lanciano  `TypeError`  prima della spedizione.
- `requestCreateIntent(args?: object|string)` — Restituisce  `object`. Emette  `sf-table-create-intent`  per il pulsante primario ( `null` ) o un ID voce di menu di creazione dichiarato.
- `requestRetry()` — Restituisce  `object`. Richiede un nuovo tentativo dopo una query di dati non riuscita.
- `setSort(args: object)` — Restituisce  `object`. Visualizza l’ordinamento corrente dell’applicazione nelle intestazioni senza emettere un evento. Usa (null, null) per cancellarlo.
- `toggleTreeRow(args: object)` — Restituisce  `object`. Segnala una riga di albero espansa o collassata ( sf-table-tree-toggle ).
- `requestTreeMore(args: object)` — Restituisce  `object`. Richiede la pagina successiva di un livello ad albero ( sf-table-tree-more ).
- `focusRow(args: object|string)` — Restituisce  `object`. Visualizza e mette a fuoco una riga, l’unico arresto della scheda della griglia.
- `setLayout(args: object|string)` — Restituisce  `object`. Imposta l’elenco o la scelta della tabella dell’utente come l’interruttore. Salva e visualizza immediatamente. Rifiuta altri valori e non fa nulla se già selezionato.
- `scrollToRow(args: object)` — Restituisce  `object`. Scorri una riga nella visualizzazione all’interno della tabella, prima di eseguirne il rendering se non si trova nella finestra corrente. Mantiene la messa a fuoco. Restituisce  `applied`  o  `rejected`  per un  `id`  sconosciuto.
- `getActiveFilterFieldKeys()` — Restituisce  `array`. Restituisce i campi di filtro visibili nell’ordine del campo dell’applicazione.
- `getColumnSettings()` — Restituisce  `object`. Legge le modifiche delle impostazioni della colonna corrente.
- `getFilterPayload()` — Restituisce  `object`. Legge la bozza del filtro corrente per la convalida della query lato applicazione.
- `getInstanceId()` — Restituisce  `string`. Restituisce l’ID istanza: l’autore  `id`  se impostato, altrimenti un contatore interno. Usato per derivare ID, chiave delle impostazioni di fallback e portale.
- `getQueryContext()` — Restituisce  `object`   `null`. Restituisce l’ultimo contesto immutabile dalla porta di input del contesto, o  `null`.
- `getSelectedRecordIds()` — Restituisce  `array`  di  `string` — `integer`. Le letture digitato ID di record selezionati dal risultato corrente senza ispezionare il DOM.
- `getSort()` — Restituisce  `object`. Leggi l’ordine di ordinamento mostrato nelle intestazioni.
- `getToolbarActions()` — Restituisce  `array`. Restituisce una copia delle azioni della barra degli strumenti dichiarata.
- `requestContextQuery(sequence: integer)` — Restituisce  `object`. Metodo di porta di contesto interno. Emette  `sf-table-query-intent`  per il contesto corrente con un nuovo numero di sequenza in sospeso.
- `setActiveFilterFields(keys: array)` — Restituisce  `object`. Mostra esattamente questi campi filtro nel preset selezionato. L’apertura di una visualizzazione salvata ripristina i campi elencati in settings.filter_fields.
- `setBulkActions(actions: array)` — Restituisce  `object`. Imposta le azioni per le righe selezionate con un’etichetta e un codice per ciascuna. I pulsanti sono disabilitati fino a selezionare le righe.
- `setColumns(columns: array)` — Restituisce  `object`. Sostituisce le colonne canoniche fornite dal backend.
- `setCreateItems(items: array)` — Restituisce  `object`. Imposta le voci di menu Crea pulsante ( — id, nome — solo). Senza elementi il pulsante non ha freccia a discesa.
- `setDataState(state: string)` — Restituisce  `object`. Cambia lo stato di visualizzazione tra auto, caricamento, popolamento, vuoto ed errore.
- `setFilterFields(fields: array)` — Restituisce  `object`. Imposta campi e pulsanti filtrati dalla lista di autorizzazioni del server.
- `setRows(rows: array)` — Restituisce  `object`. Sostituisce le righe di risultato del backend corrente.
- `setTableData(patch: object)` — Restituisce  `object`. Aggiorna le colonne, le righe o lo stato della tabella fornito.
- `setTableSettings(settings: object)` — Restituisce  `object`. Applica le modifiche alle impostazioni della colonna senza richiedere un salvataggio.
- `setTemplates(templates: array)` — Restituisce  `object`. Applica i predefiniti di filtro e visualizzazione salvati.
- `setToolbarActions(items: array)` — Restituisce  `object`. Azioni personalizzate del menu della barra degli strumenti:  `{id, label, icon?, href?}`.  `href`  deve puntare allo stesso sito. Senza azioni non c’è il pulsante del menu.
- `sfPortInput(port: any, value: array, meta: object)` — Restituisce  `null`. Riceve record selezionati da  `sf-composition-scope`  ( `record-ids.v1` ). Una porta o un valore non validi solleva  `TypeError`  e lascia lo stato invariato.
- `isTree()` — Restituisce  `boolean`. Indica se le righe formano un albero. Almeno una riga ha — albero scritto dalla visualizzazione dei dati dalla gerarchia dell’applicazione.
- `treeColumnKey(columns?: array)` — Restituisce  `string`   `null`. Colonna per la gerarchia degli alberi: la colonna del titolo o la prima colonna di dati.

#### Eventi

Tutti gli eventi vengono attivati sull’elemento e sulla bolla. Vedere  [Nomi e vocabolario comune](/it/guide/smart-components/names/)  per i verbi utilizzati nei nomi degli eventi. Gli eventi degli elementi di base condivisi sono elencati in  [Modello del componente → Interfaccia di base](/it/guide/smart-components/model/#interfaccia-di-base).

- `sf-view-table-select` — `detail`: `{ ids: array }`. La selezione esplicita delle righe è cambiata. L’evento viene emesso una volta per modifica, compresa la deselezione. Vedi la sezione 5 di `select {ids}`. Fino al 1° gennaio 2027 viene emesso una volta anche il nome precedente `sf-port-output` con il vecchio formato dei dati (aliases.json).
- `sf-view-table-apply` — `detail`: `{ action: string, scope: "entry" | "selection" | "filter", ids: array, revisions?: object }`. Azione su una riga o sui record selezionati. Il vocabolario è definito nella sezione 5 di `apply`: `{action, scope: entry | selection, ids, revisions}`. L’applicazione decide l’esito; l’evento segnala la richiesta. Fino al 1° gennaio 2027 il nome precedente `sf-table-action-intent` viene emesso una volta con il vecchio formato dei dati (aliases.json).
- `sf-view-table-save` — `detail`: `{ kind: any, reason: string, columnSettings: object, tableSettingsKey: string }`. Impostazioni personali delle colonne, descritte nella sezione 5 di `save {kind: columns, reason, columnSettings, tableSettingsKey}`. Fino al 1° gennaio 2027 viene emesso una volta anche il nome precedente `sf-table-column-settings-change` con il vecchio formato dei dati (aliases.json).
- `sf-view-table-column-settings-reset`   `detail`:  `{ target: any, tableSettingsKey: string|null }`. L’utente ha richiesto colonne predefinite. La tabella cancella il layout persistente e lascia le impostazioni predefinite all’applicazione o alla visualizzazione dei dati, che ripristina il livello personale e fornisce i valori.
- `sf-view-table-create` — `detail`: `{ item?: string|null }`. È stato selezionato «Crea» oppure uno dei tipi di creazione disponibili. Vedi la sezione 5 di `create {item}`. Fino al 1° gennaio 2027 viene emesso una volta anche il nome precedente `sf-table-create-intent` con il vecchio formato dei dati (aliases.json).
- `sf-view-table-filter-change`   `detail`:  `{ templateKey: string, templateLabel: string, values: object, tags: object }`. Richiede nuovi risultati dopo che l’utente ha applicato un filtro, rimosso un chip o ripristinato il filtro. La visualizzazione dati invia query.change con i filtri dai valori. Il dettaglio dell’evento contiene il getFilterPayload(): i campi dati del preset selezionato seguiti da questi quattro.
- `sf-view-table-query`   `detail`:  `{ reason: string, context: object, sequence: integer }`. Richiesta di porta di ingresso contesto di composizione,  `query {reason, context, sequence}`. L’eredità  `sf-table-query-intent`  si attiva una volta con i suoi dati originali fino al 2027-01-01 (aliases.json).
- `sf-view-table-refresh` non trasmette dati. È stato selezionato il pulsante per riprovare dopo un errore di caricamento dell’elenco. Vedi la sezione 5 di `refresh`. Fino al 1° gennaio 2027 viene emesso una volta anche il nome precedente `sf-table-retry` con il vecchio formato dei dati (aliases.json).
- `sf-view-table-search-change`   `detail`:  `{ search: string }`. Richiede i risultati dopo una modifica di ricerca debounced.
- `sf-view-table-sort-change`   `detail`:  `{ key: string, direction: "asc" | "desc" | null }`. L’utente ha attivato un’intestazione ordinabile. Cicli di direzione attraverso asc, desc e null (non ordinato). La tabella contrassegna l’intestazione. L’applicazione riordina o ricarica le righe.
- `sf-view-table-template-delete`   `detail`:  `{ key: string }`. L’utente ha eliminato i preset salvati nella scheda Preset e selezionato Applica. L’applicazione elimina la vista salvata. Un evento per preset eliminato.
- `sf-view-table-template-save`   `detail`:  `{ templates: array }`. Richiede il salvataggio di uno o più preset di filtri (ordine, pinning, rimozione, flag predefiniti o selezionati o dati). dettaglio — templates — contiene una o più voci. Caricamento di una vista salvata emette  sf-table-template-select.
- `sf-view-table-template-select`   `detail`:  `{ key: string }`. L’utente ha applicato un preset diverso nella scheda Preset. L’applicazione carica la vista salvata.
- `sf-view-table-toolbar-action`   `detail`:  `{ action: string, href?: string|null }`. Richiesta cancellabile dopo che l’utente ha selezionato un’azione di menu della barra degli strumenti personalizzata. Il componente segue il suo href stesso sito a meno che l’applicazione non chiami preventDefault.
- `sf-view-table-reference-open` — `detail`: `{ field: string, value: object, href: string }`.
- `sf-view-table-expand` — `detail`: `{ id: any, expanded?: boolean }`. È stata aperta o chiusa una riga dell’albero. Vedi la sezione 5 di `expand {id, expanded}`. Fino al 1° gennaio 2027 viene emesso una volta anche il nome precedente `sf-table-tree-toggle` con il vecchio formato dei dati (aliases.json).
- `sf-view-table-load-more` — `detail`: `{ direction: any, parent: any, cursor: string|null }`. È stata richiesta la pagina successiva dello stesso livello dell’albero. Vedi la sezione 5 di `load-more {direction: after, parent, cursor}`. Fino al 1° gennaio 2027 viene emesso una volta anche il nome precedente `sf-table-tree-more` con il vecchio formato dei dati (aliases.json).
- `sf-view-table-rows-drag`   `detail`:  `{ ids: array, source: string|null }`. Le righe con le drag-row vengono trascinate verso un obiettivo come un albero. I dati di trascinamento contengono gli stessi — ids, source — dell’applicazione/x- sf-records +json.
- `sf-view-table-move` — `detail`: `{ ids: array, before: any, order: array }`. Le righe sono state riordinate. Vedi la sezione 5 di `move {ids, before, order}`. Fino al 1° gennaio 2027 viene emesso una volta anche il nome precedente `sf-table-rows-reorder` con il vecchio formato dei dati (aliases.json).
- `sf-view-table-cell-set`   `detail`:  `{ id: object, key: string, value: object, revision: object }`. Una cella in linea è cambiata attraverso una casella di controllo, un menu di opzioni o un salvataggio popover. Include il record, il campo, il nuovo valore e la revisione del record.
- `sf-view-table-view-change`   `detail`:  `{ view: object, everywhere: boolean }`. Modifica dell’aspetto della tabella (densità, modalità a linea singola, divisori).  `view`  è l’aspetto completo.  `everywhere`  è  `true`  per tutte le liste di questo tipo (preferenza personale condivisa, predefinita) o  `false`  solo per questa lista.
- `sf-view-table-window`   `detail`:  `{ first: integer, last: integer }`. Le righe rese in un elenco lungo sono cambiate.  `{first, last}`  contiene le loro posizioni di elenco.
- `sf-view-table-layout-change`   `detail`:  `{ layout: "list" | "table" }`. L’utente ha cambiato elenco e tabella o chiamato  `set-layout`. La scelta è già stata salvata.  `sf-view`  la memorizza con la vista.
- `sf-view-table-open`   `detail`:  `{ id: any, newTab: boolean }`. L’utente ha aperto un record tramite il titolo, fare doppio clic o Enter ( `newTab: false` ), oppure utilizzare una chiave modificatore o un clic centrale su un titolo collegato ( `newTab: true` ). Si accende accanto all’intento della visualizzazione. L’host apre la scheda record o naviga verso l’URL.

#### Vista personale

La chiave dell’istanza è `sf-table/<preferences-key>`. Quella condivisa è `sf-table/*`. La versione del formato è `v: 1`. «Sì» indica che il server può includere il campo nel blocco `data-sf-preferences` per il primo rendering.

| Campo | Tipo | Chi scrive | Primo rendering | Contenuto |
|:---|:---|:---|:---|:---|
| `columnSettings` | `object` | `sf-view-table` | Sì | Layout per chiave di colonna: `visible` (booleano), `width` (lunghezza CSS), `order` (numero) e `pinned` (`start` o `end`). Questi valori prevalgono sulle impostazioni dell’applicazione. Le colonne assenti conservano le sue impostazioni. |
| `widths` | `object` | `sf-view-table` | Sì | Le larghezze di larghezza sono regolate dall’utente e vengono digitate per colonna in forma  `"<N>px"`. Le larghezze persistono anche senza  `preferences-key`  se la tabella ha  `remember-widths`, utilizzando la chiave della tabella stessa. |
| `view` | `object` | `sf-view-table` | Sì | Aspetto della tabella: densità ( `normal`  o  `compact`  per l’intera lista, con pre-1.30.0  `spacious`  interpretato come  `normal` ), strisce, divisori,  `singleLine`  e  `stickyHead`. Sotto  `sf-table/*`  questo è l’aspetto dell’utente per tutte le tabelle, leggere sotto la chiave di questa tabella. |
| `sort` | `array` | `sf-view` | Sì | L'ordine di ordinamento dell'utente come `[{key, direction}]`. La visualizzazione dei dati che include scrive e legge questo campo in modo che la sua prima richiesta utilizzi l'ordine salvato. |
| `pageSize` | `integer` | `sf-view` | Sì | La dimensione della pagina selezionata dall'utente. La visualizzazione dei dati scrive e legge in modo che la sua prima richiesta richieda che molti record. |

#### Accessibilità

- Ruolo: griglia.
- Nome accessibile: obbligatorio.
- Tasti:  `Tab`,  `Shift+Tab`,  `Enter`,  `Space`,  `Escape`, tasti freccia.  `ArrowLeft`  e  `ArrowRight`  ridimensionano la colonna focalizzata se ridimensionabile.
- Focus: i pulsanti icona e i popover hanno nomi accessibili. I popover rimangono all’interno della finestra, chiudono con Escape e ripristinano la messa a fuoco sul grilletto. Ridimensionare una colonna preserva la messa a fuoco sul suo pulsante di ridimensionamento.

#### Markup minimo

```html
<sf-view-table aria-label="Record" table-settings-key="package.records"></sf-view-table>
```

#### Origine

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table/rule.js#name=cl-view-table`

## Vedi anche

- Ricette: [«Selezione delle righe e azioni di gruppo»](/it/recipes/remove/bulk-actions/) , [«Pannello sopra l’elenco»](/it/recipes/find/list-toolbar/)
