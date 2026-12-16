---
title: "API JavaScript"
description: "Indice di window.SF: funzioni e oggetti pubblici del Framework, raggruppati per livello, con collegamenti alla documentazione."
---

# API JavaScript

Le funzioni e gli oggetti del Framework sono disponibili in `window.SF`. Questo indice raggruppa i nomi pubblici per livello di caricamento e rimanda alla sezione [Funzioni](/it/guide/functions/) o alla pagina che li documenta. Per le API dei singoli componenti (`SF.Input`, `SF.Tabs` e altre), consulta la scheda del componente.

I nomi pubblici conservano il significato documentato. Per rinominarli o rimuoverli si segue la stessa procedura prevista per gli attributi (vedi [Ciclo di vita delle modifiche](/it/guide/connection/change-lifecycle/)). I nomi interni del runtime si trovano in `SF.__internal` e possono cambiare a ogni release: evita di chiamarli dalla pagina. I vecchi nomi esposti direttamente in `SF`, come `SF.send` e `SF.litHtml`, funzionano fino alla data indicata nel registro delle modifiche. Il loro utilizzo viene registrato in `SF.deprecations`.

I set di componenti (pro, view, chat, mail, editor, effects, chart) espongono le proprie funzioni tramite `SF.package('<set>')`. La documentazione di ciascun set ne descrive l’uso (vedi [API del set](/it/guide/functions/loading/package/)).

## Nomi pubblici per livello

Questa sezione deriva dal contratto della release `ui-87018fb0417e` (`core/contracts/public-js-api.json`) e viene aggiornata con ogni release.

### Core

Disponibili appena termina l’esecuzione di `core.js`, senza attese aggiuntive.

| Nome | Funzione | Documentazione |
| :--- | :--- | :--- |
| `SF.aliases` | Recupera i nomi precedenti degli eventi, delle impostazioni e degli attributi di un elemento. | [Nomi e termini condivisi](/it/guide/smart-components/names/) |
| `SF.Assembly` | Runtime delle composizioni. | [Composizioni](/it/guide/smart-components/assemblies/) |
| `SF.breakpoints` | Espone agli script i breakpoint di larghezza. | [Breakpoint](/it/guide/functions/screen/breakpoints/) |
| `SF.codeCopy` | Copia un frammento di codice nel testo quando viene premuto. | [Copia del codice in linea](/it/guide/functions/actions/code-copy/) |
| `SF.Composition` | Funzioni di supporto per le composizioni e l’editor di blocchi. | [API delle composizioni](/it/guide/layouts/reference/api/) |
| `SF.copyFeedback` | Fornisce riscontro a un pulsante di copia personalizzato: segno di spunta, annuncio «Copiato» per il lettore di schermo e suggerimento se la copia non riesce. | [Copia del testo](/it/guide/functions/actions/copy-text/) |
| `SF.copyText` | Copia il testo negli appunti. | [Copia del testo](/it/guide/functions/actions/copy-text/) |
| `SF.deprecations` | Elenca i nomi precedenti ancora accettati e i relativi sostituti. | [Ciclo di vita delle modifiche](/it/guide/connection/change-lifecycle/) |
| `SF.device` | Individua il layout disponibile per il componente (telefono o computer) e il tipo di puntatore della pagina. Filtra le voci in base a devices. | [Dispositivo, layout e puntatore](/it/guide/functions/screen/device/) |
| `SF.displaySettings` | Rende disponibili le preferenze di visualizzazione del visitatore: dimensione del testo, colori, spaziatura e movimento. | [Impostazioni di visualizzazione](/it/guide/functions/person/display-settings/) |
| `SF.EarlyPort` | Avvia la prima richiesta delle porte dichiarate nel markup prima del caricamento del codice del componente. | [Dati dal server](/it/guide/smart-components/data/) |
| `SF.Effects` | Nome precedente del motore degli effetti di sfondo. Il nuovo nome è `SF.package('effects')`. | [Effetti di sfondo](/it/guide/layouts/building/background-effects/) |
| `SF.format` | Formatta date, giorni, numeri e dimensioni dei file nella lingua della pagina. | [Date, numeri e dimensioni dei file](/it/guide/functions/text/format/) |
| `SF.FragmentRefresh` | Aggiorna un blocco tramite i suoi link e moduli senza ricaricare l’intera pagina. | [Aggiornamento di un blocco](/it/guide/layouts/building/block-refresh/) |
| `SF.icons` | Fornisce le icone tra cui l’utente può scegliere. | [Scelta delle icone](/it/guide/functions/person/icons/) |
| `SF.language` | Gestisce la lingua della pagina e i testi aggiunti per i componenti. | [Lingua della pagina](/it/guide/functions/text/language/) |
| `SF.loadRuntime` | Carica il runtime condiviso dei componenti Smart. La funzione viene chiamata dal Loader. | [Caricamento e runtime condiviso](/it/guide/smart-components/runtime/) |
| `SF.locales` | Elenco delle lingue SIMAI e scelta della lingua di sistema tra queste. | [Lingua della pagina](/it/guide/functions/text/language/) |
| `SF.longPress` | Gestisce la pressione prolungata su schermi touch per elenchi, schede e bacheche. | [Pressione prolungata](/it/guide/functions/screen/long-press/) |
| `SF.Mask` | Applica una maschera al campo e formatta il valore in base alla maschera. | [Maschera di immissione](/it/guide/functions/text/mask/) |
| `SF.menu` | Apre il menu delle azioni accanto a un pulsante o in un punto della pagina e restituisce la voce selezionata. | [Menu contestuale](/it/smart/navigation/context-menu/#un-solo-menu-per-la-pagina) |
| `SF.newTabLink` | Aggiunge l’icona e il testo che segnalano l’apertura di un link in una nuova scheda. Permette di applicarli di nuovo. | [Link](/it/components/navigation/link/#nuova-scheda) |
| `SF.notifications` | Gestisce le impostazioni dell’area notifiche e i messaggi visualizzati. | [Notifiche](/it/guide/functions/actions/notify/) |
| `SF.notify` | Mostra un messaggio nell’area notifiche della pagina. | [Notifiche](/it/guide/functions/actions/notify/) |
| `SF.package` | Restituisce l’API del set di componenti con le funzioni registrate dal set. | [API del set](/it/guide/functions/loading/package/) |
| `SF.pageLanguage` | Restituisce la lingua effettiva di un nodo della pagina. | [Testi di un componente](/it/guide/functions/text/page-text/) |
| `SF.pageText` | Restituisce il testo del componente nella lingua del nodo. | [Testi di un componente](/it/guide/functions/text/page-text/) |
| `SF.Position` | Mantiene il pannello a comparsa accanto all’elemento di ancoraggio. | [Posizionamento rispetto a un elemento](/it/guide/functions/screen/position/) |
| `SF.Preferences` | Memorizza le preferenze di visualizzazione, come ordine, larghezza e ordinamento. | [Impostazioni della vista](/it/guide/functions/person/preferences/) |
| `SF.readingPosition` | Conserva la posizione di lettura in una colonna scorrevole. | [Posizione di lettura](/it/guide/functions/screen/reading-position/) |
| `SF.ready` | Attende l’avvio del Loader tramite una Promise o una funzione di callback. | [Disponibilità del Loader](/it/guide/functions/loading/ready/) |
| `SF.RegionNavigation` | Passa a un’altra pagina sostituendo l’area del contenuto. | [Navigazione per aree della pagina](/it/guide/layouts/building/region-navigation/) |
| `SF.RuleLoader` | Gestisce le regole di caricamento e la registrazione di un pacchetto di componenti. | [Pacchetti di componenti](/it/guide/connection/loader/#pacchetti-di-componenti) |
| `SF.runtimeModule` | Modulo runtime condiviso per un componente Smart compilato. | [Caricamento e runtime condiviso](/it/guide/smart-components/runtime/) |
| `SF.safeHref` | Verifica se è consentito mantenere l’indirizzo di un link. | [HTML da fonti esterne](/it/guide/functions/text/sanitize-html/) |
| `SF.sanitizeHtml` | Ripulisce l’HTML proveniente da fonti esterne prima di inserirlo nella pagina. | [HTML da fonti esterne](/it/guide/functions/text/sanitize-html/) |
| `SF.shortcuts` | Scorciatoie da tastiera della pagina: registrazione, conflitti e registrazione dei tasti. | [Suggerimento: scorciatoia da tastiera](/it/smart/feedback/tooltip/) |
| `SF.tags` | Nomi precedenti dei tag dei componenti Smart rinominati. | [Nomi e termini condivisi](/it/guide/smart-components/names/) |
| `SF.workspace` | Gestisce l’area di lavoro: elenco, contenuto principale e pannello. | [Area di lavoro](/it/guide/layouts/building/workspace/) |

### Loader

Questi nomi diventano disponibili insieme all’avvio del Loader, dopo l’evento `sf-loader-init` o dopo `await SF.ready`.

| Nome | Funzione | Documentazione |
| :--- | :--- | :--- |
| `SF.create` | Crea l’elemento di un componente a partire dal nome. | [Creazione di un elemento](/it/guide/functions/loading/create/) |
| `SF.createAsync` | Crea un elemento e attende che il suo tag venga definito. | [Creazione di un elemento](/it/guide/functions/loading/create/) |
| `SF.Loader` | Carica i componenti su richiesta e rileva le nuove parti aggiunte alla pagina. | [Caricamento su richiesta](/it/guide/functions/loading/loader/) |
| `SF.loadSmartBase` | Carica la base dei componenti Smart. | [Caricamento della base dei componenti Smart](/it/guide/functions/loading/smart-base/) |
| `SF.smartBaseReady` | Promise che si risolve quando la base dei componenti Smart è pronta, indipendentemente da come è stata caricata. | [Caricamento della base dei componenti Smart](/it/guide/functions/loading/smart-base/) |
| `SF.whenDefine` | Nome precedente di `SF.whenDefined`. | [Attesa di un elemento](/it/guide/functions/loading/when-defined/) |
| `SF.whenDefined` | Attende che venga definito un elemento Smart. | [Attesa di un elemento](/it/guide/functions/loading/when-defined/) |
| `SF.whenFieldRenderers` | Carica l’insieme dei renderer dei campi. | [Campi per tipo di proprietà](/it/guide/smart-components/field-renderers/) |

### Base dei componenti Smart

Questi nomi diventano disponibili con il primo elemento Smart della pagina o dopo `await SF.loadSmartBase()`.

| Nome | Funzione | Documentazione |
| :--- | :--- | :--- |
| `SF.html` | Tag per i template usati per renderizzare gli elementi Smart. | [Creare un componente Smart](/it/guide/functions/loading/smart/) |
| `SF.nothing` | Segnaposto vuoto in un template. | [Creare un componente Smart](/it/guide/functions/loading/smart/) |
| `SF.render` | Renderizza il template in un nodo. | [Creare un componente Smart](/it/guide/functions/loading/smart/) |
| `SF.SfBaseElement` | Classe base di un elemento Smart. | [Creare un componente Smart](/it/guide/functions/loading/smart/) |
| `SF.smart` | Classe base e funzioni di supporto per creare un componente Smart. | [Creare un componente Smart](/it/guide/functions/loading/smart/) |

### Script dei componenti

L’oggetto di un componente diventa disponibile quando il Loader carica il componente rilevandolo nel markup della pagina. I metodi sono descritti nella scheda del componente.

| Nome | Documentazione |
| :--- | :--- |
| `SF.AdminMenu` | [Base del menu di amministrazione](/it/components/internal/admin-menu/#javascript) |
| `SF.AnchoredBadge` | [Badge](/it/components/feedback/badges/#badge-ancorato-a-un-elemento) |
| `SF.ButtonGroup` | [Gruppo di pulsanti](/it/components/actions/button-group/#javascript) |
| `SF.Carousel` | [Carosello](/it/components/overlays-media/carousel/) |
| `SF.Checkbox` | [Casella di controllo](/it/components/forms/checkbox/#javascript) |
| `SF.Clipboard` | [Copia negli appunti](/it/components/actions/clipboard/#javascript) |
| `SF.CompositionOverlay` | [Livello sovrapposto dell’editor](/it/smart/editor/composition-overlay/#metodi) |
| `SF.CountryCode` | [Prefisso internazionale](/it/components/forms/country-code/#javascript) |
| `SF.DownloadFile` | [Download di un file](/it/components/actions/download-file/#javascript) |
| `SF.fieldRenderers` | [Campi per tipo di proprietà](/it/guide/smart-components/field-renderers/) |
| `SF.FileUpload` | [Caricamento di file](/it/components/forms/file-upload/#javascript) |
| `SF.Flag` | [Bandiera](/it/components/content/flag/#javascript) |
| `SF.Gallery` | [Galleria](/it/smart/content/gallery/#visualizzatore-senza-componente-galleria) |
| `SF.Highlight` | [Evidenziazione del codice](/it/components/content/highlight/#javascript) |
| `SF.InlineEditor` | [Editor in linea](/it/smart/editor/inline-editor/#metodi) |
| `SF.Input` | [Campi di testo](/it/components/forms/inputs/#javascript) |
| `SF.ProgressBar` | [Avanzamento](/it/components/feedback/progress-bar/#javascript) |
| `SF.ProgressScale` | [Scala di avanzamento](/it/components/feedback/progress-scale/#javascript) |
| `SF.Radio` | [Pulsanti di opzione](/it/components/forms/radio/#javascript) |
| `SF.RangeSlider` | [Selettore di intervallo](/it/components/forms/range-slider/#javascript) |
| `SF.Resizer` | [Regolazione della larghezza](/it/smart/overlays/resizer/#metodi) |
| `SF.Scrollbar` | [Barra di scorrimento](/it/components/tools/scrollbar/#javascript) |
| `SF.Slider` | [Scorrimento dei contenuti](/it/components/overlays-media/slider/#javascript) |
| `SF.Sortable` | [Trascinamento](/it/smart/editor/sortable/#metodi) |
| `SF.Spinner` | [Indicatore di caricamento](/it/components/feedback/spinner/#javascript) |
| `SF.Switch` | [Interruttore](/it/components/forms/switch/#javascript) |
| `SF.Tab` | [Schede: nomi precedenti](/it/components/navigation/tabs/#nomi-precedenti) |
| `SF.Tabs` | [Schede](/it/components/navigation/tabs/#javascript) |
| `SF.Textarea` | [Campo di testo multilinea](/it/components/forms/textarea/#javascript) |
| `SF.ThemePalette` | [Colore: tema nel codice](/it/smart/forms/color/#tema-da-javascript) |
| `SF.Toast` | [Notifiche a comparsa](/it/components/feedback/toast/#javascript) |
| `SF.Tree` | [Albero](/it/components/navigation/tree/#javascript) |
| `SF.Verification` | [Codice di verifica](/it/components/forms/verification/#javascript) |

## Vedi anche

- [Funzioni](/it/guide/functions/): esempi e riferimenti organizzati per attività.
- [Come funziona il Loader](/it/guide/connection/loader/): cosa succede all’apertura della pagina e in quale ordine diventano disponibili i nomi.
- [Ciclo di vita delle modifiche](/it/guide/connection/change-lifecycle/): come vengono rinominati e rimossi i nomi pubblici.
