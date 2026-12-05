---
title: "Vista dei dati"
description: "Il componente sf-view coordina il caricamento dei record e le diverse modalità di visualizzazione."
---

# Vista dei dati

La vista dati collega un elenco di record all’applicazione. Quando l’utente cerca, filtra, ordina, cambia pagina o seleziona un’azione, la vista comunica la richiesta. L’applicazione gestisce l’archiviazione e le chiamate di rete e restituisce i record. La vista trasmette la risposta alla tabella, bacheca, griglia di schede o calendario e ai controlli di paginazione. Usala per integrare una qualsiasi di queste modalità di visualizzazione.

**Componente del set `view`.** Il componente è distribuito con [SIMAI View](/it/sets/view/) (`simai/ui-view`, pacchetto npm `@simai-studio/view`) e usa la licenza [Pro](/it/sets/licence/). Questa pagina mostra una tabella. Per le altre modalità vedi [Bacheca](/it/sets/view/board/), [Schede](/it/sets/view/cards/) e [Calendario](/it/sets/view/calendar/). Per le versioni dei componenti nella release del set vedi [Viste dei dati](/it/sets/view/#release-del-set).

## Esempio

In questo esempio l’applicazione è costituita da poche righe di JavaScript e un array di progetti. I pulsanti sopra la tabella permettono di simulare tre risposte: dati disponibili, accesso negato o errore del server.

:::example {id="smart-components/table/application" label="Vista dei dati collegata all’applicazione"}
:::

## Markup

```html
<sf-view aria-label="Ordini" preferences-key="shop.orders">
  <sf-view-table slot="content" aria-label="Ordini" layout="auto"></sf-view-table>
  <sf-pagination slot="pagination" page-sizes="10,20,50,100"></sf-pagination>
</sf-view>
```

Gli slot `toolbar`, `content` e `pagination` sono facoltativi. Ciascuno ha un contenuto predefinito.

## Modalità di visualizzazione

L’attributo  `layout`  seleziona il modo in cui la visualizzazione visualizza i record.

| `layout` | Risultato | Pagina |
|:---|:---|:---|
| `auto`, `table`, `list` | Tabella `<sf-view-table>`. Con `auto` i dati appaiono in tabella quando c’è spazio e in un elenco sugli schermi stretti. | [Tabella](/it/sets/view/table/) |
| `board` | `<sf-view-board>`  scheda con colonne che rappresentano i valori di un campo | [Bacheca](/it/sets/view/board/) |
| `cards` | `<sf-view-cards>`  griglia della carta | [Schede](/it/sets/view/cards/) |
| `calendar` | `<sf-view-calendar>`  calendario | [Calendario](/it/sets/view/calendar/) |

Il valore predefinito è  `layout="auto"`. Una modalità sconosciuta registra un avviso per console e visualizza una tabella. Usare  `switchLayout(kind)`  per passare senza ricaricare. I record selezionati e una scheda aperta adiacente rimangono in posizione.

Per ogni modalità la vista utilizza la stessa richiesta, `query.change`, per ottenere una finestra di record: una pagina della tabella, le colonne della bacheca, un gruppo di schede o i giorni visibili del calendario. L’applicazione restituisce le impostazioni della modalità in `view_config.layouts.<modalità>`.

## Porta dati

Dopo che l’elemento è stato definito, l’applicazione collega un adattatore:

```js
const view = document.querySelector('sf-view');
await customElements.whenDefined('sf-view');
view.setHostPort({
  version: '1.1.0',
  capabilities: ['saved-views', 'row-actions'],
  raise(intent, payload, {signal}) {
    return appDataViewPort.raise(intent, payload, {signal});
  },
});
```

`raise`  risponde immediatamente o tramite una Promessa con  `applied`,  `conflict`,  `refused`, o  `unavailable`. Prima di scrivere, l’applicazione verifica autorizzazioni, campi consentiti, azioni e revisioni. La visibilità del pulsante e i conteggi forniti dal client non possono stabilire l’autorizzazione.

Con `query.change` il componente trasmette `sequence` e la query corrente. La risposta `applied` contiene `records`, `columns`, `total` e `echo`. I record includono `id`, `revision` e `actions`. Solo la risposta corrispondente all’ultimo `sequence` aggiorna lo schermo. Se il totale è approssimativo, l’applicazione aggiunge `total_exact: false`: la vista mostra «~N» e richiede il totale esatto (`query.count`) prima di eseguire un’azione su tutti i record filtrati.

Gli stati `loading`, `populated`, `empty` e `error` sono visibili in `data-state` e vengono annunciati dall’evento `sf-view-state`. In caso di errore le righe precedenti restano visibili e `sf-view-answer` spiega il rifiuto o il conflitto. Per i dettagli su richieste, risposte, viste e preferenze personali vedi [Tabella](/it/sets/view/table/#porta-dell-applicazione).

## Accessibilità

`aria-label`  indica l’area di visualizzazione, come impostazione predefinita in ”Visualizzazione dati”. La griglia della tabella  `aria-rowcount`  riporta il conteggio dei record e  `aria-rowindex`  nelle righe successive dà la loro posizione nell’elenco. Chiudere una scheda record adiacente restituisce il focus alla riga. Vedere la scheda, le schede e le pagine del calendario per i controlli della tastiera.

## Vedi anche

- [Tabella](/it/sets/view/table/) — colonne, righe, azioni e riferimento API di `<sf-view>` e `<sf-view-table>`.
- [Scheda del record](/it/sets/view/properties/) — — Visualizza e modifica un singolo record.
- [Collegare un set](/it/sets/connect/) — `data-sf-sets="view"`.
