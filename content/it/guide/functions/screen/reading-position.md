---
title: "Posizione di lettura"
description: "SF.readingPosition mantiene la posizione di lettura in un flusso, un registro o una conversazione quando il contenuto cambia e segnala la vicinanza ai bordi."
---

# Posizione di lettura

In un flusso, un registro o una chat possono arrivare voci in fondo o essere caricati messaggi precedenti in cima. `SF.readingPosition` mantiene fermo il contenuto che l’utente legge. La colonna segue una nuova voce solo se il lettore era in fondo, mentre l’avvicinamento a un bordo può avviare il caricamento di altre voci. [Flusso](/it/smart/content/list-feed/) ed [Elenco](/it/smart/content/list/) usano lo stesso meccanismo.

## Sintassi

```js
const {create, watchEdge, scrollerOf} = SF.readingPosition;

const position = create(scroller, {onStart: () => loadEarlier()});
scroller.addEventListener('scroll', () => position.check());

position.keep(() => column.prepend(earlier));   // aggiunge la cronologia in cima mantenendo la lettura
const follow = position.atEnd();
column.append(entry);
if (follow) position.toEnd();                   // segue la nuova voce solo se il lettore era in fondo
```

| Membro | Funzione |
|:---|:---|
| `create(scroller, {nearEnd, nearStart, onStart})` | Crea il controller di un’area scorrevole. `nearEnd` indica quanti pixel dal fondo contano ancora come «in fondo» (96), `nearStart` la soglia dall’inizio (240) e `onStart` la funzione da chiamare vicino all’inizio. |
| `watchEdge(sentinel, callback, {root, margin})` | Osserva un marcatore al bordo e chiama `callback` quando rientra nel margine configurato (`margin`, predefinito `200px`). Restituisce la funzione per interrompere l’osservazione. |
| `scrollerOf(node)` | Antenato più vicino con scorrimento verticale. Se scorre la pagina restituisce `null`. Passa il risultato in `root`. |
| `NEAR_END`, `NEAR_START`, `EDGE_MARGIN` | Valori predefiniti: 96, 240 e `'200px'`. |

Nel controller `atEnd()` e `atStart()` indicano la vicinanza a fondo e inizio. `keep(mutate)` modifica il contenuto conservando la posizione. `toEnd({instant, settle, then})` raggiunge il fondo nel frame successivo con scorrimento fluido, salvo `instant`. Chiama `check()` durante lo scorrimento. `hold()` e `release()` sospendono e riattivano le notifiche di inizio. La proprietà `element` contiene l’area e può essere sostituita.

## Disponibilità

Nel core, appena eseguito `core.js`.

## Esempio

In questa colonna di messaggi «Aggiungi in fondo» accoda una voce. Se prima scorri verso l’alto, la colonna resta ferma. «Carica messaggi precedenti» inserisce voci in cima senza spostare quelle visibili. Scorri verso l’inizio per vedere la chiamata a `onStart` nel registro.

:::example {id="guide/functions/reading-position" label="Posizione di lettura" preview=sandbox log_console=true}
:::

## Casi particolari

- Una colonna non ancora visualizzata è considerata già in fondo.
- `toEnd` scorre gradualmente. Se l’utente ha impostato `prefers-reduced-motion: reduce`, il passaggio è immediato.
- Dopo la sostituzione della colonna, `toEnd({settle: true})` sospende `onStart` per un frame. Si evita così di richiedere altra cronologia quando la colonna si trova solo momentaneamente all’inizio.
- Vicino all’inizio ogni chiamata a `check()` richiama `onStart`. Il codice chiamante deve verificare se è già in corso una richiesta.
- In assenza di `IntersectionObserver`, `watchEdge` non interviene. Fornisci un pulsante «Mostra altro».

## Vedi anche

- [Flusso](/it/smart/content/list-feed/) — flusso con caricamento progressivo.
- [Elenco](/it/smart/content/list/) — elenco che mantiene la posizione durante gli aggiornamenti.
