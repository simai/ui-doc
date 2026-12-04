---
title: "Casella di controllo"
description: "Attiva un'opzione indipendente o permette di selezionare più valori da un elenco."
profile: reference
---

# Casella di controllo

:badge[sf-checkbox]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

Una casella di controllo permette di attivare un'opzione o di selezionare più valori da un elenco. Per scegliere una sola opzione tra alternative che si escludono a vicenda, usa un [pulsante di opzione](/it/components/forms/radio/). Per applicare subito un'impostazione, usa un [interruttore](/it/components/forms/switch/).

## Esempio

:::example {id="components/checkbox/overview" label="Casella con etichetta"}
:::

## Markup

L'esempio mostra la struttura minima. In `label.sf-checkbox`, inserisci `sf-checkbox-box` con `<input type="checkbox">` e `sf-icon`, seguito da `sf-checkbox-container` con l’etichetta.

- Il contenitore `<label class="sf-checkbox">` assegna alla casella un nome accessibile ed estende l’area cliccabile. Lo script individua le caselle tramite `label.sf-checkbox`.
- L’elemento nativo `<input type="checkbox">` gestisce `name`, `value`, `checked`, `disabled`, il focus e l’invio del modulo. Inseriscilo come figlio diretto di `sf-checkbox-box`. In altre posizioni il CSS lascia visibile anche la casella del browser.
- Dopo l’input, `sf-icon` visualizza il segno di spunta. Lo script imposta `check` quando la casella è selezionata e `remove` nello stato misto. Senza l’icona l’indicatore resta vuoto.
- Inserisci il testo in `sf-checkbox-container`. L’etichetta `sf-checkbox-label` può stare dentro `sf-checkbox-top` o direttamente nel contenitore. Per la descrizione usa `sf-checkbox-description`.

## Varianti

### Dimensione

`sf-checkbox--size-1/2`, `sf-checkbox--size-1`, `sf-checkbox--size-2` • [Classi](#classi)

I tre livelli `sf-checkbox--size-1/2`, `sf-checkbox--size-1` e `sf-checkbox--size-2` corrispondono a quelli degli altri campi, dei pulsanti di opzione e degli interruttori. La dimensione si applica a indicatore, etichetta e descrizione. Usa lo stesso livello degli altri controlli del modulo. In un elenco usa la dimensione dell’elenco.

:::example {id="components/checkbox/sizes" label="Dimensioni della casella di controllo"}
:::

### Elementi della casella

L’etichetta è obbligatoria perché fornisce il nome accessibile. Per aggiungere una descrizione, usa `sf-checkbox-description`. Per un suggerimento, affianca all’etichetta il [pulsante «?»](/it/smart/feedback/help-mark/) `sf-help-mark` dentro `sf-checkbox-top`. Il pulsante apre il suggerimento senza selezionare la casella. Una semplice icona `sf-icon` nell’etichetta non apre un suggerimento. Lo script collega automaticamente l’input all’etichetta e alla descrizione con `aria-labelledby` e `aria-describedby` e conserva gli `id` già assegnati.

:::example {id="components/checkbox/composition" label="Etichetta, descrizione e icona"}
:::

### Posizione dell’indicatore

L’ordine dei due elementi dentro `<label>` determina la posizione dell’indicatore. Nei moduli si usa in genere l’inizio della riga. Nelle schermate delle impostazioni puoi posizionarlo alla fine, mantenendo lo stesso ordine per tutte le righe.

:::example {id="components/checkbox/position" label="Posizione dell’indicatore"}
:::

## Stati

L’input nativo determina lo stato della casella. Solo lo stato di errore richiede una classe sul contenitore. Il componente gestisce il passaggio del puntatore e la pressione.

### Selezionata

Con `checked` l’indicatore assume il colore principale e mostra il segno di spunta.

:::example {id="components/checkbox/state-checked" label="Casella vuota e casella selezionata" preview=sandbox}
:::

### Stato misto

Se sono selezionate solo alcune opzioni figlie, al posto della spunta compare un trattino. Questo stato non ha un attributo HTML nativo e non introduce un terzo valore nell’invio del modulo. Puoi impostarlo con la proprietà `input.indeterminate = true` o con l’attributo `data-indeterminate`. Lo script copia l’attributo nella proprietà al primo collegamento. Per le modifiche successive usa JavaScript.

:::example {id="components/checkbox/state-indeterminate" label="Stato misto"}
:::

### Stato disabilitato

L’attributo nativo `disabled` attenua indicatore e testo in tutti gli stati, compreso quello misto. La casella non riceve il focus e il suo valore non viene inviato con il modulo.

:::example {id="components/checkbox/state-disabled" label="Caselle disabilitate"}
:::

### Errore

La classe `error` sul contenitore applica il colore di errore al bordo dell’indicatore. Scrivi il messaggio nella descrizione. Lo script la collega all’input e imposta `aria-invalid="true"`.

:::example {id="components/checkbox/state-error" label="Casella con errore"}
:::

### Focus

Quando si raggiunge la casella con Tab, `:focus-visible` rende visibile il contorno di focus. Nell’esempio la classe `focus-visible` sull’input attiva lo stesso stile di `:focus-visible`.

:::example {id="components/checkbox/state-focus" label="Casella con focus"}
:::

## Accessibilità

- L’etichetta visibile e l’input devono trovarsi nello stesso `<label>`.
- Raggruppa le caselle in un `<fieldset>` con `<legend>`. La legenda presenta la domanda e indica che è possibile selezionare più risposte. Il modulo invia il valore di ogni casella selezionata.
- Descrivi l’errore con un messaggio di testo. Il solo colore non basta.
- Preseleziona una casella solo se la scelta è giustificata dal contesto.
- La barra spaziatrice cambia lo stato della casella. Il componente rende visibile il focus.
- Un indicatore posto all’inizio della riga segue la direzione di scrittura e si sposta a destra nelle lingue da destra a sinistra.

:::example {id="components/checkbox/group" label="Gruppo di caselle"}
:::

La casella realizzata con classi CSS occupa una riga di testo. Il contenitore determina la distanza tra le righe del gruppo. Per usare la spaziatura standard (40 alla dimensione `1`, 60 con una descrizione e 32 in un’area compatta), scegli il componente [selezione di opzioni](/it/smart/forms/input-choice/) `sf-input-choice` con `appearance="list"` o le caselle smart.

## JavaScript

`SF.Checkbox.setState(input, state)` modifica lo stato della casella nativa e aggiorna l’indicatore.

```js
const input = document.querySelector('input[name="mixed"]');
SF.Checkbox.setState(input, {checked: false, indeterminate: true, disabled: false});
```

La funzione accetta solo `<input type="checkbox">` e i campi `checked`, `indeterminate` e `disabled`. Se riceve un altro elemento restituisce `false`. Dopo aver modificato il valore, l’applicazione deve generare l’evento necessario e aggiornare il proprio modello dati. La funzione non genera `change`.

Il componente registra la classe `Checkbox`, che crea una casella dai parametri forniti. `SF.Loader` è disponibile quando `window` riceve l’evento `sf-loader-init`. Dopo la registrazione, `SF.Loader.ready('Checkbox', callback)` passa la classe al callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Checkbox', (Checkbox) => {
  const checkbox = new Checkbox({
    param: {name: 'updates', value: 'yes', title: 'Ricevi aggiornamenti', size: '1'},
  });
  document.querySelector('#settings').append(checkbox.render());
}));
```

I parametri disponibili sono `title`, `description`, `help` (nome dell’icona del suggerimento), `size` (`1/2`, `1`, `2`), `name`, `value`, `checked`, `disabled` e `indeterminate`. Gli attributi `attrs` si applicano all’input e la classe di `attrs.class` al contenitore.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-checkbox` |
| Parti | `sf-checkbox-box`, `sf-checkbox-container`, `sf-checkbox-description`, `sf-checkbox-label`, `sf-checkbox-top` |
| Dimensioni | `sf-checkbox--size-1`, `sf-checkbox--size-1/2`, `sf-checkbox--size-2` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-checkbox`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-checkbox-background-color` | Sfondo della casella vuota. Gli stati selezionato, di errore e disabilitato hanno colori propri. | `var(--sf-surface-place)` |
| `--sf-checkbox-border-color` | Bordo della casella vuota. Gli stati selezionato, al passaggio del puntatore, di errore e disabilitato hanno colori propri. | `var(--sf-outline)` |
| `--sf-checkbox-border-width` | Spessore dei quattro lati del bordo. | `var(--sf-px)` |
| `--sf-checkbox-radius` | Raggio degli angoli della casella. | `var(--sf-radius--ui)` |
| `--sf-checkbox-size` | Larghezza e altezza della casella. | `var(--sf-text-height-1)`; dipende dalla dimensione |
| `--sf-checkbox-gap` | Distanza tra la casella e l’etichetta. A tutte le dimensioni corrisponde a --sf-space-1/2 (12, oppure 8 negli spazi compatti e sui telefoni). | `var(--sf-space-1/2)` |
| `--sf-checkbox-checked-background-color` | Sfondo e bordo della casella selezionata, indeterminata o premuta. Gli stati di errore e disabilitato hanno colori propri. | `var(--sf-primary)` |
| `--sf-checkbox-invalid-border-color` | Bordo della casella nello stato di errore. | `var(--sf-error)` |

```css
.sf-checkbox {
  --sf-checkbox-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-checkbox`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-checkbox--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition`, `transition-duration` |
| `--sf-checkbox--easing` | `var(--sf-ease-move)` | `transition`, `transition-timing-function` |
| `--sf-checkbox--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox--size-1/2`: `var(--sf-checkbox-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-checkbox-box--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-background-color, var(--sf-surface-place))` | `background-color` |
| `--sf-checkbox-box--border` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-checkbox-box--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-border-color, var(--sf-outline))` | `border-color` |
| `--sf-checkbox-box--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-checkbox-box--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-checkbox-box--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-checkbox-box--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-checkbox-box--box-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox:has(input:not(:disabled):not(.disabled).focus-visible) .sf-checkbox-box`: `none` | `box-shadow` |
| `--sf-checkbox-box--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`: `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `height` |
| `--sf-checkbox-box--width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`: `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `width` |
| `--sf-checkbox-container--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-container`: `transparent` | `background-color` |
| `--sf-checkbox-description--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-checkbox-description--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-description--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-checkbox-description--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-description--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-checkbox-label--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-label`: `transparent` | `background-color` |
| `--sf-checkbox-label--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-label`: `var(--sf-on-surface)` | `color` |
| `--sf-checkbox-label--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-label`: `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-label--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-checkbox-label--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-label`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-label--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-checkbox-top--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-top`: `transparent` | `background-color` |
| `--sf-checkbox-top--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-checkbox .sf-checkbox-top`: `var(--sf-space-1/4)` | `gap` |

## Vedi anche

- [Pulsanti radio](/it/components/forms/radio/) 
- [Switch](/it/components/forms/switch/) 
- [Componente smart Casella di controllo](/it/smart/forms/checkbox/) 
