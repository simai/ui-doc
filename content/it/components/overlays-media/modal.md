---
title: "Finestra modale"
description: "Permette di svolgere un’attività in primo piano e di tornare alla pagina al termine."
profile: reference
---

# Finestra modale

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

Una finestra modale concentra l’attenzione su una sola attività, come confermare un’azione o compilare un breve modulo. Finché la finestra è aperta, la pagina sottostante non è accessibile. Per un processo lungo e autonomo usa una pagina dedicata. Per comunicare un messaggio senza richiedere una scelta usa una [notifica temporanea](/it/components/feedback/toast/).

## Esempio

:::example {id="components/modal/overview" label="Finestra di conferma della pubblicazione"}
:::

## Markup

Lo script del componente costruisce la finestra a partire dai parametri. Nel markup della pagina basta il pulsante che la apre. La scheda JavaScript contiene il codice dell’esempio.

- Un pulsante con `data-sf-modal-open="<id>"` apre la finestra con l’identificatore `id`. Un pulsante con `data-sf-modal-close="<id>"` al suo interno la chiude.
- La finestra comprende il blocco `sf-modal` con ruolo `dialog`, uno sfondo oscurato, un pannello e una superficie. Quest’ultima contiene l’intestazione `sf-modal-header` con il titolo `sf-modal-header-content` e il pulsante di chiusura `sf-modal-close-button`, seguita dal corpo `sf-modal-body` con un’area scorrevole.
- Passa il contenuto con `html` o `text` oppure usa nodi `contentNodes`. Per inserire le azioni nel piè di pagina usa nodi `footerNodes` e passa il contenuto in `contentNodes`. Metti l’azione principale all’inizio della riga e «Annulla» accanto, con minore risalto. La distanza tra i pulsanti è 8, oppure 4 in modalità compatta.
- La finestra al centro usa una superficie in rilievo con ombra. Il titolo precede il contenuto e la croce nell’angolo della cornice è un [pulsante di chiusura](/it/components/actions/close/).

## Varianti

### Posizione

`position` posiziona la finestra al centro (`center`, valore predefinito) o in alto (`top`). Per elementi che entrano da un bordo, compreso quello inferiore, usa il [pannello laterale](/it/smart/overlays/drawer/) `<sf-drawer>`. I nomi precedenti `left`, `right`, `inline-start`, `inline-end` e `bottom` funzionano fino al 1º gennaio 2027 e vengono registrati una sola volta in `SF.deprecations`.

:::example {id="components/modal/positions" label="Al centro e in alto"}
:::

### Sfondo

Lo sfondo predefinito è nero con opacità del 64%. È condiviso tra le finestre aperte, anche quando una si sovrappone a un’altra. `overlayPreset: 'focus'` sfoca leggermente anche la pagina. I nomi precedenti `blur: true` e i livelli `'small'`, `'medium'`, `'large'` sono supportati fino al 1º gennaio 2027. Con `overlay: false` la pagina rimane visibile senza oscuramento, ma non è accessibile finché la finestra è aperta.

:::example {id="components/modal/backdrop" label="Sfondo oscurato, sfocato o trasparente"}
:::

### Dimensione

Scegli la larghezza con `size`. Usa `question` (28rem) per una domanda, `form` (36rem, valore predefinito) per un’attività breve con un massimo di cinque–sette campi, `wide` (48rem) per letture, tabelle e confronti, o `full` per lo schermo intero. Sui telefoni con larghezza inferiore a 32rem la finestra centrale compare dal basso e occupa tutta la larghezza, con i pulsanti di azione su una riga. `wide`, `full` e i moduli con più di tre campi occupano lo schermo intero. Per dimensioni personalizzate, passa una lunghezza CSS in `width` o `height`.

:::example {id="components/modal/size" label="Finestre question, form, wide e full"}
:::

## Accessibilità

- La finestra riceve `role="dialog"` e `aria-modal="true"` e ricava il nome dal titolo `title` tramite `aria-labelledby`. Il titolo deve descrivere l’attività.
- All’apertura il focus entra nella finestra. Tab e Maiusc+Tab lo mantengono al suo interno. `aria-modal="true"` segnala ai lettori di schermo che la pagina sottostante è inaccessibile. Alla chiusura il focus torna al controllo che ha aperto la finestra.
- Chiudi la finestra premendo Esc, facendo clic sullo sfondo o usando il pulsante di chiusura. Con più finestre aperte, Esc chiude soltanto quella in primo piano.
- Il pulsante di chiusura riceve automaticamente il nome «Chiudi» nella lingua della pagina, ricavata da `lang` su `<html>` o sull’antenato più vicino.
- `unclose: true` disattiva tutte e tre le modalità di chiusura. Usalo solo quando l’utente deve prendere una decisione e inserisci nella finestra i pulsanti per completare l’attività.
- La pagina rimane ferma finché la finestra è aperta. Lo spazio della barra di scorrimento viene conservato per mantenere il contenuto nella stessa posizione.

## JavaScript

Il componente registra la classe `Modal`. `SF.Loader` è disponibile all’evento `sf-loader-init` su `window`. Dopo la registrazione, `SF.Loader.ready('Modal', callback)` passa la classe al callback. Il costruttore aggiunge subito la finestra alla pagina e la registra con `id`; da quel momento funzionano i controlli `data-sf-modal-open`.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Modal', (Modal) => {
  const modal = new Modal({
    id: 'delete-project',
    param: {title: 'Elimina progetto?', text: 'L’operazione è irreversibile.', position: 'center'},
  });
  document.querySelector('#delete').addEventListener('click', () => modal.open());
}));
```

Parametri (`param`)

| Parametro | Cosa imposta |
| :--- | :--- |
| `title`, `text`, `html` | Titolo e contenuto |
| `contentNodes`, `headerNodes`, `footerNodes` | Nodi DOM per il corpo, l’intestazione e il piè di pagina |
| `size`, `position`, `width`, `height`, `fullscreen` | Dimensioni e posizione |
| `overlay`, `overlayPreset` | Sfondo dietro la finestra. `blur` è il nome precedente della preimpostazione `focus` |
| `unclose`, `showClose`, `closeOnEsc`, `closeOnOverlay` | Modalità di chiusura |
| `container` | Blocco coperto dalla finestra, come selettore (`'#stage'`) o elemento. Vedi sotto |
| `open` | Apre la finestra subito dopo la creazione |
| `mode`, `src`, `preload` | `mode: 'ajax'` o `'iframe'` carica il contenuto dall’indirizzo `src` |
| `display: 'inline'` | Finestra nel flusso della pagina con ruolo `region`, inserita in `root`. Non oscura lo sfondo, non vincola il focus e consente lo scorrimento |
| `beforeOpen`, `afterOpen`, `beforeClose`, `afterClose` | Funzioni di callback. Restituire `false` da `before…` annulla la transizione |

**Finestra all’interno di un blocco.** Di norma la finestra copre l’intera area del browser e blocca lo scorrimento della pagina. Con `param.container` viene inserita nel blocco indicato e copre solo quell’area. Se assente, il blocco riceve l’attributo `data-sf-overlay-container` e con esso `contain: layout`. La pagina continua a scorrere. Se ometti `container` e il focus si trova in un blocco con `data-sf-overlay-container`, la finestra copre quel blocco. La scelta viene ripetuta a ogni `open()`. Quando il blocco deve rimanere lo stesso, passa `container` per renderlo indipendente dalla posizione del focus. All’esterno di questi blocchi si applica il comportamento abituale. La [finestra smart `<sf-modal>`](/it/smart/overlays/modal/#finestra-dentro-un-contenitore) segue la stessa regola.

```js
const modal = new Modal({
  id: 'preview',
  param: {container: '#editor-pane', title: 'Anteprima', text: 'Finestra limitata all’area dell’editor.'},
});
```

L’istanza espone `open({animate})`, `close()`, `toggle()`, `setSrc(url)` e `reloadContent()` per il contenuto da caricare, oltre a `setOverlay(value)` e `destroy()`. Cerca l’istanza in `Modal.registry` tramite `id`. Durante l’attesa la finestra mostra un [indicatore di caricamento](/it/components/feedback/spinner/) di livello 3 e un’etichetta nella lingua della pagina, ad esempio «Caricamento…» in italiano o «Loading…» in inglese. L’area di caricamento ha ruolo `role="status"` e la stessa etichetta in `aria-label`. Questo stato compare anche se apri la finestra mentre il precaricamento (`preload`) è in corso. Se il caricamento fallisce, la finestra mostra il testo dell’errore o «Impossibile caricare il contenuto». Per `iframe` mostra «Impossibile caricare la pagina incorporata». Le etichette provengono dal dizionario `sf-modal` ([lingua dell’interfaccia](/it/guide/size-and-type/language/)). Una sola registrazione della lingua traduce la finestra basata su classi e `<sf-modal>`.

Gli eventi vengono emessi sul blocco della finestra, risalgono nel DOM e vengono replicati su `window`. `modal:before-open` e `modal:before-close` precedono la transizione e si possono annullare con `preventDefault()` sul blocco. `modal:after-open` e `modal:after-close` seguono la transizione. `modal:before-content-upload` e `modal:after-content-upload` segnalano l’inizio e la fine del caricamento. `detail` contiene `modal`, `id` e `isOpen`.

Nell’esempio, dopo aver modificato il nome del profilo, la pagina annulla `modal:before-close` finché il nome non viene salvato. Nel frattempo il pulsante di chiusura, Esc e il clic sullo sfondo lasciano aperta la finestra.

:::example {id="components/modal/before-close" label="Finestra con modifiche non salvate" preview=sandbox log="modal:before-close modal:after-close" log_open=true}
:::

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-modal` |
| Parti | `sf-modal-close-button`, `sf-modal-close-button--inline-end`, `sf-modal-focus-guard`, `sf-modal-footer`, `sf-modal-header`, `sf-modal-header-action`, `sf-modal-header-content`, `sf-modal-hide-button`, `sf-modal-hide-button--inline-end`, `sf-modal-hide-icon`, `sf-modal-loading`, `sf-modal-skeleton`, `sf-modal-skeleton-line`, `sf-modal-spinner`, `sf-modal-surface`, `sf-modal-surface--elevated`, `sf-modal-title` |
| Modificatori | `sf-modal--inline` |
| Dimensioni | `sf-modal--size-form`, `sf-modal--size-question`, `sf-modal--size-wide` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-modal-surface`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-modal-background-color` | Sfondo del pannello. Lo sfondo che oscura la pagina ha un proprio colore. | `var(--sf-surface-popup)`; dipende da variante |
| `--sf-modal-border-color` | Colore del bordo del pannello. | `var(--sf-outline-variant, transparent)` |
| `--sf-modal-border-width` | Spessore del bordo sui quattro lati. | `var(--sf-border-width, var(--sf-px))` |
| `--sf-modal-radius` | Raggio degli angoli del pannello. A schermo intero gli angoli restano retti. | `var(--sf-radius--surface)` |
| `--sf-modal-padding-inline` | Spaziatura interna del pannello prima e dopo il contenuto. L’attributo `surface-padding` della finestra ha la precedenza. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-padding-block` | Spaziatura interna del pannello sopra e sotto il contenuto. L’attributo `surface-padding` della finestra ha la precedenza. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-gap` | Spazio tra intestazione, corpo e piè di pagina. | `var(--sf-space-1)` |
| `--sf-modal-footer-gap` | Spazio tra le azioni allineate alla fine del piè di pagina. | `var(--sf-gap--actions)` |

```css
.sf-modal-surface {
  --sf-modal-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-modal`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-modal--body-inset` | nessun valore di base; viene impostata dai modificatori, ad esempio `[data-sf-modal-surface]`: `var(--sf-focus-room)` | `--sf-modal--body-outset`, `padding`, `--sf-modal--padding-end`, `--sf-modal-surface-padding`, `--sf-modal-surface-gap`, `padding-inline`, `gap`, `padding-bottom`, `padding-block-end`, `padding-block`, `margin-bottom`, `margin-block-end` |
| `--sf-modal--body-outset` | nessun valore di base; viene impostata dai modificatori, ad esempio `[data-sf-modal-surface]`: `0` | `margin-left`, `margin-right`, `margin-inline` |
| `--sf-modal--frame` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-surface`: `var(--sf-space-2)` | `margin-top`, `margin-block`, `--sf-bar--inset`, `margin-inline`, `margin-block-start`, `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `--sf-modal-surface-padding`, `padding-top`, `padding-block-start`, `padding-inline`, `padding-bottom`, `padding-block-end`, `padding-block`, `padding-inline-end`, `padding-inline-start`, `--sf-modal--body-outset`, `--sf-modal--question-block`, `--sf-modal--question-inline`, `--sf-modal--padding-end`, `padding` |
| `--sf-modal--frame-block` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-surface`: `var(--sf-modal-padding-block, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `margin-top`, `margin-block-start`, `--sf-modal-surface-padding`, `--sf-modal--question-block` |
| `--sf-modal--frame-inline` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-surface`: `var(--sf-modal-padding-inline, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `--sf-bar--inset`, `margin-left`, `margin-right`, `margin-inline`, `--sf-modal-surface-padding`, `--sf-modal--body-outset`, `--sf-modal--question-inline`, `padding` |
| `--sf-modal--padding-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal--size-question [data-sf-modal-surface]`: `max(0px, calc(var(--sf-modal--question-block) - var(--sf-modal--body-inset)))` | `padding-bottom`, `padding-block-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-block` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-block)` | `--sf-modal--padding-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-inline` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-inline)` | `--sf-modal-surface-padding` |
| `--sf-modal-close-right` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-close-button`: `var(--sf-space-1/3)` | `inset-inline-end` |
| `--sf-modal-close-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-close-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-header-gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-header`: `var(--sf-space-1)` | `gap` |
| `--sf-modal-hide-right` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-hide-button`: `var(--sf-space-2)` | `inset-inline-end` |
| `--sf-modal-hide-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-hide-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-iframe-min-height` | `var(--sf-g2)` | — |
| `--sf-modal-overlay-background` | `var(--sf-scrim-color)` | `background-color` |
| `--sf-modal-overlay-opacity` | `var(--sf-scrim-opacity, 1)` | `opacity` |
| `--sf-modal-skeleton--bar` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-skeleton`: `calc(var(--sf-text-size-1) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-block-start` |
| `--sf-modal-surface-bg` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-surface`: `var(--sf-modal-background-color, var(--sf-surface-area))` | `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-modal-surface-border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-surface`: `var(--sf-modal-border-color, var(--sf-outline-variant, transparent))` | `border` |
| `--sf-modal-surface-border-style` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-surface`: `solid` | `border` |
| `--sf-modal-surface-border-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-surface`: `var(--sf-modal-border-width, var(--sf-border-width, var(--sf-px)))` | `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `border` |
| `--sf-modal-surface-gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-surface`: `var(--sf-modal-gap, var(--sf-space-1))` | `margin-bottom`, `margin-block`, `gap` |
| `--sf-modal-surface-padding` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-surface`: `var(--sf-modal--frame-block) var(--sf-modal--frame-inline)` | `padding` |
| `--sf-modal-surface-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-surface`: `var(--sf-modal-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-modal-surface-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-modal-surface`: `var(--sf-shadow-flat)` | `box-shadow` |

## Vedi anche

- [Finestra modale smart](/it/smart/overlays/modal/)
- [Notifiche a comparsa](/it/components/feedback/toast/)
