---
title: "Regole"
description: "Descrivere il comportamento di una composizione con regole ordinate: trigger, condizioni, letture, passaggi, risposte dell’host, esecuzioni concorrenti e prevenzione dei cicli."
---

# Regole

Una composizione descrive la propria logica con **un elenco ordinato di regole**. Ogni regola ascolta un evento, verifica una condizione facoltativa ed esegue i passaggi in sequenza. Studio presenta queste scelte come «Quando → Solo se → Esegui». Le associazioni mantengono sincronizzato lo stato. Le regole reagiscono agli eventi.

## Struttura di una regola

```json
{"id": "r-delete", "on": "trash.press", "concurrency": "drop",
 "if": {"left": {"key": "chosen"}, "op": "filled"},
 "steps": [
   {"do": "source.delete", "with": {"ids": {"key": "chosen"}}},
   {"add": "removed", "by": {"value": 1}},
   {"reset": "chosen"}
 ],
 "otherwise": [{"do": "toast.show", "with": {"code": {"value": "delete-failed"}}}]}
```

| Campo | Etichetta in Studio | Significato |
|:---|:---|:---|
| `id` | — | Identificatore obbligatorio, univoco nel manifesto. È usato dal registro, dal rilevamento dei cicli e dal salvataggio in Studio. |
| `on` | Quando | L’evento che innesca la regola. |
| `if` | Solo se | La condizione che deve essere soddisfatta perché la regola venga eseguita. |
| `steps` | Esegui | Passaggi da eseguire nell’ordine indicato. |
| `otherwise` | Altrimenti | Passaggi eseguiti se l’host risponde `conflict`, `refused` o `unavailable`. |
| `concurrency`, `timeout`, `retry` | — | Come gestire le esecuzioni sovrapposte, quanto attendere e quando riprovare. |

## Trigger

| Espressione `on` | Quando si attiva |
|:---|:---|
| `<role>.<event>` | Una parte emette un evento, come `list.open` o `trash.press`. |
| `outside.<action>` | Un chiamante richiede un’azione alla composizione. |
| `outside.<setting>` | Cambia un’impostazione della composizione. |
| `data.<key>` | Per una chiave di proprietà di `parent`, ascolta invece `outside.<setting>`. |

Sia `outside.<setting>` che `data.<key>` portano `{value, previous}`. Usa `{"from": "value"}` per leggere il nuovo valore.

**Più trigger.** Usa un elenco come `"on": ["list.apply", "pagination.apply"]` per eseguire la regola in risposta a entrambi gli eventi. L’ordine delle regole resta quello dell’elenco. Una lettura `from` può accedere solo ai campi forniti con lo stesso tipo da tutti i trigger. Una lettura `{"entry": …}` richiede che ogni trigger provenga da un ruolo per record. La verifica 5 controlla entrambi i requisiti. Elenca ogni trigger una sola volta. Per esempio, se due eventi richiedono la stessa conferma, una sola regola permette di mantenerla in un unico punto.

## Passaggi

| Passo | Comportamento |
|:---|:---|
| `{"do": "<role>.<action>", "with": {…}}` | Richiede un'azione da una parte. |
| `{"set": "<key>", "to": read}` | Scrivi una chiave di proprietà delle regole. |
| `{"add": "<key>", "by": read}` | Incrementa una chiave numerica. |
| `{"reset": "<key>"}` | Ripristina il valore iniziale di una chiave. |
| `{"emit": "<event>", "with": {…}}` | Emette verso l’esterno un evento della composizione. |
| `{"check": condition}` | Continua se la condizione è valida. Altrimenti, termina la regola. |
| `{"refuse": {"reason": …}}` | Rifiuta la richiesta annullabile che ha attivato la regola. Una regola con questo passaggio viene eseguita immediatamente senza aspettare. |
| `{"ask": "<role>.open", "with": {…}, "answer": "<key>"}` | Apre una finestra di dialogo, attende la risposta dell'utente e scrive `{accepted, reason, value}` sulla chiave. |
| `{"append": "<list-key>", "item": read}` | Aggiunge un record con un `id` a un elenco di proprietà delle regole. |
| `{"remove": "<list-key>", "id": read}` | Rimuove il record con questo ID da un elenco di proprietà delle regole. |

**Individuare il record.** Se `do` o `ask` indica un ruolo ripetuto per ogni record, il passaggio riguarda il record la cui parte ha emesso l’evento. Solo un evento di quel ruolo identifica il record. Una regola che deve agire su un record ascolta quindi quel ruolo. Con qualsiasi altro trigger si arresta e il registro segnala un errore nel manifesto.

**Errori nei passaggi.** Richiedere un’azione non dichiarata dalla parte restituisce `refused` con motivo `no-action` e registra un errore. Altri tre casi restituiscono `unavailable`: `part-refused` se la composizione ha rifiutato la parte del ruolo, `not-present` se il ruolo è assente e `port-not-connected` se la parte non ha una porta collegata.

**Avviare una parte.** Se un passaggio indica una parte ancora inattiva, la avvia prima di richiedere l’azione. Un valore della parte senza un valore predefinito dichiarato fornisce inizialmente `null` alla propria chiave.

**Passaggi ammessi.** La verifica 5 rifiuta i passaggi fuori tabella. Per aggiungerne uno servono una nuova versione dello standard e un caso di prova che dimostri perché il comportamento non può essere espresso da una parte, da una chiave derivata o da una lettura. Implementa le altre operazioni, come cicli, calcoli e chiamate a servizi, nel `behaviour.js` della parte e rendile disponibili alle regole tramite un’azione.

## Quando viene eseguito `otherwise`

Il ramo `otherwise` si esegue solo quando un passaggio in attesa riceve `conflict`, `refused` o `unavailable`. Se `if` è falso, la regola viene saltata; se `check` fallisce, la regola termina. In nessuno dei due casi viene eseguito `otherwise`.

## Quali dati legge `otherwise`

In `otherwise`, `from` legge ancora l'evento di attivazione. Per leggere l'esito dell'host che ha terminato la regola, utilizzare `{"outcome": …}`.

| Lettura | Risultato |
|:---|:---|
| `{"outcome": "answer"}` | Risposta alla fase di attesa: `conflict`, `refused` o `unavailable`. |
| `{"outcome": "reason"}` | Il codice motivo dell'host, `timeout` dopo un timeout o `busy` dopo un'esecuzione non eseguita. Restituisce `""` se l'host non ha fornito alcun codice. |
| `{"outcome": "message"}` | Il messaggio dell'host, o `""` se non è stato fornito. |

```json
"otherwise": [
  {"do": "toast.show", "with": {"code": {"outcome": "reason"}, "text": {"outcome": "message"}, "tone": {"value": "error"}}},
  {"check": {"left": {"outcome": "answer"}, "op": "eq", "right": {"value": "conflict"}}},
  {"do": "source.refresh"}
]
```

- Fuori da `otherwise` l’esito non è disponibile. La verifica 5 segnala come errore ogni lettura dell’esito in quel contesto.
- Una risposta `cancelled` salta `otherwise`, quindi il ramo non legge mai il risultato. Per rispondere alla cancellazione, ascolta l'evento `cancelled` della parte.
- Prima dell’introduzione di questa lettura, nell’ambiente di prova gli strumenti per l’IA tentavano di ottenere `reason` e `message` dell’host tramite `from` su `trash.press`, evento privo di payload.

## Letture e relative fonti

| Lettura | Fonte |
|:---|:---|
| `{"from": "<field>"}` | Un campo nel payload dell'evento. |
| `{"key": "<key>"}` | Una chiave dei dati. Un percorso con punti come `answer.accepted` legge un campo di una chiave di tipo oggetto. |
| `{"value": …}` | Una costante che mantiene il suo tipo. |
| `{"entry": "<field>"}` | Un campo del record la cui parte ha emesso l'evento, per un ruolo per record. |
| `{"new": "id"}` | Un nuovo ID univoco nella pagina per un nuovo record, generato senza contatore. Dopo la scrittura resta invariato. |
| `{"object": {"<field>": read, …}}` | Un oggetto costruito da letture, per un payload di richiesta, un evento emesso o una chiave derivata. |
| `{"sum": [read, …]}`, `{"difference": [read, read]}`, `{"product": [read, …]}` | Somma, differenza o prodotto. Un operando mancante o `null` produce `null`. |
| `{"count": read}` | Numero di record in una lista. |
| `{"choose": condition, "then": read, "else": read}` | Una delle due letture selezionate dalla condizione. |
| `{"outcome": "<field>"}` | Il campo `answer`, `reason` o `message` del passaggio in attesa che ha concluso la regola. Disponibile solo in `otherwise`. |

Una condizione può apparire ovunque sia consentita una lettura booleana.

## Condizioni

Scrivi una condizione come `{"left": read, "op": operator, "right": read}`.

| Operatore | Significato | Richiede `right` |
|:---|:---|:---|
| `eq`, `ne` | Uguale, non uguale | Sì |
| `gt`, `lt` | Maggiore, minore | Sì |
| `has` | Contiene | Sì |
| `filled`, `empty` | Valorizzato, vuoto | No |
| `yes`, `no` | Vero, falso | No |

`{"all": [condition, …]}` è vero se tutte le condizioni sono vere. `{"any": [condition, …]}` è vero se almeno una è vera. Usa `if` per subordinare l’intera regola a una condizione o `check` per interrompere i passaggi in corso.

Come i passaggi, le letture e le condizioni provengono da elenchi chiusi. Non supportano espressioni arbitrarie, concatenazione di stringhe o funzioni. Le stringhe rivolte all'utente provengono da file di lingua.

## Le regole trasmettono codici

Per una conferma, un conteggio o un errore, la regola passa alla parte un codice e un numero. Per esempio, `{"code": {"from": "reason"}, "count": {"key": "total"}}`. La parte cerca il codice nel file di lingua della composizione e sceglie la forma plurale in base al conteggio. Vedi [Messaggi selezionati tramite i codici delle regole](/it/guide/smart-components/language/#messaggi-selezionati-tramite-i-codici-delle-regole). Usa un identificatore in kebab-case, come `delete-failed` o `count-changed`. La verifica segnala il testo destinato all’utente inserito direttamente nelle regole. La traduzione della composizione ha la precedenza. La parte mostra il `message` dell’host solo se manca la traduzione del codice.

## Esecuzione delle regole

1. **Ciclo di esecuzione.** Un ciclo comprende un evento e tutte le regole che lo ascoltano, nell’ordine dell’elenco. Ogni regola esegue i propri passaggi in sequenza.
2. **Scritture in sospeso.** Le scritture sulle chiavi si accumulano durante il ciclo e vengono applicate insieme alla fine. Le associazioni propagano i nuovi valori alle parti e li espongono tramite `values`. Un passaggio legge prima le scritture in sospeso del proprio ciclo, poi i valori già applicati.
   - Prima di mettersi in attesa, il passaggio applica tutte le scritture precedenti del ciclo e le associazioni le propagano subito. Le scritture successive si applicano al termine del ciclo. Una chat può così mostrare il pulsante «Interrompi» mentre attende la risposta.
   - `add` incrementa la chiave al momento dell’applicazione della scrittura. Due esecuzioni `parallel` conservano entrambi gli incrementi. Un `add` nello stesso ciclo tiene conto delle scritture precedenti di quel ciclo.
3. **Attesa.** Un passaggio che contatta l’host, per esempio per richiedere dati alla sorgente o salvare, attende la risposta.
   - La regola continua solo dopo `applied`.
   - Con `conflict`, `refused` o `unavailable`, la sequenza ordinaria termina, viene eseguito `otherwise` e il registro riporta l’esito insieme a `message` dell’host.
   - Una risposta `cancelled` termina i passaggi senza eseguire `otherwise`. L'utente potrebbe aver interrotto l'esecuzione, una nuova esecuzione potrebbe averlo sostituito o l'ambito dell'istanza potrebbe essere terminato. Il registro registra una cancellazione.
   - Un'azione che avvia un flusso risponde non appena il flusso inizia.
   - Un evento sorgente che riporta un'operazione completata, come `saved` o `deleted`, inizia un nuovo turno.
4. **Aggiornamenti pessimistici predefiniti.** I dati cambiano dopo `applied`.
   - Se una regola termina senza applicare una scrittura, restituisce il risultato che l'ha conclusa.
5. **Prevenzione dei cicli.** Una regola non viene eseguita due volte per la stessa causa. Ogni ciclo conserva la catena delle regole che lo ha attivato. Alla profondità 32 la catena si interrompe e viene registrato un errore. Ogni `emit` che inoltra un evento fuori dalla composizione aggiunge un anello: l’evento può quindi attraversare al massimo 32 confini. Al raggiungimento del limite il registro identifica l’istanza più interna. Riscrivere un valore identico è privo di effetto. La build rifiuta cicli di associazioni tra livelli.
6. **Le risposte asincrone conservano la causa.** La risposta di una sorgente avvia il proprio ciclo con la catena del ciclo richiedente, preservando la protezione anche dopo un’attesa. I dati non richiesti ricevuti da una porta avviano un ciclo con catena vuota.

:::diagram {engine=mermaid title="La risposta dell’host determina se la regola prosegue, esegue otherwise o termina per annullamento"}
sequenceDiagram
    participant trash as Pulsante Elimina
    participant asm as Composizione
    participant src as Sorgente
    participant host as Host
    trash->>asm: evento trash.press
    asm->>src: esegui source.delete
    src->>host: richiesta
    host-->>src: risposta
    alt applied
        src-->>asm: applied
        asm->>asm: esegui i passaggi successivi
    else conflict, refused o unavailable
        src-->>asm: errore con motivo
        asm->>asm: esegui otherwise e registra il risultato
    else cancelled
        src-->>asm: cancelled
        asm->>asm: termina i passaggi senza eseguire otherwise
    end
:::

## Esecuzioni concorrenti

Mentre un ciclo attende, nuovi eventi possono avviarne altri. Per esempio, un utente può inviare un secondo messaggio mentre il primo è ancora in invio. Una regola o un’azione di una parte può stabilire come gestire esecuzioni sovrapposte. Le impostazioni sono le stesse in entrambi i casi.

```json
{"id": "r-send", "on": "composer.submit", "concurrency": "drop", "timeout": 30000,
 "steps": [{"do": "source.submit", "with": {"values": {"key": "draft"}}}]}
```

| `concurrency` | Comportamento quando un’esecuzione precedente è in attesa |
|:---|:---|
| `parallel` (predefinito) | La nuova esecuzione inizia subito e procede insieme alla precedente. |
| `queue` | La nuova esecuzione attende che finisca la precedente. L’ordine viene conservato. |
| `drop` | La nuova esecuzione viene scartata. Una richiesta annullabile riceve un rifiuto con motivo `busy`. |
| `latest` | La nuova esecuzione sostituisce la precedente. Il passaggio in attesa restituisce `cancelled` e la sua richiesta viene interrotta. |

- **Le mutazioni non possono usare `latest`.** L'host può già aver applicato una mutazione quando la sua richiesta viene interrotta. Un'azione di mutazione, o una regola che attende una mutazione come `save`, `delete` o `submit`, deve utilizzare `parallel`, `queue` o `drop`. La verifica 5 rifiuta `latest` per queste azioni del vocabolario.
- **Identificare ogni mutazione** con la revisione del record (`revision`) e una chiave client (`client-key`). La sorgente genera la chiave. Un nuovo tentativo con la stessa chiave identifica la stessa mutazione.
- **`timeout`** è in millisecondi. Un passaggio che supera il tempo previsto restituisce `unavailable` con la ragione `timeout`, e la sua richiesta viene interrotta.
- **`retry`** accetta `{"times": n, "delay": ms}`. Le letture riprovano su `unavailable`. Le mutazioni riprovano solo con `client-key` e con la revisione originaria. Né `refused` né `conflict` avviano un nuovo tentativo.
- Ogni richiesta, flusso o attesa appartiene all’ambito dell’istanza. La sostituzione con `latest`, la scadenza di `timeout` e la rimozione dell’istanza usano lo stesso meccanismo di annullamento.
- Il registro indica ogni ciclo avviato mentre un altro ciclo sullo stesso bus era in attesa, insieme alla decisione presa in base alle impostazioni di concorrenza.

La sorgente utilizza `latest` per le letture e applica solo la risposta più recente.

## Eventi che attendono una risposta

Un evento con `"waits": true` applica lo stesso contratto di attesa dal lato della parte. La parte emette l’evento, contrassegna i campi interessati del record con `write: pending` e attende l’esito tramite l’azione `settle {id, answer, record}`. Per ogni risposta diversa da `applied` mostra la versione del record fornita dall’host e la contrassegna con `write: failed`. Questo meccanismo serve alla modifica delle celle. Vedi [Voci, righe e nodi](/it/guide/smart-components/entries/). L’attesa della risposta dell’utente a `ask` funziona allo stesso modo e conserva la catena delle cause.

## Chiavi ottimistiche e modifiche atomiche

- Una chiave con `"optimistic": true` visualizza immediatamente la modifica e mantiene un'istantanea. Se l'host rifiuta la modifica, il runtime ripristina l'istantanea e contrassegna il record `write: failed`.
- Per rendere atomiche più modifiche, inviale in **un solo salvataggio** all’host. L’interfaccia non unisce richieste separate in una transazione.

## Esempi commentati

**Aprire un record e informare il genitore.**

```json
{"id": "r-open", "on": "list.open",
 "steps": [{"set": "chosen", "to": {"from": "id"}},
           {"emit": "open", "with": {"id": {"from": "id"}}}]}
```

Quando l’elenco emette `open {id}`, la regola scrive l’ID in `chosen` ed emette un evento `open` della composizione con lo stesso ID. Il valore `selected` della composizione, associato a `chosen`, si aggiorna alla fine del ciclo.

**Eliminare dopo la conferma.**

```json
{"id": "r-trash", "on": "trash.press", "concurrency": "drop",
 "if": {"left": {"key": "chosen"}, "op": "filled"},
 "steps": [
   {"ask": "confirm.open", "answer": "answer"},
   {"check": {"left": {"key": "answer.accepted"}, "op": "yes"}},
   {"do": "source.delete", "with": {"ids": {"key": "chosen"}}},
   {"reset": "chosen"}
 ],
 "otherwise": [{"do": "toast.show", "with": {"code": {"outcome": "reason"}}}]}
```

Se non è selezionato nulla, la regola viene saltata. Altrimenti, si apre la finestra di dialogo di conferma. Se l'utente declina, `check` termina la regola senza eseguire `otherwise`. Se l'host restituisce `conflict`, `refused` o `unavailable`, la regola salta `reset` ed esegue `otherwise`. La notifica visualizza la stringa localizzata per il codice motivo dell'host. Una seconda pressione durante l'eliminazione viene scartata.

**Tenere aperto un pannello con modifiche non salvate.**

```json
{"id": "r-keep-open", "on": "panel.close",
 "if": {"left": {"from": "unsaved"}, "op": "yes"},
 "steps": [{"refuse": {"reason": {"value": "unsaved"}}}]}
```

Il pannello invia una richiesta `close` annullabile. La regola con `refuse` viene eseguita immediatamente e l'azione del pannello restituisce `refused`.

**Aggiungere e rimuovere i contatti in un modulo.**

```json
[{"id": "r-add-contact", "on": "add.press",
  "steps": [{"append": "contacts", "item": {"object": {"id": {"new": "id"}, "name": {"value": ""}}}}]},
 {"id": "r-drop-contact", "on": "contact.detach",
  "steps": [{"remove": "contacts", "id": {"entry": "id"}}]}]
```

La prima regola aggiunge un contatto vuoto con un nuovo ID. Il ruolo `contact` utilizza `each` per aggiungere immediatamente la riga. La seconda regola ascolta `detach` da qualsiasi riga e rimuove il record associato alla riga che ha emesso l’evento.

**Aggiornare su richiesta esterna e contare gli aggiornamenti.**

```json
{"id": "r-refresh", "on": "outside.refresh",
 "steps": [{"do": "source.refresh"}, {"add": "refreshed", "by": {"value": 1}}]}
```

**Tornare alla prima pagina quando la query cambia.**

```json
{"id": "r-first-page", "on": "data.query", "steps": [{"do": "pagination.go-to-page", "with": {"page": {"value": 1}}}]}
```

Una nuova query non modifica la pagina da sola. La regola ordina alla paginazione di tornare alla pagina 1.

## Le regole in Studio

Studio visualizza ogni regola come due punti uniti da un filo. Il punto di uscita appartiene alla parte che emette l'evento di attivazione. Il punto di ingresso appartiene alla parte presa di mira dal primo passo. La modifica di una regola lascia intatte le altre. Punti e fili visualizzano la regola. Studio salva l'elenco ordinato e le regole in ascolto per lo stesso evento vengono eseguite in quell'ordine.

## Vedi anche

- [Composizioni](/it/guide/smart-components/assemblies/): chiavi, chiavi derivate, ruoli e associazioni utilizzati dalle regole.
- [Dati del server](/it/guide/smart-components/data/) descrive le risposte dell'host e il ciclo di vita del flusso.
- [Finestre e pannelli](/it/guide/smart-components/layers/) copre il passaggio `ask` e la risposta dell'utente.
- [Verifiche](/it/guide/smart-components/quality/): leggere i cicli di esecuzione nel registro di debug.
