---
title: "Versioni e compatibilità"
description: "Ogni release di un set indica la versione di SIMAI Framework richiesta. Il Loader consulta il catalogo @simai-studio/sets per trovare una release compatibile con la pagina."
---

# Versioni e compatibilità

I set hanno una propria versione e vengono pubblicati indipendentemente da SIMAI Framework. A ogni release, il set registra i requisiti del Framework nel catalogo comune. Il Loader consulta il catalogo per scegliere una release compatibile.

## Dove vengono pubblicate le release

- Ogni set è pubblicato su npm come `@simai-studio/<set>`, ad esempio `@simai-studio/effects`. I file sono disponibili su jsDelivr all’indirizzo `https://cdn.jsdelivr.net/npm/@simai-studio/<set>@<version>/dist/smart/`.
- Il pacchetto npm `@simai-studio/sets` contiene il catalogo di tutte le release di tutti i set. La procedura di rilascio aggiunge automaticamente le nuove voci. Le voci pubblicate sono immutabili.

## Requisiti del Framework

Per ogni release il set registra nel catalogo:

- la versione del set;
- la release di SIMAI Framework usata per la compilazione e i test;
- la versione minima compatibile del core (`core.runtime`), ad esempio `>=1.25.0`;
- gli altri set necessari durante l’esecuzione;
- le somme di controllo per verificare gli archivi della release.

Il catalogo è disponibile all’indirizzo `https://cdn.jsdelivr.net/npm/@simai-studio/sets@1/index.json`. Ecco un esempio di voce:

```json
{
  "set": "effects",
  "release": "effects-ad9823f83a56",
  "version": "1.0.0",
  "framework": {
    "core_runtime": ">=1.25.0",
    "pair": "ui-eea8c0a97cc7"
  },
  "requires_sets": [],
  "published_on": "2026-11-03"
}
```

La voce completa comprende anche la revisione del codice sorgente e le somme di controllo.

Il set funziona con la release di SIMAI Framework per cui è stato compilato e con quelle successive. Se la pagina indica il nome del set senza specificare la versione, il Loader seleziona la release più recente compatibile con il core della pagina. Scarta quelle che richiedono una versione del Framework più recente.

## Aggiornamento

- Se ometti la versione in `data-sf-sets`, la pagina adotta automaticamente ogni nuova release compatibile appena viene pubblicata. È utile per bozze e dimostrazioni.
- In produzione fissa la versione del set, ad esempio con `data-sf-sets="effects@1.0.0"`, e registrala nel file di lock del progetto insieme alla release del Framework. Vedi [Versioni](/it/guide/connection/versions/).
- Quando aggiorni SIMAI Framework, verifica che i set fissati supportino la nuova release. Quando aggiorni un set, verifica che la versione del Framework soddisfi i suoi requisiti.
