---
title: "Tag"
description: "Mostra in poco spazio una categoria, un valore selezionato, un filtro o uno stato."
profile: reference
---

# Tag

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.10.1]{variant=outline scheme=on-surface size=1/2}

Il tag mostra in poco spazio una categoria, un valore selezionato, un filtro o uno stato. Di base è un’etichetta. Rendilo un pulsante solo quando è selezionabile; per un valore rimovibile aggiungi un pulsante di rimozione separato. Per un numero o uno stato nell’angolo di un altro elemento, usa un [badge](/it/components/feedback/badges/).

## Esempio

:::example {id="components/tags/overview" label="Etichette delle sezioni"}
:::

## Markup

L’esempio mostra il markup minimo: un elemento con classi di blocco `sf-tag`, contenuto (`sf-tag--default`) e dimensioni (`sf-tag--size-1`), all'interno di cui c'è un'etichetta `<span class="sf-tag-container">`.

- La distribuzione è definita dalle utilità `inline-flex flex-row flex-nowrap items-center`.
- Etichetta statica — `<div>` o `<span>` senza ruolo e senza punto Tab.
- Filtro selezionato — nativo `<button type="button">` con `sf-tag--interactive` e `aria-pressed`.
- Valore eliminabile — etichetta statica con `sf-tag--removable` e un pulsante di eliminazione all'interno. Non combinare selezione e eliminazione in un'unica etichetta.
- Nascondi alle tecnologie assistive l’icona, il punto colorato, l’avatar e la spunta (`aria-hidden="true"`) quando l’etichetta ne esprime già il significato.
- Il componente non ha JavaScript proprio: la scelta e l'eliminazione vengono gestite dall'applicazione.

## Varianti

### Contenuto

`sf-tag--default`, `sf-tag--checkbox`, `sf-tag--icon` • [riferimento](#classi)

Il modificatore del contenuto aggiunge un segnaposto prima dell’etichetta: `sf-tag--default` — solo testo; `sf-tag--checkbox` — filtro selezionabile: finché non è selezionato, il segnaposto non esiste, il filtro selezionato riceve una spunta `sf-tag-check`; `sf-tag--icon` — icona `sf-icon`; `sf-tag--color` — etichetta colorata `sf-tag-color-icon` (il colore è definito dall'utility del fondo); `sf-tag--avatar` — avatar con dimensione `1/4`.

:::example {id="components/tags/types" label="Contenuto del tag"}
:::

### Stato

`sf-tag--info`, `sf-tag--success`, `sf-tag--warning`, `sf-tag--error` • [riferimento](#classi)

`sf-tag--info`, `sf-tag--success`, `sf-tag--warning` e `sf-tag--error` assegnano al tag il colore dello stato. Il punto [`sf-dot`](/it/components/feedback/dot/) prima dell’etichetta riprende lo stesso colore. Per lo stato neutro usa `sf-tag--default`. Descrivi lo stato anche nell’etichetta, così che sia comprensibile indipendentemente dal colore.

Usa un tag per un valore che l’utente può selezionare, aggiungere o rimuovere. Per indicare uno stato puramente informativo usa un [badge di stato](/it/components/feedback/badges/).

:::example {id="components/tags/statuses" label="Stati del tag"}
:::

### Aspetto

`sf-tag--appearance-outline`, `sf-tag--appearance-ghost` • [riferimento](#classi)

L’aspetto è indipendente dalle altre proprietà. Senza una classe dedicata il tag usa un riempimento neutro. `sf-tag--appearance-outline` combina un riempimento tenue con un contorno di un livello più intenso della [scala neutra](/it/guide/colour/palettes/); è adatto a un tag su uno sfondo colorato o su un’immagine. `sf-tag--appearance-ghost` è trasparente e mostra lo sfondo al passaggio del puntatore se il tag è selezionabile. Questi aspetti si applicano ai tag neutri (`default`, `icon`, `color`, `avatar`, `checkbox`). I tag di stato mantengono il proprio colore per renderlo riconoscibile. Il contorno `outline` è un’ombra interna, quindi l’altezza del tag resta uguale a quella dei tag vicini.

:::example {id="components/tags/appearance" label="Tipi di etichetta"}
:::

### Dimensione

I valori `1/3`, `1/2`, `1`, `2` e `3` allineano il testo e i margini del tag con i livelli di testo; il raggio di tutti i valori è lo stesso — il raggio dei controlli `--sf-radius--ui`. Fuori dal campo del tag, il controllo della scala di altezza: il tag con dimensione N ha altezza pari al pulsante con dimensione N (28, 32, 40, 48, 56 px), quindi prendi la stessa dimensione accanto al pulsante. All'interno del campo del tag, la parte del campo prende la riga. I tag delle gruppi sono separati da 4 px l'uno dall'altro e tra le righe (`gap-1/4`).

:::example {id="components/tags/sizes" label="Dimensioni del tag"}
:::

### Altezza

`sf-tag--height-low`, `sf-tag--height-high`, `sf-tag--height-highest` • [riferimento](#classi)

La variante di altezza modifica solo la spaziatura verticale. `sf-tag--height-low` riduce l’altezza normale, mentre `sf-tag--height-high` e `sf-tag--height-highest` la aumentano. Senza una classe aggiuntiva rimane l’altezza standard. Corpo del testo e raggio degli angoli dipendono dalla dimensione del tag.

:::example {id="components/tags/spacing" label="Altezza del tag"}
:::

### Link e indicatore di colore

`sf-tag--link`, `sf-tag-color-icon--hue` • [riferimento](#classi)

Un tag che porta alla pagina: un collegamento `<a>` con classe `sf-tag--link`: senza casella e croce, il testo sottolineato appare sotto il cursore. Il colore dai dati è un punto prima dell’etichetta, il tag stesso rimane neutro: `<span class="sf-tag-color-icon sf-tag-color-icon--hue sf-hue-teal">` assume un colore intenso estratto dalla griglia nei due temi. Il diametro del punto è una scala di dimensione del tag: 6 px per 1/3, 8 px per 1/2, 24 px per 1 e 2, 16 px per 3.

:::example {id="components/tags/link-and-dot" label="Etichette con collegamento e etichette con punto di colore"}
:::

### Contatore e pulsante di rimozione

`sf-tag--removable` • [riferimento](#classi)

`sf-tag-count` dopo l’etichetta mostra un numero ausiliario, ad esempio il numero di compiti. `sf-tag--removable` prepara il tag per il pulsante di eliminazione: all'interno c'è [pulsante di chiusura](/it/components/actions/close/) con dimensione `1/3`, il nome accessibile del pulsante indica il valore da eliminare.

:::example {id="components/tags/actions" label="Etichetta con contatore e etichetta con eliminazione"}
:::

### In linea

`sf-tag--inline`, `sf-tag--line-1/2` • [riferimento](#classi)

`sf-tag--inline` posiziona un’etichetta su una riga di un altro elemento — testo, cella, campo a scelta multipla: elimina i margini superiori e inferiori e rende il pulsante di eliminazione altezza pari a una riga. Nella riga di testo, l'etichetta è solitamente più piccola di una riga rispetto al testo circostante. L'altezza della riga viene definita da `sf-tag--line-1/2`, `--line-1` e `--line-2` o dalla variabile `--sf-tag--line` sull'elemento. In combinazione con `sf-tag--height-low`, l'etichetta nella riga diventa una breve etichetta compatta del proprio dimensionamento — così il campo a scelta multipla mostra i valori selezionati.

:::example {id="components/tags/inline" label="Etichette nel campo testo"}
:::

### Testo lungo

Il tag occupa al massimo 20rem e resta entro la larghezza disponibile. Un’etichetta lunga termina con i puntini di sospensione. Il tag non genera scorrimento orizzontale e non si restringe per far posto al tag vicino. Usa le utilità del contenitore per regolare il ritorno a capo e lo spazio tra i tag.

:::example {id="components/tags/wrapping" label="Testo lungo"}
:::

## Stati

Suggerimento e clic sul tag selezionato mostra il valore.

### Stato selezionato

`active` insieme a `aria-pressed="true"` indica il filtro selezionato. La spunta `sf-icon sf-tag-icon sf-tag-check` appare prima dell’etichetta. Se il filtro non è selezionato, la spunta non occupa spazio. È `aria-pressed` a comunicare lo stato alle tecnologie assistive.

:::example {id="components/tags/state-active" label="Stato selezionato"}
:::

### Stato disabilitato

`disabled` colora lo sfondo di grigio e attenua il testo. Applica anche `disabled` al pulsante del filtro per escluderlo dalla sequenza di focus e impedire l’attivazione.

:::example {id="components/tags/state-disabled" label="Etichette non disponibili"}
:::

### Focus

Il tag selezionato e il pulsante di eliminazione, quando si passa con il tasto Tab, ricevono un anello di focus `:focus-visible`; esso rimane visibile anche in modalità a contrasto elevato. Nell'esempio il focus è indicato dalla classe `focus-visible`, che CSS legge insieme a `:focus-visible`.

:::example {id="components/tags/state-focus" label="Etichette con il focus"}
:::

## Accessibilità

- Un tag statico non riceve il ruolo e il punto Tab.
- Filtro selezionato — `<button>` su `aria-pressed`; avvolgi il gruppo di filtri in un elemento con `role="group"` e nome accessibile generale.
- Il pulsante di eliminazione indica il valore: «Elimina etichetta Importante». Dopo l'eliminazione, posiziona il focus sull'etichetta adiacente o sul campo di input.
- Illo status lo si deve comunicare con parole nel segno, e non solo con il colore.
- I marker prima dell’etichetta e il pulsante di cancellazione si trovano sui lati logici e si riflettono quando il testo viene scritto da destra a sinistra.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-tag` |
| Parti | `sf-tag-action`, `sf-tag-check`, `sf-tag-color-icon`, `sf-tag-color-icon--hue`, `sf-tag-container`, `sf-tag-count` |
| Modificatori | `sf-tag--appearance-ghost`, `sf-tag--appearance-outline`, `sf-tag--appearance-surface`, `sf-tag--avatar`, `sf-tag--checkbox`, `sf-tag--color`, `sf-tag--default`, `sf-tag--error`, `sf-tag--icon`, `sf-tag--info`, `sf-tag--inline`, `sf-tag--interactive`, `sf-tag--line-1`, `sf-tag--line-1/2`, `sf-tag--line-2`, `sf-tag--link`, `sf-tag--removable`, `sf-tag--success`, `sf-tag--warning` |
| Dimensioni | `sf-tag--size-1`, `sf-tag--size-1/2`, `sf-tag--size-1/3`, `sf-tag--size-2`, `sf-tag--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-tag`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-tag-background-color` | Sfondo del tag a riposo. Cambia al passaggio del puntatore, alla pressione e negli stati selezionato e disabilitato. | `var(--sf-surface-container)`; dipende dal tipo, dallo stato |
| `--sf-tag-color` | Colore dell’etichetta e del contatore a riposo. Lo stato disabilitato usa un colore proprio. | `var(--sf-on-surface)`; dipende dallo stato |
| `--sf-tag-radius` | Raggio degli angoli. | `var(--sf-radius--ui)` |
| `--sf-tag-padding-inline` | Spaziatura prima e dopo il contenuto. Nel testo in linea il tag conserva la spaziatura del contenitore. | `var(--sf-ui-1--space-x)`; dipende da dimensione |
| `--sf-tag-padding-block` | Spaziatura sopra e sotto il contenuto. Nel testo in linea il tag conserva la spaziatura del contenitore. | `var(--sf-ui-1--space-y-tightness-default)`; dipende da dimensione, spacing |
| `--sf-tag-gap` | Intervallo tra le parti della etichetta (ogni dimensione imposta 0: il testo separa la propria gradazione). | `0`; dipende da dimensione |

```css
.sf-tag {
  --sf-tag-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-tag`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-tag--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-tag-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-tag--block` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-block, var(--sf-ui-1/3--space-y-tightness-default))` | `padding-top`, `padding-bottom`, `--sf-tag--picture-pad` |
| `--sf-tag--box-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--appearance-outline, .sf-tag--appearance-surface):is(.sf-tag--color, .sf-tag--icon, .sf-tag--default, .sf-tag--avatar, .sf-tag--checkbox)`: `inset 0 0 0 var(--sf-px) var(--sf-surface-state-select)` | `box-shadow` |
| `--sf-tag--close-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--size-1/3`: `var(--sf-micro--cross-1/3)` | `--sf-close-icon--height`, `--sf-close-icon--width` |
| `--sf-tag--dot` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--size-1/3`: `var(--sf-micro--point-1/3)` | `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-tag--edge` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--size-1/3`: `var(--sf-a8)` | `--sf-tag--inline-start`, `--sf-tag--inline-end` |
| `--sf-tag--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--size-1/3`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tag--gap` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-gap, 0)` | `gap` |
| `--sf-tag--inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-end` |
| `--sf-tag--inline-line` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--inline.sf-tag--inline`: `var(--sf-tag--line)` | `line-height` |
| `--sf-tag--inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-start` |
| `--sf-tag--label-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--inline.sf-tag--inline`: `0` | `padding-inline-end` |
| `--sf-tag--label-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--inline.sf-tag--inline`: `0` | `padding-inline-start` |
| `--sf-tag--line` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--line-1/2`: `var(--sf-text-height-1/2)` | `--sf-tag--picture`, `line-height`, `--sf-tag--inline-line`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--size-1/3`: `var(--sf-text-height-1/3)` | `--sf-tag--picture`, `line-height`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-tag--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`: `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`: `var(--sf-ui-1--space-x)` | `padding-inline-start`, `--sf-tag-container--padding-inline-start` |
| `--sf-tag--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `--sf-tag--picture-pad` |
| `--sf-tag--picture` | `calc(var(--sf-tag--line-height) + 2 * var(--sf-tag--picture-pad) - 2 * var(--sf-space-1/4))` | `--sf-tag--picture`, `--sf-tag--picture-pull`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag--picture-pad` | `var(--sf-tag--block, var(--sf-tag-padding-block, var(--sf-tag--padding-top)))` | `--sf-tag--picture`, `--sf-tag--picture-pull` |
| `--sf-tag--picture-pull` | `calc(var(--sf-space-1/4) - var(--sf-tag--picture-pad))` | `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag-color-icon--border-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--color .sf-tag-color-icon`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-tag-color-icon--height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`: `var(--sf-text-height-1)` | `height` |
| `--sf-tag-color-icon--opacity` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--color.disabled .sf-tag-color-icon`: `var(--sf-opacity-30)` | `opacity` |
| `--sf-tag-color-icon--width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`: `var(--sf-text-height-1)` | `width`, `margin-inline-start` |
| `--sf-tag-container--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag .sf-tag-container`: `transparent` | `background-color` |
| `--sf-tag-container--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--color .sf-tag-container`: `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-container--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-tag-container--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-container--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-container--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-container--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag-container--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-ui-1--space-x)` | `padding-inline-start` |
| `--sf-tag-count--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--default .sf-tag-count`: `transparent` | `background-color` |
| `--sf-tag-count--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag.sf-tag--default .sf-tag-count`: `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-count--font-family` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text--family)` | `font-family` |
| `--sf-tag-count--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-count--font-weight` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-count--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-count--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-count`: `var(--sf-space-1/3)` | `padding-inline-end` |

## Vedi anche

- [Badges ](/it/components/feedback/badges/) 
- [Avatar ](/it/components/content/avatars/) 
- [Tag componente smart](/it/smart/content/tags/) 
