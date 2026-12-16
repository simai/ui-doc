---
title: "Configurazione del progetto"
description: "Come aggiungere la distribuzione del Framework al progetto, collegarla a una pagina e verificare il caricamento."
---

# Configurazione del progetto

Per collegare il Framework bastano alcuni tag nel template della pagina e le impostazioni globali definite prima del caricamento del Core. Qui trovi l’ordine di caricamento, le impostazioni e le responsabilità del progetto per i componenti personalizzati.

## Configurazione del progetto

### Contenuto della distribuzione

La cartella `distr/` contiene cinque cartelle principali:

```text
distr/
├── core/       Core: core.css, core.js e relativi moduli, base condivisa
│               dei componenti Smart smart-base.js, font, contratti
├── utility/    moduli delle utilità, organizzati per modulo e breakpoint
├── component/  componenti ordinari, una cartella per componente
├── rule/       registro delle regole di caricamento (rule.json)
└── smart/      componenti Smart, una cartella per componente con lo script js/<nome>.js
                e il manifest smart.manifest.json
```

Ogni stile e script ha una versione minimizzata accanto a quella leggibile: `core/css/core.min.css` accanto a `core/css/core.css`, `core/js/core.min.js` accanto a `core/js/core.js`; lo stesso vale per i moduli (vedi [File minimizzati](/it/guide/connection/loader/#file-minimizzati)). In questa pagina `core.css` e `core.js` indicano entrambe le forme.

Preleva la distribuzione dal repository `simai/ui` al commit completo della release e verifica la somma di controllo riportata nella scheda (vedi [Release e relativa scheda](/it/guide/connection/delivery/#release-e-relativa-scheda)). Per l’uso da CDN, la stessa release è disponibile come pacchetto npm `@simai-studio/ui`. Contiene il Core completo e i file minimizzati dei moduli per utilità, componenti e componenti Smart (vedi [Pacchetto npm](/it/guide/connection/delivery/#pacchetto-npm)).

Un pacchetto di prodotto compilato segue la stessa struttura di `distr/smart/`: una cartella per componente e un file `rule.js` con le regole di caricamento (vedi [Pacchetti di componenti](/it/guide/connection/loader/#pacchetti-di-componenti)).

Copia l’intera cartella. Il Loader ricava gli indirizzi dei file dalla struttura della distribuzione: una selezione manuale di singoli file non è sufficiente.

### Ordine di caricamento

Inserisci i tre elementi nella pagina in quest’ordine:

1. il foglio di stile del Core `core.min.css`;
2. le impostazioni globali, prima del Core;
3. lo script del Core `core.min.js`.

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Il Core legge le impostazioni all’avvio. Per questo devono precedere `core.js`: se assegni un valore a `sfPath` in seguito, il Core avrà già scelto un altro indirizzo.

Carica `core.css` separatamente: `core.js` non lo carica. Se manca, le utilità e i componenti vengono caricati, ma non dispongono dei token e degli stili di base.

`core.css` applica a `body` lo sfondo `--sf-surface-page`, il colore del testo `--sf-on-surface` e la tipografia predefinita (font, dimensione e altezza di riga), nel livello `sf.base` (vedi [Livelli della cascata](/it/guide/colour/cascade-layers/)). La pagina eredita questi valori. Per personalizzare sfondo o colore di `body`, usa il livello CSS del progetto.

Il Loader si occupa degli altri file CSS e JavaScript del Framework.

SIMAI Framework supporta solo pagine con codifica UTF-8
(`<meta charset="utf-8">`); altre codifiche, per esempio windows-1251, non
sono supportate.

### Impostazioni globali

| Impostazione | Significato | Valore predefinito |
| :--- | :--- | :--- |
| `window.sfPath` | Indirizzo della cartella `distr/` della distribuzione | La cartella `distr/` da cui è stato caricato lo script del Core (`core/js/core.js` o `core.min.js`). Se il Core non riesce a determinare l’indirizzo, usa il ramo non fissato `main` del repository `simai/ui` sul CDN e scrive un avviso nella console |
| `window.sfSmartPath` | Indirizzo della cartella che contiene `smart/`, se i componenti Smart provengono da una posizione diversa da `distr/smart/` | Lo stesso valore di `sfPath`: i componenti Smart vengono caricati da `<sfPath>/smart/` |
| `window.SF_BOOT_CONFIG` | Impostazioni di avvio: `preloader`, `theme` (accetta soltanto `false` per disattivare la scelta automatica del tema; vedi [Temi](/it/guide/colour/themes/#come-viene-scelto-il-tema-della-pagina)), `icons`, `smart`, `packages` (vedi [Pacchetti di componenti](/it/guide/connection/loader/#pacchetti-di-componenti)), `minified` (vedi [File minimizzati](/it/guide/connection/loader/#file-minimizzati)), `spinner` (vecchia impostazione dell’aspetto dell’indicatore di caricamento; ora esiste un solo aspetto, vedi [Indicatore di caricamento](/it/components/feedback/spinner/#markup)), `cacheVersion`, `pluginListVersion` | Oggetto vuoto |
| `window.SF_PRELOADED` | Piano dei moduli già caricati (vedi [Piano di caricamento per la produzione](/it/guide/connection/loader/#piano-di-caricamento-per-la-produzione)) | Nessuno |
| `window.SF_SMART_TEMPLATE_PATH` | Cartella dei template esterni del progetto per i componenti Smart (vedi [Componenti personalizzati del progetto](#componenti-personalizzati-del-progetto)) | `/local/smart/templates` |

Dettagli da considerare nella configurazione:

**Di solito puoi omettere `sfSmartPath`.** Il Loader cerca i componenti Smart in `<sfPath>/smart/`, la posizione usata nella distribuzione `ui`. Imposta la variabile soltanto se il progetto li serve da un’altra posizione. Un valore vuoto equivale a ometterla. Per i componenti dei pacchetti vale l’indirizzo indicato nella dichiarazione del pacchetto (vedi [Pacchetti di componenti](/it/guide/connection/loader/#pacchetti-di-componenti)).

**Le parti del Core provengono dalla stessa posizione di `core.js`.** Il file `core.js` è piccolo: carica regole, Loader e base condivisa dei componenti Smart dalla propria cartella, nella stessa forma in cui è stato caricato. Con `core.min.js` usa i file minimizzati, con `core.js` quelli leggibili. Per i moduli delle utilità e dei componenti il Loader usa `sfPath`. Se `core.js` e `sfPath` puntano a distribuzioni diverse, la pagina carica insieme due versioni del Framework. Fai puntare entrambi gli indirizzi alla stessa cartella `distr/`.

**Per una copia locale, usa l’identificatore della release come valore delle chiavi di cache.** `cacheVersion` e `pluginListVersion` possono essere stringhe non vuote: il Loader le confronta direttamente con quelle salvate in `localStorage` (vedi [Cache e versioni degli indirizzi](/it/guide/connection/loader/#cache-e-versioni-degli-indirizzi)). Assegna a entrambe l’identificatore della release, per esempio `ui-87018fb0417e`. Quando cambi release, aggiorna le chiavi: il Loader cancella gli elenchi dei moduli salvati e aggiunge ai loro indirizzi il nuovo parametro `sf_v`.

```html
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    cacheVersion: 'ui-87018fb0417e',
    pluginListVersion: 'ui-87018fb0417e',
  };
</script>
```

**`sfPath` è facoltativo.** Se lo ometti, il Core ricava la cartella `distr/` dall’indirizzo del proprio script: da `…/distr/core/js/core.js` ottiene `…/distr/`. Una pagina che carica `core.js` da npm riceve così i moduli dalla stessa versione del pacchetto; una pagina che usa una copia locale li riceve da quella copia. Negli esempi indichiamo esplicitamente `sfPath` per rendere visibile l’origine dei moduli e facilitare la verifica della release. Il valore è necessario se il Core si trova fuori da `distr/core/js/`, per esempio quando viene rinominato o incluso nel bundle del progetto.

Se ometti `sfPath` e il Core non riesce a ricavare l’indirizzo del proprio script, carica i file dal ramo `main` del repository `simai/ui` sul CDN. La console segnala che il ramo non è fissato. L’avviso inizia così:

```text
SIMAI Framework: window.sfPath is not set and Core could not tell where it was loaded from, …
```

Il ramo `main` cambia nel tempo e il repository `simai/ui` supera le dimensioni supportate da jsDelivr per i repository GitHub, quindi alcuni file possono mancare. Se compare l’avviso, fai puntare `sfPath` alla copia locale di `distr/` o all’indirizzo del pacchetto npm con una versione precisa (vedi [CDN o copia locale](#cdn-o-copia-locale)). La regola vale anche per gli esempi negli iframe: ogni documento ha il proprio `sfPath`.

Un valore relativo di `sfPath` viene risolto rispetto all’indirizzo di base del documento, tenendo conto del tag `<base>`.

### CDN o copia locale

| Modalità | Quando usarla |
| :--- | :--- |
| CDN: pacchetto npm `@simai-studio/ui` con la versione della release | Primi passi, prototipi e documentazione |
| Copia locale della distribuzione nel progetto | Progetto in produzione: controllo della cache e indipendenza da un CDN esterno |

Una copia locale comprende l’intera cartella `distr/` di una singola release, collocata in una cartella pubblica del progetto, per esempio `public/assets/simai-framework/ui/distr/`. Conservane i file senza modificarli e senza mescolarli con quelli di un’altra release.

Preleva la copia locale dal repository `simai/ui` al commit completo della release. Confronta la somma di controllo dell’archivio con il campo `runtime_sources.core.archive_sha256` della scheda (vedi [Release e relativa scheda](/it/guide/connection/delivery/#release-e-relativa-scheda)) e solo dopo estrailo nella cartella pubblica del progetto. La scheda si trova nel ramo `main`, in un commit successivo a quello della release. Puoi verificare la stessa somma nel campo `runtime.ui.sha256` del file [`/ai/framework-lock.json`](/ai/framework-lock.json) di questo sito:

```bash
git clone https://github.com/simai/ui.git simai-ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# uguale a runtime_sources.core.archive_sha256 nella scheda simai-ui/contracts/releases/ui-87018fb0417e.lock.json
# e al campo runtime.ui.sha256 nel file /ai/framework-lock.json di questo sito
mkdir -p public/assets/simai-framework/ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | tar -x -C public/assets/simai-framework/ui
```

La cartella si trova ora in `public/assets/simai-framework/ui/distr/`.

Se usi un CDN, la pagina carica i file dal pacchetto npm `@simai-studio/ui`. Inserisci la stessa versione in tutti e tre gli indirizzi:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
```

`5.20261213.2224` è la versione del pacchetto per la release `ui-87018fb0417e`. Per ricavare la versione npm dal commit di un’altra release, consulta [Pacchetto npm](/it/guide/connection/delivery/#pacchetto-npm). Puoi usare anche unpkg con indirizzi del tipo `https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/`. Per una pagina completa, vedi [Una pagina con il Core](/it/guide/introduction/quick-start/#creare-una-pagina-con-core).

Nel pacchetto npm i moduli delle utilità, dei componenti e dei componenti Smart sono disponibili soltanto in versione minimizzata e non ci sono copie `.gz`. Dal CDN puoi caricare il Core in entrambe le forme. La modalità di debug (`?sf-debug`, `data-sf-debug`, `minified: false`) funziona anche con il pacchetto npm: dove manca un modulo leggibile, il Loader usa quello minimizzato. Per i moduli leggibili usa una copia locale della distribuzione (vedi [File minimizzati](/it/guide/connection/loader/#file-minimizzati)). I pacchetti di prodotto vengono distribuiti con il prodotto e vanno dichiarati come pacchetti (vedi [Pacchetti di componenti](/it/guide/connection/loader/#pacchetti-di-componenti)).

In un sito statico inserisci i tag nell’HTML; in un’applicazione web inseriscili nel template comune delle pagine. Il Framework non richiede un wrapper lato server.

Il server che ospita una copia locale può conservare a lungo in cache i file della distribuzione: il Loader aggiunge agli indirizzi dei moduli un parametro di versione (vedi [Cache e versioni degli indirizzi](/it/guide/connection/loader/#cache-e-versioni-degli-indirizzi)). Per il documento HTML che sceglie la distribuzione, usa una cache di breve durata.

### Verificare il caricamento

1. Nel pannello Network verifica che non ci siano risposte `404` e che tutti i file del Framework provengano dall’indirizzo fissato.
2. Nella console verifica che non compaiano errori di caricamento o avvisi relativi al ramo non fissato `main`. Con un CDN, tutti gli indirizzi del Framework devono contenere la stessa versione del pacchetto `@simai-studio/ui`.
3. `window.SF?.Loader` restituisce il Loader.
4. Controlla le pagine principali alle larghezze di telefono e desktop, sia nel tema chiaro sia in quello scuro.
5. Registra l’identificatore della release e le ricevute dei pacchetti collegati insieme alle altre dipendenze del progetto.

## Componenti personalizzati del progetto

Il progetto può creare componenti personalizzati usando il Framework. **Il Framework fornisce la base; i file personalizzati sono gestiti dal progetto.**

Il Loader conosce solo le regole del Framework e quelle dei pacchetti dichiarati. Cerca i file nella distribuzione e nelle cartelle dei pacchetti (vedi [Pacchetti di componenti](/it/guide/connection/loader/#pacchetti-di-componenti)). Per caricare un componente personalizzato, usa gli strumenti del progetto: conserva i suoi file fuori da `distr/` (vedi [Sorgenti e file compilati](/it/guide/connection/delivery/#sorgenti-e-file-compilati)).

Il progetto può scegliere fra queste possibilità:

- **Un componente Smart personalizzato.** Lo script del progetto attende `await SF.ready`, chiama `SF.loadSmartBase()`, estende `SF.smart.SfBaseElement` e registra la classe con un tag personalizzato, per esempio `ProjectGreeting.define('project-greeting')`. Il progetto carica lo script. Usa un prefisso proprio: `sf-` è riservato ai componenti del Framework. Un tag con prefisso `sf-` potrebbe entrare in conflitto con un futuro componente. `SF.whenDefined()` e `SF.create()` aggiungono `sf-` ai nomi assenti dalle regole dei pacchetti (vedi [Pacchetti di componenti](/it/guide/connection/loader/#pacchetti-di-componenti)). Per attendere un tag personalizzato usa quindi `customElements.whenDefined('project-greeting')`. Se vuoi che il Loader lo carichi automaticamente quando trova il tag, crea un pacchetto di componenti (vedi [Pacchetti di componenti dei prodotti](/it/guide/introduction/structure/#pacchetti-di-componenti-dei-prodotti)).
- **Un template esterno per un componente Smart del Framework.** Per cambiare l’aspetto riutilizzando il comportamento esistente, salva il template nella cartella del progetto e indica il percorso in `window.SF_SMART_TEMPLATE_PATH`. A quel punto `<sf-button template="compact">` caricherà `<cartella>/button/compact/index.js`. Il template è codice attendibile del progetto.
- **Un componente ordinario basato sulle classi del Framework.** Componi il markup con utilità e classi dei componenti. Il Loader caricherà i moduli corrispondenti.

Per approfondire la creazione dei componenti Smart e dei template, consulta [Una cartella per componente](/it/guide/smart-components/folder/#directory-del-componente), [Dove creare i componenti](/it/guide/smart-components/folder/#dove-sviluppare-i-componenti) e [Markup e template](/it/guide/smart-components/markup/).
