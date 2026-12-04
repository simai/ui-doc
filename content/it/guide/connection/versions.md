---
title: "Versioni"
description: "Insieme alle altre dipendenze, il progetto conserva l’identificatore della release del Framework, la ricevuta di ciascun pacchetto di prodotto collegato e gli indirizzi da cui vengono caricati."
---

# Versioni

Registra l’identificatore della release del Framework, la ricevuta di ogni pacchetto di prodotto collegato e gli indirizzi da cui vengono caricati. Puoi usare un file di lock nella radice del repository del progetto, per esempio `simai-framework.lock.json`. Scegli il formato più adatto al progetto: il Framework non legge questo file. Se il file manca, identifica la release a partire dall’indirizzo da cui la pagina carica `distr/`. Con un CDN, usa la versione del pacchetto npm nell’indirizzo: il campo `simai` del pacchetto indica la release e il commit (vedi [Pacchetto npm](/it/guide/connection/delivery/#pacchetto-npm)). Se ospiti una copia locale, usa il commit completo da cui è stata ricavata. Registra subito la release nel file di lock. Il numero in `VERSION` non è sufficiente per identificarla. Ecco i dati minimi per la release `ui-da57c86bfa12` con il pacchetto di prodotto `pro` compilato per quella release:

```json
{
  "framework": {
    "release": "ui-da57c86bfa12",
    "commit": "da57c86bfa12fe4449c50b5a412028220d5beb3b",
    "npm": "@simai-studio/ui@5.20261128.1600",
    "distr_archive_sha256": "<runtime_sources.core.archive_sha256 dalla scheda di release>",
    "distr_tree": "<runtime_sources.core.runtime_tree dalla scheda di release>"
  },
  "packages": {
    "pro": {
      "receipt": "<percorso della ricevuta del pacchetto>",
      "source_revision": "cfaab360bb397013e3eadec139b60b9d9b9f14e4",
      "framework": "ui-da57c86bfa12",
      "manifest_sha256": "<output.manifest_sha256 dalla ricevuta>"
    }
  }
}
```

Il campo `commit` contiene l’hash completo del commit indicato nella scheda di release (`runtime_sources.core.commit`, vedi [Release e relativa scheda](/it/guide/connection/delivery/#release-e-relativa-scheda)). Usa quel commit per ottenere una copia locale della distribuzione: l’identificatore di release non è un tag Git. Il campo `npm` specifica il pacchetto e la versione usati negli indirizzi CDN. La versione deriva dal commit della release (vedi [Pacchetto npm](/it/guide/connection/delivery/#pacchetto-npm)). Se ospiti una copia locale, puoi omettere questo campo.

Sostituisci i segnaposto tra parentesi angolari con i valori effettivi, senza le parentesi. Copia `distr_archive_sha256` e `distr_tree` dalla scheda di release e `manifest_sha256` dal campo `output.manifest_sha256` della ricevuta del pacchetto.

Dettagli da tenere presenti:

- Per riconoscere la distribuzione e il pacchetto basta leggere l’identificatore della release e il nome del pacchetto. Gli strumenti usano le revisioni e gli hash esatti.
- Il campo `framework` del pacchetto deve corrispondere alla release del Framework fissata nello stesso file. Per `source_revision` usa il campo `package_source.revision` della ricevuta: indica il commit del repository `simai/ui-pro` da cui è stato compilato il pacchetto.
- Il file di lock del progetto identifica la release usata dal progetto. Il file `/ai/framework-lock.json` del sito di documentazione identifica invece la release descritta dal sito (vedi [Fonti leggibili dagli strumenti](/it/guide/standards/ai/#fonti-leggibili-dalle-macchine)).

La scheda di release contiene le somme di controllo degli archivi di distribuzione e gli identificatori degli alberi Git (vedi [Release e relativa scheda](/it/guide/connection/delivery/#release-e-relativa-scheda)). La ricevuta del pacchetto contiene le somme di controllo dei suoi file (vedi [Pacchetti di componenti dei prodotti](/it/guide/introduction/structure/#pacchetti-di-componenti-dei-prodotti)).

Regole:

1. Quando cambi release, sostituisci l’intera distribuzione. Non mescolare file di release diverse.
2. Fissa insieme la release del Framework e il pacchetto di prodotto. La ricevuta del pacchetto indica una sola release: il progetto deve caricare quella.
3. Per passare a una nuova release del Framework serve una compilazione del pacchetto di prodotto che indichi quella release nella ricevuta. Fino a quando non è disponibile, mantieni la release precedente.
4. Fissa la release esatta anche se il progetto usa soltanto Core e le utilità.

Il file `CHANGELOG.md` del repository `ui` elenca le modifiche alla distribuzione. Per quelle che richiedono un intervento nel progetto, consulta il [registro delle modifiche](/it/guide/connection/change-lifecycle/#registro-delle-modifiche).
