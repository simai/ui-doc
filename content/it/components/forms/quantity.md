---
title: "Quantità"
description: "Consente di digitare un numero o di modificarlo con pulsanti a incrementi prestabiliti."
profile: reference
---

# Quantità

:badge[sf-quantity]{variant=outline scheme=on-surface size=1/2} :badge[1.10.1]{variant=outline scheme=on-surface size=1/2}

Il campo quantità accetta numeri da tastiera e offre i pulsanti «meno» e «più» per regolarli a incrementi prestabiliti. È adatto a quantità limitate come articoli, posti o partecipanti. Per il testo libero usa un [campo di testo](/it/components/forms/inputs/). Per un campo numerico senza pulsanti, con l’unità dopo il numero, usa le classi `sf-quantity--steppers-none` (riga `sf-quantity-row` e unità `sf-quantity-unit`). Il [campo quantità smart](/it/smart/forms/quantity/) può generare questa variante (`steppers="none"`). Nella modalità riga del carrello `removable`, raggiunto il minimo, al posto del «−» compare il cestino e la pagina propone l’azione «Ripristina».

## Esempio

:::example {id="components/quantity/overview" label="Campo numero posti" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Nell’esempio il contenitore `label.sf-quantity` racchiude l’etichetta `sf-quantity-label` e `sf-quantity-wrap`. Al suo interno si trovano il pulsante per diminuire, il campo nativo `<input>` e il pulsante per aumentare.

- Applica al contenitore `<label class="sf-quantity">` la classe della dimensione e le utilità `flex flex-col`. Lo script individua i campi tramite `.sf-quantity`.
- Inserisci l’etichetta `sf-quantity-text` dentro `sf-quantity-label`. L’asterisco `sf-quantity-required` indica un campo obbligatorio. Lo script collega l’etichetta al campo tramite `aria-labelledby`.
- Dei due pulsanti `sf-quantity-count`, il primo diminuisce il valore e il secondo lo aumenta. Usa pulsanti icona neutri `sf-icon-button--icon sf-icon-button--ghost sf-icon-button--on-surface sf-icon-button--on-surface-variant`, con `type="button"` e un `aria-label` specifico per ciascuno. Lo sfondo compare al passaggio del puntatore. `sf-quantity` mantiene i pulsanti un livello sotto la dimensione del campo, indipendentemente dalla classe di dimensione nel markup.
- `<input type="text">` con `inputmode="numeric"` o `"decimal"` conserva il valore e `name`. `min`, `max` e `step` impostano i limiti e il passo. Il tipo `text` consente di mostrare il numero nel formato della lingua della pagina.

## Varianti

### Dimensione

`sf-quantity--size-1/3`, `sf-quantity--size-1/2`, `sf-quantity--size-1`, `sf-quantity--size-2`, `sf-quantity--size-3` • [riferimento](#classi)

Le cinque dimensioni su computer sono 28, 32, 40, 48 e 56 px. Il campo ha la stessa altezza di un campo di testo di pari livello. La scelta si applica insieme all’etichetta, al campo e ai pulsanti.

:::example {id="components/quantity/sizes" label="Dimensioni del campo quantità"}
:::

### Larghezza

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [riferimento](#classi)

La larghezza del campo viene definita in base al valore per cui è stato progettato: `short` — 20 caratteri (livello, data, numero, codice), `medium` — 28 (nome, telefono), `long` — 44 (percorso, e-mail, indirizzo). La classe viene impostata sull'elemento campo (`.sf-quantity`): il campo non supera questa larghezza e non supera la larghezza del suo contenitore. I caratteri seguono la dimensione del testo, la densità e il telefono: 160, 224 e 652 px per testo di 16, 140, 196 e 308 px in densità compatta e su telefono. Senza classe, il campo occupa l'intera larghezza del contenitore. Il componente smart `sf-input-quantity` assegna la stessa classe attraverso la configurazione `width="short | medium | long"`, per cui la larghezza rimane costante dal primo frame.

:::example {id="components/quantity/width" label="Larghezza del campo quantità"}
:::

### Aspetto

`sf-quantity--filled` • [riferimento](#classi)

La variante predefinita ha un bordo sottile. `sf-quantity--filled` usa uno sfondo tonale senza bordo perimetrale, con una linea inferiore come `sf-input--filled`. È adatta a moduli compatti e pannelli. Lo sfondo diventa più scuro al passaggio del puntatore. Durante la digitazione compare il normale bordo. Gli stati di errore e disabilitato hanno sfondi propri. Usa una sola variante per modulo.

:::example {id="components/quantity/variants" label="Varianti con bordo e con riempimento"}
:::

### Limiti e passo

`min`, `max` e `step` sull’input determinano i limiti e il passo dei pulsanti. Raggiunto un limite, il relativo pulsante si disabilita. Quando il campo perde il focus, un valore digitato manualmente viene riportato entro l’intervallo senza arrotondarlo al passo. Un campo vuoto resta vuoto. Il numero di decimali predefinito deriva da `step`.

:::example {id="components/quantity/bounds" label="Passo intero e passo frazionario"}
:::

### Formato del numero

Il campo mostra il numero nel formato della lingua della pagina. Imposta un’altra lingua con `data-locale` nel formato `Intl.NumberFormat`. `data-precision` indica il numero di decimali e `data-grouping="false"` disabilita il raggruppamento delle cifre.

:::example {id="components/quantity/formatting" label="Formato italiano e formato inglese"}
:::

### Modalità di inserimento

Il campo elimina per impostazione predefinita i caratteri che non possono fare parte di un numero. `data-input-mode="strict"` impedisce di digitarli o incollarli. `data-allow-negative="true"` permette il segno meno e `data-allow-decimal="true"` i decimali. Senza quest’ultimo attributo i decimali sono consentiti se la precisione è maggiore di zero. `data-mask="true"` attiva la maschera numerica del Framework, che mantiene il valore tra `min` e `max` con i decimali richiesti e senza raggruppare le cifre.

:::example {id="components/quantity/input-modes" label="Inserimento rigoroso e maschera numerica"}
:::

## Stati

Gli attributi nativi dell’input determinano lo stato del campo. Solo l’errore richiede una classe sul contenitore. Lo script abilita i pulsanti in base allo stato dell’input e al valore. Il componente gestisce il passaggio del puntatore.

### Al limite minimo o massimo

A `min` il pulsante per diminuire è disabilitato. A `max` è disabilitato quello per aumentare.

:::example {id="components/quantity/state-boundary" label="Al limite minimo o massimo"}
:::

### Solo lettura

Con l’attributo nativo `readonly` il campo rimane nella sequenza di focus e il valore si può copiare. Entrambi i pulsanti sono disabilitati.

:::example {id="components/quantity/state-readonly" label="Campo di sola lettura"}
:::

### Disabilitato

L’attributo nativo `disabled` attenua il campo e disabilita entrambi i pulsanti. Il valore non viene inviato con il modulo.

:::example {id="components/quantity/state-disabled" label="Campo disabilitato"}
:::

### Errore

La classe `error` sul contenitore applica il colore di errore al bordo. I pulsanti conservano il proprio colore. Inserisci il messaggio nella riga `sf-quantity-hint-text-wrap` sotto il campo con `data-field-message="error"`. La riga assume il colore di errore. Lo script imposta `aria-invalid="true"` sull’input e lo collega al messaggio (`aria-describedby` e `aria-errormessage`). La stessa riga può mostrare una descrizione quando il valore è valido.

:::example {id="components/quantity/state-error" label="Campo con errore"}
:::

### Focus

Sia con Tab sia con un clic compare un contorno intorno al campo o al pulsante che riceve il focus. Prova a raggiungere il campo con Tab o a fare clic al suo interno.

:::example {id="components/quantity/state-focus" label="Campo con focus"}
:::

## Accessibilità

- L’etichetta visibile assegna il nome al campo. Ogni pulsante deve avere un `aria-label` che specifichi la quantità modificata, ad esempio «Riduci il numero di posti».
- Pulsanti e campo fanno parte della sequenza di focus. Si può digitare un valore o attivare un pulsante con Spazio o Invio.
- Il lettore di schermo annuncia come disabilitato il pulsante che ha raggiunto il limite. Indica i limiti nell’etichetta o nel suggerimento.
- Accompagna il colore di errore con una spiegazione testuale. L’applicazione deve convalidare il valore anche sul server.
- In modalità colori forzati il contorno di focus usa un colore di sistema.

## JavaScript

Attivando un pulsante, il valore cambia di un passo e l’input genera l’evento `change`, che si propaga agli antenati. La digitazione genera i consueti `input` e `change`. Il ripristino del modulo riporta l’input al valore iniziale, a meno che un gestore annulli il reset.

:::example {id="components/quantity/reset" label="Ripristino del modulo"}
:::

Nell’esempio la pagina ricalcola il totale dell’ordine all’evento `change`.

:::example {id="components/quantity/total" label="Totale per quantità" preview=sandbox log="change" log_open=false}
:::

Il componente registra la classe `Quantity`. `SF.Loader` è disponibile quando `window` riceve l’evento `sf-loader-init`. Dopo la registrazione, `SF.Loader.ready('Quantity', callback)` passa la classe al callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Quantity', (Quantity) => {
  const field = new Quantity({
    param: {label: 'Numero di posti', name: 'places', value: 2, min: 1, max: 10, required: false,
      decrementLabel: 'Diminuire il numero di posti', incrementLabel: 'Aumenta il numero di posti'},
  });
  document.querySelector('#order').append(field.render());
}));
```

Impostazioni: `label`, `name`, `value`, `placeholder`, `size` (`1/2`, `1`, `2`), `min`, `max`, `step`, `precision`, `grouping`, `locale`, `inputMode` (`soft` o `strict`), `allowNegative`, `allowDecimal`, `mask`, `required`, `disabled`, `readonly`, `decrementLabel`, `incrementLabel`, `decrementIcon`, `incrementIcon`. Senza parametri il campo non è obbligatorio e senza firma: imposta `label`, mentre `required` è necessario quando il valore deve essere modificato. I pulsanti si chiamano «Diminuisci valore» e «Aumenta valore» nella lingua della pagina; `decrementLabel` e `incrementLabel` specificano cosa viene modificato.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-quantity` |
| Parti | `sf-quantity-count`, `sf-quantity-hint-text-wrap`, `sf-quantity-inherited`, `sf-quantity-label`, `sf-quantity-required`, `sf-quantity-row`, `sf-quantity-text`, `sf-quantity-unit`, `sf-quantity-wrap` |
| Modificatori | `sf-quantity--filled`, `sf-quantity--steppers-none` |
| Dimensioni | `sf-quantity--size-1`, `sf-quantity--size-1/2`, `sf-quantity--size-1/3`, `sf-quantity--size-2`, `sf-quantity--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-quantity`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-quantity-background-color` | Sfondo del campo a riposo. Lo stato di errore ha uno sfondo proprio. | `var(--sf-transparent)` |
| `--sf-quantity-border-color` | Bordo del campo a riposo. Passaggio del puntatore, pressione, errore e disabilitazione hanno bordi propri. | `var(--sf-outline)` |
| `--sf-quantity-border-width` | Spessore del bordo del campo da tutte le parti. | `var(--sf-px)` |
| `--sf-quantity-radius` | Raggio degli angoli del campo. | `var(--sf-radius--ui)` |
| `--sf-quantity-color` | Colore del numero nel campo. Lo stato disabilitato ha un colore proprio. | `var(--sf-on-surface)` |
| `--sf-quantity-padding-inline` | Spazio interno prima del «−» e dopo il «+». Per impostazione predefinita è uguale allo spazio sopra e sotto i pulsanti, così la distanza dal bordo è uniforme. | `calc((var(--sf-ui-1--control-height) - var(--sf-ui-1\/2--control-height)) / 2 - var(--sf-px))`; dipende dalla dimensione |
| `--sf-quantity-padding-block` | Spazio interno sopra e sotto il contenuto. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`; dipende dalla dimensione |
| `--sf-quantity-gap` | Distanza tra i pulsanti e il numero nel componente basato sulle classi CSS. Per sf-input-quantity vale 0 e i pulsanti sono accostati al numero. | `var(--sf-space-2)` |
| `--sf-quantity-stepper-radius` | Arrotondamento dei bordi dei pulsanti «−» e «+». | `var(--sf-radius-1\/2)` |
| `--sf-quantity-invalid-border-color` | Bordo del campo in caso di errore | `var(--sf-error)` |

```css
.sf-quantity {
  --sf-quantity-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-quantity`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-quantity--inset` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`: `max(var(--sf-space-1/2), var(--sf-b2))` | `--sf-quantity--value-inset` |
| `--sf-quantity--line-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`: `min(var(--sf-quantity-radius, var(--sf-radius--ui)), var(--sf-ui-1/3--control-height) / 2)` | `--sf-quantity--value-inset` |
| `--sf-quantity--number-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1`: `calc(var(--sf-ui-1--control-height) - 2 * var(--sf-space-1/4))` | `--sf-quantity-wrap--padding-inline-end`, `--sf-quantity-wrap--padding-inline-start`, `--sf-icon-button--padding-bottom`, `--sf-icon-button--padding-inline-end`, `--sf-icon-button--padding-inline-start`, `--sf-icon-button--padding-top`, `height`, `block-size` |
| `--sf-quantity--place-variant` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-quantity-placeholder--color` |
| `--sf-quantity--value-inset` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--steppers-none:is(.sf-quantity--size-1/3, .sf-quantity--size-1/2, .sf-quantity--size-1, .sf-quantity--size-2, .sf-quantity--size-3) .sf-quantity-row > .sf-quantity-wrap`: `calc(var(--sf-quantity--inset) + max(calc(var(--sf-px) * 0), var(--sf-quantity--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-quantity-wrap--padding-inline-start`, `--sf-quantity-wrap--padding-inline-end` |
| `--sf-quantity-hint-text-wrap--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-hint-text-wrap--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-hint-text-wrap--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-input--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-wrap input`: `transparent` | `background-color` |
| `--sf-quantity-input--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity input`: `var(--sf-quantity-color, var(--sf-on-surface))` | `color` |
| `--sf-quantity-input--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-input--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-input--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-input--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-input--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-end`, `width`, `inline-size` |
| `--sf-quantity-input--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start`, `width`, `inline-size` |
| `--sf-quantity-label--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-label`: `transparent` | `background-color` |
| `--sf-quantity-label--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-quantity-placeholder--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-placeholder--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-placeholder--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-placeholder--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-required--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-required`: `var(--sf-on-surface)` | `color` |
| `--sf-quantity-required--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-required--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-required--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-required--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-text`: `var(--sf-on-surface)` | `color` |
| `--sf-quantity-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-wrap--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-quantity-wrap--block-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-ui-1--control-height)` | `height`, `block-size` |
| `--sf-quantity-wrap--border` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-quantity-wrap--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-quantity-wrap--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-quantity-wrap--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-quantity-wrap--box-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity:has(input:not(:disabled):not(.disabled):focus) .sf-quantity-wrap`: `none` | `box-shadow` |
| `--sf-quantity-wrap--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-gap, var(--sf-space-2))` | `gap` |
| `--sf-quantity-wrap--line-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--filled:not(.error):has(input:enabled:not(:-moz-read-only)) .sf-quantity-wrap`: `var(--sf-quantity-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-quantity-wrap--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-quantity-wrap--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-end`, `inset-inline-end` |
| `--sf-quantity-wrap--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-start`, `top`, `bottom`, `inset-block`, `inset-inline-start` |
| `--sf-quantity-wrap--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |

## Vedi anche

- [Campi di testo](/it/components/forms/inputs/) 
- [Pulsanti con icona](/it/components/actions/icon-buttons/)
