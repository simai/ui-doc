---
title: "Campi di testo"
description: "Accetta un valore su una sola riga, ad esempio un nome, un indirizzo e-mail, una password o una ricerca."
profile: reference
---

# Campi di testo

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.14.2]{variant=outline scheme=on-surface size=1/2}

Usa il campo di testo per un valore breve su una riga, come nome, indirizzo e-mail, password o termine di ricerca. Per inserire più righe usa un’[area di testo](/it/components/forms/textarea/). Per un numero regolabile a incrementi usa un [campo quantità](/it/components/forms/quantity/).

## Esempio

:::example {id="components/inputs/overview" label="Campo email con suggerimento"}
:::

## Markup

L’esempio mostra il contenitore `label.sf-input` con etichetta `sf-input-label`, riquadro `sf-input-field` che racchiude l’elemento nativo `<input>` e suggerimento `sf-input-hint-text-wrap`. Se l’etichetta richiede un pulsante «?», segui la struttura descritta in [Suggerimento accanto all’etichetta](#suggerimento-accanto-all-etichetta).

- Applica al contenitore `<label class="sf-input">` la classe della dimensione, la variante `sf-input--bordered` o `sf-input--filled` e le utilità `flex flex-col`. Lo script individua i campi tramite `label.sf-input`.
- Inserisci l’etichetta `sf-input-text` dentro `sf-input-label`. Lo script la collega al campo tramite `aria-labelledby`, collega il suggerimento tramite `aria-describedby` e assegna al campo un `id` se manca.
- `sf-input-field` disegna il bordo e contiene gli elementi sulla stessa riga dell’input, come l’icona iniziale, il testo finale `sf-input-right` e l’icona del suggerimento.
- L’elemento nativo `<input>` conserva il valore, `name`, il tipo, `required`, `readonly`, `disabled`, `autocomplete`, `inputmode`, `minlength`, `maxlength` e `pattern`. Il browser convalida e invia il campo senza codice aggiuntivo.
- Il segnaposto mostra un esempio del formato atteso. Mantieni anche un’etichetta visibile.

## Varianti

### Aspetto

`sf-input--bordered`, `sf-input--filled` • [riferimento](#classi)

`sf-input--bordered` delimita il campo con un bordo sottile ed è adatto ai moduli sullo sfondo della pagina. `sf-input--filled` usa uno sfondo tonale per i moduli compatti e i pannelli. Con il focus, la variante con riempimento assume il colore della superficie, come quella con bordo. Le due varianti condividono comportamento e stati. Usa una sola variante per modulo.

:::example {id="components/inputs/variants" label="Varianti con bordo e con riempimento"}
:::

### Dimensione

`sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2`, `sf-input--size-3` • [riferimento](#classi)

Su computer le cinque dimensioni `sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2` e `sf-input--size-3` corrispondono a 28, 32, 40, 48 e 56 px. Il campo ha la stessa altezza del pulsante di pari livello. La dimensione si applica anche a etichetta, testo, icone e suggerimento.

Sui telefoni touchscreen il testo del campo misura almeno 16 px per evitare lo zoom automatico di Safari su iOS quando il campo riceve il focus. L’altezza della riga e quella del campo seguono la dimensione scelta. La regola si applica ai campi del Framework e ai tuoi elementi `input`, `textarea` e `select` nella pagina.

:::example {id="components/inputs/sizes" label="Dimensioni del campo testo"}
:::

### Larghezza

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [riferimento](#classi)

Scegli la larghezza in base al contenuto previsto. `short` corrisponde a 20 unità della scala (date, numeri, codici), `medium` a 28 (nomi, telefoni) e `long` a 44 (percorsi, e-mail, indirizzi). Applica la classe alla radice del campo (`.sf-input`). La larghezza non supera né il limite scelto né il contenitore. Con testo da 16 px i tre limiti misurano 160, 224 e 352 px. Con densità compatta e su telefono diventano 140, 196 e 308 px. Senza classe il campo occupa tutta la larghezza. Il componente smart `sf-input` applica la stessa classe tramite `width="short | medium | long"`, già al primo rendering.

:::example {id="components/inputs/width" label="Larghezza del campo in base al valore"}
:::

### Tipo di valore

L’attributo nativo `type` accetta `text`, `email`, `password`, `search`, `tel` o `url`. Insieme a `autocomplete` e `inputmode` determina la tastiera su telefono e i suggerimenti di compilazione automatica. Il tipo non cambia l’aspetto del campo.

:::example {id="components/inputs/types" label="E-mail, password, ricerca e telefono"}
:::

### Elementi del campo

L’etichetta è obbligatoria. L’asterisco `sf-input-required` indica visivamente un campo obbligatorio ed è nascosto alle tecnologie assistive. Lo script imposta `required` sull’input quando trova l’asterisco. Usa `sf-icon` prima dell’input per indicare lo scopo del campo. Inserisci un prefisso come «+39» o «https://» in `sf-input-start` e un suffisso come unità o valuta in `sf-input-text` dentro `sf-input-right`. Entrambi usano il colore della descrizione. Per una scorciatoia da tastiera a fine campo usa `sf-input-shortcut`. L’icona di suggerimento `sf-icon sf-icon-hint` si trova in fondo al riquadro, dentro `sf-input-hint`. Per una descrizione sempre visibile sotto il campo usa `sf-input-hint-text-wrap`.

`sf-input--radius-rounded` arrotonda completamente le estremità lasciando all’icona la stessa distanza dal bordo. `sf-input--radius-square` rende gli angoli retti.

:::example {id="components/inputs/composition" label="Elementi del campo"}
:::

### Contatore dei caratteri

Sotto il campo, la riga `sf-input-message` contiene la descrizione `sf-input-hint-text-wrap` e il contatore `sf-input-count` con cifre di larghezza uniforme all’estremità. Nascondi il contatore visibile al lettore di schermo con `aria-hidden="true"`. Per annunciare il conteggio usa `sf-input-count-said` con `aria-live="polite"`, visivamente nascosto subito dopo il contenitore. Il campo smart lo aggiorna automaticamente. Nel markup personalizzato aggiornalo con il tuo script. Se il testo supera il limite, applica al contenitore `sf-input--over` per il colore di errore del contatore e `error` per il bordo. Il campo smart applica entrambe le classi.

:::example {id="components/inputs/counter" label="Contatore dei caratteri"}
:::

### Maschera

`data-mask="true"` su `label.sf-input` o sul suo input abilita la maschera. Specifica il modello in `data-mask-pattern` o la configurazione completa in formato JSON in `data-mask-options` (`{"mask": " +{39}(000)000-00-00"}`). Le opzioni sull’input hanno la precedenza su quelle del contenitore e `data-mask-options` prevale su `data-mask-pattern`.

Il modello viene letto così:

- `0` corrisponde a una cifra, `a` a una lettera e `*` a un carattere qualsiasi.
- `{…}` è una parte fissa inclusa nel valore. Ad esempio, `+{39}` visualizza `+39` e il valore senza maschera inizia con `39`.
- `\` rende letterale il carattere successivo. Ogni altro carattere fisso viene visualizzato senza essere incluso nel valore.
- `[` e `]` sono accettati ma ignorati. Nella modalità di visualizzazione progressiva ogni posizione è facoltativa.

`data-mask-lazy="false"` mostra subito l’intero modello. `data-mask-placeholder-char` imposta il carattere per le posizioni vuote (`_`). La maschera numerica `{"mask": "Number"}` accetta `scale` (decimali, due per impostazione predefinita), `radix` (predefinito `,`), `thousandsSeparator`, `signed`, `min`, `max`, `padFractionalZeros` e `normalizeZeros`. Le cifre vengono raggruppate durante l’inserimento. All’uscita dal campo il numero viene riportato entro i limiti e completato con zeri.

Usa un `type` appropriato e convalida il valore nel browser e sul server anche quando applichi una maschera.

:::example {id="components/inputs/mask" label="Telefono con maschera"}
:::

### Suggerimento accanto all’etichetta

Per aprire la spiegazione usa il [pulsante «?»](/it/smart/feedback/help-mark/) accanto all’etichetta. Dentro `<label>` il pulsante diventerebbe il controllo associato e facendo clic sull’etichetta si aprirebbe la spiegazione. Usa quindi il contenitore `<div class="sf-input">`, l’etichetta `<label for>` con la classe `sf-input-text` e il pulsante accanto a essa dentro `sf-input-label`.

Lo script rileva automaticamente solo `label.sf-input`. Per un contenitore `div` chiama `SF.Input.setState(wrapper, {})` dopo `sf-loader-ready`. La funzione assegna al campo `aria-labelledby` e `aria-describedby` per il suggerimento e usa le stesse associazioni per l’errore. Passa il contenitore stesso. La funzione non risale da un discendente di `div` al contenitore. Questa struttura non abilita la maschera.

:::example {id="components/inputs/help-mark" label="Pulsante di aiuto accanto all’etichetta"}
:::

### Campo con pulsanti di azione

Disponi «Copia», «Aggiorna» ed «Elimina» sulla stessa riga del campo. Usa la sua dimensione, ad esempio pulsanti di livello 1 per un campo `sf-input--size-1`. La riga `flex flex-wrap items-cross-end gap-1` può andare a capo. Il campo con `grow basis-60` parte da una frazione della riga e può espandersi. Racchiudi i pulsanti nel gruppo `flex gap-1` per spostarli insieme sotto il campo quando manca spazio. `items-cross-end` li allinea al bordo inferiore del campo.

:::example {id="components/inputs/with-actions" label="Chiave API con pulsanti"}
:::

## Stati

Gli attributi nativi dell’input determinano lo stato. Solo l’errore richiede una classe sul contenitore. Il componente gestisce il passaggio del puntatore e la pressione.

### Disabilitato

L’attributo nativo `disabled` attenua bordo, testo ed etichetta. Il campo non riceve il focus e il suo valore non viene inviato con il modulo.

:::example {id="components/inputs/state-disabled" label="Stato disabilitato nelle due varianti"}
:::

### Solo lettura

Con `readonly`, il campo rimane nella sequenza di focus. Il valore si può selezionare e copiare e viene inviato con il modulo. Entrambe le varianti perdono lo sfondo e usano un bordo più chiaro (`--sf-outline-variant`). Il campo non cambia al passaggio del puntatore o alla pressione.

:::example {id="components/inputs/state-readonly" label="Solo lettura"}
:::

### Errore

Applica `error` al contenitore e all’input per usare il colore di errore su bordo e suggerimento. Inserisci il messaggio nel suggerimento con `data-field-message="error"`. Lo script imposta `aria-invalid="true"` sul campo e collega il messaggio tramite `aria-errormessage`.

:::example {id="components/inputs/state-error" label="Stato di errore nelle due varianti"}
:::

### Focus

Sia con un clic sia con Tab il bordo assume il colore di focus e uno spessore di 2 px verso l’interno. In questo modo il contenitore con scorrimento non taglia il contorno e gli elementi adiacenti restano al loro posto. La variante con riempimento prende il colore della superficie come quella con bordo. Prova a fare clic nel campo o a raggiungerlo con Tab.

:::example {id="components/inputs/state-focus" label="Campo con focus"}
:::

## Accessibilità

- Assegna al campo un’etichetta visibile. Lo script la collega automaticamente. In un pannello compatto senza etichetta visibile, imposta `aria-label` sull’input.
- Le icone nel riquadro sono decorative e ricevono `aria-hidden="true"`. Etichetta e suggerimento ne comunicano il significato.
- Descrivi l’errore con un testo che spieghi come correggere il valore. Il solo colore non basta.
- Evita di inserire in `<label>` un pulsante la cui attivazione non deve spostare il focus nel campo.
- In modalità colori forzati il contorno di focus usa un colore di sistema. L’icona iniziale e il testo finale seguono l’ordine del markup e invertono la posizione nelle interfacce da destra a sinistra.

## JavaScript

`SF.Input.setState(target, state)` aggiorna lo stato del campo. Per `target` passa il contenitore `label.sf-input` o un suo discendente. Per `div` passa il contenitore stesso. I campi di stato sono `value`, `disabled`, `error` (o `invalid`) e `errorMessage`. `value` può modificare anche un campo con `readonly`, che l’utente non può cambiare direttamente. Lo script inserisce l’errore nel suggerimento, creandolo se manca. Una stringa vuota cancella il suggerimento. L’applicazione deve ripristinare il testo precedente. Dopo una modifica a `value`, il campo riceve l’evento `input`, che si propaga agli antenati.

Nell'esempio, la pagina verifica l'indirizzo e mostra un errore nella suggerimento del campo, mentre il secondo pulsante modifica il valore dal codice.

:::example {id="components/inputs/set-state" label="Stato del campo dal codice" preview=sandbox log="input" log_open=false}
:::

La funzione restituisce `false` se il contenitore non contiene un input.

Il componente registra la classe `Inputs`. `SF.Loader` è disponibile quando `window` riceve l’evento `sf-loader-init`. Dopo la registrazione, `SF.Loader.ready('Inputs', callback)` passa la classe al callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', (Inputs) => {
  const field = new Inputs({
    param: {label: 'Posta elettronica', name: 'email', inputType: 'email', autocomplete: 'email', required: false, placeholder: '', leftIcon: 'mail'},
  });
  document.querySelector('#form').append(field.render());
}));
```

Impostazioni: `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` o `filled`), `inputType`, `required`, `disabled`, `readonly`, `error` (o `invalid`) con `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `pattern`, `leftIcon`, `rightText`, `hintIcon`, `mask` con `maskPattern` o `maskOptions`. Il valore predefinito rende il campo obbligatorio e imposta la firma `Label` e il placeholder `placeholder`: specifica esplicitamente `label`, `required` e `placeholder`.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-input` |
| Parti | `sf-input-count`, `sf-input-count-said`, `sf-input-field`, `sf-input-hint`, `sf-input-hint-text-wrap`, `sf-input-label`, `sf-input-left`, `sf-input-message`, `sf-input-required`, `sf-input-right`, `sf-input-shortcut`, `sf-input-start`, `sf-input-text` |
| Modificatori | `sf-input--bordered`, `sf-input--filled`, `sf-input--over`, `sf-input--plain`, `sf-input--radius-rounded`, `sf-input--radius-square` |
| Dimensioni | `sf-input--size-1`, `sf-input--size-1/2`, `sf-input--size-1/3`, `sf-input--size-2`, `sf-input--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-input`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-input-background-color` | Sfondo del campo a riposo. Il focus e gli stati di errore e disabilitato hanno colori propri. | `var(--sf-transparent)`; dipende dalla variante |
| `--sf-input-border-color` | Bordo del campo a riposo. | `var(--sf-outline)`; dipende dalla variante |
| `--sf-input-color` | Colore del testo inserito. | `inherit` |
| `--sf-input-radius` | Raggio degli angoli del campo. | `var(--sf-radius--ui)` |
| `--sf-input-padding-inline` | Spazio interno prima e dopo il contenuto lungo l’asse in linea. | `calc(var(--sf-space-1) - var(--sf-px))`; dipende dalla dimensione |
| `--sf-input-padding-block` | Spazio interno sopra e sotto il contenuto. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`; dipende dalla dimensione |
| `--sf-input-invalid-border-color` | Bordo nello stato di errore, per la variante con bordo. | `var(--sf-error)` |

```css
.sf-input {
  --sf-input-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-input`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-input--inset` | `var(--sf-space-1)` | `--sf-input--value-inset`, `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end`, `--sf-field-action--inset` |
| `--sf-input--line-radius` | `min(var(--sf-input--radius), var(--sf-ui-1--control-height) / 2)` | `--sf-input--value-inset` |
| `--sf-input--place-variant` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-input-placeholder--color` |
| `--sf-input--radius` | `var(--sf-input-radius, var(--sf-radius--ui))` | `--sf-input-field--border-end-end-radius`, `--sf-input-field--border-end-start-radius`, `--sf-input-field--border-start-end-radius`, `--sf-input-field--border-start-start-radius`, `--sf-input--line-radius` |
| `--sf-input--value-inset` | `calc(var(--sf-input--inset) + max(calc(var(--sf-px) * 0), var(--sf-input--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end` |
| `--sf-input-field--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.error.sf-input--bordered .sf-input-field`: `var(--sf-transparent-for-focus)` | `background-color` |
| `--sf-input-field--border` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.error.sf-input--bordered .sf-input-field`: `var(--sf-input-invalid-border-color, var(--sf-error))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-end-end-radius` |
| `--sf-input-field--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-end-start-radius` |
| `--sf-input-field--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-start-end-radius` |
| `--sf-input-field--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-start-start-radius` |
| `--sf-input-field--box-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input:has(input:not(:disabled):not(.disabled):focus) .sf-input-field`: `none` | `box-shadow` |
| `--sf-input-field--line-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input:not(.error).sf-input--filled:not(:has(input:disabled)) .sf-input-field`: `var(--sf-input-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-input-field--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-input-field--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-end` |
| `--sf-input-field--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-start` |
| `--sf-input-field--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |
| `--sf-input-hint--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-hint`: `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-hint-text-wrap`: `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--bordered .sf-input-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-hint-text-wrap--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-hint-text-wrap--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-hint-text-wrap--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-hint-text-wrap--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-field input`: `transparent` | `background-color` |
| `--sf-input-input--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--bordered input`: `var(--sf-on-surface)` | `color`, `caret-color` |
| `--sf-input-input--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 input`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-input--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 input`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-input--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 input`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-field input`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-input--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-field input`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-label--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-label`: `transparent` | `background-color` |
| `--sf-input-label--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-label`: `var(--sf-space-1/4)` | `margin-inline-start`, `gap` |
| `--sf-input-label--line` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-label`: `var(--sf-text-height-1/3)` | `height`, `block-size` |
| `--sf-input-left--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-left`: `transparent` | `background-color` |
| `--sf-input-placeholder--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-placeholder--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-placeholder--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-placeholder--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-required--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-required`: `var(--sf-on-surface)` | `color` |
| `--sf-input-required--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-required--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-required`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-required--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-required--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-required`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-right--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-right`: `transparent` | `background-color` |
| `--sf-input-right--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-right`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-right--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-right`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input .sf-input-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`: `var(--sf-text-height-1/3)` | `line-height` |

## Vedi anche

- [Area di testo](/it/components/forms/textarea/) 
- [Quantità](/it/components/forms/quantity/) 
- [Testo campo componente smart](/it/smart/forms/inputs/) 
