---
title: "Layout e composizione"
description: "Descrivi una pagina in JSON, validala, generala sul server o nel browser, modificala con un editor visivo e pubblicala per intero."
---

# Layout e composizione

Questa parte spiega come descrivere **un’intera pagina** per poterla salvare, validare, generare sul server o nel browser e modificare con un editor visivo. Al momento della pubblicazione, i visitatori vedono la pagina completa.

In SIMAI Framework, un **layout** è una descrizione della pagina in JSON che il framework può validare. Nel codice, il termine **composizione** identifica le funzionalità relative ai layout (`SF.Composition` e gli schemi `simai.composition.*`).

Nel ciclo di vita dei manifest, Recipe ha lo stato `experimental`. Lo standard è pubblicato. L’adozione nei progetti esterni è ancora in attesa di approvazione.

L’esempio che accompagna il capitolo è un articolo con due possibili intestazioni. Un soil Recipe definisce il modello di pagina comune, con uno spazio per l’intestazione e uno per il testo. Un’impostazione seleziona l’intestazione compatta o estesa. Il progetto fornisce il testo dell’articolo e il framework assembla un unico Document, da cui genera l’HTML.

Se realizzi pagine, leggi da [Che cos’è un layout?](/it/guide/layouts/introduction/what-is-layout/) a [Slot e ordine degli elementi](/it/guide/layouts/building/slots/). Se integri i layout con un prodotto e i suoi dati, prosegui da [Modelli, inserti e varianti](/it/guide/layouts/building/recipe-templates-and-variants/) fino a [Contenuti e dati](/it/guide/layouts/content-and-data/). Se sviluppi un editor, leggi [Editor di pagine](/it/guide/layouts/editor/). Per approfondire un singolo argomento, consulta i [Riferimenti](/it/guide/layouts/reference/) o gli [Esempi di layout](/it/guide/layouts/examples/).

## Altre parti della guida

Questi capitoli descrivono le funzionalità su cui si basano i layout.

- [Che cos’è un componente?](/it/guide/components/what-is/) presenta i componenti utilizzabili come tipi di layout. [Assemblaggi](/it/guide/smart-components/assemblies/) e [Dati dal server](/it/guide/smart-components/data/) descrivono i componenti smart e compositi, le route e le porte dell’host.
- [Frammenti di interfaccia](/it/guide/layouts/building/interface-fragments/) e [Navigazione tra le aree della pagina](/it/guide/layouts/building/region-navigation/) spiegano come assemblare una pagina da frammenti e sostituire l’area dei contenuti senza ricaricare l’intera pagina.
- [Utilità di layout](/it/guide/utilities/layout/) illustra come disporre gli elementi nell’HTML generato.
- [Fissare la versione](/it/guide/connection/versions/) e [Aggiornare un progetto](/it/guide/connection/updating/) spiegano come scegliere e aggiornare la versione del framework.
- La [mappa degli standard](/it/guide/standards/map/#recipe-simai-composition-recipe) colloca Composition Recipe tra gli standard del framework. Vedi anche [Verifiche del framework](/it/guide/standards/framework-checks/) e [Lavorare con l’IA](/it/guide/standards/ai/).

## In questa parte

- [Introduzione ai layout](/it/guide/layouts/introduction/)
- [Costruire un layout](/it/guide/layouts/building/)
- [Contenuti e dati](/it/guide/layouts/content-and-data/)
- [Editor di pagine](/it/guide/layouts/editor/)
- [Riferimenti](/it/guide/layouts/reference/)
- [Esempi di layout](/it/guide/layouts/examples/)
