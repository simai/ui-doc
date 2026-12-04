---
title: "Pulsanti di opzione"
description: "Permette di scegliere una sola opzione tra alternative che si escludono a vicenda."
profile: reference
---

# Pulsanti di opzione

:badge[sf-radio-button]{variant=outline scheme=on-surface size=1/2} :badge[1.6.2]{variant=outline scheme=on-surface size=1/2}

Usa i pulsanti di opzione quando vuoi mostrare tutte le alternative e consentire una sola scelta. Per opzioni indipendenti usa le [caselle di controllo](/it/components/forms/checkbox/). Per elenchi lunghi usa un elenco a discesa.

## Esempio

:::example {id="components/radio/overview" label="Gruppo di pulsanti radio"}
:::

## Markup

Nell’esempio il contenitore `label.sf-radio-button` racchiude `sf-radio-button-box` con `<input type="radio">` e `sf-radio-button-mark`, seguito da `sf-radio-button-container` con l’etichetta.

- Il contenitore `<label class="sf-radio-button">` con la classe della dimensione fornisce il nome accessibile e amplia l’area cliccabile. Lo script individua i pulsanti tramite `label.sf-radio-button`.
- L’elemento nativo `<input type="radio">` gestisce `name`, `value`, `checked`, `disabled`, il focus e l’invio del modulo. Assegna lo stesso `name` a tutti i pulsanti del gruppo. L’input deve essere figlio diretto di `sf-radio-button-box` affinché il CSS lo nasconda.
- `sf-radio-button-mark` disegna il punto dell’opzione selezionata. È decorativo e riceve `aria-hidden="true"`.
- Inserisci il testo in `sf-radio-button-container`. L’etichetta `sf-radio-button-text` può stare dentro `sf-radio-button-top` o direttamente nel contenitore. Per la descrizione usa `sf-radio-button-description`.
- Il pulsante basato sulle classi CSS occupa una riga di testo. Il contenitore stabilisce la distanza tra le righe. Per la spaziatura standard (40 alla dimensione `1`, 60 con una descrizione, 32 negli spazi compatti), usa il componente [selezione di opzioni](/it/smart/forms/input-choice/) `sf-input-choice` con `appearance="list"` o i pulsanti di opzione smart.

## Varianti

### Dimensione

`sf-radio-button--size-1/2`, `sf-radio-button--size-1`, `sf-radio-button--size-2` • [riferimento](#classi)

I tre livelli `sf-radio-button--size-1/2`, `sf-radio-button--size-1` e `sf-radio-button--size-2` si applicano contemporaneamente all’indicatore, all’etichetta e alla descrizione. Corrispondono a quelli dei campi, delle caselle di controllo e degli interruttori. Usa lo stesso livello degli altri controlli del modulo.

:::example {id="components/radio/sizes" label="Dimensioni dei pulsanti di opzione"}
:::

### Elementi del controllo

L’etichetta fornisce il nome accessibile ed è obbligatoria. Per la descrizione usa `sf-radio-button-description`. Per un suggerimento, aggiungi il [pulsante «?»](/it/smart/feedback/help-mark/) `sf-help-mark` in `sf-radio-button-top` accanto all’etichetta. Il pulsante apre il suggerimento senza cambiare la selezione. Lo script collega automaticamente etichetta e descrizione all’input.

:::example {id="components/radio/composition" label="Etichetta, descrizione e icona"}
:::

### Posizione dell'indicatore

L’ordine degli elementi in `<label>` determina la posizione dell’indicatore. Nei moduli si usa in genere l’inizio della riga. Per posizionarlo alla fine, ad esempio nelle impostazioni, inserisci `sf-radio-button-container` per primo e applica `content-main-between` al contenitore.

:::example {id="components/radio/position" label="Posizione dell'indicatore"}
:::

## Stati

L’input nativo determina lo stato. Solo l’errore richiede una classe sul contenitore. Lo script sincronizza `active` e `disabled` sul contenitore con lo stato dell’input. Il componente gestisce il passaggio del puntatore.

### Selezionato

Con `checked`, l’anello assume il colore principale e appare il punto centrale. Selezionando un pulsante si deselezionano gli altri con lo stesso `name`.

:::example {id="components/radio/state-checked" label="Non selezionata e selezionata"}
:::

### Stato disabilitato

L’attributo nativo `disabled` attenua indicatore e testo anche quando l’opzione è selezionata. Il pulsante non riceve il focus e il suo valore non viene inviato con il modulo.

:::example {id="components/radio/state-disabled" label="Pulsanti di opzione disabilitati"}
:::

### Errore

Il componente `error` sulla shell colora il bordo dell'indicatore di colore di errore. Il testo dell'errore va inserito nel commento: lo script lo collegherà automaticamente all'input. L'input riceverà `aria-invalid="true"`.

:::example {id="components/radio/state-error" label="Pulsante radio con errore"}
:::

### Focus

Al passaggio con i tasti Tab, l'indicatore riceve l'anello di focus su `:focus-visible`. Nell'esempio, il focus è indicato dalla classe `focus-visible` sull'input, che il componente CSS legge insieme a `:focus-visible`.

:::example {id="components/radio/state-focus" label="Pulsante radio con focus"}
:::

## Accessibilità

- Raggruppa le opzioni in un `<fieldset>` con `<legend>`. La legenda presenta la domanda a cui rispondono tutte le opzioni, come nell’esempio.
- L’etichetta visibile si trova all'interno dello stesso `<label>` dell'input.
- Tab porta il focus sull’opzione selezionata del gruppo. Le frecce cambiano la selezione all’interno del gruppo. È il comportamento nativo dei pulsanti con lo stesso `name`.
- Segnala l'errore per testo: un solo colore non è sufficiente.
- L’indicatore all’inizio della riga segue la direzione di scrittura. In modalità colori forzati usa i colori di sistema.

## JavaScript

`SF.Radio.setState(input, state)` modifica `checked` e `disabled` del pulsante nativo e aggiorna l’intero gruppo.

```js
const input = document.querySelector('input[name="delivery"][value="download"]');
SF.Radio.setState(input, {checked: true});
```

La funzione accetta solo `<input type="radio">` e restituisce `false` per gli altri elementi. La funzione non genera `change`. Lo script rileva automaticamente il ripristino del modulo.

Il componente registra la classe `Radio`. `SF.Loader` è disponibile quando `window` riceve l’evento `sf-loader-init`. Dopo la registrazione, `SF.Loader.ready('Radio', callback)` passa la classe al callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Radio', (Radio) => {
  const option = new Radio({param: {name: 'delivery', value: 'courier', title: 'Corriere', size: '1'}});
  document.querySelector('#delivery').append(option.render());
}));
```

I parametri sono `title`, `description`, `help` (nome dell’icona del suggerimento), `size` (`1/2`, `1`, `2`), `name`, `value`, `checked` e `disabled`. Con `type: 'font'` la classe genera un gruppo di riquadri. `count` stabilisce il numero di riquadri, `text` il modello, `value` e `description` gli array di valori e descrizioni, `checked` l’indice del riquadro selezionato. Gli attributi `attrs` si applicano all’input e la classe di `attrs.class` al contenitore.

## Classi

**`sf-radio-button`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-radio-button` |
| Parti | `sf-radio-button-box`, `sf-radio-button-container`, `sf-radio-button-description`, `sf-radio-button-mark`, `sf-radio-button-text`, `sf-radio-button-top` |
| Dimensioni | `sf-radio-button--size-1`, `sf-radio-button--size-1/2`, `sf-radio-button--size-2` |

**`sf-radio-wrap`**

| Elemento | Classi |
| :--- | :--- |

**`sf-radio-group`**

| Elemento | Classi |
| :--- | :--- |

**`sf-radio-text`**

| Elemento | Classi |
| :--- | :--- |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-radio-button`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-radio-button-background-color` | Sfondo dell’anello. Il focus ha uno sfondo proprio. | `transparent` |
| `--sf-radio-button-border-color` | Colore dell’anello per l’opzione non selezionata. La selezione, il passaggio del puntatore e gli stati di errore e disabilitato hanno colori propri. | `var(--sf-outline)` |
| `--sf-radio-button-border-width` | Spessore dell'anello. | `var(--sf-px)` |
| `--sf-radio-button-color` | Colore dell’etichetta a riposo. Lo stato disabilitato ha un colore proprio. | `var(--sf-on-surface)` |
| `--sf-radio-button-size` | Larghezza e altezza dell’anello. | `var(--sf-text-height-1)`; dipende dalla dimensione |
| `--sf-radio-button-gap` | Distanza tra il cerchio e l’etichetta. A tutte le dimensioni corrisponde a --sf-space-1/2 (12, oppure 8 negli spazi compatti e sui telefoni). | `var(--sf-space-1/2)` |
| `--sf-radio-button-checked-color` | Colore del bordo dell’anello e del punto centrale nello stato selezionato. Lo stato disabilitato ha colori propri. | `var(--sf-primary)` |
| `--sf-radio-button-invalid-border-color` | Anello del pulsante radio in caso di errore | `var(--sf-error)` |

```css
.sf-radio-button {
  --sf-radio-button-background-color: transparent;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-radio-button`, `.sf-radio-wrap`, `.sf-radio-group`, `.sf-radio-text`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-radio-button--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-wrap--type-font:hover`: `transparent` | `background-color` |
| `--sf-radio-button--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition-duration`, `transition` |
| `--sf-radio-button--easing` | `var(--sf-ease-move)` | `transition-timing-function`, `transition` |
| `--sf-radio-button--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button--size-1/2`: `var(--sf-radio-button-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-radio-button-box--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-background-color, transparent)` | `background-color` |
| `--sf-radio-button-box--border` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-box`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color`, `inset-inline-end` |
| `--sf-radio-button-box--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-radio-button-box--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-radio-button-box--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-radio-button-box--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-radio-button-box--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-radio-button-box--border-style` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-box`: `solid` | `border-style` |
| `--sf-radio-button-box--border-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-border-width, var(--sf-px))` | `border-width`, `inset-inline-end` |
| `--sf-radio-button-box--box-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button:has(input:not(:disabled):not(.disabled).focus-visible) .sf-radio-button-box`: `none` | `box-shadow` |
| `--sf-radio-button-box--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-box`: `var(--sf-a0)` | `gap` |
| `--sf-radio-button-box--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`: `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `height`, `--sf-radio-button-mark--height` |
| `--sf-radio-button-box--width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`: `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `width`, `--sf-radio-button-mark--width` |
| `--sf-radio-button-container--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-container`: `transparent` | `background-color` |
| `--sf-radio-button-description--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-radio-button-description--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-description--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-radio-button-description--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-description--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-radio-button-mark--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button:has(input:checked):not(:has(input:disabled)) .sf-radio-button-mark`: `var(--sf-radio-button-checked-color, var(--sf-primary))` | `background-color` |
| `--sf-radio-button-mark--border-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-mark`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-radio-button-mark--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`: `calc(var(--sf-radio-button-box--height) / 2)` | `height` |
| `--sf-radio-button-mark--width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`: `calc(var(--sf-radio-button-box--width) / 2)` | `width` |
| `--sf-radio-button-text--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-text`: `transparent` | `background-color` |
| `--sf-radio-button-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-text`: `var(--sf-radio-button-color, var(--sf-on-surface))` | `color` |
| `--sf-radio-button-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-radio-button-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-radio-button-top--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button .sf-radio-button-top`: `transparent` | `background-color` |
| `--sf-radio-button-top--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-top`: `var(--sf-space-1/4)` | `gap` |

## Vedi anche

- Il [controllo segmentato](/it/smart/actions/segmented/) presenta brevi alternative in riquadri affiancati, ad esempio per scegliere lo stile dei caratteri.
- [Controllo casella](/it/components/forms/checkbox/) 
- [Switch](/it/components/forms/switch/) 
- [Pulsante radio componente smart](/it/smart/forms/radio/) 
