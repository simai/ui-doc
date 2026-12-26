---
title: "Catalogo prodotti"
description: "Crea un catalogo con i tipi di layout integrati e un riferimento a un insieme di dati esterno."
---

# Catalogo prodotti

Questo esempio combina tipi integrati e un riferimento a dati esterni. **Il catalogo non richiede un tipo personalizzato.** Il layout contiene i seguenti elementi.

- Una sezione con un titolo e un paragrafo introduttivo.
- Due colonne, una per i filtri e una per le schede di prodotto.
- Un collegamento dalla sezione alla revisione `42` dell’insieme di dati `products`, di proprietà di `project/catalog`.

La dimostrazione mostra la struttura e il riferimento ai dati senza inviare richieste di rete. Il progetto recupera i prodotti e verifica i permessi. Se il progetto salva il catalogo come [blocco](/it/guide/layouts/building/block/) riutilizzabile in un model Recipe, il Document risultante conserva lo stesso riferimento esterno.

Usa questa struttura per integrare un catalogo con un CMS o un’applicazione. Puoi descrivere l’interfaccia indipendentemente dal modo in cui il progetto recupera i prodotti.

## Provalo nel browser

Seleziona il catalogo nell’elenco degli esempi. La prima colonna indica lo spazio per i filtri, la seconda quello per le schede. Lo strumento di ispezione mostra la struttura a due colonne e il riferimento ai dati senza caricare i prodotti. Confronta il campo `bindings` nel Document con il campo corrispondente nel rapporto.

:::internal_preview {size="tall" title="Strumento interattivo di ispezione dei layout"}
[Apri la dimostrazione](/it/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.it.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.it.js" lang="javascript" title="index.js"}
:::
