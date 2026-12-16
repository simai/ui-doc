---
title: "Albero"
description: "Visualizza cartelle e sezioni in una gerarchia con rami espandibili, selezione e navigazione da tastiera."
---

# Albero

:badge[sf-tree]{value=2.7.0 variant=outline scheme=on-surface size=1/2} :badge[sf-tree-item]{value=1.4.0 variant=outline scheme=on-surface size=1/2}

Un albero presenta voci gerarchiche, ad esempio cartelle e file, sezioni di un sito o categorie di un catalogo. L’utente può espandere i rami e selezionare le voci. Ogni [nodo dell’albero](#nodo-dell-albero) rappresenta un elemento della gerarchia. Per mostrare soltanto il percorso della pagina corrente usa il [percorso di navigazione](/it/smart/navigation/breadcrumbs/).

Per il markup statico senza JavaScript, vedi [Albero con classi CSS](/it/components/navigation/tree/).

## Esempio

:::example {id="smart-components/tree/overview" label="Cartelle e file" preview=sandbox log="sf-tree-open sf-tree-select sf-tree-toggle sf-tree-move sf-tree-attach sf-tree-window" log_console=true log_open=false}
:::

## Markup

Assegna all’albero un nome e aggiungi le voci.

```html
<sf-tree aria-label="Cartelle del progetto">
  <sf-tree-item label="Documenti" open>
    <sf-tree-item label="Contratti"></sf-tree-item>
    <sf-tree-item label="Invoices"></sf-tree-item>
  </sf-tree-item>
  <sf-tree-item label="Archive"></sf-tree-item>
</sf-tree>
```

Annida gli elementi `<sf-tree-item>` secondo la gerarchia. All’inizializzazione l’albero li legge una volta, li rimuove e disegna le proprie righe. Per etichette, URL, tipi e stati vedi [Nodo dell’albero](#nodo-dell-albero).

### Nodo dell’albero

Un `<sf-tree-item>` rappresenta una cartella con figli, un file o il collegamento a una sezione. In un `<sf-tree>` viene letto come dato iniziale. Se usato da solo, disegna la propria riga e i figli quando è espanso.

Assegna un nome con `label` o con il testo dentro `<sf-tree-item>`. `value` è il codice riportato negli eventi. Gli [attributi del nodo](#attributi-1) sono disponibili anche come campi dei [dati delle voci](#voci-da-dati).

:::example {id="smart-components/tree-item/overview" label="Sezioni della guida" preview=sandbox log="sf-tree-open sf-tree-toggle" log_console=true log_open=false}
:::

#### Cartella o file

`kind` • predefinito `folder` • [attributi del nodo](#attributi-1)

Le cartelle con figli mostrano una freccia e un’icona di cartella aperta o chiusa. I file usano l’icona di documento e non si espandono. Per i tipi e le icone secondo l’estensione vedi [Icone](#icone).

:::example {id="smart-components/tree-item/kind" label="Cartella con file"}
:::

#### Icona del nodo

`icon`, `open-icon`, `closed-icon` • [attributi del nodo](#attributi-1)

Per una gerarchia di sezioni senza icone imposta `icon="false"`. Personalizza le icone di cartella con `open-icon` e `closed-icon`, le frecce con `chevron-open-icon` e `chevron-closed-icon`.

:::example {id="smart-components/tree-item/icons" label="Nodi senza icone o con icone personalizzate"}
:::

#### Etichetta con collegamento

`href`, `target`, `rel` • [attributi del nodo](#attributi-1)

Con `href` l’etichetta diventa un collegamento che riceve `target` e `rel`. Premi Invio sul nodo per seguirlo.

:::example {id="smart-components/tree-item/link" label="Nodi con collegamenti"}
:::

#### Stati del nodo

`open`, `selected`, `active`, `disabled` • [attributi del nodo](#attributi-1)

`open` espande il ramo. `selected` indica la selezione se `selection` la consente. `active` identifica la pagina corrente con `aria-current="page"`. Un nodo `disabled` non risponde all’attivazione, non si espande e non apre collegamenti.

:::example {id="smart-components/tree-item/states" label="Espansione, selezione, pagina corrente e stato disabilitato"}
:::

#### Controllare un nodo da codice

Le azioni restituiscono `{outcome: "applied"}` oppure `{outcome: "refused"}`. Il motivo `leaf` indica un file o un nodo senza figli; `disabled` un nodo disabilitato.

| Azione | Funzione |
|:---|:---|
| `expand()` | Espande il ramo. |
| `collapse()` | Chiude il ramo. |
| `toggleOpen()` | Inverte lo stato del ramo. |
| `activate()` | Come Invio su una foglia: apre il collegamento o emette `sf-tree-item-open`. |
| `focusItem()` | Sposta il focus sulla riga del nodo. |

Dentro `<sf-tree>` ascolta `sf-tree-open` e `sf-tree-toggle` (vedi [Eventi](#eventi)). La prima demo li mostra nel log. Un nodo autonomo emette `sf-tree-item-open` con `{id, value}` e `sf-tree-item-toggle` con `{id, open, value}`.

## Varianti

### Icone

`icons`, `file-types` • predefinito `all` per `icons` • [attributi](#attributi)

Le righe riservano spazio a una freccia e all’icona del tipo. Il componente cerca prima `icon`, poi `kind`: `folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio` o `link`. In mancanza di questi, riconosce l’estensione (ad esempio Budget.xlsx è una tabella), poi distingue rami e foglie. Un ramo mostra una cartella aperta o chiusa; una foglia mostra un file salvo che specifichi `kind="folder"`.

Con `icons="all"` ogni riga mostra l’icona del tipo. `branches` la limita alle cartelle, `none` lascia solo le frecce. Con `file-types="none"` l’estensione non influisce sul tipo.

:::example {id="smart-components/tree/icons" label="Icone per tipo di record"}
:::

### Taglia e rientro per livello

`size` • predefinito `1` • [attributi](#attributi)

Le taglie `1/2`, `1` e `2` regolano altezza delle righe, testo, frecce e icone. L’etichetta di un figlio si allinea all’icona del padre. Ogni rientro equivale alla colonna della freccia più lo spazio fra gli elementi. Le foglie riservano lo spazio della freccia per mantenere l’allineamento.

:::example {id="smart-components/tree/sizes" label="Tre taglie"}
:::

### Densità

`data-sf-density` • [densità](/it/guide/size-and-type/density/)

Nella densità compatta, con `data-sf-density="compact"` sulla radice della
schermata o del pannello, le righe dell’albero scendono di un livello insieme a pulsanti e campi. Non
esiste un attributo di densità separato; un `size` esplicito prevale sulla
densità. Sul telefono i due esempi sono uguali: lì la densità non ha effetto.

:::example {id="smart-components/tree/density" label="Normale e compatta" preview=inline}
:::

### Albero statico

`static` • [attributi](#attributi)

Usa `static` per documentare una struttura di cartelle. Tutti i livelli sono visibili in un elenco annidato, senza frecce, fermate di Tab o effetti al passaggio del puntatore. Le righe hanno l’altezza di una riga di testo e i nomi usano un carattere monospaziato. Il rientro corrisponde alla larghezza dell’icona più lo spazio successivo.

:::example {id="smart-components/tree/static" label="Cartelle del progetto"}
:::

## Comportamento

### Dati da una sorgente

`data-sf-source` • `data-sf-fields`

Con l’attributo `data-sf-source` l’albero legge da solo una sorgente sul server ed espande i rami con nuove letture. Mentre il primo blocco è in arrivo, si vedono una riga «Caricamento…» e `aria-busy`. Se la lettura non riesce: «Impossibile caricare l’albero» con «Riprova» (evento `sf-tree-retry` con `{id: null}`), «Accesso negato» oppure la frase del server; una risposta senza record è un albero vuoto, non un errore. Senza sorgente lo stesso si attiva con l’impostazione `loading` e il metodo `loadFailed()`. Per i dettagli vedi [Dati di pagina](/it/guide/smart-components/data/#dati-di-pagina-data-sf-source).

```html
<sf-tree aria-label="Sezioni" data-sf-source="sections" data-sf-endpoint="/data"></sf-tree>
```

### Voci da dati

La proprietà `items` accetta un array. Ogni record può contenere `id`, `label`, `value`, `href`, `target`, `rel`, `kind` (ad esempio `folder` o `file`), `open`, `selected`, `active`, `disabled`, `icon`, `open-icon`, `closed-icon`, `chevron-open-icon`, `chevron-closed-icon`, `open-label`, `close-label`, `revision` e l’array annidato `children`. Sono ammessi anche i nomi camelCase come `openIcon` e l’alias `type` per `kind`. L’identificativo viene da `id`, in sua assenza da `value` e infine dalla posizione. Assegna `items` dopo la registrazione del tag.

:::example {id="smart-components/tree/files" label="Albero da dati"}
:::

### Righe con classi CSS e alberi estesi

Il componente genera righe sullo stesso livello con il markup dell’[albero con classi CSS](/it/components/navigation/tree/): `.sf-tree-item[role=treeitem][data-value]`, `.sf-tree-item-container` e `.sf-tree-item-name`. La gerarchia è descritta da `aria-level`, `aria-setsize` e `aria-posinset`. Le righe non contengono elementi `<sf-tree-item>`. Le icone sono glifi del carattere, senza `<sf-icon>`.

- Le righe corrispondono ai record per `id`. Se cambi un solo record in `items`, solo la sua riga viene aggiornata sul posto. I rami conservano lo stato di espansione.
- Oltre 300 voci visibili il componente disegna l’area visibile del contenitore scorrevole più vicino e un margine. L’evento `sf-tree-window` comunica `{first, last}`. Nelle misurazioni, alberi da 2.000 e 10.000 nodi hanno avuto tempi simili al primo rendering, entro due fotogrammi. Espansione, selezione e frecce richiedevano al massimo due fotogrammi e aggiornavano una o due righe.
- Per individuare un nodo generato, cerca `.sf-tree-item[data-value]` invece del tag `sf-tree-item`.

### Selezione

Con `selection` stabilisci che cosa accade all’attivazione di una voce.

| Valore | Effetto dell’attivazione |
|:---|:---|
| `none` (predefinito) | Apre il collegamento o emette `sf-tree-open`. |
| `one` | Seleziona una sola voce. |
| `many` | Seleziona o deseleziona ogni voce in modo indipendente. |

`selected` indica il codice dell’ultima voce selezionata. Con `many`, `selected-ids` raccoglie tutte le selezioni nell’ordine dei record. Imposta la selezione iniziale con l’attributo `selected` sul nodo o con `selected: true` nel record.

:::example {id="smart-components/tree/selection" label="Selezione singola e multipla"}
:::

### Eventi

| Evento | Quando viene emesso | `event.detail` |
|:---|:---|:---|
| `sf-tree-open` | Attivazione di un’etichetta o Invio su una foglia senza URL. | `id`, `value` |
| `sf-tree-select` | Modifica della selezione. | `ids` (tutta la selezione), `id` (voce attivata), `selected` |
| `sf-tree-toggle` | Apertura o chiusura di un ramo. | `id`, `open`, `value` |
| `sf-tree-move` | Rilascio di record su una voce con `accept-records`. | `ids`, `parent`, `before`, `source` |
| `sf-tree-attach` | Rilascio di file su una voce con `accept-files`. | `files`, `parent` |
| `sf-tree-window` | Cambio dell’intervallo disegnato di un albero esteso. | `first`, `last` |

Gli eventi partono da `<sf-tree>` e identificano i record per codice in `detail`. Il metodo `onToggle(handler)` ascolta `sf-tree-toggle` e passa l’elemento della riga come primo argomento.

```js
const tree = document.querySelector('sf-tree[selection="one"]');

tree.addEventListener('sf-tree-select', (event) => {
  saveTarget(event.detail.id);
});

tree.addEventListener('sf-tree-toggle', (event) => {
  if (event.detail.open) loadChildren(event.detail.id);
});

await customElements.whenDefined('sf-tree');
tree.items = await fetchFolders();
```

### Azioni

`expand({id})` e `collapse({id})` aprono e chiudono un ramo. `focusEntry({id})` sposta il focus sulla voce, disegnandola prima se si trova fuori dall’area visibile. Le azioni restituiscono `{outcome: "applied"}` oppure `{outcome: "refused"}`, ad esempio per un codice sconosciuto, una foglia o un nodo disabilitato.

### Trascinare su un nodo

Puoi abilitare i nodi come destinazioni di trascinamento, ad esempio in un gestore di file. Il componente evidenzia la destinazione e comunica che cosa è stato rilasciato e dove. L’applicazione esegue l’operazione.

- `accept-records` accetta record trascinati da un elenco, ad esempio dalla [tabella](/it/sets/view/table/) con `drag-rows`. Il rilascio emette `sf-tree-move` con `{ids, parent, before, source}`. `ids` identifica i record, `parent` la destinazione, `source` l’origine. L’host esegue lo spostamento richiesto.
- Con `accept-files` i nodi accettano file locali ed emettono `sf-tree-attach` con `{files, parent}` per chiedere all’host di allegarli.

### Primo rendering

Mentre attende i dati, l’albero mostra un segnaposto derivato dalla demo: barre al posto delle etichette, alla stessa altezza delle righe finali. Il manifesto dichiara il caricamento tardivo con `"presentation": {"skeleton": {"late": ["items"]}}`. Vedi [Primo rendering e caricamento differito](/it/guide/smart-components/first-paint/).

## Accessibilità

- Assegna a `<sf-tree>` un nome con `aria-label` o `aria-labelledby`. L’albero interattivo ha ruolo `tree`.
- Tab raggiunge l’albero una sola volta. Su e Giù scorrono le voci visibili, Home ed End raggiungono la prima e l’ultima. Destra espande il ramo o raggiunge il primo figlio. Sinistra lo chiude o raggiunge il padre. Digitare lettere sposta il focus a un’etichetta che comincia così.
- Invio espande il ramo o attiva il collegamento o l’evento `sf-tree-open` di una foglia. Spazio seleziona con `one` o `many`. Le frecce spostano il focus senza cambiare la selezione.
- Ogni `treeitem` prende il nome dall’etichetta. I nodi disabilitati hanno `aria-disabled="true"`, la pagina corrente `aria-current="page"`.
- Le frecce di apertura e chiusura hanno nomi localizzati. Per specificarne altri usa `open-label` e `close-label` sulla voce o nel record.
- Le voci selezionabili espongono `aria-selected`; con `selection="many"` l’albero espone anche `aria-multiselectable`.

## Riferimento

### `<sf-tree>`

#### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `selection` | stringa | `none` | `none`, `one`, `many`, `check` | `none` apre la voce o il collegamento, `one` seleziona una voce e `many` alterna ciascuna selezione. `check` aggiunge caselle: selezionare un ramo seleziona i discendenti. Una selezione parziale espone `aria-checked="mixed"`. |
| `icons` | stringa | `all` | `all`, `branches`, `none` | Icone su tutte le righe, solo sulle cartelle o su nessuna riga. Le frecce restano. |
| `file-types` | stringa | `name` | `name`, `none` | Con `name` riconosce l’estensione quando manca `kind`. Con `none` tratta la foglia come file. |
| `size` | stringa | `1` | `1/2`, `1`, `2` | Regola altezza delle righe, testo, frecce, icone e rientro fra livelli. |
| `static` | booleano | falso | — | Mostra un elenco annidato statico, senza ruolo tree, frecce, fermate di Tab o passaggio del puntatore. Le righe seguono l’altezza del testo, i nomi sono monospaziati e possono avere note. Classe corrispondente: `.sf-tree--static`. |
| `reorder` | booleano | falso | — | Permette di trascinare una voce prima o dopo una riga, o dentro una cartella o pagina. Emette una richiesta `move` con `{ids, parent, before}`; lo spostamento spetta all’applicazione. |
| `loading` | sì/no | no | — | Prima lettura in corso: al posto dell’albero vuoto, una riga «Caricamento…» (sf-empty-state processing inline, parola `loading`) e `aria-busy`. Termina con `items` e `load-failed`; la sorgente sf.data (`data-sf-source`) la imposta da sola. |
| `accept-records` | booleano | falso | — | Accetta record trascinati da un elenco nel formato `application/x-sf-records+json`. |
| `accept-files` | booleano | falso | — | Accetta file trascinati dal computer. |
| `selected` | stringa | vuoto | — | Identificativo della voce corrente; con `many` è l’ultima attivata. |
| `aria-label` | stringa | vuoto | — | Nome accessibile dell’albero. |
| `items` | elenco: oggetto | `[]` | — | Array di record con figli. In sua assenza legge una volta le voci `sf-tree-item` annidate. Ogni voce usa `id`, altrimenti `value`, altrimenti la posizione. |
| `selected-ids` | elenco | `[]` | — | Codici delle voci selezionate nell’ordine dei record con `selection="many"`. |

##### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

#### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `expand(args: object)` | oggetto | Espande il ramo. Rifiuta un ID sconosciuto, una foglia o una voce disabilitata. |
| `collapse(args: object)` | oggetto | Chiude il ramo indicato. |
| `focusEntry(args: object)` | oggetto | Sposta il focus sulla voce e, se necessario, la disegna. |
| `expandAll()` | oggetto | Espande tutti i rami abilitati ed emette un evento per ciascuno aperto. |
| `collapseAll()` | oggetto | Chiude tutti i rami aperti. |
| `loadFailed(args: object)` | oggetto | La prima lettura non è riuscita e non c’è nulla da mostrare: al posto dell’albero vuoto compare un errore, come in sf-list (sf-empty-state). `error`: sorgente non disponibile, «Riprova» invia `retry {id: null}`; `no-access`: accesso negato; `refused`: frase dell’host (`text`), nulla da premere. Gli `items` successivi lo rimuovono. La sorgente sf.data (`data-sf-source`) lo chiama da sola. |
| `onToggle(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `sf-tree-toggle` chiamato con `(item, detail, event)`. |

#### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-tree-open` | `{ id: any, value: string }` | Attivazione di un nome o Invio su una foglia senza URL. |
| `sf-tree-select` | `{ ids: array, id: any, selected: boolean }` | La selezione è cambiata. `ids` contiene la selezione completa, `id` la voce attivata e `selected` il suo stato. |
| `sf-tree-toggle` | `{ id: any, open: boolean, value: string }` | Un ramo si è aperto o chiuso. |
| `sf-tree-retry` | `{ id: any, value: string }` | «Riprova» (vocabolario §5, `retry`): nella riga di errore di un ramo caricato su richiesta invia `{id, value}`, il ramo mostra di nuovo «Caricamento…» e l’host ricarica i suoi figli e passa nuovi `items`; nell’errore dell’intero albero (`load-failed error`) invia `{id: null, value: null}`, l’albero mostra la riga di caricamento e l’host rilegge l’albero (la sorgente sf.data fa entrambe le cose da sola). Annullare l’evento lascia la riga di errore o l’errore. |
| `sf-tree-move` | `{ ids: array, parent: any, before: any, source: string }` | Record di un elenco o una voce dell’albero sono stati rilasciati su una destinazione. L’host esegue lo spostamento. |
| `sf-tree-attach` | `{ files: array, parent: any }` | Sono stati rilasciati file sul nodo. L’host gestisce gli allegati. |
| `sf-tree-window` | `{ first: number, last: number }` | Con oltre 300 voci visibili indica l’intervallo effettivamente disegnato. |

#### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-tree>`, contratto `smart.tree`, versione `2.7.0` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva lo spazio con `data-sf-skeleton="menu"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Albero con nome accessibile. Supporta Tab, frecce, Home, End, Invio, Spazio e ricerca per iniziale. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree` |

### `<sf-tree-item>`

#### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `label` | stringa | vuoto | — | Nome del nodo. In sua assenza usa il testo dell’elemento. |
| `href` | stringa | vuoto | — | URL del collegamento. |
| `target` | stringa | vuoto | — | Contesto in cui aprire il collegamento. |
| `rel` | stringa | vuoto | — | Relazione del collegamento. |
| `kind` | stringa | vuoto | `folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio`, `link` | Tipo di nodo utilizzato per scegliere icona e comportamento. |
| `value` | stringa | vuoto | — | Codice nel `data-value` della riga e negli eventi. |
| `disabled` | booleano | falso | — | Disabilita il nodo. |
| `has-children` | booleano | falso | — | Segnala una cartella i cui figli devono ancora essere caricati. La freccia resta visibile e il ramo può aprirsi ed emettere l’evento di espansione. |
| `open-icon` | stringa | `folder_open` | — | Icona della cartella aperta. |
| `closed-icon` | stringa | `folder` | — | Icona della cartella chiusa. |
| `icon` | stringa | vuoto | — | Nome esplicito dell’icona, oppure `false` per nasconderla. Se assente dipende da tipo, estensione e posizione. |
| `chevron-open-icon` | stringa | `keyboard_arrow_down` | — | Freccia del ramo aperto. |
| `chevron-closed-icon` | stringa | `chevron_right` | — | Freccia del ramo chiuso. |
| `open-label` | stringa | — | — | Nome accessibile della freccia che apre il ramo. |
| `close-label` | stringa | — | — | Nome accessibile della freccia che chiude il ramo. |
| `item-class` | stringa | vuoto | — | Classi per il contenitore esterno della voce. |
| `container-class` | stringa | vuoto | — | Classi per la riga interna. |
| `name-class` | stringa | vuoto | — | Classi per il nome. |
| `open` | booleano | falso | — | Indica che il ramo è espanso. |
| `selected` | booleano | falso | — | Indica la selezione. |
| `active` | booleano | falso | — | Identifica la pagina corrente con `aria-current`. |
| `items-data` | elenco: oggetto | `[]` | — | Figli in forma di dati, nello stesso formato delle voci di `sf-tree`. Altrimenti legge una volta gli elementi figli nel markup. |

##### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

#### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `expand()` | oggetto | Espande il ramo. Rifiuta file, foglie e voci disabilitate. |
| `collapse()` | oggetto | Chiude il ramo. |
| `toggleOpen()` | oggetto | Alterna apertura e chiusura. |
| `activate()` | oggetto | Attiva la foglia come Invio: apre il collegamento o emette l’evento di apertura. |
| `focusItem()` | oggetto | Sposta il focus sulla riga del nodo. |
| `setOpen(open?: boolean)` | oggetto | Imposta l’apertura ed emette `sf-tree-item-toggle`. Rifiuta file, foglie e voci disabilitate. Se lo stato è già quello richiesto, ha esito positivo senza emettere eventi. |
| `onToggle(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `sf-tree-item-toggle` con `(open, detail, event)`. Ignora i valori che non sono funzioni. |

#### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-tree-item-open` | `{ id: string, value: string }` | Attivazione del nome o Invio su una foglia senza collegamento. |
| `sf-tree-item-toggle` | `{ id: string, open: boolean, value: string }` | Il ramo si è aperto o chiuso. |

#### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-tree-item>`, contratto `smart.tree-item`, versione `1.4.0` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva lo spazio con `data-sf-skeleton="line"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Nodo con nome accessibile. Supporta frecce, Home, End, Invio e Spazio. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree-item` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree-item` |

## Vedi anche

- [Albero con classi CSS](/it/components/navigation/tree/) — la stessa struttura in markup statico.
- [Percorso di navigazione](/it/smart/navigation/breadcrumbs/) — il percorso fino alla pagina corrente.
