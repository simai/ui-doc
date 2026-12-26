---
title: "Dashboard"
description: "Progetta una dashboard come un albero composto da sezioni, colonne, componenti e componenti smart."
---

# Dashboard

Per una dashboard di indicatori, un’area personale o una postazione operatore, individua prima le aree visibili e i dati che si scambiano. Organizza l’interfaccia come un albero di sezioni, colonne, componenti e componenti smart. Aggiungi quindi i tipi con contratti verificati.

Dividi la dashboard in una sezione di riepilogo e una sezione dedicata alla tabella. Il progetto fornisce le schede degli indicatori nel riepilogo. La tabella è un componente smart con un [contratto dichiarativo](/it/guide/layouts/building/smart-component/#contratto-dichiarativo). Per usare come contesto di una tabella le righe selezionate in un’altra, collegale tramite [`layout.scope`](/it/guide/layouts/building/composite-smart-component/). Usa [aree della pagina](/it/guide/layouts/building/slots/#aree-della-pagina) per l’intestazione persistente, la navigazione e il contenuto principale.

In questa struttura il rendering, il recupero dei dati e il controllo degli accessi mantengono responsabilità distinte.

## Provalo nel browser

Seleziona l’interfaccia composita nell’elenco degli esempi. Le due sezioni mostrano valori statici per il riepilogo e le attività recenti. Per aggiungere una tabella dinamica o schede con indicatori, registra i rispettivi tipi. Nel frattempo il Document fornisce un layout validabile e il progetto può collegare i dati ai nodi con contratto verificato.

:::internal_preview {size="tall" title="Strumento interattivo di ispezione dei layout"}
[Apri la dimostrazione](/it/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.it.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.it.js" lang="javascript" title="index.js"}
:::
