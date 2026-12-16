---
title: "Composizioni"
description: "Comporre schermate, schede e pannelli con parti, chiavi dei dati e regole. Gestire ruoli, layout, contenuto condizionale, parti per record e ciclo di vita delle istanze."
---

# Composizioni

Una composizione è un componente formato da altri componenti, per esempio una schermata, una scheda o un pannello. Al suo interno comprende **parti**, **dati** e **regole**. All’esterno espone le stesse impostazioni, gli stessi valori, eventi e azioni di una parte.

Descrivi la composizione in un manifesto e registrala con `SF.Assembly.define(manifest, {layouts, lang})`. Potrai usare il suo tag nella pagina come quello di qualsiasi altro componente smart.

## Esempio di elenco di record con ricerca

```json
{
  "id": "smart.record-list",
  "tag": "sf-record-list",
  "version": "1.0.0",
  "kind": "assembly",
  "family": "list",
  "settings": {"collection": {"type": "string"}},
  "values": {
    "selected": {"type": "string", "value": "chosen"},
    "total": {"type": "number", "value": "total"}
  },
  "events": {"open": {"carries": {"id": "string"}}},
  "actions": {"refresh": {}},
  "keys": {
    "collection": {"type": "string", "writer": "parent"},
    "query": {"type": "string", "writer": "search"},
    "items": {"type": "list", "writer": "source"},
    "total": {"type": "number", "writer": "source", "nullable": true},
    "state": {"type": "state", "writer": "source"},
    "chosen": {"type": "string", "writer": "logic", "initial": ""}
  },
  "roles": {
    "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
    "source": {"part": "sf-source", "bind": {"settings.collection": "collection", "settings.query": "query",
                                             "values.items": "items", "values.total": "total", "values.state": "state"}},
    "list": {"part": "sf-view-table", "bind": {"settings.items": "items", "settings.state": "state"}}
  },
  "layouts": {"default": {"file": "layout.default.html"}},
  "rules": [
    {"id": "r-open", "on": "list.open",
     "steps": [{"set": "chosen", "to": {"from": "id"}}, {"emit": "open", "with": {"id": {"from": "id"}}}]},
    {"id": "r-refresh", "on": "outside.refresh", "steps": [{"do": "source.refresh"}]}
  ]
}
```

:::diagram {engine=mermaid title="Nella composizione di un elenco di record le associazioni collegano i dati delle parti e una regola gestisce l’evento open"}
flowchart TB
    subgraph links["Associazioni: una parte scrive una chiave e un’altra la legge"]
        direction LR
        search["Ricerca"] --> query(["query"]) --> source["Sorgente"] --> items(["items"]) --> list["Elenco"]
    end
    subgraph moment["Regola r-open: all’apertura di un record"]
        direction LR
        rule{{"imposta chosen ed emette open"}} --> chosen(["chosen"])
        rule --> out["Evento esterno: open"]
    end
    list -- "evento open" --> rule
:::

Quando l’utente scrive, il campo di ricerca aggiorna `query`. La sorgente riceve la nuova query e aggiorna `items`. L’elenco si ridisegna. Le associazioni gestiscono tutta questa sequenza. Le regole gestiscono singoli eventi: all’apertura di un record ne conservano l’ID e avvisano il genitore. Quando il genitore richiede un aggiornamento, lo chiedono alla sorgente.

L’ambiente di prova di ui-admin usa questo approccio per un’intera schermata con menu, intestazione, elenco e pannello del record con sezioni caricate su richiesta. L’elenco offre ricerca, filtri, ordinamento, paginazione e viste salvate. Le tre composizioni superano la validazione e tutti i 35 scenari nel browser senza JavaScript specifico della schermata.

## Ogni chiave dei dati ha un solo proprietario

Una composizione dichiara le proprie chiavi. Ogni chiave ha un tipo e **un unico proprietario**, autorizzato a scriverla.

| Proprietario | Chi scrive la chiave |
|:---|:---|
| Nome di un ruolo | La parte che ricopre il ruolo, tramite un’associazione da uno dei suoi valori. |
| `parent` | Il genitore. La chiave rappresenta un’impostazione della composizione stessa. |
| `logic` | Le regole della composizione. Studio chiama questa chiave «variabile». |
| `derived` | Nessuno scrive la chiave: la composizione la calcola da altre chiavi. |

- Una chiave di proprietà `logic` richiede un valore `initial` del suo tipo dichiarato. La sua etichetta proviene da `keys.<key>` nel file di lingua.
- Il tipo `state` contiene uno dei sette stati dati: `idle`, `loading`, `ready`, `empty`, `error`, `refused` o `unavailable`.
- Se una scrittura interessa una chiave non dichiarata, proviene da un soggetto diverso dal proprietario o fornisce un valore di tipo errato, il runtime la rifiuta e registra l’errore.
- Ogni istanza della composizione ha chiavi proprie. Due composizioni possono usare indipendentemente gli stessi nomi.

## Chiavi derivate

Una chiave può essere calcolata da altre chiavi:

```json
"keys": {
  "kind":       {"type": "enum", "values": ["person", "company"], "writer": "choice"},
  "is-company": {"type": "boolean", "writer": "derived",
                 "from": {"left": {"key": "kind"}, "op": "eq", "right": {"value": "company"}}},
  "total":      {"type": "number", "writer": "derived",
                 "from": {"sum": [{"key": "subtotal"}, {"value": 300}]}},
  "request":    {"type": "object", "writer": "derived",
                 "from": {"object": {"query": {"key": "query"}, "page": {"key": "page"}}}}
}
```

- `from` è una lettura o una condizione costruita con le operazioni supportate dalle regole, come `sum`, `object`, `choose`, `eq` e `all`. Vedi [Letture e relative fonti](/it/guide/smart-components/rules/#letture-e-relative-fonti).
- Parti, regole e genitori non possono scrivere direttamente una chiave derivata.
- Il runtime calcola le chiavi derivate dopo aver applicato le scritture del ciclo e prima di propagare i risultati tramite le associazioni. Tutte le parti vedono così valori coerenti.
- Le chiavi derivate non hanno effetti collaterali. La verifica rifiuta dipendenze cicliche tra di esse.
- Se due regole rispondono allo stesso evento impostando un flag su `true` o `false`, esprimere la condizione una volta come chiave derivata.

:::diagram {engine=mermaid title="Modulo condizionale: la scelta aggiorna kind e la chiave derivata is-company abilita il campo del codice fiscale"}
flowchart LR
    choice["Scegli persona fisica o azienda"] --> kind(["kind"])
    kind --> derived{{"is-company: kind ha il valore company"}}
    derived --> flag(["is-company"])
    flag -- "if" --> inn["Campo del codice fiscale"]
:::

## Ruoli e collegamenti

Un’**associazione** mantiene sincronizzato lo stato: collega una chiave a un’impostazione di una parte per la lettura, oppure un valore della parte a una chiave per la scrittura.

| Entrata in `bind` | Direzione |
|:---|:---|
| `"settings.<setting>": "<key>"` | Chiave → impostazione della parte |
| `"values.<value>": "<key>"` | Valore della parte → chiave. La parte è proprietaria della chiave. |

- Ogni associazione viene verificata rispetto all’interfaccia della parte.
- Una parte può ricoprire un ruolo solo se ne supporta le associazioni.
- Le parti leggono e scrivono chiavi ed eseguono le richieste delle regole. Non si chiamano direttamente e non ascoltano gli eventi delle altre parti.

Un ruolo accetta i seguenti campi:

| Campo | Oggetto |
|:---|:---|
| `part` | Tag della parte, facoltativamente vincolato a una versione principale, per esempio `"sf-view-table@2"`. |
| `accepts` | Interfaccia che la parte deve implementare, per esempio `"map-view@1"`. |
| `bind` | Associazioni con le chiavi. |
| `settings` | Impostazioni costanti passate alla parte. |
| `start` | Momento di avvio della parte. Vedi [Primo disegno e caricamento differito](/it/guide/smart-components/first-paint/). |
| `if`, `hidden` | Quando rimuovere o nascondere la parte, come descritto di seguito. |
| `each` | Ripetere il ruolo per ogni record in un elenco. |

```json
"roles": {
  "inn":    {"part": "sf-input", "settings": {"name": "inn", "required": true}},
  "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
  "source": {"part": "sf-source", "bind": {"settings.query": {"key": "query", "debounce": 250}}},
  "map":    {"accepts": "acme-map-view@1", "part": "acme-map@1", "bind": {"settings.points": "points"}}
}
```

- **Impostazioni costanti.** Un ruolo può passare valori fissi come `"settings": {"name": "inn", "required": true}`. Ogni impostazione viene verificata rispetto all’interfaccia della parte, come un’associazione. Inserisci il testo fisso destinato all’utente in `roles.<role>.settings.<setting>` nel file di lingua della composizione: la parte lo riceve nella propria lingua. Per un testo proveniente dai dati, come il nome di un record o un messaggio dell’host, associa l’impostazione alla chiave che contiene il testo.
- **Elenchi fissi.** Per opzioni, schede fisse e colonne di tabella, indica solo valori e chiavi, per esempio `"options": [{"value": "open"}, {"value": "won"}]` e `"columns": [{"key": "title"}]`. Inserisci le etichette nel file di lingua. Vedi [Etichette per elenchi fissi](/it/guide/smart-components/language/#etichette-per-elenchi-fissi).
- **Associazioni con attesa.** Con `{"key": "query", "debounce": 250}` la chiave cambia subito, ma la parte riceve il valore dopo 250 ms senza ulteriori modifiche. L’unico operatore ammesso nelle associazioni è `debounce`.
- **Versione principale.** Puoi fissarla con `"part": "sf-view-table@2"`. Se al caricamento la versione principale è diversa, il runtime la rifiuta con `major-mismatch` e indica entrambe le versioni. Vedi [Impronta del contratto](/it/guide/smart-components/folder/#impronta-del-contratto).
- **Leggere più valori insieme.** Se una parte richiede più valori simultaneamente, associala a un’unica chiave di tipo oggetto con un solo proprietario. Eviti così di coordinare più chiavi con proprietari diversi.
- **Ruoli definiti da un’interfaccia.** Usa `"accepts": "<interfaccia>@<versione-principale>"` per verificare la dichiarazione `implements` della parte, come per il contenuto di uno slot. Una parte fornita da un partner entra nella composizione tramite un ruolo o uno slot che accetta l’interfaccia. Vedi [Pacchetti di partner e progetti](/it/guide/smart-components/packages/).

## Mostrare e nascondere le parti

```json
"roles": {
  "inn":  {"part": "sf-input", "if": "is-company", "settings": {"name": "inn", "required": true}},
  "note": {"part": "sf-input-textarea", "hidden": "!has-note"}
}
```

| Campo | Effetto | Quando usarlo |
|:---|:---|:---|
| `if` | Quando vale false, rimuove la parte dal DOM, dai valori inviati e dalla validazione. L’istanza conserva lo stato per il suo ritorno. Le regole del ruolo restano inattive durante l’assenza. | La parte non è pertinente, come il campo identificativo di un’azienda per una persona fisica. |
| `hidden` | Quando vale true, la parte resta nel DOM con l’attributo `hidden`. I campi interni sono disabilitati: non inviano valori e non bloccano l’invio. | L’utente può mostrare nuovamente la parte in qualsiasi momento. |

- `if` e `hidden` prendono una chiave booleana o la sua negazione, `!<key>`.
- Impostare `if="<key>"` su un elemento di layout applica la condizione a ogni ruolo al suo interno.
- Un campo nascosto soltanto con CSS può ancora inviare un valore vuoto o bloccare l’invio con un errore invisibile. Usa `if` o `hidden` per controllarne la partecipazione al modulo.

## Un ruolo per ogni record

```json
"roles": {
  "contact": {"part": "sf-contact-row", "each": "contacts",
              "bind": {"settings.name": "entry.name", "settings.phone": "entry.phone"}}
}
```

- `each` indica una chiave di elenco i cui record hanno un `id`. Scrivi `<x-role name="contact">` una sola volta nel layout: la composizione ripete il ruolo per ogni record nell’ordine dell’elenco.
- Ogni parte occupa il ruolo `contact[<record-id>]`. Le sue voci `bind` possono leggere `entry.<field>`.
- Quando l’elenco cambia, la composizione abbina le parti per ID del record. Per i record ancora presenti conserva elemento, input dell’utente e identificatori. La rimozione di un record rimuove la parte corrispondente e termina il suo ambito.
- Le regole ascoltano `contact.<event>` da qualsiasi record. Una lettura come `{"entry": "<field>"}` accede al record la cui parte ha emesso l'evento.
- Usa i passaggi `append` e `remove` per modificare un elenco di proprietà delle regole. Una parte proprietaria dell’elenco può scriverlo direttamente.
- Uno slot per record ripete contenuto fornito dalla pagina. Un ruolo per record ripete parti della composizione.

### Dentro un pannello contenitore

Se il punto `<x-role>` di un ruolo con `each` si trova dentro il pannello di un contenitore, la composizione ripete l’intero pannello nell’ordine dei record. Il pannello può essere un elemento con `role="tabpanel"`, un `<details>` o una sezione di `sf-accordion`. Ogni pannello riceve `data-entry="<record-id>"`. Il contenitore usa lo stesso elenco per le proprie voci e mostra il pannello del record selezionato.

```html
<x-role name="tabs">
  <div role="tabpanel"><x-role name="section"></x-role></div>
</x-role>
```

```json
"tabs":    {"part": "sf-tabs", "bind": {"settings.items": "sections", "values.selected": "current"}},
"section": {"part": "sf-field-group", "each": "sections", "start": "opened", "bind": {"settings.group": "entry.id"}}
```

- Scrivi il pannello una sola volta nel layout. Associa l’elenco del contenitore alla chiave di `each` tramite `"settings.items": "<chiave di each>"`.
- Il contenitore contrassegna un pannello chiuso con `hidden`. Una parte interna con `start: "opened"` si avvia quando l’utente apre la scheda.
- Il pannello record nell'ambiente di test utilizza questo modello per le sezioni fornite dall'host, con una scheda e una parte per sezione.

## Layout

Il layout è il template HTML della composizione. Dispone i ruoli tramite `<x-role>` e può mostrare i valori delle chiavi. Cambiare layout sposta le parti conservandone le istanze e lo stato. Per un ruolo con `each`, la composizione ripete `<x-role>` per ogni record.

```html
<section class="flex flex-column gap-1">
  <header class="flex items-cross-center gap-1">
    <x-role name="search"></x-role>
    <span class="text-on-surface-variant">{{total}}</span>
  </header>
  <x-role name="list"></x-role>
  <x-role name="source"></x-role>
</section>
```

## Interfaccia della composizione

Una composizione espone le stesse quattro parti dell’interfaccia di una parte.

| Membro | Dichiarazione | Dentro la composizione |
|:---|:---|:---|
| `settings` | Dichiarare una chiave di proprietà di `parent`. | Le regole possono reagire ai cambiamenti attraverso `outside.<setting>`. |
| `values` | Impostare `"value": "<key>"` sul valore. | Il valore espone quella chiave, che mantiene il suo unico proprietario. |
| `events` | Usa un passaggio `emit` in una regola. | — |
| `actions` | Dichiarare l'azione. | Le regole rispondono a `outside.<action>`. |

Il genitore può associare impostazioni e valori, ascoltare eventi e richiedere azioni, come per una parte. Può farlo tramite l’interfaccia pubblica, senza accedere alle parti interne della composizione.

La pagina passa la porta dell’host una sola volta alla composizione di primo livello. Il runtime la trasmette alle parti annidate. Vedi [Porte nelle composizioni](/it/guide/smart-components/data/#porte-nelle-composizioni).

## Confini della composizione

- Gli eventi di interfaccia di una parte si fermano al confine della composizione. Il passaggio `emit` emette esplicitamente un evento della composizione.
- Gli eventi DOM ordinari come `change`, `input` e `click` da un campo modulo all’interno della composizione possono attraversare il confine. Un evento di interfaccia dichiarato con `"carries": "native"` può anche attraversare.
- Se nessuna regola gestisce un’azione, il runtime la registra nel log. L’azione non risale al genitore.
- L’interfaccia pubblica visibile alla pagina comprende solo gli eventi della composizione.

## Identificatori delle istanze

L'ID di un'istanza è il suo **percorso di ruolo**.

| Posizione | ID |
|:---|:---|
| Sulla pagina | `page/<host id or data-sf-role>` |
| Dentro una composizione | `<ID genitore>/<ruolo>` |
| Parte per record | `<ID genitore>/<ruolo>[<ID record>]` |

- I template ricavano dal percorso gli ID per `for`, `aria-controls` e `aria-labelledby`. Sostituisci ogni sequenza di caratteri diversi da lettere con `-`, poi aggiungi `--<nome locale>`. Un contatore cambierebbe al riordino delle istanze e il rendering lato server non potrebbe riprodurlo.
- Un'istanza di primo livello senza `id` o `data-sf-role` produce un avviso e riceve `<tag>[<n>]` in base all'ordine del documento.
- I percorsi duplicati producono un errore di registro. La seconda istanza non viene avviata.
- Un’istanza individua il genitore tramite l’host di composizione più vicino nel DOM, anche prima che questo sia definito. I suoi cicli attendono l’avvio del genitore.

## Annunci per i lettori di schermo

Come ogni componente, una composizione dichiara ruolo e nome accessibile in `accessibility`. Elenca i valori da annunciare in `accessibility.announces`. Il livello dell’intestazione proviene da `heading-level`. Vedi [Accessibilità](/it/guide/smart-components/accessibility/).

## Ambito dell’istanza

Ogni istanza, sia essa una parte, una composizione o una parte per record, ha un **ambito**. Il runtime ne passa il segnale di annullamento al comportamento dell’istanza e alla composizione.

- Tutto ciò che l'istanza inizia appartiene al suo ambito, inclusi gli ascoltatori di eventi sulla pagina e altri nodi, timer, richieste, flussi, osservatori e qualsiasi livello registri.
- Se l’istanza viene rimossa dalla pagina e non viene reinserita nello stesso fotogramma, il suo ambito termina. Termina anche quando il record esce da un ruolo per record o quando viene rimossa la composizione che lo contiene. Tutte le attività associate all’ambito vengono annullate subito.
- Un passaggio in attesa alla chiusura dell’ambito restituisce `cancelled`. Una mutazione già inviata all’host non viene annullata retroattivamente. Il runtime registra e scarta le risposte tardive.
- Una parte rimossa tramite `if` o spostata durante un cambio di layout conserva il proprio ambito.
- `behaviour.js` riceve l'ambito e lo passa a tutto ciò che inizia:

```js
// scope è il segnale di annullamento che il runtime fornisce al comportamento dell’istanza
window.addEventListener('resize', onResize, { signal: scope });
const answer = await fetch(url, { signal: scope });
```

La verifica 36 monta e rimuove un’istanza 100 volte e conta ciò che rimane.

## Un unico modello di composizione

La composizione è il modello usato a runtime. Recipe e Document, i documenti di composizione di Docara e Larena, possono essere compilati in composizioni con ruoli, tipi standard di chiavi, associazioni e regole. Possono anche servire da formati di archiviazione e pubblicazione. Non introducono un ambito runtime separato, né associazioni, eventi o regole proprie.

## Cronologia e persistenza

In produzione il bus conserva solo lo stato corrente. La cronologia è un registro di sviluppo. Una chiave può dichiarare le seguenti opzioni:

| Bandiera | Oggetto |
|:---|:---|
| `"undoable": true` | Annulla e ridistribuisci la storia |
| `"persist": "url"` | Collegamenti profondi e navigazione con il pulsante Indietro |
| `"persist": "local"` | Ricorda la vista preferita dell'utente |
| `"persist": "host"` | Memorizzare una preferenza nell'applicazione |

- **Solo la composizione di primo livello salva le chiavi in modo persistente.** Le chiavi delle composizioni annidate restano in memoria e il registro lo segnala.
- **Il runtime non implementa ancora l’annullamento.** Puoi dichiarare `undoable`: la chiave funziona anche senza cronologia di annullamento. Quando definisce la composizione, il runtime registra una nota.
- **La persistenza nell’host è priva di trasporto.** Le destinazioni diverse da `url` e `local` usano la memoria e producono un avviso nel registro.

## Punti di collegamento

Una parte può dichiarare punti di collegamento: sono associazioni predefinite alle chiavi del vocabolario e usano lo stesso formato di `bind`:

```json
"connects": {"settings.items": "items", "settings.state": "state"}
```

- Quando inserisci la parte in una composizione, queste associazioni si attivano automaticamente.
- Un ruolo può ignorare un punto di connessione.
- Un punto di connessione indica una chiave fissa che la build può convalidare. Le chiavi selezionate in fase di esecuzione non possono servire come punti di connessione.
- Studio mostra l’associazione automatica in grigio con l’etichetta «Auto». L’utente può aprirla e modificarla.

## Vedi anche

- [Regole](/it/guide/smart-components/rules/) copre trigger, passaggi e ordine di esecuzione.
- [Dati del server](/it/guide/smart-components/data/) descrive il ruolo `source` e gli stati dei dati.
- [Slot](/it/guide/smart-components/slots/) spiega come la pagina fornisce una parte.
