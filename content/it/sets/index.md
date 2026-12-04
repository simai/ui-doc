---
title: "Set di componenti"
description: "Aggiungi a una pagina i componenti per una funzione specifica, come amministrazione, viste dei dati, chat, editor, grafici ed effetti."
---

# Set di componenti

SIMAI Framework comprende gratuitamente utilità, componenti e componenti Smart di uso generale, oltre a un elenco e una tabella di base. I **set di componenti** estendono il Framework per esigenze specifiche, come realizzare un’interfaccia di amministrazione, una bacheca delle attività, una chat, un editor di pagine o una raccolta di grafici.

I set richiedono SIMAI Framework `5.20261103.2154` (`core.runtime` 1.25.0) o successivo. Per ogni release il catalogo riporta la versione minima del core richiesta. I progetti già vincolati a una release del precedente pacchetto `pro` possono continuare a usarlo fino al 1° marzo 2027. Vedi [Pro](/it/pro/).

## Che cos’è un set?

Un set raggruppa i componenti Smart dedicati a una funzione e li distribuisce insieme.

- Ogni set ha un nome breve, come `effects` o `chat`.
- I set riutilizzano i componenti forniti da SIMAI Framework.
- Ogni set descrive i propri componenti. Può aggiungerne uno senza una nuova release del Framework.
- Ogni set viene pubblicato su npm come `@simai-studio/<set>`, con una propria versione.

Carica SIMAI Framework e indica nella stessa riga i set richiesti dalla pagina:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view admin"></script>
```

Il Loader recupera solo i componenti del set effettivamente usati nella pagina. Vedi [Collegare un set](/it/sets/connect/).

## Quali componenti appartengono al Framework e quali ai set?

- SIMAI Framework offre pulsanti, campi, menu, elenchi, moduli, finestre di dialogo, token e temi di uso generale.
- Un set usa i componenti del Framework per una funzione specifica.
- Un set può dipendere da altri set. Ad esempio, la chat usa i componenti del set `view` per mostrare le conversazioni. Dichiara nella pagina tutti i set richiesti.

L’elenco e la tabella di base rimangono nel Framework gratuito. Usa il set `view` quando servono ordinamento, filtri, paginazione o una diversa rappresentazione dei dati.

## Catalogo dei set

Il catalogo mostra la release più recente di ogni set. I dati provengono dal catalogo delle release `@simai-studio/sets` e dai manifesti dei singoli set e vengono aggiornati insieme a queste fonti.

:::card
### Amministrazione — `admin`

Costruisci un’interfaccia amministrativa con il menu `sf-admin-menu` (sezioni dalla porta di navigazione, ricerca, menu dell’oggetto, modalità modifica e impostazioni), la struttura di pagina `sf-admin-shell`, l’elenco delle notifiche `sf-admin-notifications` e l’indicatore delle attività in background `sf-admin-activity`.

- Versione: **1.2.3**, release `admin-dfdf718c8ae4` il 27 novembre 2026 compilata con SIMAI Framework `ui-4f5678e8c0ed` (core `>=1.67.0`)
- Componenti: `sf-admin-menu` 1.17.2, `sf-admin-shell` 1.0.1 (anteprima), `sf-admin-notifications` 1.0.0 (anteprima), `sf-admin-activity` 1.0.0 (anteprima)
- Pacchetto npm: `@simai-studio/admin`, dichiarazione nella pagina: `data-sf-sets="admin"`
- Licenza Pro. Uso gratuito per le piccole imprese e per fini non commerciali. Per gli altri utilizzi occorre una licenza commerciale SIMAI.
- [Documentazione del set](/it/sets/admin/) · [Sito del set: admin.simai.io](https://admin.simai.io/)
:::

:::card
### Grafici — `chart`

Mostra grafici a linee, barre, torta, imbuto, dispersione, scatola e baffi, radar, candele, cascata e raggiera, mappe di calore e ad albero, indicatori, cronologie, diagrammi di Sankey e carte geografiche. Ogni grafico offre suggerimenti, un cursore controllabile da tastiera, una descrizione testuale e una tabella dati.

- Versione: **1.3.0**, release `chart-105ea59b8819` il 22 novembre 2026 compilata con SIMAI Framework `ui-078a4b4c6f6e` (core `>=1.38.0`)
- Componenti: `sf-chart-bar` 0.6.0 (anteprima), `sf-chart-box` 0.2.0 (anteprima), `sf-chart-candlestick` 0.1.1 (anteprima), `sf-chart-funnel` 0.1.1 (anteprima), `sf-chart-gauge` 0.1.1 (anteprima), `sf-chart-heatmap` 0.1.2 (anteprima), `sf-chart-line` 0.5.0 (anteprima), `sf-chart-map` 0.1.1 (anteprima), `sf-chart-metric` 1.0.0 (anteprima), `sf-chart-parts` 0.4.0 (anteprima), `sf-chart-pie` 0.4.0 (anteprima), `sf-chart-radar` 0.2.0 (anteprima), `sf-chart-sankey` 0.1.1 (anteprima), `sf-chart-scatter` 0.2.0 (anteprima), `sf-chart-sparkline` 0.2.1 (anteprima), `sf-chart-sunburst` 0.1.1 (anteprima), `sf-chart-timeline` 0.1.1 (anteprima), `sf-chart-treemap` 0.1.1 (anteprima), `sf-chart-waterfall` 0.2.0 (anteprima)
- Pacchetto npm: `@simai-studio/chart`, dichiarazione nella pagina: `data-sf-sets="chart"`
- Licenza Pro. Uso gratuito per le piccole imprese e per fini non commerciali. Per gli altri utilizzi occorre una licenza commerciale SIMAI.
- [Documentazione del set](/it/sets/chart/)
:::

:::card
### Chat — `chat`

Aggiungi le conversazioni con la finestra `sf-chat-window` (elenco, conversazione, composizione e partecipanti), i messaggi `sf-chat-message`, il campo di composizione `sf-chat-composer`, il selettore `sf-chat-interlocutor` e l’elenco delle conversazioni `sf-chat-threads`.

- Versione: **1.1.2**, release `chat-781e310b0302` il 27 novembre 2026 compilata con SIMAI Framework `ui-4f5678e8c0ed` (core `>=1.58.0`)
- Componenti: `sf-chat-window` 1.14.6, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5
- Pacchetto npm: `@simai-studio/chat`, dichiarazione nella pagina: `data-sf-sets="chat"`
- Licenza Pro. Uso gratuito per le piccole imprese e per fini non commerciali. Per gli altri utilizzi occorre una licenza commerciale SIMAI.
- Set richiesto: `view` `>=1.3.0 <2.0.0`
- [Documentazione del set](/it/sets/chat/)
:::

:::card
### Editor di pagine — `editor`

Modifica layout e testo nello stesso documento con l’editor a blocchi `sf-editor`. Puoi operare a diversi livelli di annidamento e usare il catalogo dei blocchi, le impostazioni, il collegamento ai dati, il generatore di blocchi e il pannello della pagina. L’applicazione fornisce la pagina, i blocchi, il tema, le autorizzazioni e le fonti dei dati.

- Versione: **1.6.3**, release `editor-bf638d73f3ea` il 28 novembre 2026 compilata con SIMAI Framework `ui-4f5678e8c0ed` (core `>=1.43.0`)
- Componenti: `sf-editor` 1.6.3
- Pacchetto npm: `@simai-studio/editor`, dichiarazione nella pagina: `data-sf-sets="editor"`
- Licenza Pro. Uso gratuito per le piccole imprese e per fini non commerciali. Per gli altri utilizzi occorre una licenza commerciale SIMAI.
- [Documentazione del set](/it/sets/editor/)
:::

:::card
### Effetti — `effects`

Aggiungi sfondi animati tramite l’elemento `sf-effect`, il relativo motore di rendering e il catalogo degli effetti.

- Versione: **1.0.0**, release `effects-ad9823f83a56` il 3 novembre 2026 compilata con SIMAI Framework `ui-eea8c0a97cc7` (core `>=1.25.0`)
- Componenti: `sf-effect` (anteprima)
- Pacchetto npm: `@simai-studio/effects`, dichiarazione nella pagina: `data-sf-sets="effects"`
- Licenza Apache-2.0, la stessa di SIMAI Framework.
- [Documentazione del set](/it/sets/effects/) · [Sito del set: effects.simai.io](https://effects.simai.io/)
:::

:::card
### Posta — `mail`

Realizza un editor di email con l’elenco dei messaggi `sf-mail-letters`, la libreria di blocchi `sf-mail-library`, la struttura `sf-mail-structure`, l’area di lavoro `sf-mail-canvas` e il pannello delle proprietà `sf-mail-inspector`. L’applicazione fornisce messaggi, blocchi e archiviazione.

- Versione: **1.0.2**, release `mail-2cc3c5454ba2` il 27 novembre 2026 compilata con SIMAI Framework `ui-4f5678e8c0ed` (core `>=1.69.0`)
- Componenti: `sf-mail-library` 1.0.8, `sf-mail-letters` 1.1.3, `sf-mail-structure` 1.1.2, `sf-mail-canvas` 1.1.10, `sf-mail-inspector` 1.1.5
- Pacchetto npm: `@simai-studio/mail`, dichiarazione nella pagina: `data-sf-sets="mail"`
- Licenza Pro. Uso gratuito per le piccole imprese e per fini non commerciali. Per gli altri utilizzi occorre una licenza commerciale SIMAI.
- [Documentazione del set](/it/sets/mail/)
:::

:::card
### Viste dei dati — `view`

Mostra i record dell’applicazione con `sf-view`, la tabella `sf-view-table` (ordinamento, filtri e paginazione), la scheda del record `sf-view-properties`, il flusso `sf-view-flow`, la bacheca `sf-view-board`, le schede `sf-view-cards` e il calendario `sf-view-calendar`.

- Versione: **1.20.1**, release `view-576ff3348e33` il 28 novembre 2026 compilata con SIMAI Framework `ui-4f5678e8c0ed` (core `>=1.69.0`)
- Componenti: `sf-view` 1.41.1, `sf-view-table` 1.40.1, `sf-view-properties` 1.33.1, `sf-view-flow` 1.3.2 (anteprima), `sf-view-board` 1.5.2 (anteprima), `sf-view-cards` 1.5.4 (anteprima), `sf-view-calendar` 1.3.3 (anteprima)
- Pacchetto npm: `@simai-studio/view`, dichiarazione nella pagina: `data-sf-sets="view"`
- Licenza Pro. Uso gratuito per le piccole imprese e per fini non commerciali. Per gli altri utilizzi occorre una licenza commerciale SIMAI.
- [Documentazione del set](/it/sets/view/)
:::

## Lavorare con i set

- [Collegare un set](/it/sets/connect/) — aggiungi un set alla pagina con una riga.
- [Versioni e compatibilità](/it/sets/versions/) — trova una release del set compatibile con la versione del Framework.
- [Licenze dei set](/it/sets/licence/) — verifica quando occorre una licenza a pagamento.
- [Nomi dei componenti](/it/sets/names/) — scopri come i set evitano i conflitti di nomi.
