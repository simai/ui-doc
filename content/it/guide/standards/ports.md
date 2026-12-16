---
title: "Porte e kit di conformità"
description: "Come sono fatti una porta host, il relativo kit di conformità e l’host di riferimento, e quali porte sono disponibili."
---

# Porte e kit di conformità

Una **porta host** dichiara l’interfaccia tra un componente composito dinamico e l’applicazione. Un’applicazione scritta in qualsiasi linguaggio può conoscere in anticipo i dati accettati e le richieste del componente e dimostrare il supporto dell’interfaccia tramite un kit di conformità.

## Dichiarazione della porta

La porta è un file `port.json` nei contratti del Core. Ogni versione ha una cartella dedicata che contiene anche il kit di conformità, in `src/core/contracts/ports/<porta>/<versione>/` nei sorgenti e in `distr/core/contracts/ports/<porta>/<versione>/` nella distribuzione `ui`. Le porte e i kit fanno parte del framework, compresi quelli destinati ai componenti dei prodotti. Il file dichiara:

- **Funzionalità:** parti facoltative della porta che l’host può abilitare o meno per una specifica istanza.
- **Dati:** ciò che il componente accetta, descritto da schemi chiusi.
- **Intenti:** ciò che il componente richiede e le possibili risposte dell’host: applicato, conflitto con la revisione corrente, rifiutato con motivazione, non disponibile.
- **Preferenze:** i livelli che vengono conservati.
- **Kit di conformità** (`conformance`): riferimento al kit, hash e numero di casi.
- **Compatibilità:** versioni della porta compatibili con quella corrente.

Il formato della dichiarazione è definito dallo schema `simai.composite.host-port`. Accanto a `port.json` si trovano l’indice `kit/manifest.json` e i casi in `kit/cases/`. Per esempio, per la versione corrente della porta di visualizzazione dati i percorsi sono `distr/core/contracts/ports/simai.dataview-port/1.12.0/port.json` e `distr/core/contracts/ports/simai.dataview-port/1.12.0/kit/manifest.json`.

## Kit di conformità

Il **kit di conformità** (conformance kit) comprende dati di esempio, intenti emessi dal componente e risposte attese dall’host, inclusi conflitti, rifiuti e operazioni vietate.

Il kit è **indipendente dal trasporto**: descrive dati e risposte senza prescrivere indirizzi o protocolli. Possono quindi eseguirlo un’applicazione PHP, un server Node o un’implementazione di prova.

Requisiti per l’applicazione:

- Dichiarare il supporto a una versione della porta solo dopo averne superato il kit.
- Registrare versione del kit, revisione dell’applicazione ed esito.

## Host di riferimento

L’**host di riferimento** è una piccola implementazione usata nei test del componente. Il responsabile del componente, nel framework o nel prodotto, vi esegue il kit. In questo modo i problemi dell’interfaccia emergono prima di arrivare al prodotto. Un caso che non supera la verifica sull’host di riferimento non è richiesto al prodotto.

Il responsabile verifica inoltre:

- La dichiarazione della porta rispetto al suo schema.
- I byte della porta rispetto a quelli fissati nel manifest.
- Ogni intento rispetto all’evento dichiarato dal componente.
- L’hash del kit rispetto al suo contenuto effettivo.

## Porte disponibili

Sono pubblicate la porta di visualizzazione dati (`simai.dataview-port`), la porta delle proprietà (`simai.property-view-port`), la porta di navigazione dell’amministrazione (`simai.admin-navigation-port`), la porta di chat (`simai.chat-port`) e la porta di ricerca (`simai.search-port`). Le prime quattro servono i [componenti compositi dei prodotti](/it/guide/introduction/structure/#pacchetti-di-componenti-dei-prodotti). [`sf-search`](/it/smart/composite/search/#collegare-una-sorgente-di-risultati) usa la porta di ricerca ed è distribuito con il framework. Poiché porte e kit sono inclusi nel framework, le applicazioni possono implementare e verificare l’host sulla base del contratto aperto. Ogni versione ha il proprio kit. Le versioni correnti sono nella [mappa degli standard](/it/guide/standards/map/#livelli-degli-standard); quelle pubblicate si trovano nella distribuzione `ui` in `distr/core/contracts/ports/<porta>/<versione>/`.

La porta host adatta i dati dell’applicazione. Le porte di instradamento della composizione, invece, trasportano valori tipizzati fra componenti ([Ruoli e collegamenti](/it/guide/smart-components/assemblies/#ruoli-e-collegamenti) e [Componente composito in un layout](/it/guide/layouts/building/composite-smart-component/)).

## Vedi anche

- [Porta host (`simai.composite-host-port`)](/it/guide/standards/map/#porta-dell-host-simai-composite-host-port) — requisiti dello standard.
- [Dati dal server](/it/guide/smart-components/data/) — porte host per i componenti smart.
- [Come verificare l’uso del framework nel progetto](/it/guide/standards/project-checks/) — dimostrare il supporto di una porta.
