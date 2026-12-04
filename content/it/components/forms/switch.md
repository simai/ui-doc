---
title: "Interruttore"
description: "Attiva o disattiva subito un’impostazione senza inviare un modulo."
profile: reference
---

# Interruttore

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Un interruttore applica l’impostazione appena lo si aziona. Se il valore viene inviato con il modulo dopo la conferma, usa una [casella di controllo](/it/components/forms/checkbox/).

## Esempio

:::example {id="components/switch/overview" label="Interruttore con etichetta"}
:::

## Markup

Nell’esempio il contenitore `label.sf-switch` racchiude `sf-switch-toggler` con `<input type="checkbox">` e `sf-switch-inner`, seguito da `sf-switch-container-wrap` con etichetta e descrizione.

- Il contenitore `<label class="sf-switch">` con la classe della dimensione fornisce il nome accessibile e amplia l’area cliccabile. Lo script individua gli interruttori tramite `label.sf-switch`.
- L’elemento nativo `<input type="checkbox" role="switch">` dentro `sf-switch-toggler` gestisce `name`, `value`, `checked`, `disabled`, il focus e l’invio del modulo. Il CSS lo rende trasparente ed estende l’area cliccabile a tutta la pista.
- `sf-switch-inner` è il cursore. È decorativo e riceve `aria-hidden="true"`.
- Inserisci il testo in `sf-switch-container-wrap`. L’etichetta `sf-switch-text` è annidata in `sf-switch-container` e `sf-switch-top`. Per la descrizione usa `sf-switch-description`.
- L’interruttore realizzato con le classi CSS occupa una riga di testo. Il contenitore controlla la distanza tra le righe delle impostazioni. Per ottenere la spaziatura standard (40 alla dimensione `1`, 60 con una descrizione, 32 negli spazi compatti), disponi gli [interruttori smart](/it/smart/forms/switch/) `sf-switch` in una colonna senza spazi.

:::example {id="components/switch/settings-list" label="Elenco delle impostazioni"}
:::

## Varianti

### Dimensione

`sf-switch--size-1/2`, `sf-switch--size-1`, `sf-switch--size-2` • [riferimento](#classi)

I tre livelli `sf-switch--size-1/2`, `sf-switch--size-1` e `sf-switch--size-2` corrispondono a quelli dei campi, delle caselle di controllo e dei pulsanti di opzione. La pista ha la stessa altezza della riga dell’etichetta. Usa lo stesso livello degli altri controlli del modulo.

:::example {id="components/switch/sizes" label="Dimensioni dell’interruttore"}
:::

### Lunghezza della pista

`sf-switch--short` • [riferimento](#classi)

La pista standard è larga il doppio della sua altezza. Per elenchi di impostazioni compatti usa `sf-switch--short` per ridurne la larghezza a una volta e mezza l’altezza.

:::example {id="components/switch/track" label="Pista standard e pista corta"}
:::

### Icona nel cursore

`sf-switch-icon--off`, `sf-switch-icon--on` • [riferimento](#classi)

Inserisci l’icona in `sf-switch-inner`. Non occorre un modificatore. Una sola `sf-icon` rimane visibile in entrambe le posizioni. Due icone con le classi `sf-switch-icon--off` e `sf-switch-icon--on` si alternano quando cambia lo stato dell’interruttore. Le icone sono decorative. L’etichetta dà il nome all’impostazione.

:::example {id="components/switch/icons" label="Icona nel cursore"}
:::

### Elementi del controllo

L’etichetta fornisce il nome accessibile ed è obbligatoria. Per la descrizione usa `sf-switch-description`. Per un suggerimento, aggiungi il [pulsante «?»](/it/smart/feedback/help-mark/) `sf-help-mark` dentro `sf-switch-top` accanto all’etichetta. Il pulsante apre il suggerimento senza azionare l’interruttore. Lo script collega etichetta e descrizione all’input. Imposta insieme `data-sf-switch-on-text` e `data-sf-switch-off-text` sul contenitore per mostrare una descrizione diversa a seconda dello stato.

:::example {id="components/switch/composition" label="Elementi del controllo"}
:::

### Posizione

L’ordine degli elementi dentro `<label>` determina la posizione dell’interruttore. Nei moduli si usa in genere l’inizio della riga. Per posizionarlo alla fine, ad esempio nelle impostazioni, inserisci `sf-switch-container-wrap` per primo e applica `content-main-between` al contenitore.

:::example {id="components/switch/position" label="Posizione"}
:::

## Stati

L’input nativo determina lo stato. Lo script sincronizza le classi `active` e `disabled` sul contenitore. `active` sposta il cursore e cambia le icone. Il componente gestisce il passaggio del puntatore e la pressione.

### Attivo

Con `checked` la pista assume il colore principale e il cursore si sposta verso la fine logica della riga.

:::example {id="components/switch/state-checked" label="Spento e acceso"}
:::

### Stato disabilitato

L’attributo nativo `disabled` attenua la pista, il cursore e il testo in entrambe le posizioni. L’interruttore non riceve il focus e il suo valore non viene inviato con il modulo.

:::example {id="components/switch/state-disabled" label="Interruttori disabilitati"}
:::

### Focus

Quando si raggiunge l’interruttore con Tab, `:focus-visible` disegna il contorno di focus sulla pista. Nell’esempio la classe `focus-visible` sull’input attiva lo stesso stile di `:focus-visible`.

:::example {id="components/switch/state-focus" label="Interruttore con focus"}
:::

## Accessibilità

- `role="switch"` sull’input indica che il controllo è un interruttore. Il lettore di schermo ne annuncia lo stato, attivo o disattivo.
- Usa il nome dell’impostazione come etichetta, ad esempio «Notifiche». Inseriscila nello stesso `<label>` dell’input.
- L’interruttore applica subito il nuovo valore. Se occorre confermarlo o inviarlo con il modulo, usa una casella di controllo.
- La barra spaziatrice cambia lo stato e il componente mostra il focus. In modalità colori forzati la pista e il cursore usano i colori di sistema.
- Il cursore e le icone sono nascosti alle tecnologie assistive. Lo stato è esposto dall’input.
- Con `prefers-reduced-motion` il cursore cambia posizione senza animazione. Nelle interfacce da destra a sinistra si muove in direzione opposta.

## JavaScript

`SF.Switch.setState(input, state)` modifica lo stato dell’interruttore nativo e aggiorna il contenitore.

```js
const input = document.querySelector('input[name="notifications"]');
SF.Switch.setState(input, {checked: true, disabled: false});
```

La funzione accetta solo `<input type="checkbox">` e i campi `checked` e `disabled`. Per un altro elemento restituisce `false`. Non genera l’evento `change`. Lo script rileva automaticamente il ripristino del modulo.

Il componente registra la classe `Switch`, che crea un interruttore a partire dai parametri forniti. `SF.Loader` è disponibile quando `window` riceve l’evento `sf-loader-init`. Dopo la registrazione, `SF.Loader.ready('Switch', callback)` passa la classe al callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Switch', (Switch) => {
  const control = new Switch({
    param: {name: 'autosave', title: 'Autosave', on: 'Attivo', off: 'Disattivato', size: '1'},
  });
  document.querySelector('#settings').append(control.render());
}));
```

I parametri disponibili sono `title` (o `label`), `description`, `help` (nome dell’icona del suggerimento), `size` (`1/2`, `1`, `2`), `name`, `value`, `checked`, `disabled`, più `on` e `off` da impostare insieme per le descrizioni dei due stati. Gli attributi `attrs` si applicano all’input e la classe di `attrs.class` al contenitore.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-switch` |
| Parti | `sf-switch-container`, `sf-switch-container-wrap`, `sf-switch-description`, `sf-switch-icon--off`, `sf-switch-icon--on`, `sf-switch-inner`, `sf-switch-text`, `sf-switch-toggler`, `sf-switch-top` |
| Modificatori | `sf-switch--short` |
| Dimensioni | `sf-switch--size-1`, `sf-switch--size-1/2`, `sf-switch--size-2` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-switch`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-switch-background-color` | Sfondo della pista a interruttore spento. Gli stati acceso, premuto e disabilitato hanno colori propri. | `var(--sf-surface-place)` |
| `--sf-switch-border-color` | Bordo della pista a riposo. Il passaggio del puntatore e lo stato disabilitato hanno colori propri. | `var(--sf-outline)` |
| `--sf-switch-border-width` | Spessore del bordo della pista. Il cursore mantiene la posizione perché la sua distanza è misurata dal bordo esterno. | `var(--sf-px)` |
| `--sf-switch-radius` | Raggio degli angoli della pista. | `var(--sf-radius-circle)` |
| `--sf-switch-color` | Colore dell’etichetta. Lo stato disabilitato ha un colore proprio. | `var(--sf-on-surface)` |
| `--sf-switch-gap` | Distanza tra pista ed etichetta. A tutte le dimensioni corrisponde a --sf-space-1/2 (12, oppure 8 negli spazi compatti e sui telefoni). | `var(--sf-space-1/2)` |

```css
.sf-switch {
  --sf-switch-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-switch`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-switch--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-switch--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-switch--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch--size-1/2`: `var(--sf-switch-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-switch--ratio` | `2` | `--sf-switch-toggler--width`, `--sf-switch-inner--travel` |
| `--sf-switch--seat` | `var(--sf-a2)` | `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `--sf-switch-inner--height`, `--sf-switch-inner--width` |
| `--sf-switch--track-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch.sf-switch--size-1/2`: `var(--sf-text-height-1/2)` | `--sf-switch-toggler--height`, `--sf-switch-toggler--width`, `--sf-switch-inner--height`, `--sf-switch-inner--width`, `--sf-switch-inner--travel` |
| `--sf-switch-container--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-container`: `transparent` | `background-color` |
| `--sf-switch-container--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-container`: `var(--sf-switch-color, var(--sf-on-surface))` | `color` |
| `--sf-switch-container--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch.sf-switch--size-1/2 .sf-switch-container`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-switch-container--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-container--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-container`: `var(--sf-a0)` | `gap` |
| `--sf-switch-container--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch.sf-switch--size-1/2 .sf-switch-container`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-switch-container-wrap--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-container-wrap`: `transparent` | `background-color` |
| `--sf-switch-container-wrap--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-container-wrap`: `var(--sf-space-0)` | `gap` |
| `--sf-switch-description--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-switch-description--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-switch-description--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch.sf-switch--size-1/2 .sf-switch-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-switch-description--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-description--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch.sf-switch--size-1/2 .sf-switch-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-switch-inner--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-inner`: `var(--sf-on-surface-variant)` | `background-color` |
| `--sf-switch-inner--border-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-inner`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-switch-inner--direction` | nessun valore di base; viene impostata dai modificatori, ad esempio `[dir=rtl] .sf-switch .sf-switch-inner`: `-1` | `transform` |
| `--sf-switch-inner--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-inner`: `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-switch-inner--travel` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-inner`: `0px` | `transform` |
| `--sf-switch-inner--width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-inner`: `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `width` |
| `--sf-switch-toggler--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-toggler`: `var(--sf-switch-background-color, var(--sf-surface-place))` | `--sf-icon--color`, `background-color` |
| `--sf-switch-toggler--border` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-toggler`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `border-color` |
| `--sf-switch-toggler--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-toggler`: `var(--sf-switch-border-color, var(--sf-outline))` | `border-color` |
| `--sf-switch-toggler--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-end-radius` |
| `--sf-switch-toggler--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-start-radius` |
| `--sf-switch-toggler--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-end-radius` |
| `--sf-switch-toggler--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-start-radius` |
| `--sf-switch-toggler--border-style` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-toggler`: `solid` | `border-style` |
| `--sf-switch-toggler--border-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-toggler`: `var(--sf-switch-border-width, var(--sf-px))` | `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top` |
| `--sf-switch-toggler--box-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch:has(input:not(:disabled):not(.disabled).focus-visible) .sf-switch-toggler`: `none` | `box-shadow` |
| `--sf-switch-toggler--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-toggler`: `var(--sf-switch--track-height)` | `height` |
| `--sf-switch-toggler--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-bottom` |
| `--sf-switch-toggler--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-end` |
| `--sf-switch-toggler--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-start` |
| `--sf-switch-toggler--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-top` |
| `--sf-switch-toggler--width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--track-height) * var(--sf-switch--ratio))` | `width` |
| `--sf-switch-top--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch .sf-switch-top`: `transparent` | `background-color` |
| `--sf-switch-top--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-switch.sf-switch--size-1/2 .sf-switch-top`: `var(--sf-space-1/4)` | `gap` |

## Vedi anche

- [Controllo casella](/it/components/forms/checkbox/) 
- [Commuta componente smart](/it/smart/forms/switch/) 
