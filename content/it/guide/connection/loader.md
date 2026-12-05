---
title: "Come funziona il Loader"
description: "Ogni pagina utilizza solo una parte del Framework. Il Loader individua e carica i moduli necessari."
---

# Come funziona il Loader

Il Loader individua nel markup le classi e i tag del Framework e carica i moduli necessari. Qui trovi le regole di caricamento, le dipendenze, la cache, gli eventi e i pacchetti di componenti.

## Come funziona

Ogni pagina usa solo una parte del Framework. Il Loader esamina il markup finale, riconosce classi e tag del Framework e carica i moduli corrispondenti: il CSS e, se previsto, il JavaScript.

**Usa le classi e i tag del Framework nel markup della pagina.** Il Loader si occupa dei file corrispondenti, anche per il markup aggiunto in seguito (vedi [Rilevare le modifiche alla pagina](#rilevare-le-modifiche-alla-pagina)).

## Regole di caricamento

Nei sorgenti, ogni modulo ha un file `rule.js` che descrive gli elementi del markup che ne richiedono il caricamento. Durante la compilazione le regole confluiscono nel registro `SF.RuleLoader`, disponibile nella distribuzione come `distr/rule/`. Ogni pacchetto di componenti fornisce le proprie regole in un file separato (vedi [Pacchetti di componenti](#pacchetti-di-componenti)).

Le regole sono di tre tipi.

**Utilità.** Un’espressione regolare verifica il nome della classe. La chiave della regola indica modulo e breakpoint:

```js
SF.RuleLoader["gap/default"] = new RegExp("^(?:gap-(?:0|1(?:\\/(?:2|3|4))?|2|…))(?![\\s\\S])");
```

L’espressione è abbreviata. La classe `gap-2` corrisponde alla regola, quindi il Loader carica il modulo `gap/default`.

**Componente ordinario.** Un oggetto contiene l’espressione e indica quali file caricare:

```js
SF.RuleLoader['buttons'] = {
  regex: /class\s*=\s*["'][^"']*\bsf-button\b/i,
  type: 'component',
  css: true,
  js: true,
};
```

**Componente Smart.** Un oggetto elenca i tag e le dipendenze:

```js
SF.RuleLoader['cl-input-date'] = {
  tags: ['sf-input-date'],
  type: 'smart',
  mode: 'smart',
  js: true,
  relation: [
    { name: 'datepicker' },
    { name: 'cl-input' },
    { name: 'cl-button' },
    { name: 'cl-button-icon' },
    { name: 'cl-icon' },
    { name: 'cl-drawer', lazy: true },
  ],
};
```

Il nome della regola di un componente Smart inizia con `cl-`; il nome della cartella nella distribuzione non ha il prefisso: `cl-input-date` → `smart/input-date/`. Si tratta di un nome interno. Nel markup e nel codice del progetto usa solo il tag `<sf-input-date>`.

Il registro `distr/rule/rule.json` elenca tutte le regole della release, con nome, tag, tipo e dipendenze. Il Core contiene le stesse regole in `distr/core/js/core-rules.js`.

## Moduli delle utilità e breakpoint

Le utilità sono organizzate per funzione (`gap`, `display`, `font-size`…). Ogni modulo ha file distinti per breakpoint (`default`, `sm`, `md`, `lg`, `xl`, `xxl`) e in alcuni casi anche per stato (`hover`, `focus`, `focus-visible`, `active`). La classe `gap-2` carica soltanto `utility/gap/default/`; una classe con la condizione `md:` carica anche `utility/gap/md/`. Per la sintassi, consulta [Condizioni di applicazione](/it/guide/utilities/conditions/).

Alcuni moduli dispongono di una coppia di file aggiuntivi (`width-ext`, `background-size-ext`) per i valori meno comuni. Il Loader li carica solo se incontra uno di quei valori nella pagina.

Il Loader ricava l’indirizzo del file dal nome e dal tipo di modulo:

| Dato | Indirizzo |
| :--- | :--- |
| Utilità `gap/md` | `<sfPath>/utility/gap/md/css/md.min.css` |
| Componente `buttons` | `<sfPath>/component/buttons/css/buttons.min.css` e `…/js/buttons.min.js` |
| Smart `cl-input-date` | `<sfPath>/smart/input-date/js/input-date.min.js` |
| Componente Smart `cl-catalog` del pacchetto `shop` | `<base>/catalog/js/catalog.min.js`, dove `<base>` è la cartella del pacchetto (vedi [Pacchetti di componenti](#pacchetti-di-componenti)) |

La tabella riporta gli indirizzi dei file minimizzati, usati normalmente dal Loader. In debug gli indirizzi sono gli stessi senza `.min` (vedi [File minimizzati](#file-minimizzati)).

Per impostazione predefinita un componente Smart non carica un proprio foglio di stile. L’aspetto è definito dalle classi CSS del componente ordinario, caricato come dipendenza.

## Dipendenze

Il campo `relation` elenca i moduli necessari al componente. Per `<sf-input-date>` servono il componente calendario, il campo di input Smart, i pulsanti, i pulsanti con icona e le icone. Il Loader carica prima le dipendenze e attende che siano pronte. Per questo nella pagina basta inserire un solo tag.

Una dipendenza viene caricata una sola volta per pagina, anche se più componenti la richiedono.

**Dipendenza differita.** Alcune funzionalità servono solo in un secondo momento: per esempio l’editor dei filtri, il selettore di data o l’editor di celle di un tipo che potrebbe non comparire nella pagina. Una regola indica questa dipendenza con `lazy: true`. Ecco un estratto della regola `sf-table` del pacchetto `pro`:

```js
relation: [
  { name: "cl-checkbox" },
  { name: "cl-input-date", lazy: true },
  { name: "cl-modal", lazy: true },
],
```

La dipendenza differita non blocca il componente né la prima visualizzazione della pagina. Il Loader carica poche dipendenze per volta, dopo `sf-loader-ready` e quando il browser è libero. Se una dipendenza viene richiesta tramite `SF.Loader.ensurePlugin('cl-input-date')` o il suo elemento compare nel markup, il caricamento parte subito. Se crei un elemento e vuoi usarne immediatamente l’API, attendi prima `customElements.whenDefined('sf-input-date')`.

## Cosa succede all’apertura della pagina

1. **Core.** `core.js` applica a `<html>` la classe del tema in base al cookie `sf-theme` o alla preferenza di sistema, imposta `dir` se manca e nasconde `body` fino a quando la pagina è pronta, evitando di mostrare il markup privo di stili.
2. **Regole e Loader.** Il Core carica il registro delle regole e il Loader.
3. **Cache.** Se la pagina è già stata visitata e sono impostate entrambe le chiavi `cacheVersion` e `pluginListVersion`, il Loader avvia subito il caricamento dei moduli dall’elenco salvato senza attendere l’analisi del markup (vedi [Cache e versioni degli indirizzi](#cache-e-versioni-degli-indirizzi)).
4. **Analisi del markup.** Al caricamento del documento, il Loader percorre il DOM e confronta tag Smart, icone, attributi e classi con le regole. Salta `script`, `style`, `head`, `meta`, `link` e gli elementi con `data-sf-observer="ignore"`, compresi i loro discendenti. Esamina invece gli SVG in linea: le classi su `<svg>`, `<g>` e sulle forme (`svg-*`, `fill-*`, `stroke-*`) attivano i moduli corrispondenti.
5. **Caricamento.** I moduli individuati e le loro dipendenze vengono caricati in parallelo, dando priorità al layout: contenitori, flex, grid, spaziature e dimensioni. Quando il primo elemento Smart entra in coda, il Core richiede la base condivisa (vedi [Base condivisa dei componenti Smart](#base-condivisa-dei-componenti-smart)).
6. **Pronto.** Quando i primi moduli e l’eventuale base condivisa sono pronti, il Loader emette `sf-loader-ready` e `body` diventa visibile.
7. **Dipendenze differite.** Dopo `sf-loader-ready`, il Loader carica le dipendenze differite (vedi [Dipendenze](#dipendenze)).

Se il caricamento dura più di 300 ms, appare l'indicatore di caricamento. È possibile disattivarlo: `SF_BOOT_CONFIG = {preloader: {enabled: false}}`.

## Rilevare le modifiche alla pagina

Dopo la prima analisi il Loader continua a osservare il documento tramite `MutationObserver`. Rileva i nuovi nodi e le modifiche a classi e attributi. Raggruppa i cambiamenti in finestre di circa 100 ms e li esamina insieme, evitando un controllo separato per ogni nodo di un frammento appena inserito.

Il markup ricevuto tramite AJAX, generato nel browser da un template o inserito da uno script carica quindi i propri moduli allo stesso modo del markup iniziale.

Usa `data-sf-observer="ignore"` per escludere dall’analisi del Loader un’area come un widget esterno o un editor di codice.

Quando la pagina usa Hotwire Turbo, il Loader reimposta lo stato e analizza di nuovo il documento a ogni navigazione.

## Cache e versioni degli indirizzi

Il Loader utilizza tre meccanismi distinti di memorizzazione:

**Elenco dei moduli della pagina.** Al termine del caricamento, il Loader salva in `localStorage` i moduli richiesti dalla pagina. L’elenco e le segnalazioni dei file mancanti vengono conservati tra un caricamento e l’altro solo se sono impostate entrambe le chiavi `cacheVersion` e `pluginListVersion`. Altrimenti il Loader cancella i dati salvati all’avvio. La chiave dell’elenco deriva dall’indirizzo della pagina. Quando termina con un identificatore, l’ultimo segmento viene ignorato: le schede dello stesso tipo condividono l’elenco. Alla visita successiva i moduli iniziano a caricarsi subito. Il Loader esamina comunque il markup e carica eventuali moduli mancanti.

**Versione negli indirizzi.** Se è impostato `cacheVersion` (o `pluginListVersion`), il Loader aggiunge il parametro `sf_v=<versione>` all’indirizzo di ogni file. Al cambio della chiave, browser e CDN richiedono il nuovo indirizzo e il Loader cancella anche l’elenco salvato.

**Scelta del valore.** La chiave può essere qualsiasi stringa non vuota e viene confrontata senza trasformazioni con il valore salvato. Per una copia locale usa l’identificatore della release per entrambe le chiavi, per esempio `ui-22467e65a6a9`. In questo modo la chiave cambia insieme alla release (vedi [Impostazioni globali](/it/guide/connection/project-setup/#impostazioni-globali)).

**Elenco dei file mancanti.** Se il JavaScript di un modulo manca, il Loader lo memorizza e non ripete la richiesta. Per i CSS elimina il collegamento non riuscito senza memorizzare l’errore; al successivo caricamento della pagina riproverà.

Per cancellare l’elenco salvato, apri la pagina con il parametro `?loader_clear=Y`. Le voci della cache usano un formato con prefisso. Il Loader ignora le voci in altri formati e ricostruisce la cache.

## Piano di caricamento per la produzione

Normalmente il primo rendering attende l’analisi del markup. Se il progetto ha una fase di compilazione, può calcolare in anticipo i moduli necessari e caricarli direttamente. La distribuzione `ui` include lo strumento `scripts/plan-framework-assets.py`: legge l’HTML finale, applica lo stesso registro di regole del Loader e produce l’elenco dei file per la prima visualizzazione.

Per segnalare al Loader i file già inclusi nella compilazione, il progetto imposta `window.SF_PRELOADED` prima di avviare il Core. In questo caso il Loader:

- riconosce i moduli elencati come già caricati;
- non nasconde `body` e si dichiara immediatamente pronto;
- non legge l’elenco dei moduli da `localStorage`;
- continua a rilevare e caricare ciò che viene aggiunto in seguito.

Se il progetto non ha una fase di compilazione, non occorrono modifiche: senza `SF_PRELOADED` resta attivo il normale rilevamento dinamico.

## File minimizzati

Il Loader carica i moduli minimizzati `<nome>.min.js` e `<nome>.min.css`. Per il Core puoi scegliere i file minimizzati `core/css/core.min.css` e `core/js/core.min.js` oppure quelli leggibili `core/css/core.css` e `core/js/core.js`. Il Core minimizzato carica le proprie parti minimizzate. Se per un modulo manca la versione minimizzata, viene caricata una sola volta la versione normale.

Per usare i file leggibili durante il debug, scegli uno dei tre metodi:

- imposta `window.SF_BOOT_CONFIG = {minified: false}` prima di `core.js`;
- parametro `?sf-debug` nell'indirizzo della pagina;
- attributo `data-sf-debug` su `<html>`.

Queste impostazioni riguardano i moduli caricati dal Loader. È il file del Core incluso nella pagina a scegliere la forma delle sue parti: `core.js` carica quelle leggibili, `core.min.js` quelle minimizzate. Se la pagina ha già caricato un file in una delle due forme, il Loader evita di caricarlo di nuovo.

I moduli leggibili sono disponibili nella distribuzione completa del repository `ui`. Il pacchetto npm `@simai-studio/ui`, usato per il CDN, include entrambe le forme del Core, ma soltanto i moduli minimizzati per utilità, componenti e componenti Smart (vedi [Pacchetto npm](/it/guide/connection/delivery/#pacchetto-npm)). In assenza di un file leggibile, il Loader prova una volta la forma minimizzata, sia per gli stili sia per gli script. Perciò il debug funziona anche dal CDN: i componenti Smart vengono definiti, ma i moduli restano minimizzati. Per leggere il codice dei moduli, usa una copia locale della distribuzione completa.

## Base condivisa dei componenti Smart

I componenti Smart della pagina condividono una base: `core/js/smart-base.js`, oppure `smart-base.min.js` in forma minimizzata. Comprende Lit, la classe base dei componenti Smart, la lingua della pagina, il posizionamento e le spaziature dei controlli. Quando il primo elemento Smart entra in coda, il Core carica la base nella stessa forma del proprio file: `smart-base.min.js` accanto a `core.min.js` e `smart-base.js` accanto a `core.js`. In una pagina priva di elementi Smart la base non viene caricata.

I moduli dei componenti Smart non includono la base. Ogni modulo la attende tramite `SF.runtimeModule(id)` e registra il proprio elemento quando è pronta. Il tag potrebbe quindi non essere ancora definito subito dopo il caricamento dello script. Attendi `SF.whenDefined(nome)` o `customElements.whenDefined(nome)`. Quando arriva la base, `window` riceve l’evento `sf-runtime-ready`.

Se carichi gli script direttamente, inserisci `smart-base.js` dopo `core.js`. Se non usi il Core, inseriscilo prima dei moduli dei componenti Smart.

## Icone

Il font Material Symbols contiene molte più icone di quante ne servano in una pagina. Il Loader individua quelle usate (`.sf-icon` e `<sf-icon>`) e richiede al servizio un font che contenga solo quei glifi. Sostituisce il font quando il nuovo sottoinsieme è pronto. Se compaiono altre icone, richiede un sottoinsieme più ampio. Le tre varianti (`outlined`, `rounded`, `sharp`) sono gestite separatamente.

Le icone già visibili restano sullo schermo mentre il nuovo font viene scaricato per intero. Solo un’icona appena introdotta rimane nascosta fino al termine del caricamento, per esempio quando il pulsante del tema passa da `light_mode` a `dark_mode`. Così il browser non ne mostra il nome come testo.

Se il servizio non è disponibile, il Loader usa i font completi inclusi nella distribuzione (`<sfPath>/component/icons/fonts/`) e scrive un messaggio diagnostico per variante. Non usa l’indirizzo `@latest`. Puoi mantenere il markup delle icone e le impostazioni predefinite. Per abilitare il servizio, scegliere la variante predefinita o indicare un indirizzo diverso, usa `icons` in `SF_BOOT_CONFIG`.

Ogni richiesta restituisce un font con tutte le icone rilevate fino a quel momento. Un’icona che compare solo dopo il caricamento dei dati può quindi richiedere una seconda chiamata. Dichiarala in anticipo in `SF_BOOT_CONFIG.icons.preload` con il suo nome o con una voce `{icon, weight, filled, grade, opticalSize, type}`. Se è il componente a conoscere le icone a runtime, può passare le stesse voci a `SF.Loader.preloadIcons([...])` per includerle nella prima richiesta. Durante il caricamento del font, la radice ha `data-sf-icons="subset-pending"` e le icone rimangono nascoste. Vedi [Icone](/it/components/content/icons/#javascript).

## Eventi del Loader

| Evento | Dove | Quando |
| :--- | :--- | :--- |
| `sf-loader-init` | `window` | Il Loader è stato creato: sono disponibili `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers` e `SF.RuleLoader.registerPackage`; nello stesso momento si risolve `SF.ready`. Un gestore aggiunto dopo l’evento non viene chiamato. Per coprire anche questo caso attendi `SF.ready` |
| `sf-loader-ready` | `window` | È terminato il caricamento del primo gruppo di moduli. L’evento viene emesso una sola volta; un gestore aggiunto in seguito non lo riceve |
| `sf-runtime-ready` | `window` | La base condivisa dei componenti Smart è disponibile. Contiene i moduli con cui sono stati compilati gli script dei componenti (vedi [Base condivisa dei componenti Smart](#base-condivisa-dei-componenti-smart)) |
| `sf-smart-base-ready` | `window` | È disponibile la classe base dei componenti Smart, incluso `SF.smart`. L’evento viene emesso una volta per pagina. Puoi attendere `await SF.loadSmartBase()` anche se la base è già pronta |
| `sf-theme-change` | `window` | È cambiato il tema o la preferenza per il tema; `detail: {theme, preference}`. L’evento viene emesso anche all’avvio, quando il Loader seleziona per la prima volta il tema (vedi [Scelta del tema della pagina](/it/guide/colour/themes/#come-viene-scelto-il-tema-della-pagina)) |
| `component:ready` | `document` | È stato registrato un componente ordinario (`detail.name` è il nome nel registro, per esempio `Inputs`). L’oggetto `SF.<Nome>` è già disponibile |

**Quando è disponibile ciascun `SF.*`.** Il Core si carica in più fasi. Subito dopo l’esecuzione di `core.js` è disponibile solo una parte dell’API. Se accedi troppo presto alle altre funzioni, otterrai `undefined` o `TypeError`.

| API | Quando è disponibile | Come attenderlo |
| :--- | :--- | :--- |
| `SF.Composition`, `SF.Position`, `SF.Mask`, `SF.RegionNavigation` ([Navigazione per aree della pagina](/it/guide/layouts/building/region-navigation/)), `SF.Effects` ([Effetti di sfondo](/it/guide/layouts/building/background-effects/)), `SF.Preferences` ([Vista personale](/it/guide/smart-components/view-preferences/)), `SF.notify` e `SF.notifications` ([Notifiche](/it/guide/functions/actions/notify/)), `SF.language`, `SF.pageLanguage`, `SF.pageText`, `SF.deprecations`, `SF.loadRuntime`, `SF.runtimeModule`, `SF.ready` e l’oggetto delle regole `SF.RuleLoader`, inizialmente vuoto | Non appena eseguito `core.js` | Non è necessario aspettare |
| `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers`, `SF.RuleLoader.registerPackage` | Dopo il caricamento asincrono del Loader; questi nomi diventano disponibili insieme | `await SF.ready` (esempio qui di seguito) |
| `SF.Loader.theme` (`light` o `dark`, il tema applicato alla pagina) e `SF.Loader.themePreference` (`system`, `light` o `dark`, la preferenza dell’utente) | Insieme a `SF.Loader`, quando il Loader ha scelto il tema all’avvio | Evento `sf-theme-change`, emesso per la prima volta all’avvio |
| `SF.smart` (`SfBaseElement`, `html`, `nothing` e funzioni di supporto) | Insieme alla base dei componenti Smart, con il primo elemento Smart nella pagina o dopo `await SF.loadSmartBase()`. Nelle pagine senza elementi Smart non è presente | `await SF.loadSmartBase()` dopo `sf-loader-init` |
| Oggetti dei componenti basati su classi: `SF.Input`, `SF.Toast`, `SF.Tabs` e altri | Solo dopo che il Loader ha caricato il componente rilevandolo nel markup. In assenza del markup del componente l’oggetto non è disponibile | Dopo `sf-loader-init`, usa `SF.Loader.ready('Inputs', () => SF.Input.setState(…))`. Se il componente è già caricato, la funzione viene chiamata subito. Altrimenti viene chiamata dopo la registrazione, quando l’oggetto `SF.<Nome>` è già stato assegnato. Il primo argomento è il nome del componente nel registro (`Inputs`, `Modal`), che può differire dal nome dell’oggetto (`SF.Input`). |
| Elemento Smart sulla pagina | Dopo il caricamento e la registrazione del tag | Per un nuovo elemento usa `await SF.createAsync('input-date')`. Per un elemento già nel markup, attendi `await SF.whenDefined('sf-input-date')` e poi `await element.whenRendered()` (vedi [Attesa di un elemento](/it/guide/smart-components/page/#attendere-la-definizione-dell-elemento)) |

Questo esempio attende il Loader e la base dei componenti Smart. Funziona sia prima sia dopo `sf-loader-init`.

```js
const SF = await window.SF.ready;   // window.SF, Loader già disponibile
await SF.loadSmartBase();           // diventa disponibile dopo questo passaggio SF.smart
```

**`SF.ready` segnala che il Loader è pronto.** È disponibile in `window.SF` subito dopo l’esecuzione di `core.js`, prima dello script successivo:

- `await SF.ready`, `SF.ready.then(fn)` e `Promise.resolve(SF.ready)` si risolvono con il valore `window.SF` quando il Loader emette `sf-loader-init`. Se lo script le consulta in seguito, riceve una Promise già risolta. Queste Promise non vengono rifiutate.
- La forma con callback `SF.ready(fn)` esegue `fn` quando il Loader è pronto e il documento è stato analizzato. Se le due condizioni sono già soddisfatte, la chiamata è sincrona.
- C’è un solo `SF.ready` per pagina. Un secondo `core.js` o il bundle di un componente non lo sostituiscono.
- Uno script eseguito prima di `core.js` può mettere una funzione nella coda `SF_ON_READY`. La funzione riceverà `window.SF` quando si risolverà `SF.ready`:

  ```html
  <script>
    (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
  </script>
  <script src=".../distr/core/js/core.js"></script>
  ```

Dettagli da tenere presenti:

- `SF.whenDefined()` attende la definizione del tag senza caricare il modulo. La Promise si risolve quando il tag viene definito, per esempio perché l’elemento compare nel markup o è stato caricato diversamente. Per un elemento ancora assente dalla pagina usa `SF.createAsync()`: crea l’elemento, carica il modulo e attende la registrazione del tag.
- In `SF.create()`, `SF.createAsync()` e `SF.whenDefined()`, un nome breve indica un componente del Framework: `'button'` corrisponde a `sf-button`. Il nome completo di un elemento di un pacchetto (`shop-catalog`) viene conservato se compare in una regola del pacchetto (vedi [Pacchetti di componenti](#pacchetti-di-componenti)).
- **Puoi attendere il tag di un pacchetto anche prima della registrazione delle sue regole.** In questo caso `SF.whenDefined('shop-catalog')` attende sia `shop-catalog` sia `sf-shop-catalog` e si risolve appena uno dei due viene definito. Un nome senza trattino indica sempre un componente del Framework.
- Lo script che avvia `SF.RuleLoader.registerPackage()` immediatamente dopo `core.js`, attende prima `await SF.ready`.

## Pacchetti di componenti

Un **pacchetto di componenti** raccoglie componenti Smart in una cartella propria. Fornisce le sue regole di caricamento e usa lo stesso Loader del Framework. I componenti del pacchetto non sono inclusi nella distribuzione `ui` né nel suo registro delle regole. Per caricare un pacchetto, il prodotto lo dichiara con il suo nome (vedi [Pacchetti di componenti dei prodotti](/it/guide/introduction/structure/#pacchetti-di-componenti-dei-prodotti)).

Il pacchetto di prodotto `pro` comprende diciassette elementi, tra cui `sf-table`, `sf-data-view`, `sf-property-view`, `sf-admin-menu`, gli elementi della conversazione `sf-chat-*` e le parti dell’editor di posta `sf-mail-*` e `sf-content-editor`. Per usarli, la pagina deve dichiarare il pacchetto `pro`: la distribuzione `ui` e le regole del Core non li includono (vedi [Pacchetti di componenti dei prodotti](/it/guide/introduction/structure/#pacchetti-di-componenti-dei-prodotti)). La compilazione pronta di `pro` è disponibile nelle release del repository `simai/ui-pro` (vedi [Compilazione pronta del pacchetto `pro`](/it/guide/introduction/structure/#pacchetto-pro-precompilato)). L’esempio seguente illustra la stessa procedura con il pacchetto fittizio `shop`.

Fino al 1° gennaio 2027 il Loader interpreta una dichiarazione con il vecchio nome `packages.larena` come dichiarazione del pacchetto `pro` e la registra in `SF.deprecations` (vedi [Pacchetti di componenti dei prodotti](/it/guide/introduction/structure/#pacchetti-di-componenti-dei-prodotti)).

Il pacchetto segue lo standard `simai.component-package` (vedi [Pacchetto di componenti (`simai.component-package`)](/it/guide/standards/map/#pacchetto-di-componenti-simai-component-package)) e viene compilato con `sf-build` (vedi [Compilazione del pacchetto con `sf-build`](/it/guide/introduction/structure/#compilare-un-pacchetto-con-sf-build)). La dichiarazione e il file delle regole permettono al Loader di aggiungere componenti senza modificare i file del Framework (vedi [Principi](/it/guide/introduction/principles/), principio 8). L’edizione 1.1.1 verifica il manifest con lo schema 2.5.0, lo stesso dei componenti Framework. L’edizione precedente, 1.0.0, fissava lo schema 2.2.0; i requisiti sono invariati.

**Dichiarazione del pacchetto.** Prima di caricare `core.js`, la pagina indica in `window.SF_BOOT_CONFIG.packages` dove si trova ciascun pacchetto. L’esempio usa copie locali del Framework e del pacchetto `shop`:

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    packages: {
      shop: {base: '/assets/shop/smart'},
    },
  };
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Dettagli da tenere presenti:

- non è necessario includere il file delle regole nella pagina: il Loader carica `<base>/rule.js` prima della prima analisi del markup;
- usa il tag del pacchetto, per esempio `<shop-catalog>`, come qualsiasi altro tag Smart. Il Loader preleva i file dalla cartella del pacchetto;
- i componenti del pacchetto ereditano `SfBaseElement`, usano la lingua della pagina come gli altri componenti del Framework e vengono renderizzati di nuovo in risposta a `SF.language.use()`.

**Prefisso degli elementi del pacchetto.** Gli elementi usano il prefisso del proprietario (`shop-catalog`); il prefisso `sf-` è riservato al Framework (vedi [Pacchetto di componenti (`simai.component-package`)](/it/guide/standards/map/#pacchetto-di-componenti-simai-component-package)). Il Loader carica qualsiasi tag incluso nelle regole del pacchetto. Solo le regole dei pacchetti possono dichiarare tag privi del prefisso `sf-`. Il tag è indicato nella regola stessa, senza una configurazione separata del prefisso. `SF.create('shop-catalog')` conserva il nome completo, mentre il nome breve (`SF.create('button')`) identifica l’elemento Framework `sf-button`. Quando un componente esistente viene trasferito dal Framework a un pacchetto, mantiene il nome con `sf-`: nel pacchetto `pro`, per esempio, i nomi sono `sf-table`, `sf-data-view`, `sf-property-view` e `sf-admin-menu`.

Campi della dichiarazione:

| Campo | Significato |
| :--- | :--- |
| Nome (chiave in `packages`) | Lettere latine minuscole, cifre e trattini. Il nome deve iniziare con una lettera e identifica le regole del pacchetto |
| `base` | Cartella che contiene i componenti del pacchetto. Ha la stessa struttura di `distr/smart/`: `<base>/<cartella>/js/<cartella>.js` e `<base>/<cartella>/css/<cartella>.css` |
| `rule` | Indirizzo del file delle regole. Opzionale; per impostazione predefinita `<base>/rule.js` |

**File delle regole.** È uno script con una sola chiamata a `SF.RuleLoader.registerPackage`:

```js
SF.RuleLoader.registerPackage('shop', {
  rules: {
    'cl-catalog': {
      tags: ['shop-catalog'],
      type: 'smart',
      mode: 'smart',
      js: true,
      css: true,
      relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
    },
  },
});
```

Una regola del pacchetto ha la stessa forma di una regola per componenti Smart del Framework (vedi [Regole di caricamento](#regole-di-caricamento)). Il Loader vi associa il nome del pacchetto e carica i file dalla sua cartella. Per ciascuna dipendenza usa la posizione appropriata: se la regola dipende da `cl-icons`, le icone provengono da `distr/smart/` nella distribuzione del Framework.

`registerPackage` accetta la cartella del pacchetto anche come secondo argomento: `{rules, base}`. Se il percorso compare anche nella dichiarazione della pagina, ha precedenza quest’ultima. Chi distribuisce la pagina può quindi scegliere da dove servire i file.

Puoi chiamare `registerPackage` anche dopo l’avvio della pagina. Il Loader esamina di nuovo il markup e carica anche gli elementi che erano già presenti prima della registrazione della regola.

**Se il pacchetto non si carica.** Il Loader non cerca i componenti del pacchetto fra quelli del Framework. Scrive un solo avviso in console per regola, indicando il tag e il motivo del mancato caricamento:

- La regola indica il pacchetto non dichiarato dalla pagina;
- Nel pacchetto non c'è la cartella `base`;
- Il file delle regole non è stato caricato o nulla è stato registrato.

**File mancanti.** Il Loader registra i file mancanti insieme al nome del pacchetto (`shop::cl-catalog`). Una risposta `404` dalla cartella del pacchetto non nasconde un file omonimo del Framework, né viceversa (vedi [Cache e versioni degli indirizzi](#cache-e-versioni-degli-indirizzi)).

**Lingua.** I componenti del pacchetto usano la lingua della pagina come i componenti del Framework. `SF.language.use()` la cambia per entrambi (vedi [Lingua dell’interfaccia](/it/guide/size-and-type/language/)).

**Scheda del pacchetto.** Una release del Framework può includere la scheda leggibile dagli strumenti `distr/core/contracts/packages/<nome>.package.json`. Elenca elementi, regole, cartelle e dipendenze dal Framework, senza includere i file dei componenti. Quando viene emessa la ricevuta, le regole del pacchetto vengono confrontate con la scheda, se presente. Una mancata corrispondenza impedisce l’emissione (vedi [Pacchetti di componenti dei prodotti](/it/guide/introduction/structure/#pacchetti-di-componenti-dei-prodotti)).

Regole:

- obbligatorio: dichiarare il pacchetto prima di `core.js`, in `SF_BOOT_CONFIG.packages`;
- Obbligatorio: carica una compilazione del pacchetto la cui ricevuta indichi la release del Framework usata nella pagina (vedi [Come fissare una release](/it/guide/connection/versions/)).
- Consigliato: servi ogni compilazione del pacchetto da un percorso che contenga il commit dei suoi sorgenti, per esempio `/assets/pro/<commit del pacchetto>/smart`. Questa convenzione è usata negli esempi della documentazione. I file del pacchetto ricevono lo stesso parametro di versione del Core (vedi [Cache e versioni degli indirizzi](#cache-e-versioni-degli-indirizzi)): un percorso distinto garantisce indirizzi nuovi.
- Conserva i file del pacchetto fuori da `distr/smart/`. Il Loader non li cerca in quella cartella.
