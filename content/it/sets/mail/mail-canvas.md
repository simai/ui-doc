---
title: "Area di lavoro dell’email"
description: "Il componente mostra il messaggio in composizione e permette di selezionare i blocchi nell’area di lavoro."
---

# Area di lavoro dell’email

:badge[sf-mail-canvas]{variant=outline scheme=on-surface size=1/2} :badge[1.1.10]{variant=outline scheme=on-surface size=1/2}

L’area di lavoro mostra l’e-mail come apparirà ai destinatari. Comprende un’anteprima in un riquadro che impedisce l’esecuzione di script, un selettore della larghezza e avvisi per un’anteprima non aggiornata o un’e-mail troppo pesante. Sopra l’anteprima appaiono i contorni dei blocchi, una barra delle azioni e un albero navigabile da tastiera. L’applicazione fornisce l’HTML renderizzato e i relativi dati. L’area di lavoro comunica le azioni dell’utente. Posizionala al centro dell’editor di e-mail.

**Componente del set `mail`.** Il componente è distribuito con [SIMAI Mail](/it/sets/mail/) (`simai/ui-mail`, pacchetto npm `@simai-studio/mail`) e usa la licenza [Pro](/it/sets/licence/). Le versioni dei componenti inclusi nella release si trovano in [Posta](/it/sets/mail/#release-del-set).

## Esempio

:::example {id="smart-components/mail-canvas/overview" label="Email a diverse larghezze 600"}
:::

Questi esempi vengono eseguiti nella sandbox della documentazione. La sua cornice annidata non può accedere al documento di posta elettronica, quindi gli esempi omettono la selezione dei blocchi e i contorni sovrapposti. Entrambi appaiono automaticamente nell’applicazione.

## Markup

Il markup ha bisogno solo del tag e dei suoi attributi. Uno script fornisce dati nella lingua dell’utente attraverso le proprietà.

## Varianti

### Larghezza di uno smartphone

:::example {id="smart-components/mail-canvas/phone" label="Larghezza di uno smartphone"}
:::

### Avvisi: email obsoleta e di grandi dimensioni

:::example {id="smart-components/mail-canvas/notes" label="Avvisi: email obsoleta e di grandi dimensioni"}
:::

## Comportamento

### Dati

```js
canvas.setAttribute('mark-attribute', 'data-ui-mail-block');
canvas.setAttribute('box-attribute', 'data-ui-mail-box');
canvas.setAttribute('paper', '.email');
canvas.widths = [
  {value: '600', label: 'Computer 600', icon: 'desktop_windows', frame: 680},
  {value: '375', label: 'Telefono 375', icon: 'smartphone'},
  {value: '320', label: 'Stretto 320', icon: 'phone_iphone'},
];
canvas.setAttribute('width', '600');
canvas.items = [
  {id: 'b1', label: 'Intestazione · Logo'},
  {id: 'b2', label: 'Titolo'},
];
canvas.actions = [{id: 'up', label: 'Sposta in alto'}, {id: 'remove', label: 'Elimina'}];
canvas.setAttribute('selected', 'b2');
canvas.html = renderedLetter;
```

| Personalizzazione | Significato |
|:---|:---|
| `html` | Invia un’email HTML come stringa. Imposta la proprietà. L’attributo viene letto fino all’assegnazione della proprietà. |
| `mark-attribute` | Attributo che contrassegna un blocco nell’e-mail. Defaults to  `data-block`. Il suo valore è  `id`  dell’elemento. |
| `box-attribute` | Attribuire la marcatura della casella all’interno di un blocco che la sovrapposizione delinea. Se vuoto, la sovrapposizione delinea il blocco stesso. |
| `paper` | Selettore per la carta di posta elettronica all’interno del frame. La carta proietta un’ombra quando il frame è più ampio dell’email. |
| `widths`, `width` | Larghezza disponibile  `{value, label, icon, frame, icon-only, aria-label}`  e larghezza corrente. Impostare  `frame`  se la larghezza del telaio differisce da  `value`. |
| `selected` | Blocco selezionato. Un valore vuoto cancella la selezione. |
| `stale` | Mostra l’avviso di anteprima obsoleto e mantieni l’anteprima esistente. |
| `weight` | Avviso di dimensione:  `{bytes, max}`  in kilobyte. Un valore vuoto nasconde l’avviso. |
| `items` | Oggetti e-mail esposti alla sovrapposizione:  `{id, label, kind, parent, editable, rect}`. |
| `actions` | Barra degli strumenti dei blocchi selezionata: fino a 16 azioni a forma di  `{id, label, icon, shortcut, disabled, tone}`. Vedere la documentazione  `sf-editor-overlay`. |
| `accepts` | Gruppi separati da spazio  `sf-sortable`  i cui elementi possono essere lasciati cadere nell’e-mail. |
| `overlay-target` | Il  `id`  di una sovrapposizione che l’host ha posizionato altrove nella pagina. |

L’host fornisce  `widths`  e le loro etichette e decide se un pulsante del telefono utilizza solo un’icona ( `icon-only` ). L’etichetta del fotogramma, le notifiche e i nomi di sovrapposizione provengono dalle risorse  `lang/`  del componente nella lingua della pagina.

### L’email come contenuto non attendibile

Il frame ha solo  `sandbox="allow-same-origin"`. Gli script di posta elettronica non possono essere eseguiti o raggiungere la pagina. La pagina può leggere l’email per misurarla e contrassegnarla. Una sonda verifica questo comportamento. Un segno conta come blocco solo quando il suo  `id`  è in  `items`, quindi l’email non può fornire una selezione arbitraria all’host.

L’host controlla lo stile delle email tramite  `html`, incluso lo sfondo e l’imbottitura del blocco. Il componente aggiunge un foglio di stile al riquadro per il puntatore su un blocco e l’ombra della carta. I contorni sovrapposti segnano l’hover e la selezione senza colorare l’email o modificarne l’aspetto. La selezione di un blocco non ricarica l’email.

### Aggiornamento dell’email blocco per blocco

Nuovo  `html`  aggiorna il documento del frame in posizione. Il componente trova i blocchi da  `mark-attribute`, li sposta secondo necessità e lascia i blocchi invariati da solo. Il frame mantiene la sua posizione di scorrimento senza ricaricare o sfarfallare e sposta i blocchi animati in posizione. Solo una modifica all’intestazione del documento (doctype,  `<html>`  attributi, o  `<head>` ) richiede una riscrittura completa. Il testo attualmente modificato nell’e-mail rimane intatto.

### Ultima anteprima valida

Un valore `html` vuoto lascia l’anteprima invariata. Dopo una riscrittura completa, mentre il nuovo documento viene caricato, resta visibile l’immagine precedente e l’elemento espone `data-sf-drawing`. `stale` mostra solo un avviso: se il rendering non riesce, l’applicazione omette il nuovo `html`. La posizione di scorrimento si mantiene durante il rendering e al cambio di larghezza. Per svuotare l’area di lavoro, passa una stringa contenente un documento vuoto.

### Eventi

| Evento | Quando | `detail` |
|:---|:---|:---|
| `sf-mail-canvas-select` | Fare clic su un blocco o sullo spazio intorno ad esso o selezionare nell’albero sovrapposti. Una selezione vuota  `id`  cancella. | `{ids, id}` |
| `sf-mail-canvas-hover` | Il puntatore si è spostato su un blocco diverso. Un vuoto  `id`  significa che nessun blocco è sotto di esso. | `{id}` |
| `change` | L’utente ha cambiato larghezza. Il componente ha già applicato la nuova larghezza. | `{value, previous}` |
| `sf-mail-canvas-apply` | Scegliere un’azione della barra degli strumenti. | `{action, scope, ids}` |
| `sf-mail-canvas-insert` | Selezionare + nell’e-mail o rilasciare un elemento da un gruppo in  `accepts`. | `{parent, slot, index, item, from, mode}` |
| `sf-mail-canvas-move` | Spostare un nodo con la maniglia di sovrapposizione. | `{ids, id, parent, position, slot}` |
| `sf-mail-canvas-edit` | Modificare il testo direttamente nell’e-mail. Annullare l’evento ripristina il testo precedente. | `{id, value, previous}` |
| `sf-mail-canvas-draw` | La nuova email è stata caricata o patchata. Il frame deve ancora essere misurato. | `{}` |

Su  `draw`, l’host può regolare il documento attraverso  `canvas.frameDocument`  prima che l’altezza del fotogramma venga misurata. Gli eventi della sovrapposizione continuano a bolle. Ascolta gli eventi del componente tela.

### Azioni

| Azione | Funzione | Risposta |
|:---|:---|:---|
| `select {id}` | Selezionare come da un clic. Omettere  `id`  per cancellare la selezione. | `applied`; `refused unknown` |
| `set-width {value}` | Cambiare la larghezza come dal suo pulsante. | `applied`; `refused unknown`, `unchanged` |
| `reveal {id}` | Portare un blocco in vista. Senza  `id`, rivelare il blocco selezionato. | `applied`; `refused unknown`, `unchanged` |
| `refresh` | Rimisurare il frame e aggiornare la sovrapposizione, ad esempio dopo un  `transform`  su un antenato. | `applied` |

I Getters espongono il frame ( `canvas.frame` ), il suo documento ( `canvas.frameDocument` ), e la sovrapposizione ( `canvas.overlay` ) per  `setDropFilter`,  `setMessages`,  `setInsertionTarget`  e  `edit`.

### Posizione del livello sovrapposto

La sovrapposizione incorporata si trova all’interno della regione di scorrimento prima del frame, quindi i contorni e la barra degli strumenti scorrono con l’e-mail. Lo spazio sopra l’e-mail consente alla barra degli strumenti di sedersi sopra anche il primo blocco. Un antenato con  `contain: layout`  non interferisce.

Una sovrapposizione altrove nella pagina traccia lo scorrimento di uno script, con un ritardo di un frame. Utilizzare  `overlay-target`  solo se la sovrapposizione deve vivere al di fuori del componente.

```html
<main>
  <sf-mail-canvas overlay-target="canvas-overlay"></sf-mail-canvas>
</main>
<section aria-label="Livello dell’editor sopra l’email">
  <sf-editor-overlay id="canvas-overlay" label="Anteprima"></sf-editor-overlay>
</section>
```

Con  `overlay-target`, il componente omette la sovrapposizione incorporata. Collega la sovrapposizione dell’host al frame, fornisce i suoi nodi, azioni e selezione e inoltra i suoi eventi come eventi di tela. Se la pagina non ha corrispondenza  `id`, il componente registra un avviso e guarda di nuovo sul rendering successivo.

## Accessibilità

Il selettore di larghezza viene prima nell’ordine Tab, quindi nell’albero di sovrapposizione. I collegamenti fotogramma e email vengono saltati. L’albero e la barra degli strumenti utilizzano i tasti  `sf-editor-overlay`  (vedi la sua documentazione): frecce, Home e End, Enter per raggiungere la barra degli strumenti o modificare e Escape. Dopo aver fatto clic sull’e-mail, questi tasti funzionano anche all’interno del frame. L’avviso di dimensione è una regione di stato. Il fotogramma e la sovrapposizione hanno nomi nella lingua della pagina.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `html` | stringa | vuoto | — | Rendered email come stringa HTML. Un valore vuoto conserva l’ultima anteprima riuscita. |
| `selected` | stringa | vuoto | — | Blocco selezionato. Un valore vuoto cancella la selezione. |
| `width` | stringa | vuoto | — | Larghezza corrente per valore. Un valore vuoto o sconosciuto utilizza la prima voce in larghezze. Il componente lo aggiorna quando l’utente fa clic su una larghezza. |
| `stale` | booleano | no | — | Contrassegnare l’anteprima come obsoleta. L’anteprima rimane visibile. |
| `accepts` | stringa | vuoto | — | Gruppi separati da spazi  sf-sortable  i cui elementi possono essere lasciati cadere nell’e-mail (accetta la sovrapposizione). |
| `mark-attribute` | stringa | `data-block` | — | Attributo che contrassegna un blocco. Il suo valore è l’id dell’elemento. Il nome deve iniziare con data-. |
| `box-attribute` | stringa | vuoto | — | Se vuoto, utilizzare il blocco stesso. Usare un nome di attributo  `data-`. |
| `paper` | stringa | vuoto | — | Selettore per la carta di posta elettronica all’interno del telaio. La carta proietta un’ombra quando il telaio è più largo dell’e-mail. Altrimenti il telaio proietta l’ombra. |
| `overlay-target` | stringa | vuoto | — | L’id di un  sf-editor-overlay  l’applicazione si trova altrove nella pagina al di fuori di un antenato con contenuto (simai/ui-source — 58). Se vuoto, la sovrapposizione vive nel markup del componente. |
| `widths` | elenco di oggetti | `[]` | — | Le larghezze proposte nel formato `sf-segmented`: `{value, label, icon, icon-only, aria-label}`. `value` – larghezza del testo; `frame` – larghezza del bordo in pixel, se diversa da `value`. Vuoto = assenza del pulsante, il bordo occupa tutto lo spazio. |
| `weight` | oggetto | `{}` | — | Dimensione HTML e-mail, — bytes, max — in kilobytes, per l’avviso quando l’e-mail si avvicina alla soglia di ritaglio. Se vuoto, non viene visualizzato alcun avviso. |
| `items` | elenco di oggetti | `[]` | — | Sovrapposizione di elementi che definiscono quali nodi di posta elettronica sono blocchi: — id, etichetta, tipo, genitore, modificabile, retto —. Un segno senza un ID corrispondente viene ignorato. |
| `actions` | elenco di oggetti | `[]` | — | Fino a 16 azioni della barra degli strumenti per il blocco selezionato, ciascuna  `{id, label, icon, shortcut, disabled, tone}`. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `select(id: any)` | oggetto | Selezionare un blocco come da un clic. Omettere id per cancellare la selezione. Restituisce rifiutato sconosciuto se il blocco è assente dagli elementi. |
| `setWidth(value: string)` | oggetto | Restituisce un valore sconosciuto se la larghezza non è disponibile o è invariata se è già selezionata. |
| `reveal(id: any)` | oggetto | Portare un blocco in vista, in modo predefinito al blocco selezionato quando l’id viene omesso. Restituisce rifiutato sconosciuto o invariato se già visibile. |
| `refresh()` | oggetto | Rimisurare il frame e aggiornare la sovrapposizione dopo un cambiamento non riportato, ad esempio una trasformazione su un antenato. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [dizionario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Il modello dei componenti](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-mail-canvas-select` | `{ ids: array, id: any }` | Blocco selezionato: — ids, id —. Un id vuoto significa nessuna selezione. |
| `sf-mail-canvas-hover` | `{ id: any }` | Puntatore su un blocco: — id —. Un id vuoto significa che nessun blocco è sotto il puntatore. |
| `change` | `{ value: string, previous: string }` | La larghezza è cambiata: — valore, precedente —. |
| `sf-mail-canvas-apply` | `{ action: string, scope: any, ids: array }` | Azione della barra degli strumenti scelta per il blocco: — action, scope, ids —. |
| `sf-mail-canvas-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy" }` | Blocco richiesto in una posizione: — parente, slot, indice, elemento, da, modalità —. |
| `sf-mail-canvas-move` | `{ ids: array, id: any, parent: any, position: number, slot: string }` | Spostare il blocco in una posizione: — ids, id, genitore, posizione, slot —. |
| `sf-mail-canvas-edit` | `{ id: any, value: string, previous: string }` | Testo nodo modificato: — id, valore, precedente —. Annulla per ripristinare il testo precedente. |
| `sf-mail-canvas-draw` | oggetto vuoto | Il frame contiene una nuova email che deve ancora essere misurata. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-mail-canvas>`, contratto `smart.mail-canvas`, versione `1.1.10` |
| Distribuzione | `mail`  pacchetto ( `SF_BOOT_CONFIG.packages.mail` ) |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Accessibilità | Il componente fornisce il proprio nome. Controlli della tastiera:  `Tab`,  `↑`,  `↓`,  `←`,  `→`,  `Home`,  `End`,  `Enter`,  `Esc`. |
| Origine | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas` |
| Regola delle classi | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas/rule.js#name=cl-mail-canvas` |
