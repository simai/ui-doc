---
title: "Struttura del framework"
description: "Come si passa dai sorgenti del framework a una distribuzione che i progetti possono caricare e fissare a una versione precisa."
---

# Struttura del framework

Il framework comprende i sorgenti, le distribuzioni pronte all’uso, le release, i pacchetti di componenti dei prodotti, il Loader e la documentazione. Vediamo che cosa contiene ciascuna parte e come si collega alle altre.

## Sorgenti e distribuzioni

Lo sviluppo avviene nel repository dei sorgenti. I progetti utilizzano distribuzioni già compilate.

| Repository | Funzione | Dove apportare modifiche |
|:---|:---|:---|
| [`simai/ui-source`](https://github.com/simai/ui-source) | Sorgenti di Core, Loader, utilità, componenti, componenti smart e porte dell’host, con i relativi contratti e test | Tutte le modifiche al framework si fanno qui |
| [`simai/ui-builder`](https://github.com/simai/ui-builder) | Build riproducibili di distribuzioni e pacchetti a partire dai sorgenti con [`sf-build`](#compilare-un-pacchetto-con-sf-build) | Qui si modifica lo strumento di build |
| [`simai/ui`](https://github.com/simai/ui) | Distribuzione del framework in `distr/`, con Core, Loader, utilità, componenti, componenti smart e regole di caricamento | Generata dai sorgenti |
| [`@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui) (npm) | La stessa release distribuita via CDN come pacchetto npm, con Core completo e moduli minimizzati. Vedi [Pacchetto npm](/it/guide/connection/delivery/#pacchetto-npm). | Pubblicata da `ui` |
| [`simai/ui-doc`](https://github.com/simai/ui-doc) | Documentazione pubblica | Qui si modifica la documentazione |

La distribuzione `ui` contiene tutto ciò che serve alla pagina. **Core** (`distr/core`) include gli stili di base, i token, i temi, il Loader e la base comune dei componenti smart (`core/js/smart-base.js`). Tutti i componenti smart della pagina condividono la stessa base. Le altre directory contengono le utilità (`distr/utility`), i componenti (`distr/component`), le regole di caricamento (`distr/rule`) e i componenti smart (`distr/smart`). Per funzionare, i componenti smart richiedono Core.

La distribuzione `ui` si genera dai sorgenti. La build successiva sovrascrive le modifiche apportate direttamente ai file distribuiti.

Ogni release di `ui` è disponibile anche come pacchetto npm `@simai-studio/ui`. La versione deriva dalla data e dall’ora del commit della release, che identifica a sua volta il commit. Vedi [Pacchetto npm](/it/guide/connection/delivery/#pacchetto-npm).

Ogni prodotto conserva e distribuisce i propri componenti smart specifici. Vedi [Pacchetti di componenti dei prodotti](#pacchetti-di-componenti-dei-prodotti).

## Versione

Una **release** è una build di `ui` verificata nel suo insieme, con Core, utilità, componenti e componenti smart. Il suo identificatore ha il formato `ui-<revisione>`, dove la revisione corrisponde ai primi 12 caratteri del commit della build in `ui`. Il file che registra la release è `contracts/releases/ui-<revisione>.lock.json`. L’identificatore di release è distinto dal tag Git. Negli URL e nelle versioni fissate dai progetti usa il commit completo indicato nel file. Vedi [Release e relativo record](/it/guide/connection/delivery/#release-e-relativa-scheda).

Fissa la release completa. Il ramo `main` e il riferimento `latest` possono cambiare senza preavviso. Vedi [Distribuzione](/it/guide/connection/delivery/), [Come fissare una release](/it/guide/connection/versions/) e [Come aggiornare un progetto](/it/guide/connection/updating/#aggiornare-il-progetto).

## Pacchetti di componenti dei prodotti

**Ogni componente appartiene al progetto che lo mantiene.** Il framework contiene i componenti di uso generale. Il repository pubblico `simai/ui-pro` (SIMAI Pro) ospita i componenti smart avanzati condivisi da più prodotti SIMAI, tra cui quelli per l’amministrazione e le conversazioni. I prodotti li ricevono in un **pacchetto del prodotto** già compilato. Il pacchetto `pro` include i componenti di amministrazione `sf-table`, `sf-data-view`, `sf-property-view` e `sf-admin-menu`, quelli per le conversazioni `sf-chat-window`, `sf-thread-list`, `sf-message-log`, `sf-chat-message`, `sf-chat-composer` e `sf-chat-interlocutor`, i componenti dell’editor di email `sf-mail-*` e `sf-content-editor`. I dettagli si trovano nel riferimento dei componenti smart. Il componente per la conferma delle modifiche, `sf-confirm-change`, fa parte del framework.

I sorgenti del pacchetto si trovano nella directory `components` di `simai/ui-pro`. Puoi scegliere la licenza PolyForm Small Business 1.0.0 o PolyForm Noncommercial 1.0.0, oppure richiedere una licenza commerciale a SIMAI. All’interno di Larena si applica la licenza di Larena. Il pacchetto segue lo [standard `simai.component-package`](/it/guide/standards/map/#pacchetto-di-componenti-simai-component-package) e usa soltanto i punti di estensione documentati (vedi il principio 8 in [Principi](/it/guide/introduction/principles/)). La versione 1.1.1 dello standard fissa la versione dello schema del manifesto a 2.5.0. La precedente versione 1.0.0 fissava lo schema a 2.2.0. I requisiti sono gli stessi.

In precedenza il pacchetto si chiamava `larena`. Fino al 1º gennaio 2027 il Loader interpreta `SF_BOOT_CONFIG.packages.larena` come una dichiarazione di `pro`, con lo stesso percorso di base e le stesse regole, e registra ogni dichiarazione in `SF.deprecations`. Le stesse build sono disponibili con il nome precedente nelle release `larena-<12>` di `simai/larena-ui`.

Un pacchetto del prodotto è organizzato come segue.

- **Posizione dei sorgenti.** Il pacchetto può trovarsi nella radice del repository UI del prodotto o in una sottodirectory. Segue la struttura dei sorgenti del framework. Ogni componente ha una propria directory `src/smart/<folder>/` con il punto di ingresso `index.js`, la regola di caricamento `rule.js`, il manifesto `smart.manifest.json`, i template e gli stili. Vedi [Directory del componente](/it/guide/smart-components/folder/#directory-del-componente). I test del pacchetto vanno in `tests/`. Dalla directory del pacchetto la build preleva soltanto `src/`, `tests/` e `docs/`. Ecco un pacchetto completo con un solo componente.

  ```text
  acme-ui/
    framework.lock.json              revisione del framework usata dal pacchetto
    sf-build.config.json             impostazioni di build
    src/smart/acme-counter/
      index.js                       classe del componente
      rule.js                        regola di caricamento
      smart.manifest.json            manifesto
      js/templates/default.js        template integrato
      js/templates/default.css       stili del template
    tests/acme-counter.test.mjs      test del pacchetto
  ```

  La [guida alla directory del componente](/it/guide/smart-components/folder/#directory-del-componente) elenca i file di ogni directory. Per i requisiti del manifesto vedi [Directory e manifesto del componente](/it/guide/smart-components/folder/).
- **Importazioni e stili.** Per importare i moduli del framework usa percorsi relativi, come fanno i componenti integrati. La classe base è l’esportazione predefinita di `smart-base`. Usa importazioni con nome per le altre esportazioni.

  ```js
  import SfBaseElement from '../../core/js/smart-base';
  import {pageText} from '../../core/js/page-language';
  import {html} from 'lit';
  ```

  Un’importazione con nome come `import {SfBaseElement} from '../../core/js/smart-base'` consente di completare la build, ma la classe risulta indefinita e l’elemento non viene registrato. Lo strumento di build sovrappone il pacchetto ai sorgenti del framework per risolvere i percorsi relativi. In esecuzione il componente riceve `lit` e le sue direttive, `smart-base`, `page-language`, `position` e `control-spacing` dalla [base comune dei componenti smart](/it/guide/connection/loader/#base-condivisa-dei-componenti-smart). Le altre importazioni vengono incluse nel file del componente.

  Colloca gli stili del componente accanto al template in `js/templates/default.css`, importali dal template con `import './default.css'` e dichiara `css: true` nella regola di caricamento. La build scrive gli stili in `<folder>/css/<folder>.css`. Usa i [livelli della cascata](/it/guide/colour/cascade-layers/) del framework, con l’aspetto in `@layer sf.components` e gli stati in `@layer sf.states`.
- **Revisione del framework.** Il file `framework.lock.json` nella radice del pacchetto fissa la revisione esatta dei sorgenti da cui provengono la classe base, i moduli di supporto e i renderer dei campi. Un pacchetto può affiancare file a quelli del framework, senza sostituirli.

  ```json
  {
    "schema": "simai.framework.product-package-source-lock.v1",
    "package": "shop",
    "source": {
      "repository": "simai/ui-source",
      "revision": "4b03a636dfc51e23d0976e230eca0d18730b031c"
    }
  }
  ```

  Usa esattamente il valore di `schema` mostrato sopra. Imposta `source.repository` su `simai/ui-source` e `source.revision` sul commit completo dei sorgenti usati per compilare la tua release. Lo trovi in `build_inputs.source.commit` nel [record della release](/it/guide/connection/delivery/#release-e-relativa-scheda). L’esempio usa la revisione dei sorgenti di `ui-22467e65a6a9`. Il campo facoltativo `package`, se presente, deve coincidere con il nome del pacchetto nella build. Lo strumento non legge altri campi.
- **Regola del componente.** Definisci una sola regola chiamata `cl-<folder>` in `src/smart/<folder>/rule.js`. Usa dati semplici, senza espressioni regolari, funzioni o il campo `package`.

  ```js
  SF.RuleLoader['cl-catalog'] = {
    tags: ['shop-catalog'],
    type: 'smart',
    mode: 'smart',
    js: true,
    css: true,
    relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
  };
  ```

  In `relation` elenca le regole di tutti gli elementi del framework che il componente visualizza. Includi i componenti smart (`cl-icons` per `<sf-icon>`) e i componenti basati su classi usati dal template (`buttons` per `sf-button`, `icons` per le classi `sf-icon`). Per ogni regola usa il suo `name` in `distr/rule/rule.json` della release. Se ometti una dipendenza, gli stili del componente verranno caricati solo quando un altro elemento della pagina li richiederà. Su una pagina altrimenti vuota, ad esempio, i pulsanti del pacchetto potrebbero apparire privi di stile.

  Sia `sf-build package` sia `sf-build verify package` segnalano le dipendenze mancanti e indicano le regole da aggiungere. Controllano i tag dei template, gli elementi creati con `createElement` o `SF.create` e le dichiarazioni come `component: {type: …}`. Gli elementi caricati esplicitamente con `SF.Loader.ensureSmartElementLoaded` non generano avvisi. La build prosegue anche in presenza di questi avvisi.

  Lo strumento riunisce le singole regole in un solo [file delle regole del pacchetto](/it/guide/connection/loader/#pacchetti-di-componenti).
- **Nomi degli elementi.** Anteponi ai nuovi tag il nome del proprietario del pacchetto, ad esempio `shop-catalog`. Il Loader riconosce qualsiasi tag elencato in una regola del pacchetto. Soltanto le regole dei pacchetti possono dichiarare tag al di fuori dello spazio dei nomi `sf-`. I componenti trasferiti dal framework a un pacchetto conservano i nomi originali secondo lo [standard dei pacchetti di componenti](/it/guide/standards/map/#pacchetto-di-componenti-simai-component-package). Ne sono esempi in `pro` i componenti `sf-table`, `sf-data-view`, `sf-property-view` e `sf-admin-menu`. Assegna alla directory il nome completo del tag con il prefisso del proprietario, ad esempio `acme-counter`. In questo modo la regola risultante (`cl-acme-counter`) resta distinta da quelle del framework.
- **Test.** Prima dell’uso il proprietario esegue i test del pacchetto e i controlli nel browser con la revisione fissata e il pacchetto compilato. Esegui questi test separatamente da `sf-build`. Conserva la directory di lavoro della build con `--workspace` e `--keep-workspace` (vedi [Compilare un pacchetto con sf-build](#compilare-un-pacchetto-con-sf-build)). La sottodirectory `wave-1/overlay` contiene i sorgenti del framework con `src/`, `tests/` e `docs/` del pacchetto sovrapposti. I test possono usare gli stessi percorsi di quelli del framework. Scrivi i test per il runner integrato di Node.js in `tests/*.test.mjs`. Entrambe le suite condividono `tests/`, quindi seleziona i test del pacchetto per prefisso, ad esempio con `node --test tests/acme-*.test.mjs`. Nella stessa directory esegui `node scripts/sf-contract.mjs build` per verificare tutti i manifesti rispetto allo schema. Il codice di uscita 0 indica che la verifica è riuscita. La build ha già installato le dipendenze necessarie. Un test minimo del pacchetto ne verifica il manifesto.

  ```js
  // tests/acme-counter.test.mjs
  import test from 'node:test';
  import assert from 'node:assert/strict';
  import {readFileSync} from 'node:fs';

  test('acme-counter dichiara il proprio tag', () => {
    const manifest = JSON.parse(readFileSync('src/smart/acme-counter/smart.manifest.json', 'utf8'));
    assert.equal(manifest.custom_element, 'acme-counter');
  });
  ```

- **Build.** Lo [strumento sf-build](#compilare-un-pacchetto-con-sf-build) di `ui-builder` sovrappone il pacchetto ai sorgenti fissati e lo compila due volte. Le due build devono coincidere byte per byte. La directory risultante `smart/` contiene `rule.js` e una directory per componente con `<folder>/js/<folder>.js` e, per i componenti con stili, `<folder>/css/<folder>.css`. Per impostazione predefinita il Loader usa le corrispondenti versioni minimizzate `.min.js` e `.min.css`. Apporta le modifiche nei sorgenti e rigenera i file.
- **Distribuzione.** Il prodotto distribuisce la directory compilata `smart/` insieme alla release del framework usata per la build. Gli artefatti sono distribuiti al di fuori di Git, senza un repository di build separato. Per `pro` usa la distribuzione Larena o una [release precompilata del pacchetto](#pacchetto-pro-precompilato) dal repository dei sorgenti `simai/ui-pro`. La ricevuta identifica la release del framework richiesta. Dichiara il pacchetto nella pagina con `SF_BOOT_CONFIG.packages.<name> = {base: '<path>/smart'}`. Il Loader recupera [il file delle regole](/it/guide/connection/loader/#pacchetti-di-componenti) in `<base>/rule.js`. Durante la distribuzione colloca `smart/` in un percorso che includa `package_source.revision` dalla ricevuta. Scrivi quel percorso nella configurazione della pagina o nel template che genera `SF_BOOT_CONFIG`. In questo modo il percorso di base e la ricevuta rimangono allineati.
- **Ricevuta del pacchetto.** Ogni build del pacchetto include una ricevuta, che i progetti usano per fissare il pacchetto come descritto di seguito.
- **Licenza.** I componenti del pacchetto usano la licenza del prodotto. Il framework (`ui`) usa Apache 2.0. Vedi [Principi](/it/guide/introduction/principles/).

La **ricevuta del pacchetto**, `package-receipt.json`, indica il formato `simai.framework.product-package-receipt` in `schema_id` e la versione principale in `schema_version`. Registra gli input della build, gli strumenti utilizzati e i file generati.

| Campo | Contenuto |
|:---|:---|
| `package` | Nome del pacchetto |
| `loader` | Configurazione della pagina con `SF_BOOT_CONFIG.packages.<name>.base`, directory `smart` e file delle regole `smart/rule.js` |
| `package_source` | Repository, revisione, percorso della directory del pacchetto e relativo albero Git |
| `licence` | Oggetto `{ref}` ricavato dal `package.json` della directory del pacchetto alla revisione della build. Il campo `license` contiene un identificatore SPDX, un identificatore `LicenseRef-…` o un’espressione SPDX. Per `pro` l’oggetto è `{"ref": "PolyForm-Small-Business-1.0.0 OR PolyForm-Noncommercial-1.0.0 OR LicenseRef-SIMAI-Commercial"}`. L’assenza di `package.json` o di `license`, oppure il valore `UNLICENSED`, impedisce di generare la ricevuta. |
| `framework` | Revisione dei sorgenti del framework e corrispondente release `ui-<revisione>`, oppure `null` se non esiste una release corrispondente |
| `builder` | Revisione dello strumento di build e indicazione della presenza di modifiche locali nella copia di lavoro |
| `node` | Versione di Node.js usata per la build |
| `output` | Numero di file, checksum del manifesto dei file (`manifest_sha256`), nome e checksum (`archive_sha256`) dell’archivio `package-<name>.tar` |
| `required_files` | SHA-256 e dimensione di ciascun file richiesto, inclusi il file delle regole, gli script dei componenti e i fogli di stile dichiarati dalle rispettive regole |
| `inventory` | Numero di componenti e di regole. Per ogni tag indica regola, directory, presenza di JS e CSS e dipendenze |
| `package_reference` | Confronto con il riferimento al pacchetto nella release del framework, nel formato `{path, release, status}`. Gli stati possibili sono `agrees`, `absent`, `no-release` e `not-checked`. Un nuovo pacchetto normalmente restituisce `absent` se nella release manca il riferimento. Ciò genera un avviso. |
| `files` | SHA-256 e dimensione di ogni file del pacchetto |
| `claims` | `production_ready: false`. La ricevuta non attesta che il pacchetto sia pronto per la produzione. |

Un solo comando, [`sf-build package`](#compilare-un-pacchetto-con-sf-build), compila il pacchetto due volte ed emette la ricevuta. Il risultato comprende `smart/`, `package-receipt.json` e l’archivio deterministico `package-<name>.tar`.

Per usare la ricevuta, tieni presente quanto segue.

- La ricevuta viene emessa solo dopo la verifica e se le due build coincidono byte per byte.
- Con `--ui` lo strumento verifica anche che ogni dipendenza corrisponda a una regola del pacchetto o della release, che i tag del pacchetto e del framework non entrino in conflitto e che l’eventuale riferimento della release in `distr/core/contracts/packages/<name>.package.json` corrisponda alle regole del pacchetto. Se manca il riferimento viene emesso un avviso.
- [Fissa insieme la release del framework e il pacchetto](/it/guide/connection/versions/). Registra `package`, `package_source.revision`, `framework.release`, `output.manifest_sha256` (o `output.archive_sha256`) e i checksum di `required_files`. Confronta i file serviti dal progetto con questi valori.
- Per aggiornare il pacchetto, parti da una release pubblicata del framework. Fissa la revisione dei sorgenti nel `framework.lock.json` del pacchetto, esegui i test, ricompila il pacchetto e ottieni una nuova ricevuta.

Il framework conserva le porte dell’host con le rispettive suite di test, i renderer dei campi e le parti dell’editor di composizione. I componenti del prodotto accedono ai dati dell’applicazione tramite una [porta pubblica del framework](/it/guide/smart-components/data/#porta). L’applicazione implementa l’host e lo verifica rispetto al [contratto della porta e alla relativa suite di test](/it/guide/standards/ports/).

### Compilare un pacchetto con `sf-build`

**`sf-build`** compila sia il framework sia i pacchetti di componenti. Il repository `ui-builder` fornisce un’interfaccia a riga di comando (`bin/sf-build.js`) e un’API per Node.js (`libs/api.js`). La CLI interpreta gli argomenti e richiama l’API, quindi le due interfacce producono lo stesso risultato.

**Accesso.** I repository `ui-builder` e `ui-source` e la distribuzione `ui` sono pubblici con licenza Apache 2.0. Per compilare un pacchetto servono copie di lavoro di entrambi i repository (vedi i requisiti più avanti). Le revisioni pubbliche di `simai/ui-source` iniziano dalla release `ui-82fc0ba882ba`. Per compilare con una release precedente occorre chiedere al team del framework l’accesso all’archivio privato della cronologia dei sorgenti.

`sf-build` verifica la struttura e le regole del pacchetto, la riproducibilità della build e la ricevuta. I test del pacchetto devono verificare la conformità dei manifesti dei componenti allo schema 2.5.0, come richiesto da `manifest-conforms` nello [standard dei pacchetti di componenti](/it/guide/standards/map/#pacchetto-di-componenti-simai-component-package).

**Comandi**

| Comando | Azione | Risultato in `--out` |
|:---|:---|:---|
| `sf-build package` | Compila due volte con la revisione fissata in `framework.lock.json`, confronta le build ed emette la ricevuta | `smart/…`, `package-receipt.json`, `package-<name>.tar` |
| `sf-build framework` | Compila due volte Core, componenti, utilità e componenti smart dalla copia di lavoro di `ui-source` e confronta i risultati | `core/`, `component/`, `utility/`, `smart/` e `build-report.json` |
| `sf-build verify package`, `sf-build verify framework` | Compila due volte e confronta i risultati | Nessun file in `--out`. Usa `--workspace` per conservare entrambe le build. |
| `sf-build receipt --report <report.json>` | Emette la ricevuta dal rapporto di una build verificata | Con `--out`, gli stessi file di `sf-build package` |

Per l’elenco completo delle opzioni esegui `sf-build --help`. Le opzioni principali sono `--config`, `--name`, `--package-root`, `--package-revision`, `--package-repository`, `--ui-source`, `--ui`, `--out`, `--replace-out`, `--workspace`, `--keep-workspace` e `--json`.

**File di configurazione `sf-build.config.json`**

Colloca `sf-build.config.json` accanto alla directory del pacchetto o nella radice del repository. Il formato è `simai.sf-build.config` e lo schema si trova in `schemas/sf-build.config.v1.schema.json` in `ui-builder`. Questo esempio compila il pacchetto `acme` da `resources/ui`.

```json
{
  "schema": "simai.sf-build.config.v1",
  "package": { "name": "acme", "kind": "components", "path": "resources/ui" },
  "framework": { "source": "../ui-source" },
  "out": "public/vendor/acme-ui"
}
```

| Campo | Obbligatorio | Funzione |
|:---|:---|:---|
| `schema` | Sì | Nome del formato con versione `simai.sf-build.config` mostrato sopra. Vedi [Nomi e versioni](/it/guide/standards/map/#nomi-e-versioni). |
| `package.name` | Sì | Chiave in `SF_BOOT_CONFIG.packages` e nome registrato dal file delle regole. Inizia con una lettera minuscola e usa soltanto lettere ASCII minuscole, cifre e trattini. |
| `package.kind` | Sì | Tipo di pacchetto. Per un pacchetto di componenti usa `components`. |
| `package.path` | No | Directory che contiene `framework.lock.json` e `src/smart/<folder>/`. Il valore predefinito è la directory del file di configurazione. |
| `package.revision` | No | Commit del repository del pacchetto da compilare. Il valore predefinito è `HEAD`. Lo strumento legge soltanto i file registrati nel commit. |
| `package.repository` | No | Identificatore del repository per la ricevuta, ad esempio `simai/acme`. Per impostazione predefinita deriva dal repository GitHub del remoto `origin`. |
| `framework.source` | No | Copia di lavoro di `ui-source` che contiene la revisione fissata nel `framework.lock.json` del pacchetto. |
| `framework.ui` | No | Copia di lavoro di `ui`. Lo strumento individua la release corrispondente alla revisione fissata e verifica il pacchetto rispetto a essa. Usa una copia che contenga già il [record della release](/it/guide/connection/delivery/#release-e-relativa-scheda), ad esempio il ramo `main` attuale. |
| `out` | No | Directory di destinazione. |
| `workspace` | No | Una nuova directory per ogni esecuzione, esterna a `ui-builder`, al repository del pacchetto e a `ui-source`. Il valore predefinito è una directory temporanea. |

Regole di configurazione:

- Lo schema rifiuta i campi sconosciuti.
- I percorsi relativi sono risolti a partire dalla directory che contiene il file di configurazione.
- Gli argomenti di CLI e API hanno precedenza sulle variabili di ambiente (`SF_BUILD_UI_SOURCE`, `SF_BUILD_UI`), che a loro volta hanno precedenza sulle impostazioni del file. Il server di build può indicare le proprie copie di lavoro senza modificare il file.
- In assenza di `--config`, i comandi `package` e `verify package` usano il file `sf-build.config.json` della directory corrente, se presente.

**Directory di destinazione `--out`**

L’opzione `--out` (o il campo di configurazione `out`) seleziona la directory di destinazione. Per un pacchetto contiene i seguenti file.

- `smart/` contiene i file dei componenti, ad esempio `smart/<folder>/js/<folder>.js` e `smart/<folder>/css/<folder>.css`, e il file delle regole `smart/rule.js`. Imposta [`SF_BOOT_CONFIG.packages.<name>.base`](/it/guide/connection/loader/#pacchetti-di-componenti) su questa directory.
- `package-receipt.json` contiene la [ricevuta del pacchetto](#pacchetti-di-componenti-dei-prodotti).
- `package-<name>.tar` è un archivio deterministico della stessa build.

Regole per la directory di destinazione:

- Lo strumento prepara il risultato in una directory temporanea adiacente e verifica i file rispetto alla ricevuta prima di spostarli in `--out`.
- Per sostituire una directory `--out` non vuota servono `--replace-out` e un file scritto da `sf-build` (`package-receipt.json` o `build-report.json`). Lo strumento preserva le directory che non ha creato.
- La directory di destinazione non può contenere lo strumento di build, la directory del pacchetto o la copia di lavoro di `ui-source`. Deve trovarsi fuori dalla directory di lavoro della build.
- La directory `--workspace` deve essere nuova ed esterna a `ui-builder`, all’intero repository del pacchetto e a `ui-source`. Un percorso interno al repository del pacchetto, come una directory `build/` accanto ai sorgenti, produce il codice di uscita `2` (`USAGE`) e il messaggio `workspace root must be outside the builder, the package repository and ui-source`.
- `sf-build package` richiede `--out` o `--workspace`. Senza `--out`, la build e la ricevuta restano nella directory di lavoro.
- Dopo un’esecuzione riuscita con `--out`, lo strumento elimina la directory di lavoro temporanea. In caso di errore la conserva per consentire la diagnosi.

**Risultato in JSON**

Con `--json` la CLI scrive sullo standard output un solo documento JSON `simai.sf-build.result`. L’API per Node.js restituisce lo stesso oggetto. Senza `--json` la CLI scrive l’avanzamento sullo standard error e conclude con un breve riepilogo.

| Campo | Significato per il chiamante |
|:---|:---|
| `status` | `PASS` o `FAIL`. Usa questo campo per determinare l’esito. |
| `exit_code` | Codice di uscita (vedi sotto). |
| `error` | `null` in caso di successo, altrimenti un oggetto `{code, message}` che descrive l’errore. |
| `out.runtime` | Percorso di `<out>/smart`. Servilo come `SF_BOOT_CONFIG.packages.<name>.base`. |
| `out.receipt` | Percorso di `<out>/package-receipt.json`, che il prodotto usa per fissare il pacchetto. |
| `out.archive` | Percorso di `package-<name>.tar`. |
| `output.manifest_sha256`, `output.archive_sha256` | Checksum del manifesto dei file e dell’archivio, coincidenti con quelli della ricevuta. |
| `framework.release` | Release del framework compilata dalla revisione fissata, oppure `null` se non è stato possibile individuarla. |
| `package_reference` | Confronto con il [riferimento al pacchetto](/it/guide/connection/loader/#pacchetti-di-componenti) nella release del framework. |
| `warnings` | Avvisi che non interrompono la build. |

**Codici di uscita**

| Codice | Esito | `error.code` |
|:---|:---|:---|
| `0` | Le due build coincidono. Lo strumento ha emesso la ricevuta e scritto il risultato. | — |
| `1` | Build fallita o risultati delle due build diversi. | `BUILD_FAILED`, `NOT_REPRODUCIBLE`, `OUTPUT_MISMATCH` |
| `2` | Argomenti, configurazione o directory di destinazione non validi. | `USAGE`, `CONFIG_INVALID`, `KIND_NOT_SUPPORTED`, `OUT_CONFLICT`, `WORKSPACE_CONFLICT` |
| `3` | Ricevuta rifiutata perché il pacchetto non corrisponde alla release del framework. | `RECEIPT_REFUSED` |
| `4` | Ambiente non supportato. | `UNSUPPORTED_NODE`, `TOOL_MISSING`, `BUILDER_NOT_A_CHECKOUT` |

**API per Node.js**

Il modulo `<ui-builder>/libs/api.js` esporta `buildPackage`, `verifyPackage`, `buildFramework`, `verifyFramework`, `writeReceipt`, `loadConfig`, `validateConfig`, `EXIT_CODES`, `RESULT_SCHEMA` e `SfBuildError`. Nell’API le opzioni della CLI usano il formato camelCase: `packageRoot`, `packageRevision`, `packageRepository`, `uiSource`, `ui`, `out`, `replaceOut`, `workspace` e `keepWorkspace`. Sono disponibili anche `config`, `cwd` (directory di base per i percorsi relativi), `env` e `onProgress(message)`. In questo esempio uno script di build del prodotto (`build-ui.mjs`, un modulo ES) compila il pacchetto.

```js
import sfBuild from '/path/to/ui-builder/libs/api.js';

const result = await sfBuild.buildPackage({
  config: 'sf-build.config.json',
  out: 'public/vendor/acme-ui',
  replaceOut: true,
  onProgress: (message) => console.error(message),
});

if (result.status !== 'PASS') {
  throw new Error(`${result.error.code}: ${result.error.message}`);
}
```

Per errori previsti, come una build fallita, una ricevuta rifiutata o un argomento non valido, la funzione restituisce un oggetto con `status: "FAIL"` anziché generare un’eccezione. Controlla `status` nello script chiamante.

**Richiamare sf-build dalla build di un prodotto**

Puoi usare entrambe le interfacce.

- Da uno script di build, esegui `node <ui-builder>/bin/sf-build.js package --replace-out --json` nella directory che contiene `sf-build.config.json`. Leggi il risultato JSON dallo standard output.
- Da Node.js, richiama `buildPackage` come nell’esempio precedente.

Se la build riesce, servi `out.runtime` come `SF_BOOT_CONFIG.packages.<name>.base` insieme alla release del framework indicata nella ricevuta. Fissa `out.receipt` insieme a quella release. Vedi [Come fissare una release](/it/guide/connection/versions/).

**Requisiti di build**

- Esegui `sf-build` da una copia Git di `ui-builder` con le dipendenze installate tramite `yarn install --frozen-lockfile`. Lo strumento registra il proprio commit in ogni rapporto. Una copia senza `.git` produce l’errore `BUILDER_NOT_A_CHECKOUT`.
- Fissa la revisione dello strumento di build. Il record della release indica in `build_inputs.builder.commit` la revisione usata per il framework. Per compilare pacchetti per quella release, usa quel commit o uno successivo. La ricevuta del pacchetto registra il commit in `builder`. Vedi [Release e relativo record](/it/guide/connection/delivery/#release-e-relativa-scheda).
- Installa Node.js 20.19.0 o successivo e `git`.
- I comandi `package` e `receipt` richiedono `python3` per scrivere la ricevuta.
- Fornisci una copia di lavoro di `ui-source` che contenga la revisione fissata nel `framework.lock.json` del pacchetto. Imposta `--ui-source`, `SF_BUILD_UI_SOURCE` o `framework.source`.
- Ognuna delle due build reinstalla le dipendenze fissate dello strumento. Assicurati che sia disponibile una cache di Yarn o l’accesso alla rete.

#### Pacchetti di temi

Oltre ai pacchetti di componenti, `sf-build` compila pacchetti di temi. Questi generano i colori del sito o del prodotto con lo stesso calcolo usato dal framework. Un pacchetto di temi comprende due file.

- `framework.lock.json` fissa la revisione di `ui-source` da cui provengono le regole del tema, come per un pacchetto di componenti.
- `theme.json` dichiara `{"schema": "simai.framework.theme-source", "schema_version": 1}` e un valore `color` (`#rgb` o `#rrggbb`) oppure entrambi i valori `hue` e `chroma`. I campi facoltativi sono `selector` (predefinito `:root`) e `palettes`. Con `palettes` puoi specificare valori personalizzati `{hue, chroma}` per `primary`, `secondary`, `tertiary`, `neutral`, `error`, `warning`, `success` o `info`.

```json
{"schema": "simai.framework.theme-source", "schema_version": 1, "color": "#2e7d32", "selector": ":root"}
```

Lo strumento usa `src/core/js/theme-palette.js` della revisione fissata, con lo stesso calcolo del [campo del colore del marchio](/it/smart/forms/color/#tema-da-javascript). Esegue il calcolo due volte e confronta i risultati byte per byte. La directory `--out` contiene i seguenti file.

| File | Contenuto |
|:---|:---|
| `theme/theme.css` | Una regola che definisce le variabili del tema all’interno di `selector` |
| `theme/theme.json` | Il tema completo con tutte le palette e le relative tonalità |
| `theme-receipt.json` | Ricevuta `simai.framework.theme-receipt` che identifica gli input della build e gli hash dei file |

```bash
node <ui-builder>/bin/sf-build.js package --kind theme \
  --package-root brand-theme --package-revision <commit> \
  --ui-source <ui-source> --out build/brand-theme --json
```

Seleziona il tipo di pacchetto con `--kind theme` o con `package.kind: "theme"` in `sf-build.config.json`. Carica `theme/theme.css` dopo `core.css`.

#### Pacchetto `pro` precompilato

Ogni build di `pro` è disponibile come [release di simai/ui-pro](https://github.com/simai/ui-pro/releases). Il nome della release inizia con `pro-`, seguito dai primi 12 caratteri del commit del pacchetto. La release contiene l’archivio `package-pro.tar`, il suo checksum SHA-256 in `package-pro.tar.sha256` e il file `package-receipt.json`, che identifica la release compatibile del framework. Scegli il pacchetto la cui ricevuta indica in `framework.release` la release del progetto. Scaricalo come segue.

```bash
commit=cfaab360bb397013e3eadec139b60b9d9b9f14e4
tag="pro-${commit:0:12}"
gh release download "$tag" --repo simai/ui-pro \
  --pattern 'package-pro.tar*' --pattern package-receipt.json
shasum -a 256 -c package-pro.tar.sha256
mkdir -p "public/assets/pro/$commit"
tar -xf package-pro.tar -C "public/assets/pro/$commit"
```

Senza `gh`, scarica gli stessi file da `https://github.com/simai/ui-pro/releases/download/<release>/<file>`. Verifica il checksum prima di estrarre l’archivio. Al suo interno si trova una directory `smart/`. Dichiara il suo URL come `SF_BOOT_CONFIG.packages.pro = {base: '/assets/pro/<package-commit>/smart'}`. Se il checksum non coincide, interrompi l’operazione prima di estrarre l’archivio.

Puoi riprodurre la build con `sf-build package` nelle stesse condizioni. L’archivio deve coincidere byte per byte con quello pubblicato e avere lo stesso checksum SHA-256. Servono le revisioni fissate di tre repository pubblici: `simai/ui-builder` (per l’installazione e l’uso vedi il [README](https://github.com/simai/ui-builder#using-sf-build-in-a-product)), `simai/ui-source` alla revisione indicata in `components/framework.lock.json` del pacchetto (`4b03a636dfc51e23d0976e230eca0d18730b031c` per questa release) e `simai/ui-pro` per i sorgenti del pacchetto. L’esempio riproduce la release `ui-22467e65a6a9`. Sostituisci `<ui-builder>`, `<ui-source>` e `<ui>` con i percorsi delle rispettive copie di lavoro. Per `<ui>` usa il ramo `main` attuale.

1. **Compila il pacchetto.** Usa la directory `components` di `simai/ui-pro`. Nella ricevuta, `package_source.revision` identifica l’ultimo commit che ha modificato quella directory per questa build. Vedi [Release e relativo record](/it/guide/connection/delivery/#release-e-relativa-scheda).

   Seleziona il commit dello strumento di build indicato nella ricevuta del pacchetto. Può essere successivo a quello usato per la release del framework. Per questo pacchetto esegui `git -C <ui-builder> checkout 58fc73027f3b40a9f6fcc82f67e89542e4f1fb05`.

   ```bash
   git clone https://github.com/simai/ui-pro.git
   git -C ui-pro checkout cfaab360bb397013e3eadec139b60b9d9b9f14e4
   node <ui-builder>/bin/sf-build.js package --name pro \
     --package-root ui-pro/components \
     --package-revision cfaab360bb397013e3eadec139b60b9d9b9f14e4 \
     --package-repository simai/ui-pro \
     --ui-source <ui-source> --ui <ui> --out build/pro --json
   ```

2. **Verifica la ricevuta.** Il comando deve restituire il codice di uscita `0` e `status: "PASS"`. In `build/pro/package-receipt.json` verifica che `framework.release` sia `ui-22467e65a6a9`, che `package_source.revision` coincida con il commit del primo passaggio e che `package_reference.status` sia `agrees`.
3. **Carica il pacchetto.** Colloca `build/pro/smart` in un percorso pubblico che includa il commit del pacchetto, ad esempio `public/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart/`. Dichiara il percorso prima di caricare `core.js`.

   ```js
   window.SF_BOOT_CONFIG = {
     packages: {pro: {base: '/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart'}},
   };
   ```

   Copia `output.manifest_sha256` dalla ricevuta di questa build nel file di lock del progetto. Vedi [Versioni](/it/guide/connection/versions/).

## Loader

Il **Loader** è un modulo di Core incluso in `core.js`. Dopo l’inizializzazione è disponibile come `SF.Loader` e svolge queste funzioni.

- Individua le classi delle utilità e dei componenti e i tag dei componenti smart tramite le regole di caricamento della distribuzione.
- Carica i moduli necessari, minimizzati per impostazione predefinita. La classe `sf-button` carica il componente pulsante. Il tag `<sf-button>` carica il pulsante smart, le sue dipendenze e la base comune dei componenti smart.
- Osserva la pagina e carica i moduli degli elementi aggiunti in seguito, anche dopo una risposta del server.

Imposta `window.sfPath` sulla directory `distr/` della distribuzione prima di caricare `core.js`. Se ometti questa impostazione, il Loader ricava il percorso dall’URL dello script Core. I componenti smart vengono caricati da `<sfPath>/smart/`. Usa `window.SF_BOOT_CONFIG` per configurare il caricamento e dichiarare i [pacchetti di componenti dei prodotti](#pacchetti-di-componenti-dei-prodotti). Per le opzioni e i valori predefiniti vedi [Impostazioni globali](/it/guide/connection/project-setup/#impostazioni-globali), per l’individuazione e il caricamento dei moduli vedi [Come funziona il Loader](/it/guide/connection/loader/) e per la dichiarazione dei pacchetti vedi [Pacchetti di componenti](/it/guide/connection/loader/#pacchetti-di-componenti).

## Documentazione

Il **sito della documentazione** (`ui-doc`) comprende questa guida e tre sezioni di riferimento dedicate a utilità, componenti e componenti smart. La guida spiega come usare il framework. Le sezioni di riferimento elencano le classi, le impostazioni e gli eventi con i loro nomi esatti. La documentazione si riferisce a una release precisa della distribuzione e viene verificata rispetto al suo codice. Per gli strumenti di IA il sito mette a disposizione l’indice `ai.json`, leggibile automaticamente, e le pagine in formato Markdown.
