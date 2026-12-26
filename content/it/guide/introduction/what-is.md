---
title: "Cos’è SIMAI Framework?"
description: "A chi si rivolge SIMAI Framework, quali strumenti offre e come usarli per costruire interfacce coerenti."
---

# Cos’è SIMAI Framework?

SIMAI Framework riunisce token di design, utilità, componenti, componenti smart e layout per creare interfacce utente. Vediamo come queste parti lavorano insieme e quando usarle.

## Cos’è SIMAI Framework?

**SIMAI Framework** è un framework frontend per costruire interfacce web coerenti e responsive. Token di design, utilità CSS, componenti e componenti smart forniscono ai progetti un linguaggio comune. È anche possibile descrivere una pagina sotto forma di dati.

Il framework viene distribuito già compilato. Carica un foglio di stile e uno script, poi scrivi il markup con le classi e i tag del framework. Il Loader recupera gli stili e gli script delle parti presenti nella pagina. Non occorre ricompilare il CSS a ogni installazione.

A chi si rivolge?

- **Sviluppatori frontend.** Costruiscono pagine con classi ed elementi già disponibili e riutilizzano spaziature, colori e pulsanti nelle diverse schermate.
- **Sviluppatori backend e CMS.** Possono aggiornare l’interfaccia indipendentemente dal server, senza modificare i modelli di ogni sito.
- **Designer.** Usano le stesse scale dimensionali, gli stessi colori e gli stessi temi nel progetto grafico e nel codice.
- **Strumenti di IA.** Possono leggere una descrizione strutturata di ogni parte per stabilire come usarla.

Il framework funziona nelle pagine statiche, nelle applicazioni web e all’interno di un CMS. Nel browser richiede soltanto HTML, CSS e JavaScript.

## Cosa offre?

I progetti ottengono un livello di interfaccia con regole comuni, una distribuzione unica e una documentazione consultabile da persone e strumenti automatici. Ne derivano quattro vantaggi:

1. **Un’interfaccia coerente.** Utilità, componenti, componenti smart e layout condividono token, nomi e impostazioni. Un pulsante, un campo e un elenco della stessa taglia si allineano perché le loro misure derivano dallo stesso livello della [scala dimensionale](/it/guide/size-and-type/size-ladder/).
2. **Distribuzione centralizzata e versioni fissate.** L’implementazione è inclusa nella distribuzione. Ogni progetto sceglie una [versione precisa](/it/guide/introduction/structure/#versione). Aggiornandola, si aggiornano tutte le istanze di un componente. Il registro delle modifiche indica quando occorre intervenire sul progetto. Consulta [Ciclo di vita delle modifiche e compatibilità](/it/guide/connection/change-lifecycle/) e [Come aggiornare un progetto](/it/guide/connection/updating/#aggiornare-il-progetto).
3. **Responsabilità ben definite.** Il progetto specifica classi, tag, impostazioni e dati. Il framework definisce l’aspetto e il comportamento dell’interfaccia. Regole di business, dati e permessi restano al progetto. Consulta [Il framework e il progetto](/it/guide/introduction/framework-and-project/).
4. **Contratti leggibili dalle macchine.** Ogni componente smart ha un manifest, le modifiche hanno un registro, la distribuzione un record di rilascio e i layout uno schema JSON. Le persone seguono la guida, mentre gli strumenti di IA e i controlli automatici leggono le stesse regole nei contratti. Consulta [Lavorare con l’IA](/it/guide/standards/ai/#lavorare-con-l-ia).

## Esempio

Puoi costruire una scheda prodotto con token, utilità e componenti basati su classi. Se la scelta di una variante deve aggiornare il prezzo e la disponibilità, aggiungi un componente smart. Il recupero dei dati e la verifica delle autorizzazioni restano a carico del progetto.

:::internal_preview {size="tall" title="Schede prodotto costruite con diversi livelli del framework"}
[Apri la demo](/it/demos/guide/product-block/)
:::
