---
title: "Area di testo"
description: "Accetta commenti, descrizioni e altri testi su più righe."
profile: reference
---

# Area di testo

:badge[sf-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.9.2]{variant=outline scheme=on-surface size=1/2}

Usa un’area di testo per commenti, descrizioni o altri testi liberi con interruzioni di riga. Per un valore breve su una sola riga usa un [campo di testo](/it/components/forms/inputs/).

## Esempio

:::example {id="components/textarea/overview" label="Campo commento con suggerimento"}
:::

## Markup

Nell’esempio il contenitore `label.sf-textarea` racchiude l’etichetta `sf-textarea-label`, l’elemento nativo `<textarea>` e il suggerimento `sf-textarea-hint-text-wrap`.

- Applica al contenitore `<label class="sf-textarea">` la classe della dimensione, la variante `sf-textarea--bordered` o `sf-textarea--filled` e le utilità `flex flex-col`. Lo script individua i campi tramite `label.sf-textarea`.
- Inserisci l’etichetta `sf-textarea-text` dentro `sf-textarea-label`. Lo script la collega al campo con `aria-labelledby`, associa il suggerimento con `aria-describedby` e assegna un `id` al campo se manca.
- L’elemento nativo `<textarea>` conserva il valore e gli attributi `name`, `rows`, `maxlength`, `minlength`, `placeholder`, `autocomplete`, `inputmode`, `spellcheck` e `wrap`. Il browser convalida e invia il campo senza codice aggiuntivo. `rows` determina il numero di righe visibili.
- Il suggerimento è facoltativo. Il segnaposto scompare durante la digitazione. Mantieni un’etichetta visibile.

## Varianti

### Aspetto

`sf-textarea--bordered`, `sf-textarea--filled` • [riferimento](#classi)

`sf-textarea--bordered` usa un bordo sottile, adatto a moduli sullo sfondo della pagina. `sf-textarea--filled` usa uno sfondo tonale per moduli compatti dentro schede. Con il focus, la variante con riempimento assume il colore della superficie come quella con bordo. Le due varianti condividono comportamento e stati. Usa una sola variante per modulo.

:::example {id="components/textarea/variants" label="Varianti con bordo e con riempimento"}
:::

### Senza bordo

`sf-textarea--flush` • [riferimento](#classi)

Usa `sf-textarea--flush` dentro un controllo composto, ad esempio la barra per scrivere un messaggio, quando bordo, sfondo, ombra e focus sono gestiti dal contenitore. Il campo non ha bordo, sfondo, ombra, angoli arrotondati, spaziatura laterale, maniglia di ridimensionamento o contorno di focus propri, nemmeno al passaggio del puntatore o alla pressione. Lo spazio verticale include lo spessore del bordo della variante standard. Il testo e l’altezza di una singola riga sono così allineati ai campi e ai pulsanti della stessa dimensione. L’altezza automatica (`data-auto-grow`, `data-min-rows`, `data-max-rows`) funziona come nelle altre varianti.

Il contenitore composto deve evidenziare il focus tramite `:has(:focus-visible)`, come nell’esempio. Assegna al campo un nome accessibile con un’etichetta visibile o con `aria-label`. Il contenitore definisce lo spazio intorno al testo. `--sf-textarea-padding-block` e `--sf-textarea-padding-inline` regolano ancora lo spazio interno del campo.

:::example {id="components/textarea/flush" label="Senza bordo"}
:::

### Dimensione

`sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2`, `sf-textarea--size-3` • [riferimento](#classi)

Su computer i cinque livelli `sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2` e `sf-textarea--size-3` corrispondono a 28, 32, 40, 48 e 56 px per una riga, come per i campi di testo e i pulsanti. Il livello controlla etichetta, testo, suggerimento e spaziatura. Usa lo stesso livello degli altri campi del modulo.

Sui telefoni touchscreen il testo del campo misura almeno 16 px per evitare lo zoom automatico di Safari su iOS quando il campo riceve il focus. L’altezza della riga e quella del campo seguono la dimensione scelta. La regola si applica ai campi del Framework e ai tuoi elementi `input`, `textarea` e `select` nella pagina.

:::example {id="components/textarea/sizes" label="Dimensioni del campo a più righe"}
:::

### Larghezza

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [riferimento](#classi)

La larghezza del campo viene definita in base al valore per cui è stato progettato: `short` — 20 caratteri (livello, data, numero, codice), `medium` — 28 (nome, telefono), `long` — 44 (percorso, e-mail, indirizzo). La classe viene impostata sull'elemento campo (`.sf-textarea`): il campo non supera questa larghezza e non supera la larghezza del suo contenitore. I caratteri seguono la dimensione del testo, la densità e il telefono: 160, 224 e 652 px per testo di 16, 140, 196 e 308 px in densità compatta e su telefono. Senza classe, il campo occupa l'intera larghezza del contenitore. Il componente smart `sf-input-textarea` assegna la stessa classe attraverso la configurazione `width="short | medium | long"`, per cui la larghezza rimane costante dal primo frame.

:::example {id="components/textarea/width" label="Larghezza del campo a più righe"}
:::

### Elementi del campo

L’etichetta è obbligatoria. L’asterisco `sf-textarea-required` indica un campo obbligatorio e resta nascosto alle tecnologie assistive. Lo stato obbligatorio è comunicato da `required` su `<textarea>`. In presenza dell’asterisco lo script imposta automaticamente `required`. Per una descrizione sempre visibile sotto il campo usa `sf-textarea-hint-text-wrap`.

:::example {id="components/textarea/composition" label="Elementi del campo"}
:::

### Cambio dimensione

`sf-textarea--resize` • [riferimento](#classi)

Il campo non ha una maniglia di ridimensionamento per impostazione predefinita. Nei moduli cresce insieme al testo (vedi «Altezza automatica»). Usa `sf-textarea--resize` per abilitare il ridimensionamento verticale di un campo ad altezza fissa quando necessario. Su touchscreen la maniglia non compare perché l’angolo di pochi pixel è difficile da azionare con un dito.

:::example {id="components/textarea/resize" label="Modalità di ridimensionamento"}
:::

### Altezza automatica

`sf-textarea--auto-grow` • [riferimento](#classi)

`data-auto-grow` su `<textarea>`, oppure `sf-textarea--auto-grow` sulla radice, adatta l’altezza al testo. `data-min-rows` imposta il minimo (una riga per impostazione predefinita), `data-max-rows` il massimo (senza limite se omesso). Superato il massimo il campo scorre al suo interno. Eliminando testo si restringe nuovamente. Una riga ha l’altezza di un campo a riga singola di pari dimensione. Ogni riga successiva aggiunge l’altezza di una riga di testo. Il campo non si ridimensiona manualmente e `Enter` inserisce una nuova riga. Da script usa `autoGrow`, `minRows` e `maxRows`.

:::example {id="components/textarea/auto-grow" label="Altezza automatica"}
:::

### Contatore dei caratteri

`sf-textarea--over` • [riferimento](#classi)

La riga `sf-textarea-message` sotto il campo contiene la descrizione `sf-textarea-hint-text-wrap` e, in fondo, il contatore `sf-textarea-count` con cifre di larghezza uniforme. Nascondi il contatore visibile al lettore di schermo. Per annunciare il conteggio, aggiungi subito dopo il contenitore `sf-textarea-count-said` visivamente nascosto con `aria-live="polite"`. Se il testo supera il limite, applica `sf-textarea--over` per il colore di errore del contatore e `error` per il bordo. Il campo smart mostra automaticamente il contatore all’80% del limite e applica entrambe le classi.

:::example {id="components/textarea/counter" label="Contatore dei caratteri"}
:::

### Codice

`sf-textarea--code` • [riferimento](#classi)

`sf-textarea--code` usa un carattere monospaziato e disabilita il ritorno a capo automatico. Le righe lunghe scorrono orizzontalmente dentro il campo. Per disabilitare anche il controllo ortografico, applica a `<textarea>` l’attributo `spellcheck="false"`.

:::example {id="components/textarea/code" label="Campo per il codice"}
:::

### Maschera

Usa una maschera solo per formati strutturati su più righe. Imposta `data-mask="true"` e `data-mask-pattern` su `<textarea>`. Nel modello `0` rappresenta una cifra. Gli altri caratteri, compresa l’interruzione di riga `&#10;`, vengono inseriti automaticamente. Per il testo libero la maschera è superflua.

:::example {id="components/textarea/mask" label="Campo con maschera a due righe"}
:::

## Stati

Gli attributi nativi di `<textarea>` determinano lo stato del campo. Solo l’errore richiede una classe sul contenitore. Il componente gestisce il passaggio del puntatore.

### Disabilitato

L’attributo nativo `disabled` attenua campo e testo. Il campo non riceve il focus e il suo valore non viene inviato con il modulo.

:::example {id="components/textarea/state-disabled" label="Stato disabilitato nelle due varianti"}
:::

### Solo lettura

Con `readonly` il campo rimane nella sequenza di focus. Il testo si può selezionare e copiare e il suo valore viene inviato con il modulo. Entrambe le varianti perdono lo sfondo e usano un bordo più chiaro (`--sf-outline-variant`). Il passaggio del puntatore non cambia l’aspetto.

:::example {id="components/textarea/state-readonly" label="Solo lettura"}
:::

### Errore

Applica `error` al contenitore e a `<textarea>` per usare il colore di errore su bordo e suggerimento. Inserisci il messaggio nel suggerimento con `data-field-message="error"`. Lo script imposta `aria-invalid="true"` sul campo e collega il messaggio tramite `aria-errormessage`.

:::example {id="components/textarea/state-error" label="Stato di errore nelle due varianti"}
:::

### Focus

Sia con un clic sia con Tab il bordo assume il colore di focus e uno spessore di 2 px verso l’interno, senza contorno esterno. La variante con riempimento assume il colore della superficie come quella con bordo. Prova a fare clic nel campo o a raggiungerlo con Tab.

:::example {id="components/textarea/state-focus" label="Campo con focus"}
:::

## Accessibilità

- Assegna al campo un’etichetta visibile. Lo script la collega automaticamente. Se manca, imposta `aria-label` su `<textarea>`.
- Lo script collega suggerimento ed errore al campo tramite `aria-describedby`. Scrivi un messaggio che spieghi come correggere il valore.
- Indica il limite di caratteri nel suggerimento oltre che in `maxlength`. Il browser tronca il testo in eccesso senza avvisare.
- Comunica gli errori con un testo. Il solo colore non basta. In modalità colori forzati il contorno di focus usa un colore di sistema.
- Invio inserisce un’interruzione di riga senza inviare il modulo.

## JavaScript

`SF.Textarea.setState(target, state)` aggiorna lo stato del campo. `target` può essere il contenitore o un suo discendente. I campi di stato sono `value`, `disabled`, `error` (o `invalid`) e `errorMessage`. Lo script inserisce l’errore nel suggerimento, creandolo se manca. Una stringa vuota lo cancella. L’applicazione deve ripristinare il testo precedente. Una modifica a `value` genera l’evento `input` sul campo.

Nell’esempio la pagina verifica la lunghezza del commento all’invio ed elimina l’errore quando il testo è abbastanza lungo.

:::example {id="components/textarea/set-state" label="Segnalare un errore da JavaScript" preview=sandbox}
:::

La funzione restituisce `false` se il contenitore non contiene un `<textarea>`.

Il componente registra la classe `Textarea`. `SF.Loader` è disponibile quando `window` riceve l’evento `sf-loader-init`. Dopo la registrazione, `SF.Loader.ready('Textarea', callback)` passa la classe al callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Textarea', (Textarea) => {
  const field = new Textarea({
    param: {label: 'Commento', name: 'comment', required: false, placeholder: '', hint: 'Fino a 500 caratteri', maxLength: 500},
  });
  document.querySelector('#form').append(field.render());
}));
```

Impostazioni: `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` o `filled`), `rows`, `required`, `disabled`, `readonly`, `error` (o `invalid`) con `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `spellcheck`, `wrap`, `mask` con `maskPattern` o `maskOptions`. Senza parametri il campo non è obbligatorio, senza firma e senza suggerimento interno: imposta `label`, e `required` e `placeholder` quando sono necessari.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-textarea` |
| Parti | `sf-textarea-count`, `sf-textarea-count-said`, `sf-textarea-hint-text-wrap`, `sf-textarea-label`, `sf-textarea-message`, `sf-textarea-required`, `sf-textarea-text` |
| Modificatori | `sf-textarea--auto-grow`, `sf-textarea--bordered`, `sf-textarea--code`, `sf-textarea--filled`, `sf-textarea--flush`, `sf-textarea--over`, `sf-textarea--resize` |
| Dimensioni | `sf-textarea--size-1`, `sf-textarea--size-1/2`, `sf-textarea--size-1/3`, `sf-textarea--size-2`, `sf-textarea--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-textarea`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-textarea-background-color` | Sfondo del campo a riposo. Il passaggio del puntatore, il focus e gli stati di sola lettura, errore e disabilitato hanno colori propri. | `var(--sf-transparent)`; dipende dalla variante |
| `--sf-textarea-border-color` | Bordo del campo a riposo. | `var(--sf-outline)`; dipende dalla variante |
| `--sf-textarea-color` | Colore del testo inserito. Lo stato disabilitato ha un colore proprio. | `var(--sf-on-surface)` |
| `--sf-textarea-radius` | Raggio degli angoli del campo. | `var(--sf-radius--ui)` |
| `--sf-textarea-padding-inline` | Spazio interno prima e dopo il testo. | `calc(var(--sf-space-1) - var(--sf-px))`; dipende dalla dimensione |
| `--sf-textarea-padding-block` | Spazio interno sopra e sotto il testo. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`; dipende dalla dimensione |
| `--sf-textarea-invalid-border-color` | Bordo nello stato di errore, per la variante con bordo. | `var(--sf-error)` |

```css
.sf-textarea {
  --sf-textarea-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-textarea`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-textarea--inset` | `var(--sf-space-1)` | `--sf-textarea--value-inset` |
| `--sf-textarea--line` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea textarea`: `max(var(--sf-textarea-textarea--line-height), var(--sf-textarea--touch-line, var(--sf-textarea-textarea--line-height)))` | `line-height`, `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--place-variant` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-textarea-placeholder--color` |
| `--sf-textarea--radius` | `var(--sf-textarea-radius, var(--sf-radius--ui))` | `--sf-textarea-textarea--border-end-end-radius`, `--sf-textarea-textarea--border-end-start-radius`, `--sf-textarea-textarea--border-start-end-radius`, `--sf-textarea-textarea--border-start-start-radius`, `--sf-textarea--value-inset` |
| `--sf-textarea--row-frame` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--auto-grow textarea[rows]`: `calc(var(--sf-textarea-textarea--padding-top) + var(--sf-textarea-textarea--padding-bottom) + 2 * var(--sf-px))` | `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--touch-line` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea:not(.sf-textarea--size-3):not(.sf-textarea--auto-grow) textarea:not([rows="1"])`: `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea--value-inset` | `calc(var(--sf-textarea--inset) + max(calc(var(--sf-px) * 0), var(--sf-textarea--radius) - var(--sf-radius-1/2)) / 2)` | `--sf-textarea-textarea--padding-inline-start`, `--sf-textarea-textarea--padding-inline-end` |
| `--sf-textarea-hint-text-wrap--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea .sf-textarea-hint-text-wrap`: `transparent` | `background-color` |
| `--sf-textarea-hint-text-wrap--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-hint-text-wrap--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-hint-text-wrap--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-hint-text-wrap--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-hint-text-wrap--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-label--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea .sf-textarea-label`: `transparent` | `background-color` |
| `--sf-textarea-label--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea .sf-textarea-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-textarea-placeholder--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea textarea::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-placeholder--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea textarea::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-placeholder--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-placeholder--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-textarea-required--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea .sf-textarea-required`: `var(--sf-on-surface)` | `color` |
| `--sf-textarea-required--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea .sf-textarea-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-required--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-required--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea .sf-textarea-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-required--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea .sf-textarea-text`: `var(--sf-on-surface)` | `color` |
| `--sf-textarea-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea .sf-textarea-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea .sf-textarea-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-textarea--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-textarea-textarea--border` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea textarea`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-border-color, var(--sf-outline))` | `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-end-end-radius` |
| `--sf-textarea-textarea--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-end-start-radius` |
| `--sf-textarea-textarea--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-start-end-radius` |
| `--sf-textarea-textarea--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-start-start-radius` |
| `--sf-textarea-textarea--box-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea textarea:not(:disabled):not(.disabled):focus`: `none` | `box-shadow` |
| `--sf-textarea-textarea--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-color, var(--sf-on-surface))` | `color` |
| `--sf-textarea-textarea--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-textarea--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-textarea--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-textarea--line-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea:not(.error).sf-textarea--filled:not(:has(textarea:disabled)) textarea`: `var(--sf-textarea-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea-textarea--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom`, `--sf-textarea--row-frame` |
| `--sf-textarea-textarea--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-end` |
| `--sf-textarea-textarea--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-start` |
| `--sf-textarea-textarea--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top`, `--sf-textarea--row-frame` |

## Vedi anche

- [Campi di testo](/it/components/forms/inputs/) 
- [Testo area componente smart](/it/smart/forms/textarea/) 
