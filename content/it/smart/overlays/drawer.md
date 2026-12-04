---
title: "Pannello laterale"
description: "Apri un pannello da un bordo dello schermo, come finestra modale o non modale, colonna ancorata o pannello dal basso."
profile: reference
---

# Pannello laterale

:badge[sf-drawer]{variant=outline scheme=on-surface size=1/2} :badge[1.22.2]{variant=outline scheme=on-surface size=1/2}

Il pannello entra da un bordo dello schermo. Può coprire la pagina con sfondo oscurato (modale per impostazione predefinita), lasciarla interattiva (`modal="false"`), occupare una colonna (`docked`) o aprirsi dal basso (`placement="bottom"`). È adatto a filtri, dettagli di un record, aiuto accanto a un modulo, libreria di blocchi o proprietà di un editor. L’attributo `modal` si combina con le altre impostazioni.

Il vecchio uso di `sf-modal` con `position="inline-start"`, `"inline-end"` o `"bottom"` è supportato fino al 1º gennaio 2027 e viene segnalato in `SF.deprecations.list()`. Per i nuovi pannelli usa `sf-drawer`.

## Esempio

:::example {id="smart-components/drawer/overview" label="Pannello non modale" preview=sandbox}
:::

## Markup

Assegna al pannello un `id`, un titolo e una modalità. Il pulsante può aprirlo senza JavaScript personalizzato.

```html
<button type="button" data-drawer="toggle" aria-controls="help">Suggerimento</button>
<sf-drawer id="help" modal="false" placement="inline-end" heading="Suggerimento">
  <p>Il nome compare nella scheda del browser.</p>
</sf-drawer>
```

Sul pulsante imposta `data-drawer="toggle"` (oppure `open` o `close`) e `aria-controls` con l’ID del pannello. Con `open` su `<sf-drawer>` il pannello compare subito. Il pulsante di chiusura è incluso: `show-close="false"` lo nasconde, `close-placement="outside"` lo sposta all’esterno e `close-label` ne cambia il nome. `close-on-esc` e `close-on-overlay` controllano la chiusura con Esc e con un clic sullo sfondo.

Il pannello modale oscura la pagina, blocca lo scorrimento, trattiene il focus e alla chiusura lo restituisce al pulsante di apertura. All’apertura ha la precedenza un elemento `autofocus`, poi il primo campo, poi il pannello stesso con il suo titolo. Un dettaglio di sola lettura o una lista di collegamenti non porta quindi il focus sul primo pulsante. Con `modal="false"` la pagina resta disponibile e il focus iniziale rimane sul pulsante di apertura.

Il controllo di chiusura è il componente [Pulsante di chiusura](/it/smart/actions/close/), `sf-button-close`.

`heading` fornisce il titolo visibile e `label` un nome accessibile quando il titolo è assente.

## Varianti

### Lato di apertura

`placement="inline-start"` e `"inline-end"` seguono la direzione di scrittura e si specchiano da destra a sinistra. Per un [pannello dal basso](#pannello-dal-basso) usa `placement="bottom"`.

:::example {id="smart-components/drawer/placement" label="Lato di apertura" preview=sandbox}
:::

### Dimensioni

Le taglie `size="1/2"`, `"1"` (predefinita) e `"2"` corrispondono a 44, 52 e 64 caratteri sulla scala delle larghezze (`--sf-measure-44/52/64`), cioè 352, 416 e 512 px con testo da 16 px. Si adattano alla dimensione del testo. `full` occupa tutta la larghezza con angoli retti. La misura comprende il pannello completo, inclusi i 20 px di spaziatura per lato su computer. Per una larghezza regolabile inserisci una [maniglia di ridimensionamento](/it/smart/overlays/resizer/) entro i limiti delle taglie da 1/2 a 2. Fino al 1º gennaio 2027 le larghezze esplicite fuori scala sono ancora accettate con un avviso nella console e in `SF.deprecations.list()`.

Se il pannello ha un’ulteriore colonna per sezioni del record o sommario, dichiarane la larghezza con `aside-width`. Si aggiunge alla taglia anziché sottrarsi allo spazio dei campi: taglia 1 con `aside-width="240px"` dà 416 + 240 px. Il risultato resta entro la finestra. Su telefono la colonna non aumenta la larghezza.

Sotto i 44rem ogni pannello laterale occupa lo schermo senza bordi né angoli arrotondati. Per chiuderlo scorri verso il bordo da cui è entrato. Il pannello segue il dito e si chiude oltre un quarto della larghezza o con un gesto rapido. Campi, pulsanti e contenuti con scorrimento orizzontale indipendente conservano i propri gesti.

La demo usa una finestra desktop da 1280 px che puoi scorrere orizzontalmente. Sotto i 44rem tutte le taglie riempirebbero lo schermo.

:::example {id="smart-components/drawer/sizes" label="Larghezze" preview=sandbox viewport=desktop}
:::

### Pannello ancorato

Con `docked` il pannello è una colonna con `role="region"` accanto alla pagina, senza sfondo oscurato, blocco di scorrimento o vincolo di focus. Segna il contenitore con `data-sf-drawer-dock-host`. Il Framework riserva, su entrambi i lati, la somma delle larghezze dei pannelli ancorati aperti.

:::example {id="smart-components/drawer/docked" label="Pannelli ancorati" preview=sandbox}
:::

A decidere è la larghezza di `data-sf-drawer-dock-host`: dalla soglia in su il pannello sposta la pagina, sotto si sovrappone. Il componente osserva il contenitore o, se manca, la finestra. Il contenitore della demo è stretto: apri l’anteprima responsive alla larghezza desktop per vedere la pagina spostarsi.

### Pannello dal basso

Con `placement="bottom"` il pannello entra dal basso, centrato, largo al massimo 44rem e con angoli superiori arrotondati. La maniglia misura sempre 24 × 4 px. Menu su telefono, impostazioni, moduli e dialoghi usano la stessa presentazione e lo stesso gesto di chiusura.

- `snap="auto|half|full"` imposta l’altezza a riposo: secondo il contenuto fino allo spazio sotto la barra dell’applicazione, metà di quello spazio o tutto.
- La maniglia è un pulsante di taglia 1/2. Clic o Invio alternano metà e piena altezza. Su e Giù percorrono `auto`, `half` e `full`. Ogni cambiamento emette `sf-drawer-snapped`. Usa `setSnap()` da codice.
- Trascina la maniglia o l’intestazione verso il basso per scendere da `full` a `half` o chiudere. Verso l’alto il pannello si espande e segue il dito.
- La variante modale trattiene il focus e lo ripristina alla chiusura. Esc chiude solo il livello superiore.
- Il pannello rispetta l’area sicura inferiore. Con movimento ridotto si apre senza animazione.

Il pannello dal basso si sovrappone sempre alla pagina. Per questa posizione `docked` non ha effetto.

:::example {id="smart-components/drawer/sheet" label="Pannello dal basso" preview=sandbox}
:::

## Comportamento

### Soglia di ancoraggio

La soglia predefinita è 48rem. Per un pannello usa `dock-breakpoint`, oppure imposta `--sf-drawer-dock-breakpoint` sulla radice, sull’host o su un antenato. L’attributo ha la priorità. Sono accettati rem, em e px. Ogni pannello calcola la propria soglia. Con una colonna di lettura centrale puoi aumentarla per evitare che il testo venga compresso eccessivamente.

La colonna usa il colore della pagina (`--sf-surface-page`), con bordo divisorio e senza ombra. Quando manca spazio si sovrappone con un’ombra. La radice segnala `data-sf-drawer-column="true"` o `"false"`. Per entrambe le presentazioni puoi cambiare lo sfondo con `--sf-drawer-background`.

`--sf-drawer-dock-inline-start` e `--sf-drawer-dock-inline-end` espongono le larghezze aperte. `--sf-drawer-dock-block-start` indica l’altezza dell’intestazione sopra i pannelli ancorati.

### Lasciare visibile la barra dell’applicazione

Di norma il pannello parte dal bordo superiore della finestra e copre la barra dell’applicazione. Imposta `--sf-drawer-block-start` con l’altezza della barra per lasciare disponibili Indietro, titolo e azioni anche con pannelli modali, pannelli dal basso e relativi sfondi. `block-start` regola un solo pannello. Per le colonne ancorate puoi usare `--sf-drawer-dock-block-start`.

```html
<html style="--sf-drawer-block-start: var(--app-bar-height)">
<sf-drawer id="structure" modal="false" placement="inline-start" heading="Struttura">…</sf-drawer>
<sf-drawer id="preview" block-start="4rem" placement="inline-end" heading="Anteprima">…</sf-drawer>
```

### Controllo di apertura esterno

Con un controllo nella barra superiore o nella navigazione inferiore del telefono, aggiungi `controlled`. Il pulsante di chiusura interno è nascosto finché un controllo esterno visibile indica questo pannello tramite `aria-controls`. Se cambia la disposizione e il controllo scompare, il pulsante interno ritorna. Esc continua a funzionare. Per nascondere sempre il pulsante interno usa `show-close="false"`.

```html
<nav><button type="button" aria-controls="structure" data-drawer="toggle">Struttura</button></nav>
<sf-drawer id="structure" controlled modal="false" placement="inline-start" heading="Struttura">…</sf-drawer>
```

Lo stesso controllo può nascondere la colonna ancorata e restituire spazio alla pagina. `aria-expanded` vale `true` finché il pannello è visibile e `false` quando è nascosto. Senza `controlled` la colonna conserva il proprio pulsante di chiusura.

```html
<button type="button" data-drawer="toggle" aria-controls="chats">Chat</button>
<sf-drawer id="chats" docked open controlled placement="inline-start" label="Chat">…</sf-drawer>
```

### Piè di pagina

Inserisci le azioni in `slot="footer"`. Restano in basso mentre il corpo scorre. I pulsanti partono dall’inizio della riga con l’azione principale seguita da «Annulla», separati da 8 px (4 in densità compatta). Per i filtri usa «Applica (N)» seguito da «Ripristina». Un’azione sul record con `data-apart` si sposta all’estremità opposta. Su telefono le azioni dividono equamente la larghezza. I divisori di intestazione e piè di pagina appaiono solo quando il contenuto scorre al di sotto della rispettiva area.

```html
<sf-drawer id="filters" heading="Filtri" size="1/2">
  …campi…
  <div slot="footer">
    <sf-button text="Applica (3)"></sf-button>
    <sf-button text="Ripristina" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-drawer>
```

:::example {id="smart-components/drawer/footer" label="Filtri e azioni nel piè di pagina" preview=sandbox}
:::

### Titoli del pannello e del contenuto

Il titolo `heading` è in grassetto, da 20 px su computer e 16 su telefono, indipendentemente dalla densità.

I titoli nei contenuti usano un livello più piccolo del titolo del pannello: rispettivamente 20 e 16 px su computer, 16 e 14 px su tablet e telefono. Nel corpo e nel piè di pagina gli `h1` hanno la dimensione di `h5`, gli `h2`–`h4` quella di `h6`. I lettori di schermo conservano i livelli semantici originali. Ordine e spaziatura distinguono le sezioni. Le dimensioni esplicite della pagina vengono rispettate.

Accanto al titolo e alla chiusura puoi inserire un’azione in `slot="header-action"`, ad esempio «Modifica». Per allinearla alla chiusura usa `size="1/3"` anche sui pulsanti `edge`. Le altre azioni vanno nel piè di pagina. Sugli schermi tattili chiusura, Indietro e azione dell’intestazione hanno un’area attiva di 44 px.

### Pulsanti sul bordo

I pulsanti nello slot `edge`, ad esempio «Apri a schermo intero» o «Copia collegamento», si dispongono all’esterno accanto alla chiusura con `close-placement="outside"`. Usano uno sfondo circolare scuro e un’icona bianca in entrambi i temi. Se lo spazio non basta, su telefono o con `size="full"`, passano nell’intestazione come normali pulsanti a icona, con la chiusura per ultima.

```html
<sf-drawer id="record" heading="Ordine 1042" size="1" close-placement="outside">
  <sf-button-icon slot="header-action" icon="edit" size="1/3" appearance="ghost"
    scheme="on-surface" aria-label="Modifica"></sf-button-icon>
  <sf-button-icon slot="edge" icon="open_in_full" size="1/3" appearance="tonal"
    scheme="on-surface" aria-label="Apri a schermo intero"></sf-button-icon>
  …
</sf-drawer>
```

### Aprire un pannello da un altro pannello

Aprendo un altro pannello dallo stesso bordo, il contenuto viene sostituito sul posto e compare la freccia Indietro. Indietro ed Esc ripristinano il contenuto precedente. Chiusura, sfondo e gesto di scorrimento chiudono l’intero pannello. Le due viste condividono lo stesso sfondo. Per un livello distinto usa l’altro bordo o una [finestra modale](/it/smart/overlays/modal/).

La demo mostra un ordine con un’azione nell’intestazione e pulsanti sul bordo. Il nome dell’azienda apre la scheda cliente nello stesso pannello.

:::example {id="smart-components/drawer/record" label="Scheda di un ordine e pannello annidato" preview=sandbox}
:::

### Allineamento fra apertura e chiusura

La chiusura si allinea al controllo di apertura quando questo identifica il pannello con `aria-controls` o `data-drawer`, si trova sullo stesso lato ed è all’estremità della propria riga, come il menu di un’intestazione. Con `inline-start` la chiusura precede il titolo; la disposizione si specchia in RTL. Se l’apertura avviene dall’altro lato, da una riga o tramite `open()`, la chiusura rimane in fondo all’intestazione. Pannelli dal basso, annidati e ancorati e pulsanti esterni mantengono la propria disposizione.

```html
<header><sf-button-icon icon="menu" aria-label="Sezioni" aria-controls="nav" data-drawer="toggle"></sf-button-icon>…</header>
<sf-drawer id="nav" placement="inline-start" heading="Sezioni">…</sf-drawer>
```

### Spaziatura di intestazione e contenuto

Titolo e corpo condividono la spaziatura orizzontale. Modificala con `gutter`, ad esempio `gutter="var(--sf-space-3)"`, o con `--sf-drawer-gutter` nel tema. Modificare soltanto il corpo disallineerebbe i contenuti. Assegna classi con `overlay-class`, `panel-class`, `header-class`, `body-class` e `close-class`. Per le variabili CSS del pannello usa `panel-style`.

### Pannello dentro un contenitore

Di norma il pannello è in fondo a `body` sopra la pagina. Dentro un elemento con `data-sf-overlay-container` resta entro i suoi limiti e ne segue l’altezza. Il contenitore riceve `contain: layout`. Anche con un pannello modale, lo scorrimento della pagina rimane disponibile. Questo rende indipendenti le aree di un editor e le demo della documentazione. L’attributo contiene anche una [finestra modale](/it/smart/overlays/modal/#finestra-dentro-un-contenitore).

```html
<div data-sf-overlay-container class="h-e6">
  <sf-drawer id="preview" open modal="false" heading="Suggerimento">…</sf-drawer>
</div>
```

La pagina imposta l’altezza del contenitore e il pannello la occupa.

### Metodi ed eventi

`open()`, `close()`, `toggle()`, `getState()` e `setState(state)` agiscono sulla stessa istanza. `sf-drawer-open` e `sf-drawer-close` sono annullabili. `sf-drawer-opened` e `sf-drawer-closed` arrivano a transizione conclusa. `drawer:ready` e `drawer:update` segnalano il rendering.

Gli eventi risalgono fino a `document`, come gli altri eventi `sf-*`. `event.detail.drawerId` identifica l’origine. `onBeforeOpen()`, `onAfterOpen()`, `onBeforeClose()` e `onAfterClose()` ascoltano solo l’istanza corrente. Un normale gestore su un pannello esterno riceve anche gli eventi dei pannelli annidati: controlla `drawerId`.

Nella demo, `unsaved` segnala modifiche da salvare. Il gestore `onBeforeClose()` impedisce la chiusura con ×, Esc o clic sullo sfondo finché non si salvano o scartano le modifiche. Il registro mostra ogni richiesta e il motivo.

:::example {id="smart-components/drawer/unsaved" label="Modifiche non salvate" preview=sandbox log="sf-drawer-close sf-drawer-closed" log_open=true}
:::

## Accessibilità

- Assegna un nome accessibile con `heading` (titolo visibile) o `label` (senza titolo).
- Il pannello modale trattiene il focus, blocca lo scorrimento della pagina e alla chiusura restituisce il focus al controllo di apertura.
- Nei pannelli non modali e ancorati Tab passa liberamente tra pannello e pagina. All’apertura il focus resta sul controllo e alla chiusura torna alla posizione precedente.
- Esc chiude il livello superiore se non è già stato gestito da un editor o da un trascinamento. Un `sf-popover` interno si chiude per primo. Calendario, elenco o suggerimento vengono chiusi singolarmente, senza perdere il testo del pannello.
- Il pulsante di chiusura ha un nome accessibile localizzato.
- Il lato segue la direzione di scrittura. Con `prefers-reduced-motion` l’animazione è disattivata.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `placement` | stringa | `right` | `left`, `right`, `inline-start`, `inline-end`, `bottom` | Bordo di apertura. I lati logici seguono la direzione di scrittura; `bottom` crea un pannello dal basso. |
| `snap` | stringa | `auto` | `auto`, `half`, `full` | Altezza a riposo del pannello dal basso: secondo contenuto, metà o tutta l’area disponibile. |
| `overlay` | booleano | vero | — | Mostra lo sfondo del pannello modale. |
| `modal` | booleano | vero | — | Con `true` oscura la pagina, trattiene il focus e blocca lo scorrimento; con `false` la pagina resta interattiva. |
| `docked` | booleano | falso | — | Riserva una colonna nel contenitore quando lo spazio basta. Il pannello diventa una regione senza sfondo modale. |
| `size` | stringa | `1` | `1/2`, `1`, `2`, `full` | Taglia esterna del pannello: 352, 416 o 512 px con testo da 16 px, oppure tutta la larghezza. Su telefono i pannelli laterali riempiono lo schermo. |
| `close-on-esc` | booleano | vero | — | Permette a Esc di chiudere il pannello superiore. |
| `close-on-overlay` | booleano | vero | — | Permette la chiusura con un clic sullo sfondo. |
| `preserve-scroll-gap` | booleano | vero | — | Compensa lo spazio della barra di scorrimento quando la pagina viene bloccata. |
| `show-close` | booleano | vero | — | Mostra il pulsante di chiusura. |
| `controlled` | booleano | falso | — | Con un controllo esterno visibile associato tramite `aria-controls`, nasconde la chiusura interna. Se il controllo esterno scompare, la chiusura interna torna visibile. |
| `close-placement` | stringa | `inside` | `inside`, `outside` | Posizione della chiusura, nell’intestazione o all’esterno quando lo spazio lo permette. |
| `heading` | stringa | vuoto | — | Titolo visibile e nome accessibile. |
| `label` | stringa | vuoto | — | Nome accessibile senza titolo visibile. |
| `close-label` | stringa | — | — | Nome accessibile del pulsante di chiusura. |
| `width` | stringa | vuoto | — | Larghezza CSS esplicita. |
| `aside-width` | stringa | vuoto | — | Larghezza della colonna aggiuntiva, sommata alla taglia del pannello entro i limiti della finestra. |
| `stack-offset` | stringa | vuoto | — | Scostamento dei pannelli sovrapposti. |
| `dock-breakpoint` | stringa | vuoto | — | Larghezza minima del contenitore per riservare lo spazio della colonna. Ha priorità sulla variabile CSS e accetta px, em o rem. |
| `block-start` | stringa | vuoto | — | Distanza dal bordo superiore per lasciare disponibile la barra dell’applicazione. |
| `gutter` | stringa | vuoto | — | Spaziatura orizzontale condivisa da titolo e corpo. |
| `z-index` | stringa | vuoto | — | Livello di sovrapposizione CSS. |
| `overlay-class` | stringa | vuoto | — | Classi dello sfondo. |
| `panel-class` | stringa | vuoto | — | Classi del pannello. |
| `panel-style` | stringa | vuoto | — | Stili e variabili CSS del pannello. |
| `header-class` | stringa | vuoto | — | Classi dell’intestazione. |
| `body-class` | stringa | vuoto | — | Classi del corpo scorrevole. |
| `close-class` | stringa | vuoto | — | Classi del pulsante di chiusura. |
| `unsaved` | booleano | falso | — | Indica modifiche non salvate e le segnala nell’evento di chiusura. Il gestore può annullare la richiesta. |
| `dismissible` | booleano | vero | — | Controlla la possibilità di chiudere con Esc, sfondo o pulsante di chiusura. |
| `open` | booleano | falso | — | Stato aperto del pannello. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `open()` | oggetto | Apre o porta in primo piano il pannello. Emette `sf-drawer-open` annullabile e poi `sf-drawer-opened`, salvo `options.emit: false`. Restituisce l’elemento. |
| `close(args?: object)` | oggetto | Chiude e restituisce il focus al controllo di apertura solo se il pannello è in primo piano. Emette `sf-drawer-close` annullabile e poi `sf-drawer-closed`, salvo `options.emit: false`. Entrambi riportano `options.reason`: `close`, `escape`, `outside`, `cancelled` o `api` (predefinito). |
| `toggle()` | oggetto | Alterna apertura e chiusura. Restituisce l’elemento. |
| `setState(state?: object)` | oggetto | Usa `open` per aprire o chiudere. Le altre chiavi diventano attributi. Restituisce l’elemento. |
| `getState()` | oggetto | Restituisce il contesto attuale del template e lo stato di apertura. |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `sf-drawer-open` solo su questa istanza e restituisce l’elemento. |
| `onAfterOpen(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `sf-drawer-opened` solo su questa istanza e restituisce l’elemento. |
| `onBeforeClose(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `sf-drawer-close` solo su questa istanza e restituisce l’elemento. |
| `onAfterClose(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `sf-drawer-closed` solo su questa istanza e restituisce l’elemento. |
| `setSnap(snap: string)` | oggetto | Imposta `auto`, `half` o `full` per il pannello dal basso. Se cambia emette `sf-drawer-snapped`. Restituisce l’elemento. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-drawer-open` | `{ drawerId: string }` | Prima dell’apertura. |
| `sf-drawer-opened` | `{ drawerId: string }` | Dopo l’apertura. |
| `sf-drawer-close` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Prima della chiusura; il gestore può annullarla. |
| `sf-drawer-closed` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Dopo la chiusura. |
| `sf-drawer-snapped` | `{ drawerId: string, snap: "auto" \| "half" \| "full" }` | Quando cambia l’altezza a riposo del pannello dal basso. |
| `drawer:ready` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | Dopo il primo rendering. |
| `drawer:update` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | Dopo ogni rendering successivo. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-drawer>`, contratto `smart.drawer`, versione `1.22.2` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale, già utilizzato nei prodotti. Può cambiare nelle versioni successive. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Pannello modale con nome accessibile. Supporta Tab, Maiusc+Tab ed Esc. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/drawer` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-drawer` |

## Vedi anche

- [Finestra modale](/it/smart/overlays/modal/) — operazione circoscritta sopra la pagina.
- [Popover](/it/smart/overlays/popover/) — superficie accanto al pulsante.
- Ricette: [Layout di amministrazione](/it/recipes/navigate/admin-frame/), [Filtri in un pannello](/it/recipes/find/filter-drawer/).
