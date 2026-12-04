---
title: "Menu a discesa"
description: "Consente di scegliere uno o più valori da un elenco di opzioni che si apre su richiesta."
profile: reference
---

# Menu a discesa

:badge[sf-dropdown]{variant=outline scheme=on-surface size=1/2} :badge[1.18.4]{variant=outline scheme=on-surface size=1/2}

Il menu a discesa permette di scegliere uno o più valori occupando poco spazio. L’etichetta del campo indica che cosa scegliere. Se le opzioni sono poche e possono restare visibili sullo schermo, usa [pulsanti di opzione](/it/components/forms/radio/) o [caselle di controllo](/it/components/forms/checkbox/).

## Esempio

:::example {id="components/dropdown/overview" label="Selezione della città"}
:::

## Markup

L’esempio mostra il markup minimo. Le parti sono nidificate così: `sf-dropdown` → etichetta `sf-dropdown-label`, campo `sf-dropdown-field` e elenco `sf-list`.

- Assegna alla radice `sf-dropdown` la dimensione `sf-dropdown--size-{dimensione}`, l’aspetto del campo (`sf-dropdown--outlined` o `sf-dropdown--filled`), la modalità di visualizzazione dei valori scelti (`sf-dropdown--text` o `sf-dropdown--tag`) e le utilità `flex flex-col`. L’attributo `value` contiene i valori iniziali, separati da virgole e nel formato usato dal codice.
- Etichetta del campo — `sf-dropdown-label` con testo in `sf-dropdown-text`.
- Il campo `sf-dropdown-field` con le utilità `cursor-pointer items-cross-center transition flex relative` contiene un `input` di tipo `hidden` con classe `sf-dropdown-hidden-input` e attributo `name`, che invia la selezione con il modulo. Contiene inoltre un `input` di testo con `placeholder` e il pulsante di apertura `sf-icon-button … absolute` con la freccia `keyboard_arrow_down`.
- La struttura dell’elenco è `sf-list` → `sf-list-container-wrap` → `sf-list-container` → voci `sf-list-item`. Inserisci il valore usato dal codice in `data-value` e l’etichetta visibile in `sf-list-item-container`.
- Lo script associa il pulsante all’elenco, imposta ruoli e stati, mostra la selezione nel campo ed emette gli eventi. Si attiva automaticamente.

## Varianti

### Aspetto del campo

`sf-dropdown--outlined`, `sf-dropdown--filled` • [riferimento](#classi)

`sf-dropdown--outlined` mostra il campo con bordo e `sf-dropdown--filled` con sfondo tonale. Il campo usa il raggio dei controlli (`--sf-radius--ui`) e il pannello il raggio delle superfici grandi (`--sf-radius--surface`). Quando il menu con sfondo è aperto o ha il focus, il campo assume l’aspetto con bordo. Scegli lo stesso aspetto usato per gli altri campi del modulo.

:::example {id="components/dropdown/variants" label="Campo con bordo e campo con sfondo"}
:::

### Visualizzazione della selezione

`sf-dropdown--text`, `sf-dropdown--tag` • [riferimento](#classi)

`sf-dropdown--text` mostra le etichette selezionate in linea; `sf-dropdown--tag` le mostra come tag separati. L’attributo `multiple` abilita la selezione multipla, attiva per impostazione predefinita con `sf-dropdown--tag`. Il campo nascosto invia i valori in una stringa separata da virgole.

Il tag viene rimosso con il cerchio di cancellazione sul tag stesso o selezionandolo nuovamente nell’elenco. La descrizione lunga del tag viene abbreviata con punti di sospensione, i tag vengono passati a una nuova riga e non coprono il pulsante di espansione.

:::example {id="components/dropdown/tags" label="Etichette in linea e tag"}
:::

### Dimensione

`sf-dropdown--size-1/2`, `sf-dropdown--size-1`, `sf-dropdown--size-2` • [riferimento](#classi)

Tre livelli, come i campi dei form: `sf-dropdown--size-1/2`, `sf-dropdown--size-1` e `sf-dropdown--size-2`. La dimensione modifica l'altezza, i margini, il testo, gli elementi elencati e il pulsante di apertura insieme; agli elementi elencati assegna la dimensione dell'elenco `sf-list-item--size-…` dello stesso livello. I valori `1/3` e `3` vengono letti come `1/2` e `2` e generano un avviso nel console.

:::example {id="components/dropdown/sizes" label="Dimensioni 1/2, 1 e 2"}
:::

### Larghezza

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [riferimento](#classi)

La larghezza del campo viene definita in base al valore per cui è stato progettato: `short` — 20 caratteri (livello, data, numero, codice), `medium` — 28 (nome, telefono), `long` — 44 (percorso, e-mail, indirizzo). La classe viene impostata sull'elemento campo (`.sf-dropdown`): il campo non supera questa larghezza e non supera la larghezza del suo contenitore. I caratteri seguono la dimensione del testo, la densità e il telefono: 160, 224 e 652 px per testo di 16, 140, 196 e 308 px in densità compatta e su telefono. Senza classe, il campo occupa l'intera larghezza del contenitore. Il componente smart `sf-dropdown` assegna la stessa classe attraverso la configurazione `width="short | medium | long"`, per cui la larghezza rimane costante dal primo frame.

:::example {id="components/dropdown/width" label="Larghezza del menu a discesa"}
:::

### Densità

A densità compatta (`data-sf-density="compact"` per area o per `<html>`), il campo e le righe della lista si spostano di un livello insieme al testo: il campo del livello 1 misura 32 px invece che 40.

:::example {id="components/dropdown/density" label="Densità normale e compatta"}
:::

### Voci dell’elenco

L'elemento contiene testo (`sf-list-item--text`), icona (`sf-list-item--icon`), segno di spunta (`sf-list-item--checkbox`), avatar (`sf-list-item--avatar`) o etichetta colorata (`sf-list-item--color`). L'immagine incapsulata ha carattere decorativo: il focus e la selezione appartengono all'intero elemento. L'elemento non è un pulsante o un segno di spunta autonomo: il comportamento, il tastierino e `aria-selected` sono definiti dal menu a discesa.

:::example {id="components/dropdown/options" label="Tipi di voce"}
:::

### Bandiere nelle voci

Inserisci la [bandiera](/it/components/content/flag/) al posto dell’icona in una voce `sf-list-item--icon`, usando `sf-flag sf-flag--rect` con il codice del paese in `data-country` e l’attributo `aria-hidden="true"`. La bandiera selezionata viene mostrata anche nel campo. Scrivi ogni nome di lingua nella lingua stessa e assegna alla voce l’attributo `lang`. Una bandiera indica un paese: se la stessa lingua compare per più paesi, indica la variante nell’etichetta, ad esempio «English (UK)».

:::example {id="components/dropdown/language" label="Selezione della lingua"}
:::

Per cambiare la lingua del sito puoi usare il componente smart [Selezione della lingua](/it/smart/navigation/language/) (`sf-language`): mostra i nomi nelle rispettive lingue, rimanda all’indirizzo di ogni versione e cambia la lingua della pagina. Non usa bandiere.

### Ricerca

La ricerca occupa un’intestazione `sf-list-search` senza bordo. Icona e testo si allineano a quelli delle voci; una linea a tutta larghezza separa l’intestazione dall’elenco. Scorrono solo le righe. La ricerca filtra le etichette visibili e conserva i valori usati dal codice. Aggiungila a partire da dieci voci; negli elenchi brevi non occorre, anche per il componente smart `<sf-dropdown>`.

```html
<div class="sf-list sf-list--size-1 flex flex-col">
  <label class="sf-list-search">
    <i class="sf-icon sf-list-search-icon" aria-hidden="true">search</i>
    <input class="sf-list-search-input" type="text" aria-label="Ricerca nell’elenco" placeholder="Ricerca">
  </label>
  <div class="sf-list-container-wrap">…</div>
</div>
```

:::example {id="components/dropdown/search" label="Elenco con ricerca"}
:::

### Gruppi

La riga `sf-list-heading` con testo in `sf-list-heading-container` inizia un gruppo: i punti sotto di esso vengono letti insieme e il nome del gruppo non viene ripetuto in ogni punto. L'intestazione non viene selezionata e non riceve il focus.

:::example {id="components/dropdown/groups" label="Voci suddivise in gruppi"}
:::

### Controllo di apertura personalizzato

Un altro controllo può aprire l’elenco al posto del campo, per esempio un pulsante icona nell’intestazione del gruppo o un «+» nella barra degli strumenti. Inseriscilo in `sf-dropdown-trigger` al posto di `sf-dropdown-field`: il componente gestisce il clic e tu decidi l’aspetto del controllo. Con `sf-list--free-width` l’elenco usa una larghezza propria, indipendente da quella del controllo.

Nell’esempio le voci sono disposte su una griglia. `sf-list-container--grid` crea righe di sei voci; `--sf-list-container--columns` imposta il numero di colonne e `--sf-dropdown--grid-height` l’altezza dell’area scorrevole. La voce mostra l’immagine e conserva l’etichetta per la ricerca e per il suggerimento `title`.

:::example {id="components/dropdown/trigger" label="Controllo di apertura personalizzato"}
:::

### Posizionamento dell’elenco

Quando si apre, l’elenco usa il livello superiore della pagina tramite la Popover API nativa. I contenitori che ritagliano il contenuto e le finestre modali non lo nascondono. Si apre sotto il campo; se manca spazio, si apre sopra, si sposta verso l’interno vicino al bordo dello schermo e limita l’altezza all’area visibile. L’attributo `portal="false"` lo mantiene nel flusso della pagina.

:::example {id="components/dropdown/portal" label="Posizionamento dell’elenco"}
:::

## Stati

### Selezione, disattivazione e campo obbligatorio

L'elemento selezionato riceve la classe `selected` e `aria-selected="true"`; lo script li assegna attraverso l'attributo `value` o a seconda della scelta. L'attributo `disabled` sull'elemento radice (o sulla classe `disabled`) disattiva l'elenco intero, mentre la classe `disabled` sull'elemento specifico attiva un singolo elemento. L'attributo `required` segnala un campo obbligatorio; l'asterisco nel testo viene visualizzato tramite `sf-dropdown-required`. Il ripristino della forma restituisce la selezione impostata al momento del collegamento.

:::example {id="components/dropdown/states" label="Campo obbligatorio"}
:::

### Errore

La classe `error` sulla radice mostra l’errore come nel [campo di testo](/it/components/forms/inputs/): bordo ed etichetta assumono il colore di errore, mentre sotto il campo compare il messaggio `sf-dropdown-message`, senza icona e con testo di una dimensione inferiore. Collega il messaggio al campo con `aria-describedby` e assegna al campo `aria-invalid="true"`. L’errore resta visibile anche al passaggio del puntatore, al focus e quando l’elenco è aperto.

:::example {id="components/dropdown/error" label="Errore nell'elezione"}
:::

## Accessibilità

- L’etichetta visibile `sf-dropdown-label` dà il nome al campo. Lo script la associa sia al pulsante sia all’elenco. `placeholder` suggerisce di effettuare una scelta e non sostituisce l’etichetta.
- Il pulsante di apertura riceve `aria-haspopup="listbox"`, `aria-expanded` e `aria-controls`; l’elenco riceve `role="listbox"` e `aria-multiselectable`, mentre le voci ricevono `role="option"`, `aria-selected` e `aria-disabled`.
- Il tasto Tab porta al pulsante di apertura. Freccia giù, Freccia su, Invio o Spazio aprono l’elenco. Al suo interno le frecce spostano il focus tra le voci, Home ed End alla prima e all’ultima voce. Invio e Spazio selezionano, Esc chiude, Tab chiude e prosegue nella pagina.
- Iconcine, bandierine e segnali all'interno degli elementi sono nascosti tramite `aria-hidden="true"`.

## JavaScript

Lo script si carica automaticamente e gestisce ogni `.sf-dropdown`, inclusi quelli aggiunti in seguito. Ignora le radici già renderizzate dal componente smart `<sf-dropdown>`.

Alla selezione, la radice emette l’evento `change`, che risale il DOM. `detail` contiene `value` e `label` della voce selezionata, `values` con tutti i valori selezionati, `item`, `root` e `multiple`. Rimuovendo un tag con la croce si genera lo stesso evento con `value`, `label` e `item: null` vuoti.

:::example {id="components/dropdown/change" label="Città e tempi di consegna" preview=sandbox log="change" log_open=true}
:::

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-dropdown` |
| Parti | `sf-dropdown-field`, `sf-dropdown-field-visual`, `sf-dropdown-label`, `sf-dropdown-message`, `sf-dropdown-option-dot`, `sf-dropdown-option-ink--error`, `sf-dropdown-placeholder`, `sf-dropdown-required`, `sf-dropdown-tag-container`, `sf-dropdown-text`, `sf-dropdown-trigger`, `sf-dropdown-value` |
| Modificatori | `sf-dropdown--band`, `sf-dropdown--filled`, `sf-dropdown--outlined`, `sf-dropdown--tag`, `sf-dropdown--text` |
| Dimensioni | `sf-dropdown--size-1`, `sf-dropdown--size-1/2`, `sf-dropdown--size-1/3`, `sf-dropdown--size-2`, `sf-dropdown--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

La tabella mostra le variabili usate dal componente e i valori assegnati dai modificatori. Queste variabili sono interne e possono cambiare nome o struttura. Per personalizzare il progetto usa i token condivisi. Per modificare più a fondo un componente smart, intervieni sul suo template. Vedi [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente). Il valore predefinito proviene dalla regola di base del blocco (`.sf-dropdown`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-dropdown--band-edge` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-edge, calc(var(--sf-px) * 0))` | `--sf-dropdown--band-inset`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-dropdown--band-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-end, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-inset` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--band`: `calc(var(--sf-space-1/4) + var(--sf-space-1/2) + var(--sf-dropdown--band-edge))` | `--sf-dropdown-field--padding-inline-start`, `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-radius, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--border-start-start-radius`, `--sf-dropdown-field--border-start-end-radius` |
| `--sf-dropdown--band-row` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--band`: `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size` |
| `--sf-dropdown--inset` | `var(--sf-space-1)` | `--sf-field-action--inset`, `--sf-dropdown--value-inset`, `--sf-dropdown-field--padding-inline-end`, `--sf-dropdown-field--padding-inline-start`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--line-radius` | `min(var(--sf-dropdown-radius, var(--sf-dropdown--radius, var(--sf-radius--ui))), var(--sf-ui-1--control-height) / 2)` | `--sf-dropdown--value-inset`, `--sf-dropdown--tag-radius`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--search-padding` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown .sf-list > .sf-list-search`: `calc(var(--sf-dropdown--inset, var(--sf-space-1)) - var(--sf-space-1/4) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius, var(--sf-radius-1/2)) - var(--sf-radius-1/2)) / 2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-dropdown--tag-picture` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container .sf-tag.sf-tag--inline.sf-tag--inline > .sf-avatar`: `max(var(--sf-b6), calc(var(--sf-dropdown-tag-line--box) - 2 * var(--sf-space-1/4)))` | `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height` |
| `--sf-dropdown--tag-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown .sf-dropdown-tag-container`: `var(--sf-tag-radius, max(var(--sf-radius-1/2), var(--sf-dropdown--line-radius) - var(--sf-space-1/4)))` | `--sf-tag--border-top-left-radius`, `--sf-tag--border-top-right-radius`, `--sf-tag--border-bottom-left-radius`, `--sf-tag--border-bottom-right-radius` |
| `--sf-dropdown--value-inset` | `calc(var(--sf-dropdown--inset) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-dropdown-field--padding-inline-start` |
| `--sf-dropdown-field--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-dropdown-field--border` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown .sf-dropdown-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-end-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `0` | `border-end-end-radius` |
| `--sf-dropdown-field--border-end-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `0` | `border-end-start-radius` |
| `--sf-dropdown-field--border-start-end-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `var(--sf-dropdown--band-radius)` | `border-start-end-radius` |
| `--sf-dropdown-field--border-start-start-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `var(--sf-dropdown--band-radius)` | `border-start-start-radius` |
| `--sf-dropdown-field--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-field--line-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--filled.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-dropdown-field--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-ui-1/2--space-x)` | `padding-inline-end`, `inset-inline-end` |
| `--sf-dropdown-field--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-ui-1/2--space-x)` | `padding-inline-start` |
| `--sf-dropdown-field--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-dropdown-input--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-input--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-input--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text-size-1)` | `font-size`, `--sf-dropdown-placeholder--font-size` |
| `--sf-dropdown-input--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-input--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text-height-1)` | `line-height`, `--sf-dropdown-placeholder--line-height` |
| `--sf-dropdown-input--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`: `var(--sf-text-size-4)` | `padding-inline-end` |
| `--sf-dropdown-input--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start` |
| `--sf-dropdown-label--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown .sf-dropdown-label`: `transparent` | `background-color` |
| `--sf-dropdown-label--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown .sf-dropdown-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-message--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.error .sf-dropdown-message`: `var(--sf-error)` | `color` |
| `--sf-dropdown-message--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-dropdown-message--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-dropdown-placeholder--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-dropdown-placeholder--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-placeholder--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-dropdown-placeholder--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-dropdown-required--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown .sf-dropdown-required`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-required--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown .sf-dropdown-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-required--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-required--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown .sf-dropdown-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-required--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-dropdown-tag-container--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container`: `var(--sf-gap--tags)` | `gap` |
| `--sf-dropdown-tag-line--box` | `var(--sf-dropdown-tag-line--height)` | `--sf-tag--line`, `--sf-dropdown--tag-picture`, `height`, `block-size`, `width`, `inline-size`, `margin-top`, `margin-bottom`, `margin-block`, `max-height`, `max-block-size`, `--sf-flag--size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-dropdown-tag-line--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1/2`: `var(--sf-text-height-1/2)` | `--sf-dropdown-tag-line--box` |
| `--sf-dropdown-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown .sf-dropdown-text`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-text--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown .sf-dropdown-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-text--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown .sf-dropdown-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`: `var(--sf-text-height-1/2)` | `line-height` |

## Vedi anche

- [Menu di contesto ](/it/components/navigation/context-menu/) 
- [Riduzione componente smart](/it/smart/navigation/dropdown/) 
- [Selettore di lingua componente smart](/it/smart/navigation/language/) 
