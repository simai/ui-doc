---
title: "Viste dei dati"
description: "Il set view visualizza i dati dell’applicazione in tabelle, schede, bacheche e calendari."
---

# Viste dei dati

Il set `view` mostra i record dell’applicazione, ad esempio ordini, prodotti, attività o utenti. L’applicazione gestisce dati, autorizzazioni e salvataggio. I componenti richiedono i dati tramite la porta `simai.dataview-port` e mostrano la risposta. L’attributo `layout` di `<sf-view>` permette di presentare lo stesso elenco come tabella, bacheca, griglia di schede o calendario.

| Esigenza | Componente |
|:---|:---|
| Cercare, filtrare, ordinare e scorrere molte pagine di record sul server | [`<sf-view>`](/it/sets/view/view/) con una [tabella](/it/sets/view/table/) al suo interno |
| Raggruppare i record per stato e cambiarlo spostando le schede | [Bacheca](/it/sets/view/board/), `layout="board"` |
| Visualizzare i record con immagini in una griglia | [Schede](/it/sets/view/cards/), `layout="cards"` |
| Mostrare ogni record alla data corrispondente | [Calendario](/it/sets/view/calendar/), `layout="calendar"` |
| Consultare e modificare i campi di un singolo record | [Scheda del record](/it/sets/view/properties/) |

La versione gratuita di SIMAI Framework offre un [elenco](/it/smart/content/list/) e [tabelle realizzate con le utilità](/it/utilities/tables/) per visualizzazioni semplici che non richiedono una porta.

## Collegamento

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

Gli esempi interattivi di questa sezione usano la release indicata sotto, dove trovi anche le versioni dei singoli componenti.

## Pagine

- [Vista dei dati](/it/sets/view/view/) — `<sf-view>` accede ai record tramite una porta dati e gestisce ricerca, filtri, ordinamento, paginazione e modalità di visualizzazione.
- [Tabella](/it/sets/view/table/) — `<sf-view-table>` all’interno di `<sf-view>` mostra colonne e righe, con azioni, selezione, impostazioni delle colonne e paginazione.
- [Scheda del record](/it/sets/view/properties/) — `<sf-view-properties>` raggruppa i campi per sezione e salva le modifiche rispetto a una singola revisione.
- [Bacheca](/it/sets/view/board/) — `<sf-view-board>` raggruppa i record in base al valore di un campo. Spostare una scheda cambia quel valore.
- [Schede](/it/sets/view/cards/) — `<sf-view-cards>` mostra i record in una griglia con copertina, titolo e fino a quattro campi per scheda.
- [Calendario](/it/sets/view/calendar/) — `<sf-view-calendar>` dispone i record per data, con viste mese, settimana, giorno ed elenco.

## Release del set

I dati della release provengono dal catalogo `@simai-studio/sets` e dal manifesto del set.

- Versione: **1.21.0**, release `view-b3726e054f88` del 30 novembre 2026, basata su SIMAI Framework `ui-23a7f858ed53` (core `>=1.69.0`).
- Componenti: `sf-view` 1.42.0, `sf-view-table` 1.41.0, `sf-view-properties` 1.33.2, `sf-view-flow` 1.3.2 (anteprima), `sf-view-board` 1.5.2 (anteprima), `sf-view-cards` 1.5.4 (anteprima), `sf-view-calendar` 1.3.3 (anteprima)
- Pacchetto npm: `@simai-studio/view`. Dichiarazione nella pagina: `data-sf-sets="view"`.
- Licenza Pro. Gratuito per le piccole imprese e per gli usi non commerciali. Per gli altri utilizzi occorre una licenza commerciale SIMAI.
