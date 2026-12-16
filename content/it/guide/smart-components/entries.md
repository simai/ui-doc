---
title: "Voci, righe e nodi"
description: "Chiavi, stato e selezione dei record, azioni sulle righe, modifiche nelle celle e rendering di elenchi di grandi dimensioni."
---

# Voci, righe e nodi

Tabelle, elenchi, alberi e feed mostrano i **record** sotto forma di righe, voci, nodi o messaggi. Vediamo quali campi può avere un record, come gestire la selezione e lo stato di ciascuno, come aggiornare un singolo record e come visualizzarne migliaia in modo efficiente.

## Chiavi dei record

Ogni record ha un `id` di tipo `id` e può utilizzare queste chiavi dal vocabolario condiviso:

| Chiave | Etichetta | Significato |
|:---|:---|:---|
| `revision` | Versione | Serve a confrontare e sostituire il record. Ogni modifica trasmette la revisione. Tutte le sezioni di un record condividono la stessa revisione. Per un record in corso di scrittura, incrementala a ogni blocco ricevuto. |
| `client-key` | Chiave di scrittura | Chiave stabile generata dalla sorgente per una modifica. Un nuovo tentativo con la stessa chiave identifica la stessa modifica. |
| `growing` | Scrittura in corso | L’altra parte sta ancora scrivendo il record, dall’evento `begun` alla fine del flusso. L’elenco resta `ready` e il record viene visualizzato con `aria-busy`. |
| `write` | Invio | Stato della scrittura del record: `pending`, `failed` o `done`. L’elenco resta `ready`. |
| `allowed` | Azioni ammesse | Azioni disponibili per questo record |
| `writable` | Campi modificabili | Campi che l'utente corrente può modificare in questo record |
| `level` | Livello | Profondità nell’albero, contando da zero |
| `siblings`, `place` | Totale e posizione al livello | Numero di nodi fratelli e posizione del nodo a quel livello |
| `address` | Indirizzo | Indirizzo del record, utilizzato per copiare un link o aprire il record completo |
| `trail` | Percorso | ID dei record lungo il percorso dalla radice |
| `cursor` | Continuazione | Cursore per la pagina successiva del livello o dell'elenco corrente |

Gli alberi utilizzano anche `parent`, `position`, `has-children`, `expanded`, `icon` e `icon-expanded`. I feed utilizzano anche `deleted` e `files`.

Usa nomi in kebab-case per i campi dei record. Prima di trasmettere i record, la sorgente traduce i nomi dei campi dell’host, come `__tree.*`, `href` e `path`, nei nomi del vocabolario. I nomi come `__x` restano interni. Per `href` e `url` usa `address`.

## Stato del singolo record

Un componente che mostra più record può dichiarare in `entry-state` i campi che mantiene localmente, indicizzati per ID del record:

```json
"entry-state": {"current": "boolean", "pending": "list", "loading": "boolean"}
```

- Lo stato del singolo record non dispone di un bus né di regole proprie.
- Quando cambia `items`, il componente conserva lo stato degli ID ancora presenti ed elimina quello degli ID rimossi.
- Un modello può leggere questo stato con espressioni come `row.@current`.

## Selezione

Un componente dichiara `"selection": "none" | "one" | "many"`.

| Modalità | Valori |
|:---|:---|
| `one` | `selected` detiene l'ID del record corrente. |
| `many` | `selected` identifica il record corrente. `selection` elenca gli ID selezionati in ordine di record. |

- Entrambi i valori possono essere impostati esternamente.
- Il componente memorizza gli ID selezionati separatamente dai record. Quando riceve nuovi `items`, conserva gli ID presenti, rimuove gli altri e comunica la modifica con un unico evento `change`.
- Un valore può dichiarare `"max"`. Il componente rifiuta una selezione oltre questo limite e segnala il rifiuto.
- La selezione di un intervallo e la selezione con un riquadro di trascinamento sono due modalità di interazione. Entrambe usano la stessa interfaccia di selezione.

## Azioni sui record

| Funzionamento | Richiesta |
|:---|:---|
| Agire su una riga | `apply {action, scope: entry, ids: [id]}`. Il componente che contiene i record fornisce `revisions`. |
| Riordinare i record | `move {ids, parent, before, revisions}`. Per `before` usa un ID oppure `null` per spostare alla fine. |
| Atto sulla selezione | `apply {action, scope: selection, ids, revisions}` |
| Agire su tutti i record che corrispondono al filtro | `apply {action, scope: filter}`. Serve un conteggio confermato. Una stima non basta. |

Offri un'azione su un record solo quando il suo campo `allowed` include quell'azione.

## Modificare un record in una cella

Lo standard rappresenta la modifica di un campo di un record dentro una cella con un evento che dichiara `"waits": true`:

1. Il record conserva `write` per ogni campo, per esempio `{"published": "pending"}`.
2. La modifica trasmette `revision` e `client-key`.
3. Il risultato arriva attraverso l'azione `settle {id, answer, record}`.
4. Se la risposta è diversa da `applied`, la cella mostra il valore dell’host e contrassegna il campo come `failed`.

> **Supporto a runtime.** Lo standard definisce `settle` e gli eventi con `"waits": true`. Nessun componente distribuito li dichiara attualmente. In `sf-view-table` la modifica in cella è già disponibile: un clic sulla casella di controllo emette `sf-view-table-cell-set` con `{id, key, value, revision}` e la vista dei dati inoltra l’evento alla porta. Vedi [Tabella](/it/sets/view/table/).

## Elenchi di grandi dimensioni

- Un elenco può dichiarare `"entries": {"key": "id", "changes": "revision"}` oppure usare `"changes": "content"`. L’associazione invia quindi aggiornamenti per ID nella forma `{upsert, remove, order}`.
  - Per ignorare i valori invariati, la modalità predefinita `changes: revision` confronta ID e revisioni. Con `changes: content` il confronto avviene sui campi del record.
  - Per un record che cresce, come una risposta in streaming, l’host deve incrementare la revisione a ogni aggiornamento, oppure l’elenco deve dichiarare `content`. Altrimenti gli aggiornamenti con revisione invariata vengono ignorati.
- Un componente che può mostrare **più di 300 record** deve dichiarare `"window": true`. Gli altri componenti possono attivare la stessa opzione.
  - Visualizza i record visibili più un margine aggiuntivo e comunica `window {first, last}`.
  - Il markup statico rende solo la prima pagina.
- Aggiorna il record modificato **sul posto**, ripetendo il rendering solo per quel record. Il suo elemento DOM conserva così focus e selezione. Sostituire il nodo di un messaggio a ogni blocco di una risposta in streaming può spostare il focus su `body`.
- Per una cella che mostra solo un valore usa markup con classi CSS. Monta un elemento smart nella cella solo durante la modifica.

Il costo maggiore è il rendering. Un ciclo del bus con 200 parti collegate richiede meno di 1 ms. Sostituire un elenco di 10.000 record richiede 38 ms, contro 32 ms per l’applicazione degli aggiornamenti per ID.

Il [profilo di qualità](/it/guide/smart-components/quality/#profilo-di-qualità) dello standard stabilisce questi limiti:

| Scenario con CPU rallentata di un fattore 4 | Limite |
|:---|:---|
| Primo rendering, 100 record | ≤ 1 s |
| Primo rendering, 1.000 record | ≤ 1,5 s |
| Aggiornamento di un record | ≤ 50 ms indipendentemente dal numero di record |
| Nodi DOM per record | ≤ 30 |
| Esempio con 10.000 record | ≤ 2 volte il tempo dell’esempio con 1.000 record |
| Ciclo del bus con 200 parti collegate | ≤ 5 ms |

## Vedi anche

- [Dati del server](/it/guide/smart-components/data/): revisioni, conflitti e `client-key`.
- [Regole](/it/guide/smart-components/rules/): eventi che attendono una risposta.
- [Markup e template](/it/guide/smart-components/markup/): stato del record, per esempio `row.@current`, nei blocchi `each` con `key`.
