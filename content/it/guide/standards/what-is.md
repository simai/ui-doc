---
title: "Che cos’è uno standard"
description: "Definizione di standard del framework, differenze rispetto al resto della documentazione e formato comune."
---

# Che cos’è uno standard

Questa pagina definisce gli standard del framework e ne descrive il formato comune.

## Che cos’è uno standard

Uno **standard** raccoglie requisiti che definiscono le condizioni da rispettare indipendentemente da come viene scritto il codice. Componenti, applicazioni e test possono quindi verificare la conformità rispetto agli stessi criteri.

### Cosa contiene uno standard

I requisiti sono indipendenti dall’implementazione: ad esempio due istanze sulla stessa pagina hanno identificatori distinti, una modifica include la revisione e un nome precedente viene ritirato secondo il calendario stabilito.

I nomi degli eventi, le classi CSS, le larghezze delle colonne e gli altri dettagli specifici sono documentati nelle pagine dei singoli componenti.

Uno standard del framework contiene da 15 a 20 requisiti. I test controllano il rispetto di questi limiti: un elenco più lungo indica che sono stati inclusi dettagli implementativi.

### Differenze rispetto alla documentazione

1. **L’edizione pubblicata è immutabile.** Ogni correzione dà origine a una nuova versione; la precedente rimane disponibile con gli stessi byte.
2. **Lo standard viene fissato tramite hash.** Chi lo adotta indica la versione e lo SHA-256 dei byte esatti.
3. **Lo standard ha due forme.** Una pagina leggibile e un involucro JSON in formato `standard-contract`. Il sito pubblica gli involucri in `/ai/standards/<id>/<versione>/standard.json`. La fonte di riferimento è `contracts/standards/` nei sorgenti del framework: in caso di divergenza valgono i byte dei sorgenti.

### Chi dimostra la conformità

Ogni componente e applicazione dimostra la propria conformità con verifiche o con un esame esplicito di ciascun requisito.

### Vedi anche

- [Il formato Standard Contract](#il-formato-standard-contract) — formato comune degli standard.
- [Mappa degli standard](/it/guide/standards/map/) — standard del framework.
- [Ciclo di vita delle modifiche e compatibilità](/it/guide/connection/change-lifecycle/) — ritiro dei nomi precedenti.

## Il formato Standard Contract

**Standard Contract** (`standard-contract`) è il formato comune a tutti gli standard del framework. Un solo strumento può leggere ogni standard e verificarne campi, requisiti e dipendenze.

Il progetto AI First definisce e mantiene il formato. Il framework conserva una copia fissata dello schema (`contracts/standards/standard-contract-1.0.schema.json`) con revisione di origine e hash. La verifica può così funzionare senza un repository esterno. Il sito pubblica [lo stesso schema](/ai/standards/standard-contract/1.0.0/standard.schema.json).

### Involucro del contratto

Lo standard è un file che contiene i campi seguenti:

| Campo | Contenuto |
|:---|:---|
| `format`, `formatVersion` | Nome del formato, sempre `standard-contract`, e sua versione |
| `id` | Identificatore, per esempio `simai.composite-component` |
| `version` | Versione completa dello standard: `<major>.<minor>.<patch>` |
| `title` | Titolo |
| `appliesTo` | Ambito di applicazione, per esempio `simai.framework.component` o `simai.framework.composite-component` |
| `requirements` | Elenco dei requisiti |

Campi facoltativi:

- `extends`, `uses` e `references` descrivono le [relazioni fra standard](#relazioni-fra-standard).
- `specification` rimanda allo schema del formato.
- `extensions` contiene informazioni sul responsabile e sull’edizione.

Il percorso del file deve corrispondere a identificatore e versione: `contracts/standards/<id>/<version>/standard.json`.

### Requisiti e livelli

Ogni requisito ha un identificatore, un livello, un testo e un metodo di verifica. Esempio:

```json
{
  "id": "mutation-carries-revision",
  "level": "must",
  "text": "Every mutation carries the revision the client last saw…",
  "verification": "manual"
}
```

Livelli dei requisiti:

| Livello | In italiano | Significato |
|:---|:---|:---|
| `must` | Obbligatorio | Una violazione rende il componente non conforme |
| `should` | Raccomandato | Sono ammesse deroghe motivate nella documentazione del componente |
| `may` | Facoltativo | Funzionalità consentita |

Metodi di verifica:

- `manual`: l’autore indica gli elementi che dimostrano il rispetto del requisito.
- `equals`: la verifica automatica richiede che `property` abbia valore `value`. Questo metodo si usa solo per i requisiti obbligatori.

Il campo `guidance` indica dove viene verificato il requisito nel codice, per esempio «Framework: held by tests/change-lifecycle.contract.test.mjs».

### Relazioni fra standard

| Relazione | Significato | Obblighi |
|:---|:---|:---|
| `extends` | Ereditarietà | Tutti i requisiti del genitore valgono per lo standard derivato e non possono essere annullati o ripetuti |
| `uses` | Dipendenza da un altro contratto, schema, criterio o grammatica | I requisiti non sono ereditati; i byte della dipendenza sono fissati |
| `references` | Materiale di consultazione | Nessuno |

Regole per i riferimenti:

- Una voce di `extends` deve contenere il percorso e lo SHA-256.
- In `uses` e `references` il percorso è facoltativo. Se è presente, occorre anche l’hash. Un riferimento a un file locale privo di hash viene rifiutato.

### Fissare lo standard tramite hash

**Il consumatore fissa lo standard tramite una copia locale con percorso e SHA-256.** Un indirizzo da solo lascia incompleto il contesto normativo, perché nel tempo può servire byte diversi.

Il framework aggiunge tre regole:

1. **Uno standard corrente dipende da copie immutabili.** I file di riferimento si trovano in `contracts/standards/pinned/`. Un cambiamento dello schema di lavoro non può così invalidare uno standard pubblicato.
2. **La versione fissata coincide con quella dichiarata dal file.** Gli schemi usano `x-simai-version` e i lock file usano `version`. La verifica rifiuta situazioni in cui uno stesso numero di versione identifica due file diversi.
3. **La cronologia conserva i byte pubblicati.** Le edizioni sostituite restano in `contracts/standards/history/<id>/<version>/standard.json`, così i consumatori che le hanno fissate possono continuare a usarle.

La versione dello standard cambia anche quando resta invariato il testo dei requisiti ma cambiano i byte di una dipendenza fissata.

### Come viene verificato il formato

La verifica `tests/standards.contract.test.mjs` fa parte delle [verifiche del responsabile](/it/guide/standards/framework-checks/#verifiche-del-responsabile). Legge ogni involucro e controlla:

- La conformità alla copia fissata dello schema e l’assenza di campi estranei.
- La corrispondenza tra percorso, identificatore e versione.
- L’unicità degli ID dei requisiti e la validità dei livelli.
- Il numero di requisiti compreso fra 15 e 20.
- L’hash di ogni file fissato, ricalcolato sui byte.
- L’applicabilità dello standard derivato solo ai tipi previsti dal genitore e l’assenza di ripetizioni dei requisiti ereditati.
- L’uso esclusivo di file in `pinned/` per le dipendenze dello standard corrente e la conservazione delle versioni pubblicate nella cronologia.
- La registrazione dell’origine della copia dello schema.

### Vedi anche

- [Che cos’è uno standard](#che-cos-è-uno-standard) — definizione.
- [Mappa degli standard](/it/guide/standards/map/) — standard espressi in questo formato.
- [Verifiche del responsabile](/it/guide/standards/framework-checks/#verifiche-del-responsabile) — verifiche che comprendono il controllo del formato.
