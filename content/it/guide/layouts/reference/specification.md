---
title: "Dove trovare la specifica"
description: "Consulta le specifiche di Composition Recipe, delle aree, delle route e dei campi dell’editor. Usa i dati di prova per verificare il risultato della generazione."
---

# Dove trovare la specifica

La guida spiega come utilizzare i layout. I pacchetti **specification** del framework definiscono le loro regole esatte:

- **Recipe** (standard `simai.composition-recipe`) include l’algoritmo, gli schemi di Recipe, input e dipendenze, i limiti, i dati di prova con i risultati attesi e un file di blocco con le impronte di tutti i file normativi.
- **Composition Regions**, **Composition Routing** e i **campi dell’editor** hanno pacchetti distinti, rispettivamente per aree, route e campi delle proprietà. La revisione 1.1.0 di Composition Routing usa nomi di tipi di valore privi di versione. Accetta le precedenti etichette con versione fino al 1º dicembre 2026. Vedi [Nome del tipo](/it/guide/layouts/reference/value-types/#nome-del-tipo).

I pacchetti si trovano nella distribuzione `ui`, sotto `distr/core/contracts/composition-*`, e nel catalogo della documentazione per l’IA, sotto `/ai/standards/composition-recipe/<version>/`. Nell’indice principale il pacchetto Recipe è identificato da `urn:simai:framework:composition-recipe:specification`. Il catalogo contiene materiale di riferimento. Spetta al progetto controllare gli accessi ai dati e la pubblicazione.

Il sito di documentazione ospita questi file Recipe:

| File | Ciò che specifica o verifica |
|:---|:---|
| [Algoritmo](/ai/standards/composition-recipe/1.1.0/README.md) | L'algoritmo di costruzione completo. |
| [Schema Recipe](/ai/standards/composition-recipe/1.1.0/recipe.schema.json) | Il piano di costruzione |
| [Schema di ingresso](/ai/standards/composition-recipe/1.1.0/inputs.schema.json) | Snapshot dei dati e delle impostazioni autorizzati del progetto |
| [File di blocco del contratto](/ai/standards/composition-recipe/1.1.0/contract.lock.json) | Impressioni esatte di tutti i file normativi |
| [Dati di prova per l’intestazione](/ai/standards/composition-recipe/1.1.0/fixtures/header-switch.json) | Atteso Document e elenco di dipendenze per entrambe le varianti di intestazione |
| [Dati di prova per i nomi dei formati](/ai/standards/composition-recipe/1.1.0/fixtures/format-names.json) | Entrambe le forme del formato e i nomi del profilo di canonizzazione, e il digest per la forma non convertita |

La revisione 1.1.0 accetta i nomi di formato non versionati. Gli schemi Recipe, template manifest, input e dipendenza accettano entrambe le forme:

- L'identificatore `simai.composition.<name>.v1` esistente, con o senza `"schema_version": 1`.
- Il nome non convertito `simai.composition.<name>`, che richiede `"schema_version": 1`.

Il profilo di canonicalizzazione accetta i nomi `simai.recipe.canonical-json.v1` e `simai.recipe.canonical-json`. Entrambi indicano lo stesso algoritmo e producono gli stessi byte canonici e le stesse impronte. Il generatore accetta entrambi i nomi in `executionContract.canonicalization` e riporta il nome ricevuto nell’elenco delle dipendenze. In assenza di un nome usa quello storico. Un nome sconosciuto produce `incompatible_profile`.

Il formato del Recipe determina quello del risultato. Un Recipe nel formato precedente produce per il Document gli stessi byte e le stesse impronte della revisione 1.0.1. I dati di prova per l’intestazione usano ancora quel formato. Un Recipe senza versione produce un Document (`simai.composition.document`) e un elenco delle dipendenze (`simai.composition.dependencies`) con nomi senza versione. Il cambiamento del campo `schema` spiega la diversa impronta nei dati di prova relativi ai nomi dei formati. Di conseguenza `sf-upgrade` conserva i Recipe, i manifest dei modelli e gli input già salvati. Il proprietario può migrarli quando intende adottare le nuove impronte. La revisione 1.1.0 mantiene l’algoritmo, i limiti e gli schemi dei valori della 1.0.1.

Usa i dati di prova per verificare un generatore personalizzato o controllare che uno strumento di IA utilizzi campi, tipi di nodo e modalità di accesso ai dati consentiti. Nell’esempio dell’intestazione, l’impostazione `headerMode` seleziona il modello. Viene letta soltanto la fonte della variante scelta.

| `headerMode` | Modello selezionato | Sorgente inutilizzata |
|:---|:---|:---|
| `compact` | `header.compact` | `header.expanded` |
| `expanded` | `header.expanded` | `header.compact` |

Confronta il Document e l’elenco delle dipendenze con il risultato atteso prima di integrare il generatore in un sito. Consulta il pacchetto quando crei un Recipe, scrivi un adattatore per un prodotto o assegni un’attività a [strumento di IA](/it/guide/standards/ai/).

La [mappa standard](/it/guide/standards/map/#recipe-simai-composition-recipe) descrive come Recipe si inserisce tra gli standard di framework e quali requisiti dipendono da essa.
