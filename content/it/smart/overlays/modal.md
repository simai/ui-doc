---
title: "Finestra di dialogo modale"
description: "Svolgi un’operazione sopra la pagina, poi torna al punto di partenza alla chiusura della finestra."
profile: reference
---

# Finestra di dialogo modale

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.11.4]{variant=outline scheme=on-surface size=1/2}

Usa una finestra modale per un’operazione circoscritta: confermare un’azione, compilare un modulo breve o consultare un dettaglio. Finché è aperta, la pagina sottostante è inaccessibile e il focus resta nella finestra. Alla chiusura torna al controllo di partenza. L’applicazione fornisce i dati e implementa le azioni. Per un percorso lungo e autonomo usa una pagina dedicata.

La [finestra modale con classi CSS](/it/components/overlays-media/modal/) offre lo stesso componente tramite uno script che lo crea dai parametri, senza il tag `<sf-modal>`.

## Esempio

:::example {id="components/modal/smart-overview" label="Conferma in una finestra"}
:::

## Markup

Assegna un `modal-id` e un titolo, poi inserisci i contenuti negli slot. Un pulsante può aprire la finestra senza JavaScript personalizzato.

```html
<button type="button" data-sf-modal-open="confirm">Elimina</button>
<sf-modal modal-id="confirm" heading="Eliminare il progetto?" size="question">
  <p slot="content">Il progetto verrà eliminato definitivamente.</p>
  <button slot="footer" type="button" data-sf-modal-close>Annulla</button>
</sf-modal>
```

Sul controllo di apertura imposta `data-sf-modal-open` con lo stesso valore di `modal-id`. All’interno, `data-sf-modal-close` chiude questa finestra. Gli slot sono `header`, `content` e `footer`; usa `heading` per il titolo standard. Le azioni nel piè di pagina partono dall’inizio della riga: prima la principale, poi le altre e infine «Annulla» con minore evidenza. A un’azione distinta, ad esempio stampa o eliminazione, assegna `data-apart` per spostarla all’estremità opposta. Su telefono le azioni hanno la stessa larghezza e la principale resta la prima. Regola lo spazio con `--sf-modal-footer-gap` (predefinito `--sf-space-1/3`). Le utilità di `footer-class` possono modificare la disposizione.

## Varianti

### Posizione

`position` • predefinito `center` • [attributi](#attributi)

Con `center` la finestra appare al centro, con `top` in alto. Per una superficie che scorre da un bordo, compreso il bordo inferiore, usa il [pannello laterale](/it/smart/overlays/drawer/).

:::example {id="components/modal/smart-positions" label="Al centro e in alto"}
:::

### Dimensioni

`size` • predefinito `form` • [attributi](#attributi)

Scegli `question` per una domanda, `form` per un modulo di cinque-sette campi al massimo, `wide` per una tabella, un confronto o un testo lungo e `full` per occupare lo schermo. Una `width` esplicita ha la precedenza. Su telefono le finestre centrate fino alla taglia `form` diventano pannelli dal basso a tutta larghezza; una finestra `wide` o un modulo con più di tre campi occupa tutto lo schermo.

:::example {id="components/modal/smart-sizes" label="Domanda, modulo e finestra larga"}
:::

### Sfondo della finestra

`overlay-preset="default"` oscura lo sfondo in modo uniforme. Con `focus` lo sfondo diventa anche sfocato. Riserva `fullscreen` alle operazioni circoscritte che richiedono l’intera area visibile.

:::example {id="components/modal/smart-overlay" label="Sfondo oscurato e sfocato"}
:::

### Finestra nel flusso della pagina

`display="inline"` inserisce la superficie nel flusso normale. La pagina resta disponibile e non viene creato un livello separato. Il focus è libero e non viene ripristinato alla chiusura.

La finestra in linea compare subito anche senza `open`. `close()` la rimuove dalla pagina, `open()` la ripristina nello stesso punto e `toggle()` alterna i due stati. Anche il suo pulsante di chiusura, se visibile, la nasconde. Nella demo `open` è omesso.

:::example {id="components/modal/smart-inline" label="Finestra nel flusso della pagina"}
:::

## Stati

### Finestra ridotta

Con `minimizable` la finestra può essere ridotta. L’istanza resta aperta, ma il livello interattivo è nascosto. Fornisci un pulsante esterno con `data-sf-modal-show` per ripristinarla: il contenuto interno non è più accessibile.

:::example {id="components/modal/smart-minimized" label="Ridurre e ripristinare la finestra"}
:::

## Comportamento

### Chiusura

In condizioni normali puoi chiudere la finestra con Esc, il pulsante di chiusura o un clic sullo sfondo. Per i moduli valgono le regole di `close-on-overlay`. Se è necessaria una decisione, usa `dismissible="false"` e inserisci azioni chiare. Fra più finestre aperte, solo quella superiore gestisce Esc, Tab e il blocco della pagina.

### Origine del contenuto

La modalità predefinita `mode="inline"` usa gli slot. `mode="ajax"` accetta in `src` un URL o il selettore di un elemento della pagina. Il selettore non richiede una chiamata di rete. `mode="iframe"` crea un documento separato. Durante l’attesa compare un [indicatore di caricamento](/it/smart/feedback/spinner/) di taglia 3 sopra il testo localizzato. L’area ha `role="status"` e lo stesso testo come `aria-label`, così il lettore di schermo annuncia lo stato. Questo vale anche durante un precaricamento già avviato.

In caso di errore compare il messaggio della richiesta. Se non è disponibile, un testo segnala che non è stato possibile caricare il contenuto o la pagina incorporata. Si usa la [lingua della pagina](/it/guide/size-and-type/language/). Puoi registrare altre stringhe con `SF.language.register('sf-modal', …)`.

:::example {id="components/modal/smart-local-content" label="Contenuto da un elemento della pagina"}
:::

Anche il markup senza `slot` dentro `<sf-modal>` entra nella finestra, dopo lo slot `content`, come in `sf-drawer`. Ad esempio, `<sf-modal modal-id="info" heading="Informazioni"><p>…</p></sf-modal>` visualizza il paragrafo.

Per fonti remote l’applicazione stabilisce permessi, CSP, gestione degli errori e contenuti ammessi. Un documento incorporato occupa una sola fermata di Tab. Se proviene da un’altra origine, la finestra non ne legge il contenuto e mantiene il proprio pulsante di chiusura.

### Come vengono riprodotti gli slot

Quando si collega al DOM, `<sf-modal>` acquisisce elementi degli slot e contenuto senza slot e li riproduce. Una finestra modale li disegna nel contenitore separato `[data-sf-modal-portal]` in fondo a `body`, una in linea dentro il proprio elemento. Un nuovo rendering può sostituire le copie. Un riferimento ottenuto prima del rendering può quindi puntare a un nodo scollegato, il cui gestore `addEventListener` non riceverà gli eventi della finestra visibile.

Delega gli eventi: ascolta `submit` o `click` su `document` e controlla `event.target`. Per ottenere il nodo effettivamente disegnato, cercalo dopo `await modal.whenRendered()`.

:::example {id="components/modal/smart-form" label="Modulo nella finestra"}
:::

Per convalidare i campi, ascolta `focusout` e `submit` su `document` e ricava il campo dall’evento. `SF.Input.setState` aggiorna la copia visibile. Chiamando `close()` dal gestore il focus torna al controllo di apertura.

### Convalida di un modulo nella finestra

:::example {id="smart-components/modal/validation" label="Convalida dei campi"}
:::

### Personalizzare la superficie

`show-header`, `show-close`, `show-footer`, `close-on-esc`, `close-on-overlay`, `overlay`, `position`, `fullscreen`, `width` e `height` controllano aspetti indipendenti. Personalizza le parti con `root-class`, `overlay-class`, `surface-class`, `panel-class`, `header-class`, `body-class`, `content-class` e `footer-class`. Usa i token del Framework per le dimensioni. La superficie usa il raggio `--sf-radius--surface`; i pulsanti a icona per chiudere e ridurre hanno un raggio proprio.

### Finestra dentro un contenitore

Di norma la finestra viene disegnata in fondo a `body` e copre l’area visibile del browser. Se `<sf-modal>` è dentro un elemento con `data-sf-overlay-container`, sfondo e superficie vengono disegnati entro i suoi limiti. Il contenitore riceve `contain: layout` e la pagina può ancora scorrere. Questo consente a un editor o a una demo di ospitare una finestra locale. Gli esempi di modulo, origine dei contenuti e convalida usano questa tecnica. Lo stesso attributo funziona con il [pannello laterale](/it/smart/overlays/drawer/).

```html
<div data-sf-overlay-container class="h-e6">
  <sf-modal modal-id="preview" heading="Esempio">…</sf-modal>
</div>
```

Imposta nella pagina l’altezza del contenitore. La finestra ne segue i limiti.

### Metodi ed eventi

`open()`, `close()`, `toggle()`, `hide()`, `show()`, `setSrc()` e `reloadContent()` agiscono sulla stessa istanza. Gli eventi `sf-modal-open`, `sf-modal-close`, `sf-modal-minimize` e `sf-modal-expand` sono annullabili. I corrispondenti `sf-modal-opened`, `sf-modal-closed`, `sf-modal-minimized` e `sf-modal-expanded` arrivano solo a transizione accettata e conclusa. `sf-modal-content-upload` e `sf-modal-content-uploaded` segnalano il caricamento dei contenuti.

Gli eventi risalgono fino a `document`, come in `sf-drawer`. `event.detail.modalId` identifica la finestra. `modal:ready` e `modal:update` segnalano il rendering. I metodi come `onBeforeOpen()` e `onAfterOpen()` e i gestori passati a `SF.create` ricevono solo gli eventi dell’istanza. Un normale gestore su una finestra esterna può ricevere quelli delle finestre annidate: controlla `event.detail.modalId`. Il secondo argomento dei metodi accetta le opzioni di `addEventListener`. Per esempio `modal.onAfterClose(handler, {once: true})` ascolta solo la prossima chiusura.

```js
const modal = await SF.createAsync('modal', {
  modalId: 'confirm-delete',
  heading: 'Eliminare il progetto?',
  html: '<p slot="content">Il progetto e i suoi file verranno eliminati definitivamente.</p>',
  onAfterClose: () => refreshList(),
});
document.body.append(modal);
await modal.whenRendered();
modal.open();
```

## Accessibilità

- Dai alla finestra un nome accessibile con `heading` o `aria-label`. Se omessi usa il nome generico nella lingua della pagina.
- La finestra aperta ha ruolo `dialog` e `aria-modal="true"`. Tab e Maiusc+Tab restano al suo interno, mentre il resto della pagina è inaccessibile. Alla chiusura tramite pulsante, Esc o `close()`, il focus torna al controllo di apertura.
- Esc agisce sulla finestra superiore se `dismissible` e `close-on-esc` lo permettono. Se contiene un popover aperto, si chiude prima il livello più interno, ad esempio calendario o elenco. Con `dismissible="false"` fornisci azioni visibili per completare l’operazione.
- I pulsanti per chiudere e ridurre hanno nomi localizzati.
- Una finestra in linea ha ruolo `region` e non trattiene il focus.
- Il Framework non imposta automaticamente `aria-haspopup`, `aria-expanded` e `aria-controls` sul pulsante con `data-sf-modal-open`. Aggiungi gli attributi necessari, ad esempio `aria-haspopup="dialog"`.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `modal-id` | stringa | vuoto | — | Identificativo usato dai pulsanti e negli eventi. |
| `heading` | stringa | — | — | Titolo nell’intestazione standard. Se omesso usa un titolo generico localizzato. |
| `text` | stringa | vuoto | — | Testo del corpo quando non viene fornito contenuto. |
| `autoload` | booleano | falso | — | Apre una sola volta, senza animazione, subito dopo il rendering. |
| `minimizable` | booleano | falso | — | Aggiunge il pulsante per ridurre la finestra, tranne nella modalità in linea. L’istanza ridotta resta aperta ma nascosta. |
| `hide-modifier` | stringa | vuoto | — | Classi del pulsante per ridurre. |
| `overlay` | booleano | vero | — | Oscura la pagina dietro la finestra. Nella modalità in linea lo sfondo è assente. |
| `show-header` | booleano | vero | — | Mostra intestazione, titolo o slot relativo e pulsanti. |
| `show-close` | booleano | vero | — | Mostra il pulsante di chiusura se la finestra può essere chiusa. |
| `show-footer` | booleano | vero | — | Visualizza lo slot del piè di pagina. |
| `close-on-esc` | booleano | vero | — | Consente a Esc di chiudere la finestra superiore. |
| `close-on-overlay` | booleano | vero | — | Un clic sullo sfondo chiude la finestra superiore se è richiudibile e non contiene campi di un modulo. |
| `initial-focus` | stringa | `auto` | `auto`, `safe`, `first`, `panel` | Focus iniziale. `auto` dà precedenza ad `[autofocus]`, poi ad Annulla in una domanda distruttiva o in `sf-confirm`, al primo campo di un modulo e infine al pannello. `safe` preferisce l’azione sicura, `first` il primo controllo del contenuto escludendo la ×, `panel` il pannello. |
| `preserve-scroll-gap` | booleano | vero | — | Durante il blocco dello scorrimento compensa la scomparsa della barra con spaziatura alla fine della pagina. `false` conserva la spaziatura esistente. |
| `position` | stringa | `center` | `center`, `left`, `right`, `inline-start`, `inline-end`, `top`, `bottom` | Posiziona al centro o in alto. Per i bordi laterali o inferiori usa `sf-drawer`. Le vecchie posizioni funzionano fino al 1º gennaio 2027 con segnalazione in `SF.deprecations`. I vecchi pannelli laterali usano la taglia 1; quello inferiore arriva a 44rem, ha una maniglia e si chiude scorrendo verso il basso. |
| `size` | stringa | `form` | `form`, `question`, `wide`, `full`, `auto` | `form` misura 36rem (32rem in densità compatta), per circa cinque-sette campi. `question` misura 28rem (26rem compatta) e allinea titolo, contenuto e azioni all’inizio. `wide` misura 48rem (44rem compatta), `full` riempie lo schermo e `auto` è il vecchio nome della taglia predefinita. Sotto 32rem, le finestre centrate diventano pannelli a tutta larghezza con un livello di spazio sopra e pulsanti larghi uguali. Le finestre larghe e i moduli con più di tre campi occupano tutto lo schermo. `width` ha priorità. I pannelli laterali hanno una larghezza propria. |
| `mode` | stringa | `inline` | `inline`, `ajax`, `iframe` | Origine dei contenuti: slot con `inline`, URL o selettore `#id` con `ajax`, documento incorporato con `iframe`. |
| `display` | stringa | `modal` | `modal`, `inline` | `modal` apre un livello sopra la pagina. `inline` mostra una regione nel flusso normale, anche senza `open`. |
| `src` | stringa | vuoto | — | URL, o selettore di un elemento per `ajax`; URL del documento per `iframe`. |
| `preload` | booleano | vero | — | Carica `src` prima dell’apertura. Con `false` attende la prima apertura. |
| `fullscreen` | booleano | falso | — | Occupa l’intera area visibile. |
| `width` | stringa | vuoto | — | Larghezza CSS tramite `--sf-modal-width`. |
| `height` | stringa | vuoto | — | Altezza CSS tramite `--sf-modal-height`. |
| `backdrop-blur` | stringa | vuoto | — | Sfoca la pagina dietro lo sfondo. L’attributo vuoto o `true` usa `blur-type`; accetta anche `none`, `small`, `medium` o `large`. |
| `blur-type` | stringa | `medium` | `none`, `small`, `medium`, `large` | Intensità della sfocatura. |
| `overlay-preset` | stringa | `default` | `default`, `focus` | Il valore predefinito usa uno sfondo nero al 64% di opacità. `focus` aggiunge una leggera sfocatura. |
| `overlay-class` | stringa | vuoto | — | Classi dello sfondo, applicate dopo quelle predefinite. |
| `close-class` | stringa | vuoto | — | Classi del pulsante di chiusura. |
| `surface-class` | stringa | vuoto | — | Classi della superficie. |
| `surface-padding` | stringa | vuoto | — | Spaziatura interna CSS tramite `--sf-modal-surface-padding`. |
| `panel-class` | stringa | vuoto | — | Classi del pannello che contiene la superficie. |
| `header-class` | stringa | vuoto | — | Classi dell’intestazione. |
| `body-class` | stringa | vuoto | — | Classi del corpo scorrevole. |
| `content-class` | stringa | vuoto | — | Classi del contenitore del contenuto degli slot. |
| `footer-class` | stringa | vuoto | — | Classi del piè di pagina. Le utilità personalizzate prevalgono sulla disposizione predefinita. |
| `unsaved` | booleano | falso | — | Indica modifiche non salvate. Anche la modifica di un campo imposta il flag, disponibile in `detail.unsaved` di `sf-modal-close`. Se il gestore consente la chiusura, un modulo chiede conferma prima di chiudere con Esc, ×, Annulla o un clic esterno. «Non salvare» è l’azione distruttiva; «Continua a modificare» riceve il focus iniziale. L’azione principale, una risposta accettata e `close()` da codice non chiedono questa conferma. |
| `dismissible` | booleano | vero | — | Con `false` blocca Esc, clic sullo sfondo e pulsante di chiusura. Per completare il compito usa un’azione esplicita. |
| `open` | booleano | falso | — | Indica che la finestra è aperta. |
| `minimized` | booleano | falso | — | Indica che è ridotta. |
| `aria-label` | stringa | vuoto | — | Nome accessibile della finestra. |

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
| `open(args?: object\|boolean)` | oggetto | Apre o porta in primo piano un’istanza già aperta. Emette prima `sf-modal-open` annullabile e poi `sf-modal-opened`. |
| `close(args?: object)` | oggetto | Chiude dopo `sf-modal-close` annullabile, anima l’uscita, ripristina il focus ed emette `sf-modal-closed`. |
| `minimize()` | oggetto | Riduce la finestra. |
| `expand()` | oggetto | Ripristina la finestra ridotta. |
| `toggle()` | oggetto | Alterna apertura e chiusura. Restituisce l’elemento. |
| `reloadContent()` | oggetto | Cancella i contenuti remoti e ricarica `src`, anche a finestra chiusa se il precaricamento è disattivato. |
| `confirm(args?: object)` | oggetto | Esegue l’azione di conferma. |
| `getSlotHtml(name: string)` | stringa | Restituisce il markup acquisito per lo slot specificato. |
| `hide()` | oggetto | Riduce la finestra aperta passando per `sf-modal-minimize` e `sf-modal-minimized`. Non agisce in linea. |
| `show()` | oggetto | Ripristina una finestra ridotta con `sf-modal-expand` e `sf-modal-expanded`. |
| `setSrc(src: string)` | oggetto | Aggiorna `src`, interrompe il caricamento corrente e carica la nuova risorsa quando previsto. |
| `getModalRoot()` | oggetto o vuoto | Radice `.sf-modal` disegnata, altrimenti `null`. |
| `onKeyDown(event: KeyboardEvent)` | vuoto | Gestore interno della tastiera del documento. Esc agisce sulla finestra superiore e Tab gestisce il focus. |
| `resetRemoteContent()` | vuoto | Interrompe la richiesta e azzera HTML remoto, errori e stato di caricamento. |
| `clearPortal()` | vuoto | Smonta il contenuto disegnato e rimuove la radice del portale. |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `sf-modal-open` solo su questa istanza e restituisce l’elemento. |
| `onAfterOpen(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `sf-modal-opened` solo su questa istanza e restituisce l’elemento. |
| `onBeforeClose(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `sf-modal-close` solo su questa istanza e restituisce l’elemento. |
| `onAfterClose(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `sf-modal-closed` solo su questa istanza e restituisce l’elemento. |
| `onBeforeHide(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `sf-modal-minimize` solo su questa istanza e restituisce l’elemento. |
| `onAfterHide(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `sf-modal-minimized` solo su questa istanza e restituisce l’elemento. |
| `onBeforeShow(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `sf-modal-expand` solo su questa istanza e restituisce l’elemento. |
| `onAfterShow(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `sf-modal-expanded` solo su questa istanza e restituisce l’elemento. |
| `onModalReady(handler: function, options?: object\|boolean)` | oggetto | Chiama subito il gestore con `modal:ready` se il rendering è già completo; altrimenti attende il primo rendering. |
| `onModalUpdate(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `modal:update` solo su questa finestra. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-modal-open` | `{ modalId: string, phase: string }` | Prima dell’apertura. |
| `sf-modal-opened` | `{ modalId: string, phase: string }` | Dopo l’apertura. |
| `sf-modal-close` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Prima della chiusura. |
| `sf-modal-closed` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", accepted: boolean }` | Dopo la chiusura. |
| `sf-modal-minimize` | `{ modalId: string, phase: string }` | Prima della riduzione. |
| `sf-modal-minimized` | `{ modalId: string, phase: string }` | Dopo la riduzione. |
| `sf-modal-expand` | `{ modalId: string, phase: string }` | Prima del ripristino. |
| `sf-modal-expanded` | `{ modalId: string, phase: string }` | Dopo il ripristino. |
| `sf-modal-content-upload` | `{ modalId: string, src: string, remote: object }` | All’avvio del caricamento dei contenuti. |
| `sf-modal-content-uploaded` | `{ modalId: string, src: string, remote: object }` | Al termine del caricamento. |
| `modal:ready` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | Dopo il primo rendering. Risale nel DOM e attraversa lo shadow DOM. |
| `modal:update` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | Dopo i rendering successivi. Risale nel DOM e attraversa lo shadow DOM. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-modal>`, contratto `smart.modal`, versione `1.11.4` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Finestra di dialogo con nome accessibile. Tab e Maiusc+Tab percorrono i controlli. Esc chiude quando consentito. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/modal` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-modal` |

## Vedi anche

- [Pannello laterale](/it/smart/overlays/drawer/) — pannelli modali, non modali, ancorati e dal basso.
- [Popover](/it/smart/overlays/popover/) — piccola superficie accanto a un pulsante.
- [Finestra modale con classi CSS](/it/components/overlays-media/modal/) — la stessa finestra senza il tag Smart.
- Ricette: [Selezione di righe e azioni collettive](/it/recipes/remove/bulk-actions/), [Finestra con modulo](/it/recipes/edit/dialog-form/), [Eliminazione](/it/recipes/remove/delete/).
