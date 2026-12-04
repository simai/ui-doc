---
title: "Editor di pagine"
description: "L’editor a blocchi permette di comporre la struttura e i contenuti della pagina e di salvare il documento nell’applicazione."
---

# Editor di pagine

:badge[sf-editor]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

`<sf-editor>` è l’editor a blocchi delle pagine SIMAI. Layout e testo condividono lo stesso documento e lo stesso editor. Si lavora a diversi livelli: fai clic sul testo per scrivere, accanto al testo per selezionare il blocco, usa `Esc` per salire di un livello e `Enter` per scendere.

Dopo ogni modifica l’elemento emette `change` con il nuovo documento, che viene salvato dall’applicazione. Per le nuove pagine usa `<sf-editor>`: permette di modificare sia il layout sia il testo e apre anche i documenti del precedente editor a flusso unico, [editor di contenuti](/it/pro/editor/editor-content/). Il componente `<sf-editor>` è distribuito nel set [`editor`](/it/sets/editor/). Per aggiungere blocchi personalizzati al catalogo dell’editor vedi [Blocchi personalizzati](/it/sets/editor/blocks/).

## Esempio

Fare clic sul testo per digitare o fare clic accanto a esso per selezionare il blocco. Premere  `Esc`  per spostarsi verso l’alto. Il registro mostra un evento  `change`  dopo ogni modifica. La pagina salva il documento.

:::example {id="smart-components/editor/overview" label="Pagina «Consegna e pagamento» nell’editor" preview=sandbox log="change" log_console=true log_open=false}
:::

## Dati

```js
editor.document = doc;           // Composition Document, profilo ui-layout
editor.types = [cardsType];      // tipi di blocco personalizzati dell’applicazione
editor.renderers = {'site.cards': renderCards};
editor.editorManifests = [cardsEditor];
editor.siteBlocks = savedBlocks; // blocchi del sito dal catalogo
editor.words = {ru: {...}, en: {...}};
editor.rights = {layout: true, template: false, builder: true};
editor.theme = {name: 'brand', label: 'Di marca', settings_url: '/admin/theme', defaults: {}};
editor.addEventListener('change', (event) => save(event.detail.document, event.detail.scope));
editor.addEventListener('sf-editor-block-save', (event) => keepBlock(event.detail.manifest, event.detail.words));
editor.connectPort({sources, fields, preview, saveBlock});
```

Una pagina con un modello di sito utilizza  `layout.regions`  con regioni  `banner`,  `main`  e  `contentinfo`. L’intestazione e il piè di pagina appartengono al modello. Appaiono oscurati con un blocco finché l’utente non seleziona esplicitamente Modifica modello ( `edit-template` ). A  `change`  con  `scope: 'template'`  aggiorna l’intestazione o il piè di pagina in tutte le pagine.

## Pannello e spazi riservati all’applicazione

Una singola barra degli strumenti in alto contiene un’opzione di annullamento e di ripasso, uno switcher dello schermo al centro e pulsanti di icone per aiuto e output. Un pulsante tema viene visualizzato solo se l’host fornisce un  `theme`. L’esempio non ha un pulsante tema o tema. I controlli host, come i selettori di pagina o lingua, condividono la stessa riga attraverso gli slot:

```html
<sf-editor>
  <sf-button-icon slot="start" icon="menu" aria-label="Pagine"></sf-button-icon>
  <sf-dropdown slot="actions" size="1/2" aria-label="Lingua"></sf-dropdown>
</sf-editor>
```

- `start`  appare all’inizio della riga, prima di annullare e rifare.
- `actions`  appare alla fine della riga, prima di aiuto, output e tema.
- `page` — impostazioni personalizzate della pagina nel pannello a destra quando non è selezionato alcun blocco (vedi [Impostazioni della pagina](#impostazioni-della-pagina)).

Come con  `sf-header-page`, l’editor raccoglie gli elementi in slot alla sua prima connessione. Utilizzare  `setSlot(name, element)`  per gli elementi aggiunti in seguito. Controlli barra degli strumenti utilizzare la dimensione  `1/2`.

Utilizzare  `heading`  per il titolo della pagina e  `caption`  per la riga sottostante. Appaiono all’inizio della riga:

```html
<sf-editor heading="Principale" caption="Pagina del sito · Bozza"></sf-editor>
```

Il modello di modifica viene visualizzato accanto a loro come un link di testo sottomesso senza un’icona.

La libreria a sinistra elenca le sezioni di SIMAI Framework con icone e conteggi dei blocchi. I preferiti e i blocchi recenti appaiono in alto. Un breve suggerimento appare quando i Preferiti sono vuoti. Ogni sezione si apre con un controllo Indietro. I risultati della ricerca mostrano la loro sezione. Le varianti dei blocchi appaiono come carte con un’immagine generata dall’albero delle varianti. La stella Aggiungi ai preferiti è un pulsante di commutazione. Quando è attiva, ha uno sfondo primario disattivato e un bordo sottile. La stella mantiene il contorno.

La pagina viene visualizzata come un foglio con un’ombra su uno sfondo sottomesso. Il blocco selezionato ha un contorno e una barra degli strumenti fluttuante sopra di esso con il suo percorso, la maniglia di trascinamento, Sposta in alto, Sposta in basso, Duplica e altro. Il pannello di destra mostra l’icona, il nome e la sezione del blocco, insieme a Parametri, JSON e schede HTML. I campi sono raggruppati in Contenuto, Layout e Avanzate. Ogni campo mostra il valore di un punto che indica il suo valore di riferimento al suo piccolo.

## Impostazioni della pagina

Mentre nessun blocco è stato selezionato, la barra a destra mostra le impostazioni della pagina stessa, se l’host le ha fornite tramite la proprietà `pageSettings` (attributo `page-settings`) o tramite markup nella posizione `page`.

```js
editor.pageSettings = {
  name: 'Principale', address: '/', status: 'Bozza · modifiche non pubblicate',
  template: {value: 'main', options: [{value: 'main', text: 'Principale: intestazione e piè di pagina'}, {value: 'none', text: 'Senza intestazione e piè di pagina'}]},
  theme: {label: 'Normale', settings_url: '/admin/site'},
  publish: {note: 'Finché la pagina non è stata pubblicata, i visitatori vedono la versione precedente..'},
  history: {count: 12},
};
editor.addEventListener('sf-editor-page-change', (event) => savePage(event.detail.key, event.detail.value));
editor.addEventListener('sf-editor-page-action', (event) => event.detail.action === 'publish' ? publish() : openHistory());
```

Ogni chiave è facoltativa: ciò che non esiste, non è presente nel pannello. Un modello con un elenco (`options`) – un menu a discesa, senza di esso – solo il nome. L’argomento è il nome e il link alle sue impostazioni. L’editor non memorizza nulla: la modifica del nome, dell’indirizzo o del modello arriva come evento (`sf-editor-page-change`) con (`{key, value}`) (`key`, `name`, `address` o `template`), il clic su ”Pubblica” o ”Cronologia” – un evento (`sf-editor-page-action`) con (`{action}`) (`publish` o `history`). L’host conserva la modifica e ripristina (`pageSettings`). Senza impostazioni e senza contenuto nella posizione (`page`), il pannello mostra un breve suggerimento.

```html
<sf-editor>
  <div slot="page">…impostazioni personalizzate della pagina…</div>
</sf-editor>
```

## Autorizzazioni e tema

L’host fornisce le autorizzazioni. L’editor non ha switcher di ruolo. Con  `layout: false`, gli autori possono digitare solo all’interno delle aree di testo ( `layout.area` ). Il contenuto rimanente è oscurato e contrassegnato con un lucchetto e una spiegazione. Utilizzare  `reasons`  per fornire le spiegazioni dell’host.

Il tema è di sola lettura nell’editor. I suoi valori predefiniti contribuiscono a un livello di valori di parametro e i suoi attributi si applicano alla pagina visualizzata. Il  `settings_url`  porta al luogo in cui gli utenti possono modificare il tema.

## Inserimento, spostamento e colonne

Lo stesso catalogo si apre con «+» tra due blocchi, con «/» su una riga vuota oppure dalla libreria a sinistra, tramite clic o trascinamento. «+» e «/» mostrano le stesse sezioni della libreria. La sezione, contrassegnata da un’icona e dal numero di blocchi, si apre sul posto. «Indietro» (oppure `←` e `Backspace` con il campo di ricerca vuoto) torna alle sezioni. I risultati di ricerca riportano la sezione di appartenenza. Nel testo, «/» apre direttamente la sezione «Testo». Un tipo con `catalogue.also_in`, ad esempio un pulsante, appare nella propria sezione e in quelle indicate, ma una sola volta nella ricerca. Le sezioni senza blocchi validi per la posizione corrente restano nascoste.

Trascinare un blocco dalla sua maniglia e seguire la linea di inserimento, utilizzare Alt + Up o Alt + Down sul blocco selezionato, oppure utilizzare Alt + Shift + Up o Alt + Shift + Down durante la digitazione. La caduta accanto al bordo di un blocco vicino divide lo spazio in colonne. Dividi in colonne è disponibile anche nel menu maniglia e nel pannello.

## Parametri e dati

Il pannello di destra mostra la fonte di ogni valore: tipo, tema, variante, blocco o schermo. Il desktop, tablet e switcher del telefono visualizza in anteprima la pagina sullo schermo selezionato e determina a quale schermata si applica un valore. La scheda Dati lega un blocco a un’origine host attraverso la porta sorgenti. Selezionare la sorgente, i campi mappa, impostare il conteggio degli elementi e il testo a stato vuoto, scegliere uno stato di anteprima (popolato, vuoto, errore o caricamento) e bloccare la stessa sezione dati.

## Generatore di blocchi

Creare un blocco personalizzato e aprire il builder. Assembla un blocco dalle stesse parti disponibili nell’editor, scegliere i parametri che gli autori possono modificare e salvarlo come blocco del sito ( `sf-editor-block-save` ). Modificare un blocco di sito salva una nuova versione e migra le sue istanze sulla pagina ( `upgradeComposed` ), preservando il testo e i valori dell’autore.

## Risultato

L’output visualizza la pagina come JSON, HTML con classi di utilità e Markdown per le sue aree di testo. L’azione  `output`  fornisce gli stessi formati.

## Comandi da tastiera

La notazione corrisponde all’attributo  `data-sf-shortcut`  per  [tasti](/it/components/content/kbd/#combinazione-nel-testo).  `mod`  significa  `⌘`  su Mac e  `Ctrl`  altrove.  `alt`  significa  `⌥`  su Mac e  `Alt`  altrove. L’editor accetta entrambe le forme.

| Posizione | Tasto | Funzione |
|:---|:---|:---|
| Pagina | `enter` / `escape` | Spostarsi verso il basso / verso l’alto di un livello |
| Pagina | `up`, `down` | Selezionare il blocco adiacente |
| Pagina | `alt+up`, `alt+down` | Sposta il blocco |
| Pagina | `backspace`  o  `delete`,  `mod+d` | Eliminare o duplicare il blocco |
| Testo | `enter`,  `backspace`  all’inizio | Dividi o unisci blocchi |
| Testo | `/` | Apri il catalogo |
| Testo | `alt+shift+up`, `alt+shift+down` | Spostare il blocco senza interrompere la digitazione |
| Ovunque | `mod+z`, `mod+shift+z` | Annulla o ridigita usando la cronologia del testo e della struttura condivisa |

## Riferimento API

Questo riferimento proviene dal componente del pacchetto  `editor`  manifesto nella versione  `editor-bf638d73f3ea`, costruito contro la versione di Framework  `ui-da57c86bfa12`. Si aggiorna con ogni versione. Per correggere una descrizione, modificare il manifesto.

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `search-placeholder` corrisponde `searchPlaceholder`. La proprietà di `template` si chiama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-editor>` |
| Scopo | Modifica layout e testo in un documento di composizione a diversi livelli. Fai clic su testo per digitare, fai clic accanto ad esso per selezionare un blocco, premi Esc per spostarsi verso l’alto e premi Invio per spostarsi verso il basso. Il ”+” tra blocchi, ”/” nel testo e la libreria condivide un catalogo con Testo e blocchi, gruppi, varianti illustrate, ricerca, preferiti e elementi recenti. Spostare i blocchi utilizzando le righe di inserimento e le colonne di un riquadro. |
| Contratto | `smart.editor`, versione  `1.6.3` |
| Distribuzione | `editor`  pacchetto ( `SF_BOOT_CONFIG.packages.editor` ) |
| [Ciclo di vita](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. L’API può cambiare tra le versioni. |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | `host-required` |

### Attributi

- `template`   `string`. Default:  `default`. Nome del modello di rendering.  `default`  è integrato.
- `root-class` — `string`. Svuotare per impostazione predefinita. Classi CSS personalizzate per l’elemento reso.
- `root-style` — `string`. Vuoto per impostazione predefinita. Stili personalizzati per l’elemento reso, ad esempio  `max-width: 20rem`.
- `screen`   `string`, valore predefinito  `desktop`. Valori consentiti:  `desktop`,  `tablet`,  `phone`. Determina lo schermo utilizzato per il rendering e la modifica dei valori: desktop (lg), tablet (md) o telefono (xs).
- `readonly` — `boolean`, valore predefinito `false`. In sola lettura la pagina nasconde libreria, inserimento, spostamento, eliminazione, parametri, caricamenti e salvataggio. Selezione, struttura, selettore delle dimensioni dello schermo e risultato restano disponibili. L’editor passa in sola lettura anche se la porta del documento restituisce `rights.save: false` o se la lingua non rientra in `rights.languages`.
- `preferences-key`   `string`, vuoto per impostazione predefinita. Memorizza i blocchi preferiti e recenti tramite  SF.Preferences  a  sf-editor /&lt;key&gt;. Una chiave vuota li mantiene solo per la sessione.
- `heading` — `string`, vuoto per impostazione predefinita. Il titolo della pagina fornito dall’applicazione all’inizio della barra degli strumenti.
- `caption` — `string`, vuoto per impostazione predefinita. Testo breve sotto l’intestazione che descrive la posizione o lo stato della pagina nell’applicazione.
- `label` — `string`. Nome accessibile della pagina.
- `document`   `object`, default  `null`. Un documento di composizione che utilizza il profilo ui-layout: layout.page o layout.regioni con banner, main e contentinfo per un modello di sito. Un nuovo documento avvia una nuova sessione di modifica. L’editor riconosce il proprio documento da un evento di modifica e lo conserva.
- `types`   `array`, default  `[]`. Tipi di blocco dell’applicazione insieme ai tipi di framework SIMAI. Fornisci i loro render nei render.
- `renderers`   `object`, default  `null`. Renderer per i tipi di applicazione, in modo che l’editor rende la pagina allo stesso modo del sito.
- `editor-manifests` — `array`  di  `object`, default  `[]`. Descrizioni dei parametri per i tipi di blocchi di applicazioni o sostituzioni per i built-in. L’editor li usa per costruire il pannello dei parametri.
- `site-blocks`   `array`, default  `[]`. Blocchi site-specific dal costruttore. Il catalogo offre l’ultima versione di ciascuno.
- `words` — `object`, default  `null`. Stringhe di blocco applicazione per locale.
- `rights` — `object`, per impostazione predefinita `null`. Tramite l’applicazione, è possibile modificare le seguenti opzioni: ”layout false” permette all’autore di scrivere solo all’interno delle aree di testo; ”template false” mantiene il modello del sito chiuso; ”builder false” nasconde il costruttore dei blocchi. Non è presente un interruttore per la gestione dei ruoli nell’editor.
- `theme`   `object`, tema predefinito  `null`. Tema del sito. Le sue impostazioni predefinite forniscono un livello di valori dei parametri e i suoi attributi si applicano alla pagina visualizzata. L’editor non cambia mai il tema. Il settings_url punta alle sue impostazioni.
- `media`   `object`,  `null`  predefinito. Caricamenti host accanto alla porta del documento. I campi immagine mostrano un pulsante di caricamento che passa il file a  `upload(file)`. Il campo memorizza il riferimento multimediale restituito. La tela lo risolve con  `url(ref)`. Senza questo oggetto, i caricamenti sono nascosti e il riferimento multimediale rimane una stringa opaca.
- `page-settings`   `object`, predefinito  `null`. Impostazioni personalizzate della pagina nel pannello dei parametri quando non è selezionato alcun blocco: nome e indirizzo modificabili, modello di sito (un elenco se sono forniti  `options` ), collegamento tema e impostazioni, pubblicazione e cronologia. Modifiche e azioni producono eventi  `page-change`  e  `page-action`. L’applicazione salva le modifiche e fornisce nuovamente le impostazioni. Senza impostazioni o contenuto dello slot  `page`, il pannello visualizza un suggerimento.

### Metodi

- `select(args?: object)`  restituisce  `object`. Seleziona un blocco come se cliccasse. Omette l’ID per cancellare la selezione.
- `edit(args: object)`  restituisce  `object`. Posiziona il cursore alla fine di un blocco di testo.
- `insert(args: object)`  restituisce  `object`. Aggiunge un blocco del tipo e della variante specificati dopo un blocco o nella prima posizione ammissibile. Il valore è l’ID del nuovo blocco.
- `undo()`  restituisce  `object`. Annulla una modifica (mod+Z: — Z sui dispositivi Apple, Ctrl+Z altrove). Testo e struttura condividono una cronologia.
- `redo()`  restituisce  `object`. Ridota una modifica (shift+mod+Z: — Z sui dispositivi Apple, Ctrl+Shift+Z altrove).
- `setParameter(args: object)`  restituisce  `object`. Imposta un parametro di blocco per la schermata specificata quando i valori variano a seconda della schermata.
- `editTemplate(args?: object)`  restituisce  `object`. Inizia a modificare il modello del sito (l’intestazione e il piè di pagina per tutte le pagine). Passare false per finire.
- `buildBlock(args?: object)`  restituisce  `object`. Apre il builder per creare un blocco di sito, crearne uno dal blocco selezionato o aggiornare un blocco di sito ovunque.
- `output(args: object)`  restituisce  `object`. Restituisce la pagina come JSON, HTML con classi di Framework o Markdown per il testo. Il valore è una stringa.

### Eventi

Tutti gli eventi vengono attivati sull’elemento e sulla bolla. Vedere  [Nomi e vocabolario comune](/it/guide/smart-components/names/)  per i verbi utilizzati nei nomi degli eventi. Gli eventi degli elementi di base condivisi sono elencati in  [Modello del componente → Interfaccia di base](/it/guide/smart-components/model/#interfaccia-di-base).

- `change`   `detail`:  `{ document: object, reason: string, scope: "page" | "template" }`. La pagina modificata. L’applicazione salva il documento. L’ambito del modello indica che la modifica influisce sull’intestazione o sul piè di pagina in tutte le pagine.
- `sf-editor-select`   `detail`:  `{ ids: array }`. È stato selezionato un blocco. L’array è vuoto quando non è selezionato nulla.
- `sf-editor-block-save`   `detail`:  `{ manifest: object, words: object, changes: array }`. È stato salvato un blocco di sito. Memorizza il suo manifesto nei blocchi di sito.
- `sf-editor-page-change`   `detail`:  `{ key: "name" | "address" | "template", value: string }`. Modificato un settaggio di pagina ( `{key: name | address | template, value}` ). Salvalo e imposta di nuovo  `page-settings`.
- `sf-editor-page-action`   `detail`:  `{ action: "publish" | "history" }`. L’utente ha fatto clic su Pubblica o Cronologia ( `{action: publish | history}` ). L’applicazione esegue l’azione.

### Accessibilità

- Ruolo: gruppo ( `group` ).
- Nome accessibile: fornito internamente.
- Tasti:  `Tab`,  `Enter`,  `Escape`,  `ArrowUp`,  `ArrowDown`,  `Alt+ArrowUp`,  `Alt+ArrowDown`,  `Meta+Z`.
- Focus: la pagina è un arresto della scheda. Entra e Esc si sposta tra i livelli e i tasti freccia selezionano i blocchi vicini. La scheda si sposta attraverso i pannelli. Una riga di stato annuncia le modifiche.

### Markup minimo

```html
<sf-editor id="page"></sf-editor> <script>page.document = doc; page.addEventListener('change', (e) => save(e.detail.document));</script>
```

### Origine

- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor`
- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor/rule.js#name=cl-editor`

## Vedi anche

- [Editor di contenuti](/it/pro/editor/editor-content/)  descrive l’editor precedente e la migrazione a  `<sf-editor>`.
- [Blocchi personalizzati](/it/sets/editor/blocks/)  spiega come aggiungere un blocco al catalogo dell’editor.
- [Editor di layout](/it/guide/layouts/editor/overview/)  descrive le parti che compongono l’editor.
