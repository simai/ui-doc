---
title: "Distribuzione e release"
description: "Il Framework viene sviluppato in un unico repository dei sorgenti, `ui-source`."
---

# Distribuzione e release

Il progetto carica i file già compilati di una release. Qui trovi la differenza tra sorgenti e distribuzione, il contenuto della scheda di release, il pacchetto npm corrispondente e il motivo per cui il ramo `main` non identifica una release.

## Sorgenti e file compilati

Il Framework viene sviluppato nel repository `ui-source`. Lo strumento `ui-builder` produce la distribuzione a partire da una revisione precisa dei sorgenti. Lo stesso strumento compila un pacchetto di prodotto combinando la cartella dei componenti del prodotto con la revisione fissata dei sorgenti del Framework (vedi [Pacchetti di componenti dei prodotti](/it/guide/introduction/structure/#pacchetti-di-componenti-dei-prodotti)).

| Repository | Contenuto | Cartella principale dei file |
| :--- | :--- | :--- |
| `ui` (Framework) | Core, token, utilità, componenti, componenti Smart, Loader e regole di caricamento | `distr/` |

Il repository `ui` è **generato dalla compilazione**. Correggi i sorgenti e ricompila la distribuzione. Se modifichi direttamente i file in `distr/` nella copia del progetto, il prossimo aggiornamento sovrascriverà le modifiche senza avviso.

Il progetto può usare la distribuzione senza installare lo strumento di compilazione. Qualunque server statico o CDN può servire i file CSS e JavaScript, i font e i dati JSON già pronti. Gli stili e gli script dei moduli hanno una versione minimizzata (`<nome>.min.css`, `<nome>.min.js`), caricata dal Loader per impostazione predefinita, e una versione leggibile per il debug (vedi [File minimizzati](/it/guide/connection/loader/#file-minimizzati)). Nel repository `ui`, accanto a ogni file si trova una copia gzip `.gz` per i server che supportano i file precompressi. Il pacchetto npm omette le copie `.gz` e le versioni leggibili dei moduli (vedi [Pacchetto npm](#pacchetto-npm)).

## Release e relativa scheda

I componenti Smart utilizzano le classi CSS dei componenti ordinari e una classe base del Core (vedi [Cartella e manifest del componente](/it/guide/smart-components/folder/)). L’intera distribuzione viene quindi verificata e pubblicata come un’unica **release**. Nel progetto fissa la release completa, senza scegliere separatamente le versioni del Core e dei componenti Smart.

Una release corrisponde a un commit di compilazione in `ui`. Il suo identificatore deriva dai primi 12 caratteri del commit:

| Dato | Valore per la release `ui-87018fb0417e` |
| :--- | :--- |
| Identificatore della release | `ui-87018fb0417e` |
| Commit completo di `ui` (per fissare la release e ottenere una copia locale) | `87018fb0417e44798c45131c1a679827e6b441eb` |
| Versione del pacchetto npm `@simai-studio/ui` (per l’indirizzo CDN) | `5.20261213.2224` |
| Commit dei sorgenti di `ui-source` (`framework.lock.json` del pacchetto) | `39688984276b8cce34ef32fbf382f658c6909503` |
| Commit dello strumento di compilazione `ui-builder` | `3a4debeb5d0aed2d64b2f7821e8b8f5c522e76bc` |
| Scheda di release | `contracts/releases/ui-87018fb0417e.lock.json` nel repository `ui`, aggiunta dal commit `27bb15097d45e54650b6782e134a3e1c380eafb2` |
| Pacchetto di prodotto `pro` compilato per questa release | Sorgenti: `simai/ui-pro`, commit `cfaab360bb397013e3eadec139b60b9d9b9f14e4` (vedi [Pacchetti di componenti dei prodotti](/it/guide/introduction/structure/#pacchetti-di-componenti-dei-prodotti)) |

**L’identificatore della release non è un tag Git.** Le release non hanno tag: nella scheda il valore del campo `tag` è `null`. Un indirizzo del tipo `simai/ui@ui-87018fb0417e` quindi non esiste. Per la copia locale usa il commit completo. Per il CDN usa la versione del pacchetto npm della release (vedi [Pacchetto npm](#pacchetto-npm)).

Per ogni release, `ui/contracts/releases/` contiene una **scheda di release** in `ui-<revisione>.lock.json` (schema `contracts/schema/framework-release-lock.v2.schema.json`). La scheda riporta la revisione della release, l’ultimo commit che ha scritto ogni parte della distribuzione (`distr` e `distr/smart`), le revisioni dei sorgenti e dello strumento di compilazione e le somme di controllo degli archivi. Puoi usarla per verificare che i file sul server corrispondano alla release che ha superato i controlli.

**La scheda viene aggiunta dopo il commit di release.** A scriverla è il commit successivo in `ui`. Il commit di release non contiene ancora `contracts/releases/ui-<revisione>.lock.json`. Cerca quindi la scheda nel ramo corrente `main` del repository `ui`, dove trovi anche le schede delle release precedenti.

**Ordine delle release.** La scheda non contiene una data e gli identificatori sono hash. Per ricostruire la cronologia, elenca i commit che hanno aggiunto le schede, dal più recente:

```bash
git log --diff-filter=A --format='%cs %s' -- 'contracts/releases/ui-*.lock.json'
```

Campi della scheda:

| Campo della scheda | Contenuto |
| :--- | :--- |
| `compatibility_id` | Identificatore della release `ui-<revisione>` |
| `runtime_sources.core.commit` | Commit completo di `ui`. Serve per ottenere una copia locale. Dalla data e dall’ora del commit si ricava la versione del pacchetto npm |
| `runtime_sources.core.tag` | `null`: la release non ha un tag Git |
| `runtime_sources.core.runtime_tree` | Identificatore dell’albero Git della cartella `distr/` in questo commit |
| `runtime_sources.core.archive_sha256` | SHA-256 dell’archivio `git archive --format=tar <commit> distr` |
| `runtime_sources.smart` | Dati equivalenti per `distr/smart/` |
| `build_inputs.source.commit` | Commit completo di `ui-source` da cui è stata compilata la release. Il pacchetto lo fissa in `framework.lock.json` (vedi [Pacchetti di componenti dei prodotti](/it/guide/introduction/structure/#pacchetti-di-componenti-dei-prodotti)) |
| `build_inputs.builder.commit` | Commit di `ui-builder` usato per compilare la release |

**Ottenere i file della release.** Preleva la cartella `distr/` dal repository `simai/ui` al commit completo della release e confrontala con la scheda:

```bash
git archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# uguale a runtime_sources.core.archive_sha256
git rev-parse 87018fb0417e44798c45131c1a679827e6b441eb:distr
# uguale a runtime_sources.core.runtime_tree
```

Il numero nel file `VERSION` aiuta a orientarsi nel registro delle modifiche. Per verificare la compatibilità usa l’identificatore della release.

Ogni **compilazione di un pacchetto di prodotto** ha una ricevuta con le somme di controllo dei file e la release del Framework usata per la compilazione e le verifiche. Per compilare il pacchetto usa la stessa revisione dei sorgenti del Framework da cui proviene quella release (vedi [Pacchetti di componenti dei prodotti](/it/guide/introduction/structure/#pacchetti-di-componenti-dei-prodotti)).

## Pacchetto npm

Ogni release viene pubblicata come pacchetto npm [`@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui). Per caricare il Framework da un CDN, usa questo pacchetto: jsDelivr e unpkg servono ogni file a un indirizzo che include la versione.

| CDN | Indirizzo della cartella `distr/` della release `ui-87018fb0417e` |
| :--- | :--- |
| jsDelivr | `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/` |
| unpkg | `https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/` |

Usa l’indirizzo della cartella come valore di `window.sfPath`. Al suo interno trovi lo stile e lo script del Core: `core/css/core.css` e `core/js/core.js` (vedi [Ordine di caricamento](/it/guide/connection/project-setup/#ordine-di-caricamento)).

**Versione del pacchetto.** Si ricava dalla data e dall’ora UTC del commit di release secondo la regola `5.<anno><mese><giorno>.<ore><minuti>`. Nell’ultima parte si omettono gli zeri iniziali: un commit delle 09:05 UTC dà `905`; uno delle 15:59 dà `1559`. Il commit identifica la release, mentre la versione ne individua il pacchetto npm. Il campo `simai` nel file `package.json` del pacchetto indica la release corrispondente:

```bash
npm view @simai-studio/ui@5.20261213.2224 simai
# { release: 'ui-87018fb0417e', commit: '87018fb0417e44798c45131c1a679827e6b441eb' }
```

**Contenuto del pacchetto.** La cartella `distr/` della release differisce da quella del repository `ui` per due aspetti. Il Core (`distr/core/`) è completo, in versione leggibile e minimizzata, mentre i moduli di utilità, componenti e componenti Smart hanno solo i file minimizzati (`<nome>.min.css`, `<nome>.min.js`). Inoltre il pacchetto non contiene le copie `.gz`. Il Loader carica normalmente i moduli minimizzati e li usa anche in debug se manca la versione leggibile. Per i moduli leggibili usa la distribuzione completa dal repository `ui` (vedi [File minimizzati](/it/guide/connection/loader/#file-minimizzati)). Accanto a `distr/` trovi `package-manifest.json`, con release, commit, versione e SHA-256 di ogni file del pacchetto nel formato `sha256-…` accettato dall’attributo `integrity`.

**Prima di richiedere un file al CDN, verifica che npm elenchi già la versione.** jsDelivr memorizza la risposta `404` e può continuare a servirla anche dopo la pubblicazione del pacchetto. Verifica la versione con `npm view @simai-studio/ui versions`.

Per ospitare una copia locale, usa il repository `simai/ui` al commit completo della release. Contiene l’intera cartella `distr/`, comprese le versioni leggibili e le copie `.gz` (vedi [CDN o copia locale](/it/guide/connection/project-setup/#cdn-o-copia-locale)).

## Compatibilità tra pacchetti e release

Ogni pacchetto SIMAI Pro viene compilato per una release precisa del Framework. La tabella [releases.json](https://github.com/simai/ui-pro/releases/download/package-index/releases.json) elenca le corrispondenze. In `by_framework` trovi i pacchetti di ogni release, dal più recente. In `packages` ogni pacchetto ha una versione leggibile nel formato `1.20261030.1242`, utile per confrontarne l’ordine. Per fissare il pacchetto nel progetto usa il codice `pro-<12>`.

## Perché `main` e `latest` non identificano una release

Il ramo `main` e l’indirizzo `latest` riflettono il contenuto attuale del repository e possono cambiare. Un progetto collegato a `main` potrebbe iniziare a usare una compilazione che non è stata pubblicata per quel progetto né verificata con le sue pagine, senza che il cambiamento sia evidente.

In un progetto operativo fissa sempre l’indirizzo del Framework a una release: il commit completo per una copia locale, la versione esatta del pacchetto npm per il CDN. Anche il tag npm `latest` può cambiare. Se colleghi un pacchetto di prodotto, la sua ricevuta deve indicare la stessa release del Framework.
