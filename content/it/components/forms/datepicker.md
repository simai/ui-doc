---
title: "Selettore di data"
description: "Classi per visualizzare giorni, date selezionate, intervalli, mesi e anni."
profile: reference
---

# Selettore di data

:badge[sf-datepicker]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

Il calendario mostra i giorni del mese e una data o un intervallo selezionato. Usa queste classi per un calendario generato dal tuo codice o dal server. Per gestire anche il cambio di mese, la selezione e la tastiera, usa il [calendario smart](/it/smart/forms/datepicker/), che genera la stessa interfaccia.

## Esempio

:::example {id="components/datepicker/overview" label="Mese con giorno selezionato"}
:::

## Markup

L’esempio mostra la struttura minima. `sf-datepicker` contiene l’intestazione `sf-datepicker-top`, la riga dei giorni della settimana `sf-datepicker-row` con `sf-datepicker-weekday` e il contenitore `sf-datepicker-main` con la riga dei giorni `sf-datepicker-row`.

- `sf-datepicker` è la superficie del calendario, con sfondo in rilievo, ombra, angoli arrotondati e larghezza sufficiente per sette giorni. Imposta `role="group"` e un `aria-label` che indichi il mese.
- Le utilità `grid items-cross-center` suddividono l’intestazione `sf-datepicker-top` in tre colonne per il pulsante precedente, il nome del mese in `sf-datepicker-period` e il pulsante successivo. Usa `sf-icon-button--size-1/2` per le frecce, come nel calendario smart. L’intestazione avrà la stessa altezza di una riga di giorni.
- Inserisci i giorni della settimana come `sf-datepicker-weekday` nella riga `grid grid-col-7`. Nascondi la riga alle tecnologie assistive perché ogni pulsante del calendario annuncia già la data completa.
- Ogni giorno è un `<button type="button" class="sf-datepicker-day">` con il numero in `sf-datepicker-day-date` e la data completa in `aria-label`.
- Per scegliere un mese o un anno sovrapponi ai giorni `sf-datepicker-context` con i pulsanti `sf-datepicker-text`.

## Varianti

### Tipi di giorno

`sf-datepicker-day-off` cambia il colore del numero nei fine settimana. La data rimane selezionabile. `sf-datepicker-another-month` attenua i giorni dei mesi adiacenti nella prima e nell’ultima settimana. `sf-datepicker-day-info` mostra sotto al numero una breve indicazione, per esempio i posti disponibili, gli eventi o il prezzo. `sf-datepicker-day-special` aggiunge un punto per una festività o un evento.

:::example {id="components/datepicker/day-kinds" label="Tipi di giorno"}
:::

### Celle per mesi e anni

`sf-datepicker-text` rappresenta un mese o un anno senza mostrare i giorni. Queste celle supportano gli stessi stati dei giorni, compresi `active`, `disabled` e le tre parti dell’intervallo `sf-datepicker-text-start`, `sf-datepicker-text-selected` e `sf-datepicker-text-end`. Per ottenere una fascia continua disponi le celle in una griglia senza spazi (`grid grid-col-3` senza `gap-*`). Applica `aria-pressed="true"` a ogni cella dell’intervallo, comprese quelle centrali.

:::example {id="components/datepicker/text-cells" label="Celle per mesi e anni"}
:::

## Stati

Le classi e l’attributo nativo `disabled` del pulsante determinano lo stato del giorno. Il componente gestisce il passaggio del puntatore e la pressione.

### Stato selezionato

La classe `active` applica il colore principale allo sfondo del giorno selezionato, anche nel fine settimana. Comunica la selezione anche tramite `aria-pressed="true"` o `aria-label`.

:::example {id="components/datepicker/state-active" label="Giorno selezionato"}
:::

### Periodo

Usa `sf-datepicker-day-start` per il primo giorno dell’intervallo, `sf-datepicker-day-selected` per i giorni intermedi e `sf-datepicker-day-end` per l’ultimo. Gli estremi hanno lo sfondo del colore principale e gli angoli esterni arrotondati. I giorni intermedi hanno uno sfondo più chiaro.

:::example {id="components/datepicker/state-range" label="Periodo dal 14 al 18 settembre"}
:::

### Stato disabilitato

L’attributo nativo `disabled` o la classe `disabled` attenuano il numero e la descrizione del giorno. Un giorno disabilitato nel fine settimana perde anche il colore del fine settimana. L’attributo nativo `disabled` lo esclude inoltre dalla sequenza di focus.

:::example {id="components/datepicker/state-disabled" label="Giorni disabilitati"}
:::

### Focus

Quando si raggiunge il giorno con Tab, `:focus-visible` disegna il contorno di focus. Nell’esempio la classe `focus-visible` applica lo stesso stile di `:focus-visible`.

:::example {id="components/datepicker/state-focus" label="Giorno con focus"}
:::

## Accessibilità

- In `aria-label` indica la data completa del pulsante, ad esempio «15 settembre 2026». Con il solo numero un lettore di schermo non può comunicare il mese e l’anno.
- Accompagna il colore con `aria-pressed`, `disabled` e una descrizione in `aria-label` per comunicare selezione, intervallo, fine settimana e disabilitazione. Nel markup statico un giorno è un pulsante con `aria-pressed`. Il [calendario smart](/it/smart/forms/datepicker/) genera una tabella `role="grid"`, in cui ogni giorno è un `role="gridcell"` con `aria-selected` e il giorno corrente ha `aria-current="date"`.
- Segnala la data odierna con `aria-current="date"` oppure con la classe `sf-datepicker-day-today`. Il calendario la evidenzia con un bordo.
- Per spostarsi con le frecce, con Home e Fine o per cambiare mese da tastiera, usa Smart Datepicker o implementa la navigazione nel tuo codice.
- In modalità colori forzati i giorni selezionati e quelli disabilitati usano i colori di sistema.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-datepicker` |
| Parti | `sf-datepicker-another-month`, `sf-datepicker-choice`, `sf-datepicker-container`, `sf-datepicker-context`, `sf-datepicker-day`, `sf-datepicker-day-date`, `sf-datepicker-day-end`, `sf-datepicker-day-info`, `sf-datepicker-day-mark`, `sf-datepicker-day-mark--dot`, `sf-datepicker-day-mark--error`, `sf-datepicker-day-mark--neutral`, `sf-datepicker-day-mark--success`, `sf-datepicker-day-mark--tertiary`, `sf-datepicker-day-mark--warning`, `sf-datepicker-day-off`, `sf-datepicker-day-selected`, `sf-datepicker-day-special`, `sf-datepicker-day-start`, `sf-datepicker-day-today`, `sf-datepicker-dayline`, `sf-datepicker-dayline-date`, `sf-datepicker-grid`, `sf-datepicker-indicator`, `sf-datepicker-main`, `sf-datepicker-period`, `sf-datepicker-preset`, `sf-datepicker-presets`, `sf-datepicker-ribbon`, `sf-datepicker-ribbon-month`, `sf-datepicker-ribbon-title`, `sf-datepicker-row`, `sf-datepicker-sheet-close`, `sf-datepicker-sheet-foot`, `sf-datepicker-sheet-head`, `sf-datepicker-sheet-presets`, `sf-datepicker-sheet-summary`, `sf-datepicker-sheet-title`, `sf-datepicker-sheet-today`, `sf-datepicker-sheet-weekdays`, `sf-datepicker-text`, `sf-datepicker-text-end`, `sf-datepicker-text-selected`, `sf-datepicker-text-start`, `sf-datepicker-time`, `sf-datepicker-time-part`, `sf-datepicker-time-separator`, `sf-datepicker-time-step`, `sf-datepicker-time-value`, `sf-datepicker-top`, `sf-datepicker-top--years`, `sf-datepicker-week`, `sf-datepicker-weekday`, `sf-datepicker-weekday-off`, `sf-datepicker-weekdays`, `sf-datepicker-wrap` |
| Modificatori | `sf-datepicker--inline`, `sf-datepicker--presets`, `sf-datepicker--range`, `sf-datepicker--sheet`, `sf-datepicker--time` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-datepicker`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-datepicker-background-color` | Superficie del calendario e degli elenchi di mesi e anni. | `var(--sf-surface-popup)` |
| `--sf-datepicker-day-color` | Colore del numero a riposo. I giorni dei mesi adiacenti, i fine settimana e i giorni disabilitati o selezionati hanno colori propri. | `var(--sf-on-surface)` |
| `--sf-datepicker-selected-background-color` | Sfondo del giorno selezionato e delle estremità dell’intervallo. | `var(--sf-primary)` |
| `--sf-datepicker-selected-color` | Colore del numero del giorno selezionato. | `var(--sf-on-primary)` |
| `--sf-datepicker-range-background-color` | Sfondo dei giorni compresi tra gli estremi dell’intervallo. | `var(--sf-primary-container)` |
| `--sf-datepicker-weekday-color` | Colore dei nomi dei giorni della settimana sopra la griglia. | `var(--sf-on-surface-variant)` |
| `--sf-datepicker-day-off` | Colore dei fine settimana. Il numero usa il rosso della tavolozza. Per i giorni dei mesi adiacenti il colore si applica all’80%. | `light-dark(var(--sf-red-40), var(--sf-red-80))` |

```css
.sf-datepicker {
  --sf-datepicker-background-color: var(--sf-surface-popup);
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-datepicker`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-datepicker--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-surface-place, var(--sf-surface-popup))` | `--sf-datepicker-context--background-color`, `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-datepicker--border-bottom-left-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-end-start-radius` |
| `--sf-datepicker--border-bottom-right-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-end-end-radius` |
| `--sf-datepicker--border-top-left-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-start-start-radius` |
| `--sf-datepicker--border-top-right-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-start-end-radius` |
| `--sf-datepicker--box-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker.sf-datepicker--sheet`: `none` | `box-shadow` |
| `--sf-datepicker--day-off-color` | `var(--sf-datepicker-day-off, light-dark(var(--sf-red-40), var(--sf-red-80)))` | `--sf-datepicker-day-date--color`, `--sf-datepicker-day-info--color`, `--sf-datepicker-weekday--color` |
| `--sf-datepicker--inline-size` | `calc(var(--sf-datepicker-day--height, var(--sf-ui-1--control-height)) * 7 + var(--sf-datepicker--padding-left, var(--sf-space-1/3)) + var(--sf-datepicker--padding-right, var(--sf-space-1/3)))` | `width`, `inline-size` |
| `--sf-datepicker--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `padding-bottom` |
| `--sf-datepicker--padding-left` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-start` |
| `--sf-datepicker--padding-right` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-end` |
| `--sf-datepicker--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `padding-top` |
| `--sf-datepicker-another-month--opacity` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day.sf-datepicker-another-month:not(:disabled):not(.active):not(.disabled):not(.sf-datepicker-day-selected):not(.sf-datepicker-day-start):not(.sf-datepicker-day-end)`: `1` | `opacity` |
| `--sf-datepicker-context--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker .sf-datepicker-context`: `var(--sf-datepicker--background-color, var(--sf-datepicker-background-color, var(--sf-surface-popup)))` | `background` |
| `--sf-datepicker-day--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-day--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`: `0` | `border-end-end-radius` |
| `--sf-datepicker-day--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`: `0` | `border-end-start-radius` |
| `--sf-datepicker-day--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`: `0` | `border-start-end-radius` |
| `--sf-datepicker-day--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`: `0` | `border-start-start-radius` |
| `--sf-datepicker-day--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-ui-2--control-height)` | `height`, `block-size`, `--sf-datepicker--inline-size` |
| `--sf-datepicker-day-date--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-datepicker-day-color, var(--sf-on-surface))` | `color` |
| `--sf-datepicker-day-date--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-date--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--size)` | `font-size` |
| `--sf-datepicker-day-date--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-date--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--height)` | `line-height`, `top`, `inset-block` |
| `--sf-datepicker-day-info--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-datepicker-day-info--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-info--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-datepicker-day-info--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-info--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-datepicker-day-mark--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day > .sf-datepicker-day-mark`: `var(--sf-primary)` | `color` |
| `--sf-datepicker-day-mark--size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day > .sf-datepicker-day-mark`: `var(--sf-a6)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-datepicker-day-special--size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-day.sf-datepicker-day-special .sf-datepicker-day-date::after`: `var(--sf-space-1/4)` | `width`, `inline-size`, `height`, `block-size`, `margin-inline-start` |
| `--sf-datepicker-main--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker .sf-datepicker-main`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-presets--inline-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker.sf-datepicker--presets`: `calc(var(--sf-ui-1--control-height) * 5)` | `width`, `inline-size`, `flex` |
| `--sf-datepicker-row--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker .sf-datepicker-row`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-text`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-text.sf-datepicker-text-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-datepicker-text--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-text.sf-datepicker-text-end`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-datepicker-text--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-text.sf-datepicker-text-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-datepicker-text--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-text.sf-datepicker-text-end`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-datepicker-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker-text`: `var(--sf-on-surface)` | `color` |
| `--sf-datepicker-top--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker .sf-datepicker-top`: `var(--sf-surface-popup)` | `background-color` |
| `--sf-datepicker-top--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/4)` | `padding-bottom` |
| `--sf-datepicker-top--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/3)` | `padding-inline-end` |
| `--sf-datepicker-top--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/3)` | `padding-inline-start` |
| `--sf-datepicker-top--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/4)` | `padding-top` |
| `--sf-datepicker-weekday--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-datepicker .sf-datepicker-weekday.sf-datepicker-weekday-off`: `var(--sf-datepicker--day-off-color)` | `color` |

## Vedi anche

- [Date selettore componente smart](/it/smart/forms/datepicker/) 
