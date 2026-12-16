---
title: "Dati del server"
description: "Come un componente smart legge e modifica i dati dell’host. Porte e adattatori generati, porte nelle composizioni e negli elementi, prima risposta e riconvalida, dati inviati spontaneamente, sorgente e paginazione, dati di pagina tramite data-sf-source, risposte e annullamento, stati dei dati, modifiche, versioni, flussi e conteggi approssimativi."
---

# Dati del server

I dati provengono dall’host, l’applicazione che ospita il componente, per esempio Larena, una soluzione Bitrix o una chat. Il componente esprime le operazioni con i verbi del vocabolario. Un adattatore generato costruisce le richieste e comunica con la porta dell’host. Questa pagina descrive la porta, la sorgente, le risposte dell’host, gli stati dei dati, le modifiche e i flussi.

## Porta

Un componente che comunica con l’host dichiara la propria porta:

```json
"port": {"id": "simai.dataview-port", "version": "1.14",
         "contract": "contracts/ports/simai.dataview-port/1.14.0/port.json"}
```

- Le azioni del componente prendono il nome dai verbi del vocabolario, come `refresh`, `save`, `delete` e `load-more`.
- **La build genera un adattatore per ogni porta.** L’adattatore traduce i verbi e i loro dati negli intenti della porta (`sequence`, oggetto `query`, `revisions` per identificatore, `action_id`) e converte le risposte della porta in quelle del vocabolario.
- Il componente non costruisce mai il contenuto di una richiesta alla porta.
- La pagina passa la porta tramite l’azione di base `connect-port {port}`. Ogni elemento smart la espone con il metodo `connectPort(port)` e conserva la porta nell’istanza.

```js
const orders = document.querySelector('#orders');
orders.connectPort({ port: window.app.dataViewPort });
```

### Porte nelle composizioni

Il runtime gestisce `connect-port` direttamente sulla composizione. La composizione conserva la porta e la passa a tutte le parti, a qualsiasi profondità, il cui manifesto dichiara una porta con lo stesso `id`. La passa anche alle parti aggiunte in seguito: un ruolo per ciascun record, una parte ripristinata da `if` o una parte avviata all’apertura.

- La pagina passa ogni porta una sola volta alla composizione principale.
- Una parte che non ha ricevuto la porta risponde `unavailable` con motivo `port-not-connected`.
- Le regole leggono i dati. La porta non passa attraverso una regola.

Nell’ambiente di prova della schermata di amministrazione, quattro parti con porta si trovano a uno o due livelli di profondità nelle composizioni. Senza la propagazione, la pagina dovrebbe passare la porta a ciascuna parte.

Il vocabolario preserva i nomi degli intenti delle porte. Si tratta di contratti versionati con il codice del server: rinominare un intento richiederebbe una nuova versione principale della porta.

### Dichiarare una porta sull’elemento

Normalmente un elenco richiede i dati all’host dopo il caricamento del proprio codice. Al primo accesso possono passare alcuni secondi prima ancora che inizi l’attesa della risposta. Se la pagina conosce la richiesta iniziale dell’elenco, può dichiarare la porta direttamente nell’elemento incorporandovi un blocco JSON:

```html
<sf-view id="list" aria-label="Catalogo">
  <script type="application/json" data-sf-port>{
    "port": "simai.dataview-port",
    "version": "1.12.0",
    "url": "/admin/catalog/port",
    "capabilities": ["row-actions", "count-on-request"],
    "first": {"intent": "query.change",
              "payload": {"query": {"filters": {}, "search": "", "sort": [], "page": 1, "per_page": 20}}}
  }</script>
  …vista iniziale dell’elemento…
</sf-view>
```

| Campo | Funzione |
|:---|:---|
| `port` | Identificatore obbligatorio della porta |
| `version` | Versione della porta. L’elemento rifiuta una versione che non supporta |
| `url` | Indirizzo della porta con il trasporto standard: `POST {intent, payload, page}`, stessa origine, con cookie e risposta JSON. Se manca `url`, la porta proviene dal registro delle porte della pagina |
| `capabilities` | Funzionalità della porta. L’elemento le usa già prima della risposta, per mostrare subito la vista definitiva |
| `first` | `{intent, payload}` descrive la prima chiamata che effettuerà l’elemento, senza `sequence` e `reason`. Con un trasporto specifico del prodotto, `body` contiene il corpo esatto della richiesta |
| `connect` | Con `false` il core si limita ad avviare la chiamata. L’adattatore della pagina collega la porta |
| `csrf` | Con `"meta:<nome>"` il contenuto di `<meta name="<nome>">` viene inviato nell’intestazione `X-CSRF-TOKEN` |

Come procede il core (`SF.EarlyPort`):

1. **Avvia la prima chiamata appena viene eseguito**, al più tardi a DOMContentLoaded, prima del codice di qualsiasi componente. Un elemento aggiunto in seguito viene letto quando il loader lo individua.
2. **Collega la porta automaticamente.** Quando l’elemento viene definito, il core gli passa la porta con `connect-port` nello stesso task. La pagina non deve aggiungere codice. Se ha già collegato una porta, il core la conserva.
3. **Consegna la risposta anticipata una sola volta.** La prima chiamata dell’elemento con quell’intento riceve la risposta anticipata solo se coincidono identificatore della porta, versione, intento e contenuto della richiesta (chiavi in ordine alfabetico, esclusi `sequence` e `reason`). La chiamata deve essere iniziata da meno di 10 secondi e la pagina non deve provenire dalla cache di navigazione avanti/indietro. In caso contrario l’elemento interroga normalmente la porta e l’eventuale chiamata anticipata in corso viene annullata. Una chiamata anticipata non riuscita viene ripetuta senza registrare un errore dell’elemento.
4. **Carica prima questo elemento.** Il loader richiede in anticipo la sua regola, le parti interne e i relativi collegamenti. La base li definisce in un gruppo separato.

Il blocco JSON rimane nell’elemento, che ne legge le funzionalità e la prima richiesta. Un blocco non valido (JSON non valido, `port` mancante o `url` di tipo diverso da stringa) produce solo un avviso in console. L’elemento attende che la pagina colleghi la porta.

**La richiesta iniziale deve essere esatta.** Deve coincidere con quella che invierà l’elenco, compresi la dimensione di pagina indicata nella paginazione, l’ordinamento e i filtri memorizzati sul server per l’utente. Se una preferenza è nota solo al browser, come la dimensione di pagina in `localStorage`, il server non può includerla: in quel caso si omette `first`. Una differenza costa una richiesta aggiuntiva, ma non mostra mai righe di un’altra richiesta. Nell’ambiente di prova, con rete fast-4G e CPU rallentata di quattro volte, le righe sono apparse da 0,3 a 0,7 secondi prima con una sola richiesta all’host.

Un prodotto con trasporto personalizzato mantiene il proprio adattatore. Il blocco dichiara `"connect": false` (insieme a `first.body` e `"csrf"`), il core avvia la chiamata e l’adattatore cerca la risposta anticipata prima di inviare una propria richiesta:

```js
SF.EarlyPort.register('simai.dataview-port', adapter); // Un blocco senza url trova qui la porta

const early = SF.EarlyPort.take({port, version, url, intent, payload});
const answer = (early && await early) || await post(intent, payload);
```

Gli sviluppatori trovano ulteriori dettagli in `docs/developer/early-port.md` nel repository simai/ui-source.

### Prima risposta e riconvalida in background

La pagina può includere nell’HTML la prima risposta dell’elenco. Il blocco `first-answer` di `sf-view` usa il formato di risposta della porta. L’elenco diventa così utilizzabile ancora prima del collegamento della porta. In questo caso:

- **Le funzionalità della porta sono note prima della risposta**, dalla dichiarazione della porta o da `capabilities` accanto a `first-answer`. Il primo rendering è già definitivo. La riconvalida non ridisegna né la barra degli strumenti né le righe.
- **La riconvalida ripete la richiesta inclusa dalla pagina**, senza ricostruirla dai dati restituiti nella risposta.
- **Una risposta identica lascia il DOM intatto.** Il confronto usa la versione oppure, quando mancano le versioni, i record, il conteggio e le colonne.
- **Una risposta diversa aggiorna soltanto i record modificati**, identificati tramite `id`, in un unico fotogramma. Il blocco rimane montato e non mostra uno skeleton intermedio.
- **Durante una ricerca o l’applicazione di un filtro il blocco dei record mantiene la propria altezza.** In attesa della risposta i record precedenti appaiono attenuati e il blocco espone `aria-busy`. Il contenuto cambia in un solo fotogramma.

Generare sul server la prima risposta ritarda l’arrivo del primo byte della pagina (+0,4 s per una richiesta da 400 ms). Se il server non dispone già della risposta, dichiarare la porta permette di ottenere le stesse righe prima. Nella pagina di archiviazione di Larena il nuovo rendering durante la riconvalida portava lo spostamento del layout da 0,13 a 0,32. La riconvalida in background elimina questo spostamento.

**Dati inviati senza richiesta.** La porta può inviare spontaneamente una risposta progressiva, un nuovo messaggio o l’avanzamento di un’operazione lunga. L’adattatore consegna i dati al componente che detiene la porta. Il componente aggiorna i propri valori e segnala quanto ricevuto con gli eventi del flusso descritti più avanti. `change` è riservato alle azioni dell’utente. Ogni invio avvia un nuovo ciclo con una catena causale vuota.

## Sorgente dei dati

In una composizione i dati provengono dalla parte con ruolo `source`. Negli esempi si chiama `sf-source`: è un nome illustrativo e questo tag non viene distribuito. La sorgente legge `collection`, `query`, `filters`, `sort`, `page` e `page-size`, interroga l’host tramite la porta e applica soltanto la risposta più recente (le letture usano `concurrency: latest`). Calcola quindi lo stato dei dati. Segnala tramite eventi i dati ricevuti senza richiesta e i fatti relativi ai flussi.

| Valore della sorgente | Chiave della composizione | Significato |
|:---|:---|:---|
| `items` | `items` | Record |
| `total` | `total` | Numero di record. `null` indica che non è ancora stato calcolato |
| `total-exact` | `total-exact` | `false` se `total` è approssimativo |
| `has-more` | `has-more` | Restano altri record. La sorgente calcola il valore senza riceverlo dall’host |
| `state` | `state` | Stato dei dati |
| `message`, `reason` | `message`, `reason` | Messaggio e codice dell’host per ogni risposta diversa da `applied` |

- `page` è il numero di pagina a partire da 1. `page-size` è il numero di record per pagina. Sono entrambi numeri, come quelli forniti da `sf-pagination`. La paginazione con cursore legge la chiave `cursor` del record.
- `sort` è un elenco `[{key, direction}]` nel formato restituito dalla porta delle viste dati. La colonna di ordinamento principale viene per prima.
- Una nuova richiesta non cambia automaticamente la pagina. Una regola la riporta alla prima.

Un componente privo dell’effetto collaterale `network` non accede alla rete. Riceve i dati soltanto dalla sorgente o dalla porta dell’host.

## Dati di pagina: `data-sf-source`

Elenchi e ricerca possono caricare i dati da soli, senza codice nella pagina:
l’attributo `data-sf-source` indica una sorgente sul server, e il componente la
legge nel Formato dati di SIMAI Framework (`sf.data` 1.0). Lo supportano
[`sf-list`](/it/smart/content/list/), [`sf-list-feed`](/it/smart/content/list-feed/),
[`sf-pagination`](/it/smart/navigation/pagination/), [`sf-tree`](/it/smart/navigation/tree/),
[`sf-menu`](/it/smart/navigation/menu/), [`sf-gallery`](/it/smart/content/gallery/)
e [`sf-search`](/it/smart/composite/search/).

```html
<meta name="sf-data-endpoint" content="/data">

<sf-list id="orders" label="Ordini" data-sf-source="orders"></sf-list>
<sf-pagination data-sf-for="orders" page-size="20"></sf-pagination>
```

- **Indirizzo del server**: l’attributo `data-sf-endpoint` dell’elemento,
  altrimenti `<meta name="sf-data-endpoint">` della pagina. Le richieste
  vengono inviate con `POST` a questo indirizzo.
- **Il codice dei dati si carica solo con l’attributo.** Una pagina senza
  `data-sf-source` non lo scarica e viene disegnata come prima; i dati passati
  tramite proprietà e metodi funzionano come prima.

### Primo blocco di dati nella pagina

Il server può stampare la prima risposta direttamente nell’elemento, come isola
`<script type="application/json" data-sf-data>`. L’isola contiene la richiesta,
la sua chiave `request_key`, la risposta e la descrizione della sorgente. Il
componente usa l’isola una sola volta, al posto della prima richiesta con la
stessa chiave, e non invia nulla. L’isola viene solo letta come JSON e mai
eseguita; il componente legge soltanto la propria isola, al suo interno oppure
quella il cui id è indicato nel suo `data-sf-data`.

```html
<sf-list label="Messaggi" data-sf-source="letters" data-sf-endpoint="/data">
  <script type="application/json" data-sf-data>
    {"request_key": "sq1:…", "request": {"format": "sf.data/1.0", "op": "read", "source": "letters"},
     "response": {"format": "sf.data/1.0", "answer": "applied", "locale": "ru",
       "records": [{"id": "m1", "subject": "Fattura di dicembre", "from": "Contabilità"}],
       "schema": {"revision": "s1", "fields": {"subject": {"type": "string"}, "from": {"type": "string"}}},
       "view": {"title_field": "subject", "columns": [{"field": "from", "role": "caption"}]},
       "page": {"size": 20, "has_more": false}, "echo": {"page": {"size": 20}},
       "cache": {"key": "sd1:…", "tags": ["src:letters"], "scope": "public"}}}
  </script>
</sf-list>
```

Il server calcola `request_key` secondo le regole del formato; un elenco la cui
chiave di prima lettura è diversa non usa l’isola e interroga il server.

### Quale campo mostra cosa

Un record della sorgente diventa una riga, una voce di menu, un nodo
dell’albero o un riquadro in base ai ruoli: `title` è il titolo, `link`
l’indirizzo, `image` l’immagine, poi `caption`, `icon`, `badge`, `description`.

- I ruoli sono definiti dalla sorgente stessa nella propria vista
  (`view.title_field`, `view.columns[].role`).
- Senza vista, l’indirizzo è il primo campo di tipo `url`, l’immagine il
  primo campo di tipo `file`, il titolo il primo campo di tipo `string`.
- La pagina può ridefinire qualsiasi ruolo con l’attributo
  `data-sf-fields="title:name link:url image:photo"`. Un ruolo associato a un
  campo che non esiste nello schema viene ignorato.

### Paginazione accanto all’elenco

`sf-pagination` con `data-sf-for="<id>"` segue la sorgente dell’elemento con
quell’id: ne mostra le pagine, mentre il cambio di pagina, «Mostra altri» e il
cambio di dimensione della pagina leggono la stessa sorgente. La prima lettura
di questo elenco è la pagina della paginazione: il suo `page-size` e la sua
pagina corrente. Una nuova richiesta riporta la paginazione alla prima pagina.
Un elemento con un proprio `data-sf-source` non legge l’attributo
`data-sf-for`.

### Stati della prima lettura

| Stato della sorgente | Cosa si vede |
|:---|:---|
| prima pagina in arrivo | indicatore di caricamento al posto dello stato vuoto: skeleton delle righe in `sf-list`, riga con spinner in feed, menu, albero e galleria; il componente ha `aria-busy` |
| risposta senza record | normale [stato vuoto](#stato-vuoto), non un errore |
| sorgente non disponibile (`unavailable`, errore di rete) | errore «Impossibile caricare …» con il pulsante «Riprova» |
| accesso negato (`forbidden`) | «Accesso negato», senza nuovo tentativo |
| altro rifiuto | frase del server, senza nuovo tentativo |
| errore quando i record sono già mostrati | i record restano, i nuovi non vengono mostrati |

«Riprova» mostra di nuovo il caricamento e legge la stessa richiesta. Il
componente segnala il clic con l’evento `<tag>-retry`; la sorgente
`data-sf-source` ripete la lettura da sola, altrimenti la richiesta viene
ripetuta dall’host. Annullare l’evento lascia l’errore.

Gli stessi stati sono disponibili anche senza sorgente: l’host attiva il
caricamento con l’impostazione `loading` e l’errore con il metodo
`loadFailed({kind, text})`, dove `kind` è `error` (con «Riprova»), `no-access`
o `refused` (frase `text`). I dati successivi (`setItems`, `items`) rimuovono
l’errore.

`sf-pagination` senza dati delle pagine non disegna nulla: non li conosce, e
un’ipotesi mostrerebbe una pagina inesistente. Se segue un altro elemento,
l’errore e «Riprova» vengono mostrati da quell’elemento.

### Ricerca dalla sorgente

`sf-search` con `data-sf-source` risponde da sé usando la sorgente, se la
pagina non ha collegato una propria porta:

- le parole digitate vengono inviate come `query.search`, una risposta tardiva viene scartata;
- un record diventa un risultato secondo gli stessi ruoli: `title`, `link`, `image`,
  `caption` come percorso, `description` come frammento di testo, `icon`, `badge`;
- il tipo di risultato è il campo del ruolo `kind` (`data-sf-fields="kind:type"` o un
  ruolo nella vista della sorgente), altrimenti il campo `kind` di tipo `string` o `enum`;
- se la sorgente indica che ci sono altri record, la riga «Tutti i risultati» porta
  all’indirizzo `data-sf-more` con la query `q=`;
- i gruppi filtro compaiono solo quando la sorgente supporta `aggregate` e la
  pagina ha indicato il campo del gruppo con l’attributo `data-sf-scope-field`;
- le ricerche recenti sono salvate nelle impostazioni personali della sorgente
  (`search_recent`), se la sorgente supporta `settings`; altrimenti nello
  stesso posto delle sorgenti di ricerca integrate.

La ricerca dalla sorgente non offre ricerche frequenti, correzione dei refusi,
anteprima e comandi: per questi serve una propria porta di ricerca
([Sorgente dei risultati personalizzata](/it/smart/composite/search/#collegare-una-sorgente-di-risultati)).

## Risposte dell’host

L’host restituisce una delle quattro risposte per ogni richiesta:

| Risposta | Significato | Codice HTTP in Larena |
|:---|:---|:---|
| `applied` | Operazione eseguita | 200 |
| `conflict` | Il record è già stato modificato. La risposta riporta la versione corrente | 409 |
| `refused` | Permessi insufficienti o dati non validi. La risposta specifica il motivo | 422 |
| `unavailable` | L’host non ha risposto o la funzionalità non è disponibile | Altri codici, per esempio 503 |

La sorgente traduce la risposta dell’host in uno stato. Nel confronto dei motivi, `-` e `_` sono equivalenti: `access-denied` e `access_denied` indicano lo stesso motivo, benché l’host di riferimento e Larena lo scrivano in modo diverso.

Un quinto esito viene registrato direttamente da chi attende, senza riceverlo dall’host:

- **`cancelled`** indica che l’utente ha interrotto l’attesa, una nuova esecuzione ha sostituito la precedente o l’istanza è stata rimossa dalla pagina. L’annullamento è intenzionale: il ramo alternativo non viene eseguito e lo stato dell’elenco rimane invariato.
- Chi attende registra anche due motivi: `busy` con `refused` quando una regola con `drop` scarta la richiesta perché l’esecuzione precedente è ancora in corso, e `timeout` con `unavailable` quando l’attesa supera il proprio `timeout`.

## I sette stati dei dati

I dati si trovano sempre in uno di sette stati: `idle`, `loading`, `ready`, `empty`, `error`, `refused`, `unavailable`. Il componente sa visualizzarli tutti.

| Risposta dell’host | Stato |
|:---|:---|
| `applied` con record | `ready` |
| `applied` senza record | `empty` |
| `refused` per un problema di accesso (senza motivo esplicito, oppure `forbidden`, `access_denied`, `scope_denied`, `*_access_denied`, `*_scope_denied`) | `refused` |
| `refused` per qualsiasi altro motivo (`query_invalid`, `sort_invalid`, `settings_invalid`, `view_unknown` e altri) | `error` con il `message` dell’host. La barra degli strumenti e la richiesta restano disponibili |
| `unavailable` (`collection_unavailable`, `capability-not-provided`) | `unavailable` |
| Errore di rete, HTTP 5xx | `error` |

:::diagram {engine=mermaid title="I sette stati dei dati: la risposta dell’host porta da loading a uno dei cinque esiti. Una nuova richiesta o un nuovo tentativo riporta a loading"}
flowchart LR
    idle(["idle"]) -- "richiesta" --> loading(["loading"])
    loading --> ready(["ready — record presenti"])
    loading --> empty(["empty — nessun record"])
    loading --> refused(["refused — accesso negato"])
    loading --> error(["error — errore o guasto"])
    loading --> unavailable(["unavailable — nessuna risposta dall’host"])
:::

- `idle` indica che non è stata ancora effettuata alcuna richiesta. `loading` indica che si attende una risposta.
- Il caricamento di altri record è rappresentato da `has-more` insieme a un’operazione `load-more` in corso, senza uno stato dedicato.
- Se l’accesso a una conversazione aperta viene revocato, `refused` cancella anche la bozza e i record non inviati nel flusso dei messaggi e nel campo di composizione.

### Stato vuoto

Quando la richiesta è terminata e non c’è nulla da mostrare, il componente dati visualizza lo [stato vuoto](/it/smart/feedback/empty-state/). Tutti i componenti usano lo stesso blocco `<sf-empty-state>`. Durante la richiesta viene mostrato uno skeleton. Dopo la risposta compaiono i dati o lo stato vuoto e lo skeleton scompare. Il componente sceglie autonomamente il motivo in base alla risposta dell’host, alla ricerca e ai filtri attivi. L’applicazione non deve configurarlo.

| Stato dei dati | Motivo (`kind`) | Azione |
|:---|:---|:---|
| `refused` | `no-access` | — |
| `error`, `unavailable` | `error` | «Riprova» ripete la stessa richiesta |
| `empty` con ricerca o filtri attivi | `nothing-found` | «Cancella ricerca», «Azzera filtri» o «Azzera ricerca e filtri», in base a ciò che è attivo |
| `empty` senza ricerca né filtri | `no-data` | «Crea», se l’applicazione consente la creazione |

- **Variante completa** per tabelle, pannelli o intere pagine: icona, titolo, spiegazione e azioni. La dimensione segue quella dell’elemento ospitante. Il titolo è un’intestazione di terzo livello. Per cambiarne il livello si usa `heading-level`.
- **Variante compatta** (`layout="inline"` o `size="1/3"`) per menu, elenchi a discesa e ricerca: una riga alta quanto un controllo di dimensione 1/2, senza titolo e con al massimo un’azione sotto forma di collegamento. Nei contenitori `listbox` o `menu` va posta fuori dalla voce dell’elenco, così la navigazione con le frecce la salta.
- I messaggi predefiniti seguono la lingua della pagina: «Ancora nessun elemento», «Nessun risultato», «Accesso negato», «Caricamento non riuscito».
- «Nessun risultato» e gli errori vengono annunciati dagli screen reader alla prima pausa. Un errore successivo a un’azione dell’utente viene annunciato subito (`role="alert"`). Se il componente gestisce già gli annunci, imposta `live="off"` sullo stato vuoto.

## Modifiche e conflitti

Anche una modifica riceve una risposta tra `applied`, `conflict`, `refused` e `unavailable`.

Sono **modifiche** i verbi che cambiano i dati dell’host: `save`, `delete`, `create`, `rename`, `archive`, `restore`, `move`, `apply`, `submit`, `retry`, `attach`, `detach`, `answer`, `rate`, `read`. Gli altri verbi leggono dati o agiscono localmente. Le modifiche non usano mai `concurrency: latest`: l’host potrebbe avere già applicato una modifica interrotta.

- Ogni modifica include la `revision` del record, ossia la versione usata per confrontare e sostituire il valore. Un nuovo tentativo conserva la versione **originale**. Le modifiche collettive includono `revisions` per identificatore.
- `client-key` identifica stabilmente la modifica. Un nuovo tentativo con la stessa chiave rappresenta la stessa modifica. È la sorgente a generare la chiave.
- **Una versione per record.** Tutte le sezioni condividono la versione del record. `group.load` restituisce la versione dell’intero record e `group.save` la usa per il confronto. Salvare con una versione precedente produce `conflict` con la versione corrente. È il comportamento della porta `simai.property-view-port` e di `sf-view-properties` del pacchetto `view` che la utilizza. Se l’host non supporta `group-load`, si chiama `record.load` una volta per versione. Consulta [Una sezione di un record](/it/guide/smart-components/first-paint/#una-sezione-di-un-record).
- `conflict` riporta la versione corrente. Se manca, come nelle risposte della porta delle viste dati 1.12, la sorgente rilegge l’elenco.
- Un conflitto collettivo include `conflicts [{id, current-revision}]`. Se il conteggio è cambiato, `current-total` indica quello aggiornato. Larena invia `conflicts` come oggetto `{id: revision}`. La sorgente legge entrambe le forme.
- Una risposta `refused` con `confirm_required` include `confirm {summary, digest}`. Dopo la risposta del ruolo `confirm`, la modifica viene ripetuta con `confirm: <digest>`. Questo vale anche per la modifica collettiva `apply`.

## Due formati di risposta

La sorgente legge entrambi i formati di risposta usati dalle porte:

```json
{"answer": "applied", "reason": null, "message": null,
 "data": {"records": [], "total": 1240, "total_exact": false, "has_next": true, "next_cursor": null}}
```

```json
{"answer": "conflict", "record": {"id": "42"}, "revision": "7", "errors": [], "reason": "stale", "message": "Il record è stato modificato"}
```

Il primo formato appartiene alla porta delle viste dati. Il secondo è piatto e appartiene alla porta delle viste delle proprietà. Le richieste della porta delle viste dati contengono `sequence` e un oggetto `query`, entrambi scritti dall’adattatore.

## Flussi

Una risposta progressiva dell’IA, il caricamento di un file e un’operazione lunga seguono lo stesso ciclo di vita. Il componente che detiene la porta segnala i fatti del flusso con eventi che includono sempre l’`id` del record:

| Evento | Significato | Descrizione |
|:---|:---|:---|
| `begun {id}` | Avviato | Il flusso è iniziato. Il record ha `growing` attivo |
| `chunk {id, …}` | Frammento | È arrivata una parte del testo oppure, per un caricamento o un’operazione, i valori `done` e `total` |
| `completed {id}` | Completato | Il flusso è terminato per intero |
| `failed {id, reason, message}` | Non riuscito | Il flusso è terminato con un errore |
| `cancelled {id}` | Annullato | L’utente ha interrotto il flusso o è terminato l’ambito dell’istanza |

:::diagram {engine=mermaid title="Ciclo di vita del flusso: inizio, frammenti e un solo esito finale tra completato, non riuscito e annullato"}
flowchart LR
    start(["begun"]) --> growing["Scrittura in corso — arrivano frammenti chunk, growing attivo"]
    growing -- "completed" --> done["Completato"]
    growing -- "failed" --> failed["Non riuscito"]
    growing -- "cancelled" --> cancelled["Annullato"]
:::

- L’inizio del flusso è segnalato da `begun`. Il nome `started` è già usato dal valore di base dell’elemento che indica «avviato dalla composizione».
- Il flusso termina con un solo evento tra `completed`, `failed` e `cancelled` e `growing` diventa falso. L’elenco rimane `ready` e il record che cresce viene visualizzato con `aria-busy`.
- Un’azione che avvia un flusso (`submit`, `attach`) risponde quando il flusso inizia. Le regole che ne attendono la fine ascoltano `completed`, `failed` o `cancelled`.
- `cancel {id}` chiede all’host di interrompere la scrittura. Se l’host non supporta l’operazione, il componente interrompe soltanto l’attesa, smette di applicare gli aggiornamenti e chiude il flusso con `cancelled`.
- Ogni frammento aggiorna il record con una patch per identificatore. A ogni frammento cresce la versione del record, oppure l’elenco dichiara `changes: content`. Consulta [Record: righe e nodi](/it/guide/smart-components/entries/#elenchi-di-grandi-dimensioni).
- Ogni frammento ricevuto avvia un ciclo distinto.

**Chat.** La chat ha un vocabolario proprio per l’attesa della risposta dell’assistente. `stop {conversation, id?}` significa «smetti di attendere». Dopo `applied` la sorgente interrompe la visualizzazione della risposta progressiva, il record riceve `wait: stopped` e il flusso termina con `cancelled`. Il server può comunque finire di scrivere la risposta. La funzionalità `reply-cancel` della porta permette di interrompere la scrittura stessa tramite `cancel {id}`. Il campo `wait` accetta `delayed`, `stopped`, `network` o `none`. `null` è interpretato come `none`.

## Conteggi approssimativi («~N»)

Se il conteggio dei record è approssimativo (`total-exact: false`), il numero viene mostrato con «~N», per esempio «~1.240 record». Finché il conteggio è approssimativo non si può eseguire un’azione su tutti i record che soddisfano il filtro. Servono un conteggio confermato, i filtri applicati e la funzionalità `bulk-under-filter`.

## Vedi anche

- [Composizioni](/it/guide/smart-components/assemblies/) — collegare la sorgente all’elenco attraverso le chiavi.
- [Regole](/it/guide/smart-components/rules/) — attesa della risposta dell’host, ramo alternativo ed esecuzioni concorrenti.
- [Nomi e vocabolario comune](/it/guide/smart-components/names/) — verbi e relativi intenti della porta.
