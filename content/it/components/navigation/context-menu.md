---
title: "Menu contestuale"
description: "Mostra accanto all’oggetto selezionato un breve elenco delle azioni disponibili."
profile: reference
---

# Menu contestuale

:badge[sf-context-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.19.1]{variant=outline scheme=on-surface size=1/2}

Il menu contestuale è un pannello in rilievo con le azioni disponibili per una riga di tabella, un file o una scheda. La sua larghezza si adatta alla voce più lunga. Per scegliere un valore in un modulo usa il [menu a discesa](/it/components/navigation/dropdown/).

## Esempio

:::example {id="components/context-menu/overview" label="Menu azioni"}
:::

## Markup

L’esempio mostra il markup minimo. La struttura è `sf-context-menu` → `relative` → pannello `sf-context-menu-content`.

- La radice `sf-context-menu` applica l’ombra.
- Il contenitore intermedio con l’utilità `relative` è obbligatorio: il CSS lo usa per limitare le dimensioni del pannello.
- Il pannello `sf-context-menu-content` con le utilità `flex flex-col` definisce sfondo e angoli arrotondati. Se le voci superano lo spazio disponibile, il pannello diventa scorrevole.
- Le voci sono righe `sf-context-menu-item`, con pulsanti o link che devono essere figli diretti di `sf-context-menu-content`. Vedi il [markup delle righe](#righe). Anche i pulsanti `sf-button` inseriti direttamente nel pannello vengono presentati come righe, come nell’esempio precedente. L’etichetta della voce rimane su una sola riga.
- Il componente definisce l’aspetto del menu. Il codice chiamante o il componente smart `<sf-menu-context>` si occupa di aprirlo accanto all’oggetto, posizionarlo, chiuderlo con Esc e ripristinare il focus.

## Varianti

### Righe

`sf-context-menu-item`, `sf-context-menu-heading`, `sf-context-menu-separator` • [riferimento](#classi)

Una riga `sf-context-menu-item` contiene la colonna iniziale `sf-context-menu-item-lead` con icona `sf-context-menu-item-icon`, l’etichetta `sf-context-menu-item-label` dentro `sf-context-menu-item-text` e, alla fine, il valore `sf-context-menu-item-value` o una scorciatoia da tastiera (componente [Tasti](/it/components/content/kbd/), `sf-context-menu-item-shortcut`). Usa `sf-context-menu-heading` per intestare il gruppo, `sf-context-menu-separator` per separare i gruppi e il modificatore `sf-context-menu-item--danger` per un’azione distruttiva. Icona e testo distano 16 px dal bordo del pannello, 12 px in modalità compatta o su telefono. Lo sfondo della riga evidenziata dista 4 px dal bordo. Il componente smart `<sf-menu-context>` genera lo stesso markup.

:::example {id="components/context-menu/rows" label="Voci di menu con gruppo e scorciatoie da tastiera"}
:::

### Densità

La riga ha l’altezza di un controllo della stessa dimensione: 32 px con densità normale, 28 px in modalità compatta (`data-sf-density="compact"` sull’area o su `<html>`). Per l’interazione al tocco l’altezza minima è 44 px.

:::example {id="components/context-menu/density" label="Densità normale e compatta"}
:::

### Dimensione delle voci

I pulsanti definiscono la propria dimensione con `sf-button--size-1/2`, `sf-button--size-1` o `sf-button--size-2`. L’inizio delle etichette è allineato al testo di un campo della stessa dimensione, così il menu aperto sotto il campo risulta allineato con esso. Usa la stessa dimensione per tutte le voci del menu.

:::example {id="components/context-menu/sizes" label="Voci in tre dimensioni"}
:::

### Ricerca

`sf-context-menu-content--search` • [riferimento](#classi)

Per aggiungere la ricerca assegna al pannello `sf-context-menu-content--search`. In questo caso il pannello non scorre: in alto resta il campo `sf-context-menu-search` con input `sf-context-menu-search-input`. Sotto, `sf-context-menu-list` contiene le voci e il messaggio di ricerca senza risultati in un’area scorrevole separata. La barra di scorrimento inizia sotto il campo. In entrambe le dimensioni del menu gli 8 px (`--sf-space-1/3`) attorno al campo corrispondono alla spaziatura del pannello. L’elenco mantiene quella spaziatura sui lati e in basso, così le voci restano allineate come nel menu senza ricerca. Nell’esempio l’altezza è limitata dal contenitore `h-f6`; in un menu aperto da un pulsante la limita l’altezza della finestra.

:::example {id="components/context-menu/search" label="Menu con ricerca delle città"}
:::

## Stati

### Voce selezionata

`sf-context-menu-item--chosen` • [riferimento](#classi)

In un elenco a scelta singola, `sf-context-menu-item--chosen` contrassegna la voce selezionata con lo sfondo tenue `--sf-primary-container` (livello 12 nel tema chiaro, 24 nel tema scuro). Voce selezionata e voce corrente usano lo stesso ruolo cromatico. Al passaggio del puntatore lo sfondo sale di un livello. In fondo alla riga non si riserva spazio per una spunta: il valore `sf-context-menu-item-value` si allinea al margine finale del pannello. Per la selezione multipla, la spunta `sf-context-menu-item-check` occupa la colonna delle icone `sf-context-menu-item-lead` all’inizio della riga. Riserva la colonna a tutte le voci per allineare il testo.

:::example {id="components/context-menu/chosen" label="Voce selezionata"}
:::

## Accessibilità

- Il markup statico `sf-context-menu` non assegna ruoli. Usa `role="menu"` solo se implementi tutte le interazioni da tastiera previste per quel ruolo.
- Per un elenco semplice di azioni, usa il componente smart `<sf-menu-context>` con `aria-label`. Assegna ai pulsanti e ai link diretti il ruolo `menuitem`, mantiene una sola voce nell’ordine di Tab e sposta il focus con Freccia su, Freccia giù, Home ed End.
- Il pulsante che apre il menu comunica lo stato con `aria-expanded`. Quando il menu si chiude, il focus torna al pulsante.
- Lo sfondo `sf-context-menu-item--chosen` segnala la selezione solo visivamente. Assegna `aria-checked="true"` e il ruolo `menuitemradio` alla voce selezionata, e `menuitemcheckbox` a una voce con spunta. Il componente `<sf-menu-context>` fornisce questi ruoli e i relativi comandi da tastiera.
- Offri un modo per accedere all’azione principale anche fuori dal menu contestuale.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-context-menu` |
| Parti | `sf-context-menu-back`, `sf-context-menu-body`, `sf-context-menu-body--scrollbar`, `sf-context-menu-choice`, `sf-context-menu-choice--band`, `sf-context-menu-choice--icons`, `sf-context-menu-choice-option`, `sf-context-menu-close`, `sf-context-menu-content`, `sf-context-menu-content--scrollbar`, `sf-context-menu-content--search`, `sf-context-menu-drill-head`, `sf-context-menu-footer`, `sf-context-menu-frame`, `sf-context-menu-group`, `sf-context-menu-head`, `sf-context-menu-header`, `sf-context-menu-header-avatar`, `sf-context-menu-header-caption`, `sf-context-menu-header-name`, `sf-context-menu-header-text`, `sf-context-menu-heading`, `sf-context-menu-item`, `sf-context-menu-item--chosen`, `sf-context-menu-item--current`, `sf-context-menu-item--danger`, `sf-context-menu-item--disabled`, `sf-context-menu-item--switch`, `sf-context-menu-item-avatar`, `sf-context-menu-item-caption`, `sf-context-menu-item-check`, `sf-context-menu-item-chevron`, `sf-context-menu-item-icon`, `sf-context-menu-item-label`, `sf-context-menu-item-lead`, `sf-context-menu-item-swatch`, `sf-context-menu-item-switch`, `sf-context-menu-item-switch-thumb`, `sf-context-menu-item-text`, `sf-context-menu-item-under`, `sf-context-menu-item-value`, `sf-context-menu-level-title`, `sf-context-menu-list`, `sf-context-menu-list--scrollbar`, `sf-context-menu-meter`, `sf-context-menu-meter-head`, `sf-context-menu-meter-name`, `sf-context-menu-meter-value`, `sf-context-menu-note`, `sf-context-menu-point`, `sf-context-menu-range`, `sf-context-menu-range-input`, `sf-context-menu-range-value`, `sf-context-menu-row`, `sf-context-menu-row-text`, `sf-context-menu-search`, `sf-context-menu-search-icon`, `sf-context-menu-search-input`, `sf-context-menu-separator`, `sf-context-menu-tabs`, `sf-context-menu-tile`, `sf-context-menu-tile--on`, `sf-context-menu-tile-icon`, `sf-context-menu-tile-name`, `sf-context-menu-tile-value`, `sf-context-menu-tiles`, `sf-context-menu-tiles--1`, `sf-context-menu-tiles--2`, `sf-context-menu-tooltip`, `sf-context-menu-top`, `sf-context-menu-value-row` |
| Modificatori | `sf-context-menu--drill`, `sf-context-menu--entries`, `sf-context-menu--open`, `sf-context-menu--panel` |
| Dimensioni | `sf-context-menu--size-1` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-context-menu`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-context-menu-background-color` | Pannello del menu insieme al piede fermo. | `var(--sf-surface-popup)` |
| `--sf-context-menu-color` | Colore del segno della riga in modalità idle; per la riga attuale, pericolosa e disabilitato — proprietà specifica. | `var(--sf-on-surface)` |
| `--sf-context-menu-border-color` | Colore della linea sottile intorno al menu. | `var(--sf-outline-variant)` |
| `--sf-context-menu-border-width` | Spessore della linea intorno al menu. | `var(--sf-px)` |
| `--sf-context-menu-radius` | Arrotondamento dei bordi del menu e della sua ombra. | `var(--sf-radius--surface)` |
| `--sf-context-menu-padding-inline` | Spazio dal bordo del menu alla illuminazione della riga a sinistra e a destra; su di esso si trovano il testo dell'intestazione di ricerca e i margini della barra di scorrimento ai lati del cursore. | `var(--sf-space-1/4)` |
| `--sf-context-menu-padding-block` | Spaziatura sopra il rilievo della prima riga e sotto quello della ultima; il titolo della ricerca ha l'altezza di una riga e questa marge sia sopra che sotto. | `var(--sf-space-1/4)` |
| `--sf-context-menu-row-radius` | Arrotondamento del bordo di illuminazione della riga — durante il passaggio del mouse, sull'elemento selezionato e attivo; per impostazione predefinita come negli elementi di controllo. | `var(--sf-radius--ui)` |
| `--sf-context-menu-gap` | Spazio tra le righe. | `var(--sf-px)` |
| `--sf-context-menu-inline-size` | Larghezza fissa della barra dei collegamenti (`submenu="drill"`), larghezza autonoma della barra delle impostazioni: non aumenta né dal termine più lungo a livello, né dal valore. Predefinita: `--sf-popup-menu-max-width`, massima larghezza del menu che segue la densità. | `var(--sf-popup-menu-max-width)` |

```css
.sf-context-menu {
  --sf-context-menu-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-context-menu`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-context-menu--block-space` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-space-1/3)` | `padding-bottom`, `padding-block-end`, `padding` |
| `--sf-context-menu--box-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu[data-sf-sheet]`: `var(--sf-shadow-modal)` | `box-shadow` |
| `--sf-context-menu--field-space-x` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--space-x)` | — |
| `--sf-context-menu--inner-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/3--control-height)` | `--sf-context-menu-choice--option-height` |
| `--sf-context-menu--inner-line` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-height-1/3)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-context-menu--inner-space-x` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/3--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--inner-text-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-context-menu--inset-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `padding-right`, `padding-left`, `padding-inline`, `padding`, `margin-right`, `margin-left`, `margin-inline` |
| `--sf-context-menu--inset-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `padding-left`, `padding-right`, `padding-inline`, `padding`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-context-menu--item-inset-end-1` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-end-2` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-start-1` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--item-inset-start-2` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--label-inset-1` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu--item-inset-start-1) + var(--sf-ui-1--text-space-x))` | — |
| `--sf-context-menu--label-inset-2` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu--item-inset-start-2) + var(--sf-ui-2--text-space-x))` | — |
| `--sf-context-menu--line` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `padding-top`, `padding-bottom`, `padding-block`, `width`, `inline-size`, `--sf-avatar--width`, `--sf-avatar--height`, `height`, `block-size`, `margin-inline-start`, `--sf-context-menu-switch--track`, `min-width`, `min-inline-size` |
| `--sf-context-menu--row-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-context-menu-choice--option-height`, `--sf-scroll--thumb-min`, `--sf-context-menu--row-step` |
| `--sf-context-menu--row-padding` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-space-1/2)` | `--sf-context-menu--inset-start`, `--sf-context-menu--inset-end`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--row-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-row-radius, var(--sf-radius--ui))` | `border-radius` |
| `--sf-context-menu--row-step` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `max(var(--sf-context-menu--row-height), var(--sf-d1))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-context-menu--screen-inline-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content:is([data-sf-width=list], [data-sf-width=panel], [data-sf-width=form], [data-sf-width=form-wide])`: `var(--sf-context-menu-available-inline-size, calc(100vi - var(--sf-space-1)))` | `min-width`, `min-inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu--space-y` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--space-y)` | `padding`, `min-width`, `min-inline-size` |
| `--sf-context-menu--text-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-context-menu--thumb` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-scroll-thumb-width)` | `--sf-context-menu--track` |
| `--sf-context-menu--track` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu--panel .sf-context-menu-body`: `calc(2 * var(--sf-space-1/4) + var(--sf-context-menu--thumb))` | `--sf-scroll-bg-width` |
| `--sf-context-menu-choice--option-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu-choice-option.sf-context-menu-item`: `min(var(--sf-context-menu--inner-height), calc(var(--sf-context-menu--row-height) - 2 * var(--sf-a2)))` | `min-height`, `min-block-size`, `width`, `inline-size` |
| `--sf-context-menu-content--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-background-color, var(--sf-surface-popup))` | `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground`, `background-color` |
| `--sf-context-menu-content--border-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-context-menu-content--edge-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu-content--padding-inline-end) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-end`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--edge-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu-content--padding-inline-start) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-start`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-bottom`, `min-height`, `min-block-size`, `padding-block`, `bottom`, `inset-block-end`, `margin-bottom`, `margin-block-end`, `padding-block-end` |
| `--sf-context-menu-content--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-end`, `--sf-context-menu--track`, `--sf-scroll--gap-content`, `--sf-scroll--gap-edge` |
| `--sf-context-menu-content--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-start` |
| `--sf-context-menu-content--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-top`, `min-height`, `min-block-size`, `padding-block`, `margin-top`, `margin-block-start` |
| `--sf-context-menu-drill--inline-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu.sf-context-menu--drill .sf-context-menu-content`: `var(--sf-context-menu-inline-size, var(--sf-popup-menu-max-width))` | `width`, `inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu-item--icon` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu-item:not(:disabled):not(.sf-context-menu-item--disabled):is(:hover, :active, [aria-expanded=true])`: `currentColor` | `--sf-icon--color` |
| `--sf-context-menu-panel--inline-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu.sf-context-menu--panel .sf-context-menu-content`: `max(var(--sf-context-menu-trigger-inline-size, var(--sf-a0)), var(--sf-popup-panel-width))` | `width`, `inline-size` |
| `--sf-context-menu-switch--direction` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu-item-switch:dir(rtl)`: `-1` | `transform` |
| `--sf-context-menu-switch--seat` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu-item-switch`: `var(--sf-a2)` | `--sf-context-menu-switch--thumb`, `padding` |
| `--sf-context-menu-switch--thumb` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu-item-switch`: `calc(var(--sf-context-menu-switch--track) - 2 * var(--sf-context-menu-switch--seat))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-context-menu-switch--track` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-context-menu-item-switch`: `var(--sf-context-menu--line)` | `--sf-context-menu-switch--thumb`, `width`, `inline-size`, `height`, `block-size`, `transform` |
| `--sf-context-menu-tail-corner-offset` | `0px` | — |
| `--sf-context-menu-tail-half` | `0px` | — |
| `--sf-context-menu-tail-size` | `0px` | — |
| `--sf-context-menu-viewport-space` | `var(--sf-space-1/2)` | — |

## Vedi anche

- [Riduzione ](/it/components/navigation/dropdown/) 
- [Pulsanti](/it/components/actions/buttons/)
- [Menu di testo componente smart](/it/smart/navigation/context-menu/) 
