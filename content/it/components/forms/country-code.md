---
title: "Prefisso internazionale"
description: "Inserimento di un numero telefonico con prefisso, bandiera e maschera del paese selezionato."
profile: reference
---

# Prefisso internazionale

:badge[sf-country-code]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

Il campo raccoglie il numero di telefono insieme al prefisso internazionale. La bandiera indica il paese, l’elenco permette di cambiarlo e la maschera formatta il numero secondo le convenzioni locali. Se accetti solo numeri di un paese già noto, basta un [campo di testo](/it/components/forms/inputs/) con maschera.

## Esempio

:::example {id="components/country-code/overview" label="Telefono con scelta del paese"}
:::

## Markup

Nell’esempio il contenitore `label.sf-country-code` racchiude l’etichetta `sf-country-code-label`, il riquadro `sf-country-code-field` con il pulsante del paese `sf-country-code-left` e `<input type="tel">`, e il suggerimento `sf-country-code-hint`.

- Applica al contenitore `<label class="sf-country-code">` la classe della dimensione e le utilità `flex flex-col`. Imposta le opzioni sullo stesso elemento mediante gli attributi `data-*`. Lo script individua i campi tramite `.sf-country-code`.
- `sf-country-code-left`, con un elemento `sf-country-code-flag-icon` vuoto e la freccia `<i class="sf-icon sf-country-code-caret">arrow_drop_down</i>`, funge da pulsante per scegliere il paese. Lo script visualizza la bandiera e assegna al pulsante il ruolo `button` e un nome accessibile.
- L’elemento nativo `<input type="tel">` conserva il numero completo di prefisso, `name` e `required`, e partecipa a `FormData`, alla convalida e al ripristino del modulo. Durante la digitazione lo script mantiene il prefisso all’inizio del valore.
- Lo script popola l’elenco `sf-country-code-list` da un repertorio di 243 paesi. I nomi seguono la lingua specificata da `data-locale` o quella della pagina.
- `data-iso2` imposta il paese iniziale tramite un codice ISO 3166-1, ad esempio `RU`. `data-max-items` determina quanti paesi del repertorio mostrare.

## Varianti

### Scegli il paese

`sf-country-code--fixed-dial-code` • [riferimento](#classi)

Con `data-multi-country="true"`, il comportamento predefinito, si apre l’elenco facendo clic sulla bandiera. Con `data-multi-country="false"` il paese è fissato da `data-iso2` o `data-dial-code`. Lo script rimuove la freccia, applica `sf-country-code--fixed-dial-code` al contenitore e rende la bandiera non interattiva. Scegli questa modalità se accetti esclusivamente i numeri di un paese.

:::example {id="components/country-code/modes" label="Scegli il paese"}
:::

Se il prefisso inserito non corrisponde ad alcun paese, lo script applica `sf-country-code--unknown` al contenitore. La bandiera lascia posto a un riquadro vuoto e il nome del pulsante segnala il prefisso sconosciuto.

### Dimensione

`sf-country-code--size-1/3`, `sf-country-code--size-1/2`, `sf-country-code--size-1`, `sf-country-code--size-2`, `sf-country-code--size-3` • [riferimento](#classi)

I cinque livelli da `sf-country-code--size-1/3` a `sf-country-code--size-3` corrispondono a quelli di un campo di testo. Il campo ha la stessa altezza di un pulsante di pari livello. La dimensione si applica insieme all’etichetta, al riquadro, alla bandiera e all’elenco.

:::example {id="components/country-code/sizes" label="Dimensioni del campo codice paese"}
:::

### Maschera

Senza maschera, il numero conserva il formato digitato. `data-use-mask="true"` usa la maschera del paese selezionato. Cambiando paese cambia la maschera, mentre le cifre già digitate vengono conservate. `data-mask-style="brackets"` mette tra parentesi il prefisso dell’operatore o della città. Per usare una maschera comune a tutti i paesi, imposta `data-mask-pattern` insieme a `data-use-country-masks="false"`.

:::example {id="components/country-code/masks" label="Campo senza maschera e con maschera del paese"}
:::

### Elenco personalizzato di paesi

Per limitare la scelta, aggiungi al contenitore un elenco `sf-country-code-list` con `sf-country-code-items` ed elementi `sf-country-code-item` dotati di `data-iso2`, `data-code` e della maschera facoltativa `data-mask-pattern`. Il testo visibile di ogni elemento ne diventa il nome accessibile. Nella maschera `0` rappresenta una cifra. Usa zeri anche per le cifre del prefisso, come nel repertorio. Lo script sostituisce ogni zero con la cifra corrispondente del numero. L’elenco limita la scelta. Spetta al server verificare che il numero appartenga a un paese ammesso.

:::example {id="components/country-code/countries" label="Elenco di due paesi"}
:::

## Stati

Il campo nativo gestisce disabilitazione e focus. La classe `error` sul contenitore indica un errore. Lo script applica `open` quando apre l’elenco. Il componente gestisce il passaggio del puntatore.

### Elenco aperto

Per aprire l’elenco fai clic sulla bandiera o premi Invio, Spazio o un tasto freccia sul pulsante del paese. Il contenitore riceve `open`. L’elenco si chiude selezionando un paese, premendo Esc, facendo clic altrove o spostando il focus fuori dal campo. Nell’esempio uno script attiva il pulsante per mostrare l’elenco aperto.

:::example {id="components/country-code/state-open" label="Elenco aperto di paesi"}
:::

### Disabilitato

L’attributo nativo `disabled` attenua il bordo, la bandiera e il testo. Lo script applica `disabled` al contenitore e disabilita il pulsante del paese.

:::example {id="components/country-code/state-disabled" label="Campo disabilitato"}
:::

### Errore

La classe `error` sul contenitore applica il colore di errore al bordo e alla riga sottostante `sf-country-code-hint`. Il suggerimento diventa così il messaggio di errore. Collegalo al campo con `aria-describedby` e imposta `aria-invalid="true"` sul campo.

:::example {id="components/country-code/state-error" label="Numero errato"}
:::

### Focus

Sia dopo un clic sia dopo Tab, il bordo del campo assume il colore di focus e uno spessore di 2 px verso l’interno. Durante la navigazione da tastiera il pulsante del paese e le voci dell’elenco hanno un proprio contorno di focus. Prova a fare clic nel campo o a raggiungerlo con Tab.

:::example {id="components/country-code/state-focus" label="Campo con focus"}
:::

## Accessibilità

- Il pulsante del paese è un `role="button"` con `aria-haspopup="listbox"`, `aria-expanded` e un nome come «Paese: Italia». L’elenco è un `role="listbox"` con voci `role="option"` dotate di `aria-selected`.
- Usa le frecce, Home e Fine per spostarti nell’elenco. Digita le prime lettere per cercare un paese. Invio o Spazio lo selezionano. Esc chiude l’elenco e riporta il focus sul pulsante.
- L’etichetta visibile fornisce il nome del campo. Lo script collega automaticamente etichetta e suggerimento al campo.
- Un campo obbligatorio con il solo prefisso è considerato vuoto. Lo script imposta un messaggio di convalida finché non compare almeno una cifra dopo il prefisso.
- L’asterisco e la freccia sono nascosti alle tecnologie assistive.

## JavaScript

La scelta del paese aggiorna il valore del campo e genera gli eventi `input` e `change`, che si propagano agli antenati. Il ripristino del modulo riporta paese e numero ai valori iniziali e chiude l’elenco senza generare altri eventi.

:::example {id="components/country-code/form" label="Nel modulo" preview=sandbox log="input change" log_console=true log_open=false}
:::

`SF.CountryCode.setState(target, state)` aggiorna il campo. `target` può essere il contenitore o un suo discendente. I campi di stato sono `value`, `disabled`, `open`, `iso2` o `dialCode` (scelta del paese). La modifica di `value` e del paese genera `input` e `change`.

:::example {id="components/country-code/set-state" label="Impostare il paese da JavaScript" preview=sandbox log="change" log_open=true}
:::

Il componente registra la classe `CountryCode`. `SF.Loader` è disponibile quando `window` riceve l’evento `sf-loader-init`. Dopo la registrazione, `SF.Loader.ready('CountryCode', callback)` passa la classe al callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('CountryCode', (CountryCode) => {
  const field = new CountryCode({
    param: {label: 'Telefonato', name: 'phone', iso2: 'RU', useMask: true, placeholder: ''},
  });
  document.querySelector('#contacts').append(field.render());
}));
```

I parametri sono `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `required`, `disabled`, `open`, `locale`, `iso2`, `dialCode`, `multiCountry`, `useMask`, `useCountryMasks`, `maskPattern`, `maskStyle` (`native` o `brackets`), `showCode`, `maxItems`, `countries` (elenco personalizzato con `iso2`, `dialCode`, `maskPattern`, `label`) e `flagBase`. La classe usa per impostazione predefinita l’etichetta `Label` e un numero russo come segnaposto. Specifica esplicitamente entrambi.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-country-code` |
| Parti | `sf-country-code-caret`, `sf-country-code-empty`, `sf-country-code-field`, `sf-country-code-flag`, `sf-country-code-flag-icon`, `sf-country-code-group`, `sf-country-code-hint`, `sf-country-code-item`, `sf-country-code-items`, `sf-country-code-label`, `sf-country-code-left`, `sf-country-code-list`, `sf-country-code-required`, `sf-country-code-search`, `sf-country-code-text` |
| Modificatori | `sf-country-code--fixed-dial-code`, `sf-country-code--unknown` |
| Dimensioni | `sf-country-code--size-1`, `sf-country-code--size-1/2`, `sf-country-code--size-1/3`, `sf-country-code--size-2`, `sf-country-code--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-country-code`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-country-code-background-color` | Riempimento del campo in stato di riposo. | `var(--sf-transparent)` |
| `--sf-country-code-border-color` | Bordo del campo a riposo. Il passaggio del puntatore, il focus e gli stati di errore e disabilitato hanno colori propri. | `var(--sf-outline)` |
| `--sf-country-code-radius` | Raggio degli angoli del campo. | `var(--sf-ui-radius-default)` |
| `--sf-country-code-color` | Colore del numero a riposo. Lo stato disabilitato ha un colore proprio. | `var(--sf-on-surface)` |
| `--sf-country-code-list-background-color` | Sfondo dell’elenco dei paesi aperto. | `var(--sf-surface-popup)` |

```css
.sf-country-code {
  --sf-country-code-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-country-code`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-country-code--flag-height` | `var(--sf-space-1)` | `--sf-country-code-flag-icon--height`, `--sf-country-code-flag-icon--width`, `--sf-icon--width`, `--sf-country-code-flag--height`, `--sf-country-code-flag--width` |
| `--sf-country-code--inset` | `var(--sf-space-1)` | `--sf-country-code-field--padding-inline-end`, `--sf-country-code-field--padding-inline-start`, `--sf-country-code--flag-height`, `padding-inline`, `--sf-country-code-item--padding-inline-start`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-field--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-country-code-field--border` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-country-code-field--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-border-color, var(--sf-outline))` | `border-color` |
| `--sf-country-code-field--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-end-radius` |
| `--sf-country-code-field--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-start-radius` |
| `--sf-country-code-field--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-end-radius` |
| `--sf-country-code-field--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-start-radius` |
| `--sf-country-code-field--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-country-code-field--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-end` |
| `--sf-country-code-field--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-start` |
| `--sf-country-code-field--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-country-code-flag--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-flag`: `transparent` | `background-color` |
| `--sf-country-code-flag--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-size-3)` | `font-size` |
| `--sf-country-code-flag--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-height-1/3)` | `height` |
| `--sf-country-code-flag--width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-size-3)` | `width` |
| `--sf-country-code-flag-icon--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-flag-icon`: `transparent` | `background-color` |
| `--sf-country-code-flag-icon--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `var(--sf-text-size-6)` | `font-size` |
| `--sf-country-code-flag-icon--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `var(--sf-country-code--flag-height)` | `height` |
| `--sf-country-code-flag-icon--opacity` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code:has(input:disabled) .sf-country-code-flag-icon`: `var(--sf-opacity-60)` | `opacity` |
| `--sf-country-code-flag-icon--width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `calc(var(--sf-country-code--flag-height) * 1.4)` | `width` |
| `--sf-country-code-hint--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-hint`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-hint--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-hint`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-hint--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-hint--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-hint`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-hint--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-input--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-field input`: `transparent` | `background-color` |
| `--sf-country-code-input--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code input`: `var(--sf-country-code-color, var(--sf-on-surface))` | `color`, `caret-color` |
| `--sf-country-code-input--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-input--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-input--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-input--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-input--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 input`: `calc(var(--sf-px) * 0)` | `padding-inline-end` |
| `--sf-country-code-input--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-space-1/4)` | `padding-inline-start` |
| `--sf-country-code-item--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-item`: `transparent` | `background-color`, `--sf-surface-place-fill` |
| `--sf-country-code-item--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-item`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-item--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-item--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-item--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-item--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-item`: `var(--sf-space-1/3)` | `gap` |
| `--sf-country-code-item--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text-height-1)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height` |
| `--sf-country-code-item--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-bottom` |
| `--sf-country-code-item--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-inline-end` |
| `--sf-country-code-item--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-inline-start` |
| `--sf-country-code-item--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-top` |
| `--sf-country-code-label--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-label`: `transparent` | `background-color` |
| `--sf-country-code-label--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-country-code-left--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-left`: `transparent` | `background-color` |
| `--sf-country-code-list--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.open .sf-country-code-list`: `var(--sf-country-code-list-background-color, var(--sf-surface-popup))` | `background-color` |
| `--sf-country-code-list--box-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.open .sf-country-code-list`: `var(--sf-shadow-overlay)` | `box-shadow` |
| `--sf-country-code-list--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-bottom` |
| `--sf-country-code-list--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-inline-end`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-list--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-inline-start`, `padding-inline`, `--sf-country-code-item--padding-inline-start` |
| `--sf-country-code-list--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-top` |
| `--sf-country-code-placeholder--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-placeholder--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-placeholder--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-placeholder--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-required--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-required`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-required--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-required--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-required--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-required--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-row--block-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1/2`: `var(--sf-ui-1/2--control-height)` | `height`, `block-size`, `max-height`, `max-block-size` |
| `--sf-country-code-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-text`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code .sf-country-code-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`: `var(--sf-text-height-1/2)` | `line-height` |

## Vedi anche

- [Campi del testo](/it/components/forms/inputs/) 
- [Flag](/it/components/content/flag/) 
- [Paese che chiama il codice componente smart](/it/smart/forms/country-code/) 
