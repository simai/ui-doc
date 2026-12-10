---
title: "Pulsanti con icona"
description: "Avvia un'azione compatta che mostra solamente l'icona."
profile: reference
---

# Pulsanti con icona

:badge[sf-icon-button]{variant=outline scheme=on-surface size=1/2} :badge[1.22.0]{variant=outline scheme=on-surface size=1/2}

Un pulsante con icona avvia un’azione senza mostrare l’etichetta: modifica, eliminazione o apertura delle impostazioni. Usalo quando il simbolo è familiare e lo spazio è limitato. Se l’icona lascia dubbi sull’azione, scegli un [pulsante](/it/components/actions/buttons/) con testo.

## Esempio

:::example {id="components/icon-buttons/overview" label="Pulsante con icona"}
:::

## Markup

L’esempio usa un `<button type="button">` nativo con le classi del blocco `sf-icon-button`, del contenuto (`sf-icon-button--icon`), della variante (`sf-icon-button--default`), dello schema (`sf-icon-button--primary`) e della dimensione (`sf-icon-button--size-1`). All’interno inserisci l’icona `<i class="sf-icon" aria-hidden="true">`.

- `aria-label` obbligatorio: è il solo nome disponibile per il pulsante.
- I colori della variante e dello schema si applicano solo in presenza della classe di contenuto `sf-icon-button--icon` o `sf-icon-button--close`.
- L’icona segue la dimensione del pulsante. Non serve una classe di dimensione sull’icona.

## Varianti

Scegli un valore per ciascuna proprietà del pulsante: variante, schema cromatico, contenuto, dimensione, raggio e segmenti.

### Aspetto

`sf-icon-button--default`, `sf-icon-button--tonal`, `sf-icon-button--outline`, `sf-icon-button--ghost` • [riferimento](#classi)

Come per il [pulsante](/it/components/actions/buttons/), la variante indica il rilievo dell’azione: `default` per l’azione principale, `tonal` per un’azione importante ma secondaria, `outline` per un’azione secondaria e `ghost` per quella più discreta, con riempimento solo al passaggio del puntatore.

:::example {id="components/icon-buttons/variants" label="Tipi di pulsanti con icona"}
:::

### Senza sfondo

`sf-icon-button--plain` • [riferimento](#classi)

Il pulsante senza sfondo serve all’interno di un altro elemento: mostrare la password, svuotare un campo, aprire un suggerimento accanto al titolo o copiare un blocco di codice. Cambia solo il colore dell’icona: attenuato a riposo (`--sf-on-surface-variant`), normale al passaggio del puntatore (`--sf-on-surface`) e primario alla pressione o quando il pulsante a due stati è attivo (`--sf-primary`, con icona piena). L’anello di focus e l’area di attivazione corrispondono a quelli di un pulsante con icona della stessa dimensione. La variante è sempre neutra. Per azioni di pericolo o colorate usa `ghost` o `outline`. Nelle barre degli strumenti e nei pannelli usa una variante con sfondo. Nel componente smart questa variante corrisponde a `appearance="plain"`.

:::example {id="components/icon-buttons/plain" label="Pulsanti senza sfondo"}
:::

### Interruttore

`sf-icon-button--toggle` • [riferimento](#classi)

Usa questo pulsante a due stati in una fila di comandi per cambiare vista, aprire un pannello o gestire un preferito. L’icona resta a contorno in entrambi gli stati. Quando il comando è disattivato, manca il bordo e l’icona usa `--sf-on-surface-icon`; lo sfondo compare al passaggio del puntatore. Quando è attivato (`aria-pressed="true"` o `sf-icon-button--pressed`), compaiono un riempimento tenue `--sf-primary-container` e un bordo interno `--sf-primary` di 1 px senza modificare le dimensioni. Lo stato si riconosce anche senza distinguere i colori. Le classi delle altre varianti e degli schemi non agiscono su questo aspetto. Nel componente smart usa `appearance="toggle"` su [sf-button-icon](/it/smart/actions/icon-buttons/).

:::example {id="components/icon-buttons/toggle" label="Interruttori"}
:::

### Schema

`sf-icon-button--primary`, `sf-icon-button--on-surface`, `sf-icon-button--on-surface-variant`, `sf-icon-button--danger` • [riferimento](#classi)

Lo schema assegna il colore: `primary` per un’azione in evidenza, `on-surface` per una neutra, `on-surface-variant` per una neutra più discreta e `danger` per un’azione pericolosa o irreversibile, come «Elimina». In quest’ultimo caso, il pulsante apre una [finestra modale](/it/smart/overlays/modal/) per chiedere conferma. Esegui l’azione dopo la risposta. Durante l’operazione usa la classe `loading` e ometti `disabled` (vedi [Stato disabilitato](#stato-disabilitato)), così alla chiusura il focus torna al pulsante.

:::example {id="components/icon-buttons/schemes" label="Combinazioni di tipo e schema"}
:::

`on-surface-variant` usa il riempimento e il bordo di `on-surface` con l’icona in `--sf-on-surface-variant`. Al passaggio del puntatore l’icona si scurisce fino a `on-surface`. Abbina la classe a `sf-icon-button--on-surface`. Nella variante `default` l’icona conserva l’aspetto di `on-surface` per rimanere leggibile sul riempimento scuro.

| Posto | Vista e schema |
| :--- | :--- |
| Pannello dell’editor, barra degli strumenti | `ghost` + `on-surface` |
| Riga della tabella, intestazione della finestra | `ghost` + `on-surface-variant` |
| Icona nel campo, nell'intestazione, nel blocco del codice | `plain` |
| Aggiungi nella sezione superiore della lista | `default` + `primary` |
| Eliminazione di un record | `ghost` oppure `outline` + `danger`, poi conferma |

### Contenuto

`sf-icon-button--icon`, `sf-icon-button--close` • [riferimento](#classi)

`sf-icon-button--icon` è un pulsante con icona del font `sf-icon`. `sf-icon-button--close` usa il [simbolo di chiusura](/it/components/actions/close/) `sf-close` e lo colora secondo lo schema del pulsante.

:::example {id="components/icon-buttons/content" label="Icona e segno di chiusura"}
:::

### Dimensione

Le dimensioni `1/3`, `1/2`, `1`, `2` e `3` regolano insieme l’area del pulsante e quella dell’icona. Abbina la dimensione a quella degli altri pulsanti e campi sulla stessa riga.

:::example {id="components/icon-buttons/sizes" label="Dimensioni del pulsante con icona"}
:::

### Raggio

Il pulsante usa il raggio semantico dei controlli (`radius-ui`). `radius-square` rende gli angoli retti, `radius-rounded` rende il pulsante circolare. A differenza di `--sf-button-radius` nei pulsanti con testo, qui non c’è una variabile di raggio condivisa: applica la classe a ciascun pulsante con icona.

:::example {id="components/icon-buttons/radius" label="Raggio del pulsante con icona"}
:::

### Segmenti

`segment-start`, `segment-middle` e `segment-end` uniscono i pulsanti adiacenti: gli angoli interni diventano retti e i bordi condivisi vengono disegnati una sola volta. Le azioni rimangono indipendenti, ad esempio grassetto, corsivo e sottolineato. Assegna al gruppo `role="group"` e un nome accessibile comune. Il [gruppo di pulsanti](/it/components/actions/button-group/) applica automaticamente le classi dei segmenti. Per una scelta esclusiva come l’allineamento o la vista di un elenco, usa il [selettore segmentato](/it/smart/actions/segmented/).

:::example {id="components/icon-buttons/segments" label="Segmenti"}
:::

## Stati

Il pulsante gestisce automaticamente il passaggio del puntatore e la pressione.

### Stato premuto

Con `active` e `aria-pressed="true"` il pulsante a due stati mantiene l’aspetto premuto. Lo stato è previsto per i pulsanti con schema neutro: `outline` o `ghost` con `on-surface` (oppure `on-surface-variant`) e la variante senza sfondo. Nello stato premuto il riempimento primario è tenue e l’icona diventa piena (`sf-icon--filled`). In questo modo anche la forma comunica lo stato. Le varianti piena, tenue, di pericolo e primaria non cambiano con `aria-pressed`: il Framework segnala nella console che il comando non è un pulsante a due stati. Il nome accessibile rimane invariato; `aria-pressed` comunica lo stato.

:::example {id="components/icon-buttons/state-active" label="Stato premuto"}
:::

### Stato disabilitato

L’attributo nativo `disabled` attenua ogni variante e impedisce focus e attivazione. La classe `disabled` disattiva solo gli effetti di passaggio del puntatore, pressione e focus. Durante un’operazione applica `loading`, `aria-busy="true"` e `aria-disabled="true"` e comunica l’esito con un messaggio. `loading` sostituisce l’icona con un indicatore di attesa e blocca il puntatore. Il pulsante conserva il focus e può ancora essere attivato con `Enter`: nel gestore ignora quindi le pressioni finché è presente `aria-busy`. In questo caso evita l’attributo nativo `disabled`: sposterebbe il focus su `body`, rendendo impossibile ripristinarlo sul pulsante alla chiusura della finestra di conferma.

:::example {id="components/icon-buttons/state-disabled" label="Pulsanti non disponibili con icona"}
:::

### Focus

Con Tab il pulsante mostra l’anello di focus tramite `:focus-visible`. Il clic del mouse non lo mostra. Nell’esempio la classe `focus-visible` applica lo stesso stile di `:focus-visible`.

:::example {id="components/icon-buttons/state-focus" label="Pulsanti con icona in focus"}
:::

### Caricamento

Le classi `loading sf-icon-button-state-loading` mostrano un [indicatore di attesa](/it/components/feedback/spinner/) delle stesse dimensioni dell’icona e bloccano il puntatore. Il costruttore genera l’indicatore. Se scrivi il markup a mano, inseriscilo al posto dell’icona. `aria-label` conserva il nome accessibile e `aria-busy="true"` comunica l’operazione in corso. Con l’attributo nativo `disabled`, l’indicatore riprende il colore del pulsante disabilitato. Per cambiarlo imposta `--sf-loader--color`. L’[indicatore](/it/components/feedback/spinner/) è un arco. Se il sistema richiede di ridurre il movimento, compare un anello intero colorato al 32%.

:::example {id="components/icon-buttons/state-loading" label="Caricamento"}
:::

```html
<button type="button" class="sf-icon-button sf-icon-button--icon sf-icon-button--tonal sf-icon-button--primary sf-icon-button--size-1 loading sf-icon-button-state-loading" disabled aria-busy="true" aria-label="Aggiorna">
  <span class="sf-loader-container sf-loader--infinite sf-icon-button-spinner" data-infinite="true" aria-hidden="true"></span>
</button>
```

Per confrontare tutte le dimensioni con i pulsanti a riposo, vedi [Caricamento](/it/components/actions/buttons/#caricamento) nella pagina dei pulsanti.

## Accessibilità

- Usa `aria-label` per indicare l’azione e l’oggetto, ad esempio «Elimina riga».
- Icona decorativa: `aria-hidden="true"`.
- Il suggerimento `title` non sostituisce `aria-label`: non è disponibile da tastiera o su uno schermo tattile.
- Per un pulsante a due stati usa `aria-pressed`. Il colore da solo non comunica lo stato a tutti gli utenti.
- Per disabilitare il pulsante usa l’attributo nativo `disabled`.
- Nelle scritture da destra a sinistra le spaziature logiche e i bordi dei segmenti si rispecchiano.

## JavaScript

Il markup `sf-icon-button` funziona anche senza script. Il componente registra la classe `IconButtons` per costruire il pulsante dai parametri `icon`, `size`, `type` (varianti `default`, `tonal`, `outline`, `ghost`, `plain`), `scheme`, `height` (`low`, `high`, `highest`), `radius`, `disabled` e `loading` (indicatore di attesa al posto dell’icona, `aria-busy` e `disabled`). `attrs` vengono copiati sul pulsante. Il componente non emette eventi. `SF.Loader` è disponibile all’evento `sf-loader-init` su `window`; `SF.Loader.ready('IconButtons', callback)` passa la classe al callback dopo la registrazione.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('IconButtons', (IconButtons) => {
  const button = new IconButtons({
    param: {icon: 'edit', type: 'ghost', scheme: 'on-surface', size: '1'},
    attrs: {'aria-label': 'Modifica la riga'},
  });
  document.querySelector('#row-actions').append(button.render());
}));
```

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-icon-button` |
| Parti | `sf-icon-button-spinner`, `sf-icon-button-state-loading` |
| Modificatori | `sf-icon-button--close`, `sf-icon-button--danger`, `sf-icon-button--default`, `sf-icon-button--ghost`, `sf-icon-button--height-high`, `sf-icon-button--height-highest`, `sf-icon-button--height-low`, `sf-icon-button--icon`, `sf-icon-button--outline`, `sf-icon-button--plain`, `sf-icon-button--pressed`, `sf-icon-button--primary`, `sf-icon-button--toggle`, `sf-icon-button--tonal` |
| Dimensioni | `sf-icon-button--size-1`, `sf-icon-button--size-1/2`, `sf-icon-button--size-1/3`, `sf-icon-button--size-2`, `sf-icon-button--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-icon-button`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-icon-button-background-color` | Riempimento di base. Il passaggio del puntatore, la pressione, il focus e lo stato disabilitato hanno i rispettivi riempimenti. | `var(--sf-primary)`; dipende dalla variante e dallo schema cromatico |
| `--sf-icon-button-color` | Colore dell’icona e della croce a riposo. Il pulsante disabilitato usa un colore diverso. | `var(--sf-on-primary)`; dipende dalla variante e dallo schema cromatico |
| `--sf-icon-button-border-color` | Colore del bordo nello stato di base. È visibile quando lo spessore è maggiore di zero. | `transparent`; dipende dalla variante |
| `--sf-icon-button-border-width` | Spessore del bordo su tutti i lati. Nelle varianti `outline` e `surface` vale `var(--sf-px)`. | `0`; dipende dalla variante |
| `--sf-icon-button-radius` | Raggio degli angoli. | `var(--sf-radius--ui)` |
| `--sf-icon-button-padding-inline` | Spaziatura prima e dopo il simbolo. | `var(--sf-ui-1--space-y-tightness-default)`; dipende dalle dimensioni e dalla spaziatura |
| `--sf-icon-button-padding-block` | Spaziatura sopra e sotto il simbolo. | `var(--sf-ui-1--space-y-tightness-default)`; dipende dalle dimensioni e dalla spaziatura |
| `--sf-icon-button-pressed-background-color` | Riempimento del pulsante a due stati quando è attivo (`pressed`, `aria-pressed="true"`). Al passaggio del puntatore, alla pressione o nello stato disabilitato si applicano i colori dei rispettivi stati. | `var(--sf-primary-container)` |
| `--sf-icon-button-pressed-color` | Colore dell’icona quando il pulsante a due stati è attivo. | `var(--sf-on-primary-container)` |

```css
.sf-icon-button {
  --sf-icon-button-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-icon-button`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-icon-button--anchor-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button.radius-default`: `var(--sf-radius--ui)` | — |
| `--sf-icon-button--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary.sf-icon-button--icon`: `var(--sf-icon-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-icon-button--border-bottom-left-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button.segment-middle`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-icon-button--border-bottom-right-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button.segment-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-icon-button--border-bottom-width` | `var(--sf-icon-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-icon-button--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button.sf-icon-button--outline.sf-icon-button--primary.sf-icon-button--icon`: `var(--sf-icon-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-icon-button--border-inline-end-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-icon-button--border-inline-start-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-icon-button--border-style` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`: `solid` | `border-style` |
| `--sf-icon-button--border-top-left-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button.segment-middle`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-icon-button--border-top-right-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button.segment-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-icon-button--border-top-width` | `var(--sf-icon-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-icon-button--border-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`: `var(--sf-icon-button-border-width, var(--sf-px))` | `border-width` |
| `--sf-icon-button--box-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button--toggle:is(.sf-icon-button--pressed, [aria-pressed=true]):not(:disabled):not([aria-disabled=true]):not(.disabled)`: `inset 0 0 0 var(--sf-px) var(--sf-primary)` | `box-shadow` |
| `--sf-icon-button--focus-ink` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary:where(:not(.sf-icon-button--close))`: `var(--sf-on-primary)` | `--sf-icon-button--focus-inset` |
| `--sf-icon-button--focus-inset` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-icon-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-icon-button--join-ink` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary`: `var(--sf-icon-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-icon-button--on-place-ink` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button.sf-icon-button--default:is(.sf-icon-button--on-surface, .sf-icon-button--on-surface-variant, .sf-icon-button--secondary).sf-icon-button--icon`: `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-icon--color`, `--sf-icon-button--join-ink` |
| `--sf-icon-button--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom` |
| `--sf-icon-button--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-end` |
| `--sf-icon-button--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-start` |
| `--sf-icon-button--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top` |
| `--sf-icon-button--radius` | `var(--sf-icon-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-icon-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |

## Vedi anche

- [Pulsanti](/it/components/actions/buttons/)
- [Pulsante di chiusura](/it/components/actions/close/)
- [Gruppo di pulsanti](/it/components/actions/button-group/)
- [Pulsanti con icona, componente smart](/it/smart/actions/icon-buttons/)
