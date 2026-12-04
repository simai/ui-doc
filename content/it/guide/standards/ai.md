---
title: "Lavorare con l’IA"
description: "Fonti del framework leggibili dalle macchine, loro ordine di priorità e regole per usare l’IA nei progetti e nello sviluppo del framework."
---

# Lavorare con l’IA

Questa pagina descrive le fonti leggibili dalle macchine e le regole per usare l’IA in un progetto o nello sviluppo del framework.

## Lavorare con l’IA

Il framework si può utilizzare senza leggerne i sorgenti: ogni regola ha una fonte leggibile dalle macchine. L’assistente può quindi basare le proprie decisioni sugli standard, sui manifest e sul registro delle modifiche della versione fissata.

### Fonti leggibili dalle macchine

| Fonte | Dove | Contenuto |
|:---|:---|:---|
| Indice della documentazione | `/ai.json` nella radice del sito | Indice AI First 1.0 di tutte le pagine pubblicate e dei file normativi, con indirizzi, lingua e SHA-256. La struttura è descritta più avanti. |
| Pagine della documentazione | `ai.md` e `ai.json` nella cartella della pagina | Testo della pagina e codice degli esempi, incluso JavaScript |
| Versione della documentazione | `/ai/framework-lock.json` | Versione descritta dal sito, con identificatore in `runtime.pair_id`, revisioni e hash delle distribuzioni. È il lock file del sito. I percorsi di `runtime.boot` (`core.css`, `core.js`, `smart-base.js`) indicano i file leggibili; accanto si trovano i file compressi `.min` usati dalle pagine ([File compressi](/it/guide/connection/loader/#file-minimizzati)). La voce `package_projections.<nome>.receipt` offre una rappresentazione ridotta della ricevuta con `schema` e `framework_source`, distinta dalla ricevuta completa `package-receipt.json` ([Pacchetti di componenti di prodotto](/it/guide/introduction/structure/#pacchetti-di-componenti-dei-prodotti)). |
| Standard | `/ai/standards/<id>/<versione>/` | Involucri degli standard, schema Standard Contract, schemi per manifest, porte, descrittori di frammenti ed effetti e kit Composition Recipe. Ogni file si trova sotto la sua edizione pubblicata, per esempio `/ai/standards/simai.interface-fragment/1.1.1/standard.json`, `/ai/standards/simai.effect/1.5.0/standard.json`, `/ai/standards/interface-fragment-schema/1.2.0/descriptor.schema.json` e `/ai/standards/effect-schema/1.3.0/effect.schema.json`. |
| Porte | `distr/core/contracts/ports/<porta>/<versione>/` in `ui`, oppure `/ai/ports/<porta>/<versione>/` nel sito | Dichiarazione della porta e kit di conformità; la distribuzione contiene tutte le versioni pubblicate. |
| Manifest dei componenti | `smart.manifest.json` nella cartella del componente: `distr/smart/<cartella>/` in `ui` o `src/smart/<cartella>/` nei sorgenti del pacchetto di prodotto. Il sito non pubblica i manifest dei componenti. Per la versione descritta usa `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/smart/<cartella>/smart.manifest.json`; per il pacchetto `pro` usa `components/src/smart/<cartella>/smart.manifest.json` in `simai/ui-pro` al commit indicato nella ricevuta. | Contratto del componente e sezione `ai_guidance` |
| Riferimento del pacchetto | `distr/core/contracts/packages/<nome>.package.json` in `ui` | Elementi forniti dal pacchetto e dipendenze dal framework |
| Registro delle modifiche | `contracts/changes/journal.json` nel repository pubblico `simai/ui-source` ([Registro delle modifiche](/it/guide/connection/change-lifecycle/#registro-delle-modifiche)) | Nomi precedenti e sostituzioni, tempi di rimozione e procedura di aggiornamento |
| Regole di caricamento | `distr/core/js/core-rules.js` e `distr/rule/` in `ui` | Corrispondenza tra tag e cartelle: la regola `cl-<cartella>` elenca i tag in `tags`. Per esempio `cl-buttons` → `sf-button`, cartella `distr/smart/buttons/`. |
| Rapporto di aggiornamento | `node scripts/sf-upgrade.mjs <progetto> --json` in una copia di `simai/ui-source` al commit sorgente della versione ([Strumento `sf-upgrade`](/it/guide/connection/updating/#strumento-sf-upgrade)) | Nomi precedenti nel progetto e interventi necessari |

Il file `/ai/framework-lock.json` appartiene al sito. Per sapere quale versione usa il progetto consulta il [lock file del progetto](/it/guide/connection/versions/). L’assistente confronta questa versione con `runtime.pair_id` in `/ai/framework-lock.json` (per esempio `ui-da57c86bfa12`). Se differiscono, segnala che la documentazione descrive un’altra versione prima di applicarla.

La sezione `ai_guidance` del manifest contiene:

- `use_when`: quando usare il componente.
- `do_not`: operazioni da evitare.
- `required_reads`: letture necessarie.
- `minimal_example`: markup minimo funzionante.
- `owner_commands`: comandi con cui il responsabile verifica una modifica.

Per i dettagli vedi [Indicazioni per l’IA](/it/guide/smart-components/ai/).

Il sito e gli artefatti per l’IA vengono costruiti dagli stessi sorgenti con `composer docs:build`. La verifica `composer docs:ai:check` ricalcola testi e hash e si interrompe se un file manca o è stato modificato. L’esportazione confronta inoltre ogni file del kit Recipe con il kit normativo fissato e la sua impronta complessiva. Se cambia un comportamento, occorre rileggere le pagine interessate: l’esportazione non verifica il significato di ogni frase.

### Dove leggere la documentazione

Il sito pubblico è [SIMAI Framework](https://ui.simai.io/). Nella radice trovi [l’indice per l’IA](https://ui.simai.io/ai.json) e il lock file `https://ui.simai.io/ai/framework-lock.json`. Ogni pagina ha un file `ai.md` nella sua cartella, per esempio `https://ui.simai.io/it/guide/standards/ai/ai.md`.

Il sito descrive la versione indicata in `/ai/framework-lock.json`. Fornisci il suo indirizzo nell’incarico o nel file di istruzioni del progetto. Una copia del sito compilata localmente è accessibile solo nel tuo ambiente.

### Struttura dell’indice

L’indice `/ai.json` usa il formato AI First 1.0 (`"format": "ai-first"`, `"formatVersion": "1.0"`, `"document": "manifest"`). Descrive la risorsa documentale e rimanda ai cataloghi `/ai/catalogs/01.json`, `/ai/catalogs/02.json` e successivi, con cento voci ciascuno, e al lock file (`frameworkLock`). Ogni riferimento include lo SHA-256. Una voce del catalogo contiene:

| Campo | Contenuto |
|:---|:---|
| `id` | Identificatore stabile, per esempio `urn:simai:framework:composition-recipe:specification` |
| `kind` | `knowledge` per pagine e file normativi, `contract` per le porte |
| `title`, `description`, `language` | Titolo, descrizione e lingua |
| `revision` | SHA-256 del contenuto |
| `source`, `representations` | Indirizzo del file; per ciascuna rappresentazione, `href`, `mediaType` e `sha256` |
| `htmlPage` | Pagina del sito associata alla voce |

Ogni pagina ha una rappresentazione Markdown (`ai.md`) e una descrizione JSON (`ai.json`) nella propria cartella. Il Markdown contiene anche il codice delle demo, incluso JavaScript: l’assistente può leggere direttamente il contenuto delle schede. Per assemblare pagine con Composition Recipe, cerca nell’indice `urn:simai:framework:composition-recipe:specification`. La voce porta alla descrizione completa dell’algoritmo; accanto trovi schemi, vincoli ed esempio di controllo ([Dove trovare la specifica](/it/guide/layouts/reference/specification/)).

### Ordine di priorità delle fonti

In caso di divergenza applica questo ordine:

1. **Distribuzione della versione pubblicata fissata nel progetto.** I file `distr/` e `contracts/` di `simai/ui` al commit della versione e, per un pacchetto di prodotto, la build indicata nella ricevuta. Sono questi byte a fare fede. Il responsabile del framework usa i sorgenti `ui-source`, da cui la distribuzione viene compilata in modo riproducibile ([Riproducibilità della versione](/it/guide/standards/framework-checks/#riproducibilità-della-versione)).
2. **Contratti della stessa versione leggibili dalle macchine:** manifest del componente, involucri degli standard, porte e registro delle modifiche.
3. **Catalogo:** pagina del componente, dell’utility o del token.
4. **Guida:** queste pagine e quelle degli standard.
5. **Esempi e Playground:** illustrano l’uso.

Le fonti scollegate dalla versione del progetto, come un ramo recente, un progetto diverso o il ricordo di un’altra versione, non sono determinanti. Segnala le divergenze nelle [issue di `simai/ui-source`](https://github.com/simai/ui-source/issues) indicando versione del progetto, indicazione della fonte e comportamento della distribuzione.

### Usare l’IA per integrare il framework nel progetto

Per scrivere codice di progetto basato su SIMAI Framework:

- Identifica la versione fissata e le ricevute degli eventuali pacchetti di prodotto. Usa la documentazione e i manifest di quelle versioni.
- Usa un componente di pacchetto solo se il progetto ha dichiarato il [pacchetto](/it/guide/connection/loader/).
- Prima di scrivere markup leggi le pagine pertinenti del catalogo. Per un componente smart leggi `ai_guidance.required_reads` e parti da `minimal_example`.
- Usa solo classi, token, attributi, valori ed eventi esistenti. Per ogni scelta indica una fonte; evita di dedurre i nomi per analogia con altre librerie.
- Usa i nomi canonici (`appearance`, `status`, `kind`, `size`, `scheme`). Per i lati logici usa `inline-start`/`inline-end` nei valori e nelle utility, come `placement="inline-start"` e `m-inline-start-2`, e `start`/`end` nei nomi degli attributi, come `icon-start`. Evita nomi precedenti nel nuovo markup.
- Esprimi i colori con token e ruoli, i lati con proprietà logiche e le dimensioni con livelli della scala comune.
- Mantieni dati, permessi e decisioni nel progetto. Non copiare nel progetto il codice generato di `ui` o dei pacchetti compilati.
- Per aggiornare la versione segui il registro delle modifiche. Applica prima le sostituzioni automatiche con `node scripts/sf-upgrade.mjs <progetto> --apply`, poi tratta i casi manuali secondo le istruzioni e l’esempio della voce corrispondente.
- Verifica il risultato nel browser con la versione fissata: caricamento, console, tastiera, focus, entrambi i temi, larghezza mobile, assenza di dati ed errori.

Esempio di incarico che vincola il lavoro alla versione del progetto e richiede fonti:

```text
Crea una barra delle azioni per il progetto usando la versione di SIMAI Framework fissata nel lock file.
Usa solo classi e componenti documentati nel catalogo e nei manifest di quella versione.
Indica la fonte di ogni scelta. Usa solo parametri ed eventi documentati.
Verifica la larghezza mobile, la tastiera, entrambi i temi e gli errori in console.
```

L’incarico indica versione, fonti e controlli. Queste informazioni evitano che l’assistente usi una versione diversa o inventi parametri.

**File di istruzioni per l’assistente.** Per riutilizzare le regole, aggiungi nella radice del progetto un file letto dall’assistente, come `AGENTS.md`, `CLAUDE.md` o un equivalente:

```markdown
# SIMAI Framework in questo progetto

- Versione del framework: consulta il lock file del progetto (`simai-framework.lock.json`).
- Documentazione: https://ui.simai.io/ (indice per l’IA in /ai.json).
  Se `runtime.pair_id` in /ai/framework-lock.json differisce dalla versione
  del progetto, segnalalo prima di usare la documentazione.
- Regole: https://ui.simai.io/it/guide/standards/ai/ai.md e
  https://ui.simai.io/it/guide/smart-components/ai/ai.md.
- Usa solo classi, token, attributi ed eventi esistenti; per ogni scelta
  indica la pagina di riferimento o il manifest.
- Aggiorna la versione tramite `node scripts/sf-upgrade.mjs` e il registro
  delle modifiche.
- Verifica il risultato nel browser: console, tastiera, entrambi i temi
  e larghezza mobile.
```

Adatta il nome del lock file e i percorsi al progetto.

### Usare l’IA per sviluppare il framework

Una modifica al framework raggiunge tutti i progetti. Si applicano quindi regole più rigorose.

- **Prima il contratto, poi il codice.** Aggiorna manifest, schema, token, standard o voce del registro, quindi adegua l’implementazione.
- **Accompagna ogni nuova regola con una verifica.** Il test di contratto controlla il meccanismo e il browser misura il risultato.
- **Modifica i sorgenti.** La distribuzione `ui` e i pacchetti compilati sono generati.
- **Mantieni i vecchi nomi durante la compatibilità.** Registra il nome nel registro con la data prevista dalla politica di ritiro.
- **Misura la geometria visibile** alle larghezze desktop e mobile.
- **Aggiorna la documentazione nella stessa distribuzione** ([Verifica della documentazione](/it/guide/standards/framework-checks/#verifica-della-documentazione)).
- **Verifica la candidata.** Prima della pubblicazione esegui le verifiche del responsabile e le prove nel browser sulla build candidata.
- **Dichiara i controlli omessi.** Indica il motivo se un controllo non è eseguibile e distinguilo da un controllo superato.
- **Pubblica una nuova edizione per cambiare uno standard.** Conserva l’involucro pubblicato, motiva la correzione nella nuova versione e archivia la precedente nella cronologia.
- Il nome pubblico è SIMAI Framework e il prefisso tecnico è `sf`.

Per i componenti smart consulta [Indicazioni per l’IA](/it/guide/smart-components/ai/#regole-operative).

### Cosa deve evitare l’IA

- Modificare distribuzioni generate.
- Dedurre la compatibilità generale dal successo dei test di un solo progetto.
- Dichiarare il lavoro pronto senza una verifica nel browser.
- Chiamare versione pubblicata `main` o l’ultimo ramo.
- Aggiungere allo standard requisiti ipotetici o dettagli implementativi.
- Presentare una verifica omessa o invocata in modo errato come superata.

### Cosa consegnare

Il rapporto finale deve fornire riscontri verificabili. Indica:

- Modifiche, file interessati e revisione.
- Verifiche eseguite, risultati e candidata o versione verificata.
- Misurazioni nel browser (geometria, focus, contrasto) e larghezze usate.
- Voci aggiunte al registro delle modifiche e alla documentazione.
- Controlli omessi e motivi.
- Questioni aperte e relativi responsabili.

I riscontri vengono valutati separatamente dal rapporto ([Garanzie di una versione pubblicata](/it/guide/standards/framework-checks/#garanzie-di-una-versione-pubblicata)).

### Vedi anche

- [Indicazioni per l’IA](/it/guide/smart-components/ai/) — sezione `ai_guidance` del manifest.
- [Regole di lavoro per l’IA](/it/guide/smart-components/ai/#regole-operative) — componenti smart.
- [Aggiornare il progetto](/it/guide/connection/updating/#aggiornare-il-progetto) — aggiornamento basato sul registro.
- [Come viene verificato il framework](/it/guide/standards/framework-checks/) e [Come verificare l’uso del framework nel progetto](/it/guide/standards/project-checks/) — verifiche del framework e del progetto.

## Collegamenti con le altre parti

- Versione fissata, aggiornamento e registro: [Come fissare una versione](/it/guide/connection/versions/) e [Aggiornare il progetto](/it/guide/connection/updating/#aggiornare-il-progetto).
- Token, ruoli e contrasto: [Token di design](/it/guide/colour/design-tokens/), [Ruoli dei colori](/it/guide/colour/colour-roles/) e [Contrasto](/it/guide/colour/contrast/).
- Per scegliere lo sfondo consulta [Sfondi](/it/guide/colour/surfaces/): scegli la superficie in base alla posizione (pagina, area, scheda, elemento sovrapposto o superficie inversa), usa solo strati semitrasparenti sopra di essa e `--sf-primary-container` per la selezione. Per le ombre consulta [Superfici e ombre](/it/guide/colour/elevation/).
- Dimensioni, focus, direzione di scrittura e lingua: [Una scala dimensionale comune](/it/guide/size-and-type/size-ladder/), [Focus](/it/guide/size-and-type/focus/) e [Lingua dell’interfaccia](/it/guide/size-and-type/language/). Per lo standard di geometria consulta [Geometria: standard e verifica](/it/guide/size-and-type/geometry/#geometria-regole-e-verifiche).
- Composition Recipe e composizione: [Layout e composizione](/it/guide/layouts/).
- Manifest, verifiche e regole per i componenti smart: [Cartella del componente e manifest](/it/guide/smart-components/folder/), [Verifiche](/it/guide/smart-components/quality/) e [Regole per l’IA](/it/guide/smart-components/ai/#regole-operative).
