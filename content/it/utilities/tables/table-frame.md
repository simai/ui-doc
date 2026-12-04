---
title: "Tabella con bordo esterno"
description: "Racchiude la tabella in una cornice arrotondata con scorrimento orizzontale, linee tra le celle e uno sfondo per l’intestazione."
---

# Tabella con bordo esterno

La classe `table-frame` si applica al contenitore della tabella. Il contenitore diventa una cornice con angoli arrotondati, l’intestazione riceve uno sfondo e le celle sono separate da linee. Se le colonne non entrano nella larghezza disponibile, il contenitore scorre orizzontalmente. Usala per tabelle di parametri, proprietà o confronti all’interno del testo senza scrivere regole specifiche per `.table`.

## Esempio

:::example {id="utilities/tables/table-frame" label="table-frame intorno a table"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `table-frame` | `a partire dalla larghezza md: --sf-table-frame-border-color: var(--sf-outline-variant); --sf-table-frame-radius: var(--sf-radius--surface); --sf-table-frame-background: var(--sf-surface-place); --sf-table-frame-head-color: var(--sf-on-surface-variant); --sf-table-frame-head-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-inline: var(--sf-space-1); --sf-table-frame-cell-min-inline-size: var(--sf-e0); width: 100%; inline-size: 100%; overflow: auto; scroll-padding: var(--sf-focus-room); border-width: var(--sf-px); border-style: solid; border-color: var(--sf-table-frame-border-color); border-radius: var(--sf-table-frame-radius); background-color: var(--sf-table-frame-background); .table-frame > .table { a partire dalla larghezza md: width: 100%; inline-size: 100%; margin: 0; border: 0; border-color: revert-layer; border: 0; border-radius: 0; border-collapse: separate; border-spacing: 0; word-break: normal; word-wrap: normal }; .table-frame > .table > :not(caption) > * > * { a partire dalla larghezza md: min-width: var(--sf-table-frame-cell-min-inline-size); min-inline-size: var(--sf-table-frame-cell-min-inline-size); padding-top: var(--sf-table-frame-cell-padding-block); padding-bottom: var(--sf-table-frame-cell-padding-block); padding-block: var(--sf-table-frame-cell-padding-block); padding-left: var(--sf-table-frame-cell-padding-inline); padding-right: var(--sf-table-frame-cell-padding-inline); padding-inline: var(--sf-table-frame-cell-padding-inline); border-width: var(--sf-0); border-inline-end-width: var(--sf-px); border-inline-end-style: solid; border-inline-end-color: var(--sf-table-frame-border-color); border-bottom-width: var(--sf-px); border-block-end-width: var(--sf-px); border-bottom-style: solid; border-block-end-style: solid; border-bottom-color: var(--sf-table-frame-border-color); border-block-end-color: var(--sf-table-frame-border-color); text-align: start; vertical-align: top }; .table-frame > .table > :not(caption) > * > :has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child) { a partire dalla larghezza md: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame > .table > :not(caption) > * > :has(> .sr-only:only-child) { a partire dalla larghezza md: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame > .table > :not(caption) > * > :first-child { a partire dalla larghezza md: padding-inline-start: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame > .table > :not(caption) > * > :last-child { a partire dalla larghezza md: padding-inline-end: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame > .table > :not(caption) > * > .text-center { a partire dalla larghezza md: text-align: center }; .table-frame > .table > :not(caption) > * > .text-end { a partire dalla larghezza md: text-align: end }; .table-frame > .table > :not(caption) > * > .table-numeric { a partire dalla larghezza md: text-align: end }; .table-frame > .table > :not(caption) > tr > :first-child { a partire dalla larghezza md: position: sticky; inset-inline-start: 0; z-index: 1 }; .table-frame > .table > :is(tbody, tfoot) > tr > :first-child { a partire dalla larghezza md: background-color: var(--sf-table-frame-background) }; .table-frame > .table > :not(caption) > * > *:last-child { a partire dalla larghezza md: border-inline-end-width: var(--sf-0) }; .table-frame > .table > :last-child > tr:last-child > * { a partire dalla larghezza md: border-bottom-color: transparent; border-block-end-color: transparent }; .table-frame > .table > thead > tr > * { a partire dalla larghezza md: padding-top: var(--sf-table-frame-head-padding-block); padding-bottom: var(--sf-table-frame-head-padding-block); padding-block: var(--sf-table-frame-head-padding-block); background-color: var(--sf-table-frame-head-background, var(--sf-table-frame-background)); color: var(--sf-table-frame-head-color); font-weight: var(--sf-weight--medium); vertical-align: bottom }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) { a partire dalla larghezza md: --sf-table-frame-border-color: var(--sf-outline-variant); --sf-table-frame-radius: var(--sf-radius--surface); --sf-table-frame-background: var(--sf-surface-place); --sf-table-frame-head-color: var(--sf-on-surface-variant); --sf-table-frame-head-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-inline: var(--sf-space-1); --sf-table-frame-cell-min-inline-size: var(--sf-e0); width: 100%; inline-size: 100%; overflow: auto; scroll-padding: var(--sf-focus-room); border-width: var(--sf-px); border-style: solid; border-color: var(--sf-table-frame-border-color); border-radius: var(--sf-table-frame-radius); background-color: var(--sf-table-frame-background) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table { a partire dalla larghezza md: width: 100%; inline-size: 100%; margin: 0; border: 0; border-color: revert-layer; border: 0; border-radius: 0; border-collapse: separate; border-spacing: 0; word-break: normal; word-wrap: normal }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > * { a partire dalla larghezza md: min-width: var(--sf-table-frame-cell-min-inline-size); min-inline-size: var(--sf-table-frame-cell-min-inline-size); padding-top: var(--sf-table-frame-cell-padding-block); padding-bottom: var(--sf-table-frame-cell-padding-block); padding-block: var(--sf-table-frame-cell-padding-block); padding-left: var(--sf-table-frame-cell-padding-inline); padding-right: var(--sf-table-frame-cell-padding-inline); padding-inline: var(--sf-table-frame-cell-padding-inline); border-width: var(--sf-0); border-inline-end-width: var(--sf-px); border-inline-end-style: solid; border-inline-end-color: var(--sf-table-frame-border-color); border-bottom-width: var(--sf-px); border-block-end-width: var(--sf-px); border-bottom-style: solid; border-block-end-style: solid; border-bottom-color: var(--sf-table-frame-border-color); border-block-end-color: var(--sf-table-frame-border-color); text-align: start; vertical-align: top }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child) { a partire dalla larghezza md: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :has(> .sr-only:only-child) { a partire dalla larghezza md: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :first-child { a partire dalla larghezza md: padding-inline-start: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :last-child { a partire dalla larghezza md: padding-inline-end: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > .text-center { a partire dalla larghezza md: text-align: center }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > .text-end { a partire dalla larghezza md: text-align: end }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > .table-numeric { a partire dalla larghezza md: text-align: end }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > tr > :first-child { a partire dalla larghezza md: position: sticky; inset-inline-start: 0; z-index: 1 }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :is(tbody, tfoot) > tr > :first-child { a partire dalla larghezza md: background-color: var(--sf-table-frame-background) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > *:last-child { a partire dalla larghezza md: border-inline-end-width: var(--sf-0) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :last-child > tr:last-child > * { a partire dalla larghezza md: border-bottom-color: transparent; border-block-end-color: transparent }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > thead > tr > * { a partire dalla larghezza md: padding-top: var(--sf-table-frame-head-padding-block); padding-bottom: var(--sf-table-frame-head-padding-block); padding-block: var(--sf-table-frame-head-padding-block); background-color: var(--sf-table-frame-head-background, var(--sf-table-frame-background)); color: var(--sf-table-frame-head-color); font-weight: var(--sf-weight--medium); vertical-align: bottom }` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-radius--surface` | `var(--sf-radius-1)` |
| `--sf-surface-place` | `var(--sf-surface-page)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-ui-1--control-height` | `calc(var(--sf-text--height-1) + 2 * var(--sf-ui-1--space-y-tightness-default))` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-px` | `1px` |
| `--sf-space-1` | `var(--sf-b2); a partire dalla larghezza lg: var(--sf-b6)` |
| `--sf-e0` | `5rem` |
| `--sf-focus-room` | `var(--sf-space-1\/4)` |
| `--sf-0` | `0` |
| `--sf-table-frame-head-background` | definito dal tema |
| `--sf-weight--medium` | `500` |

## Utilizzo

Racchiudi la tabella con classe `table` in un elemento con classe `table-frame`:

```html
<div class="table-frame">
  <table class="table">
    <thead>…</thead>
    <tbody>…</tbody>
  </table>
</div>
```

Le variabili pubbliche della classe controllano i valori della cornice. Impostale sul contenitore per modificare una sola cornice o nel tema del progetto per modificarle tutte:

| Variabile | Valore predefinito | Funzione |
|:---|:---|:---|
| `--sf-table-frame-border-color` | `var(--sf-outline-variant)` | Colore del bordo esterno e delle linee tra le celle |
| `--sf-table-frame-radius` | `var(--sf-radius--surface)` | Raggio degli angoli della cornice |
| `--sf-table-frame-background` | `var(--sf-surface-place)`, sfondo della superficie su cui poggia la cornice | Sfondo della cornice e delle celle |
| `--sf-table-frame-head-background` | `var(--sf-surface-container)` | Sfondo dell’intestazione |
| `--sf-table-frame-head-color` | `var(--sf-on-surface)` | Colore del testo dell’intestazione |
| `--sf-table-frame-head-padding-block` | `var(--sf-space-1)` | Spaziatura interna superiore e inferiore dell’intestazione |
| `--sf-table-frame-cell-padding-block` | `var(--sf-space-1/2)` | Spaziatura interna superiore e inferiore della cella |
| `--sf-table-frame-cell-padding-inline` | `var(--sf-space-1)` | Spaziatura interna sinistra e destra della cella |
| `--sf-table-frame-cell-min-inline-size` | `var(--sf-e0)` | Larghezza minima della cella |

## Limitazioni

- La cornice è disegnata dal contenitore. La tabella interna usa bordi separati: con i bordi uniti, il bordo esterno della tabella si sovrapporrebbe alla cornice rendendone squadrati gli angoli.
- La classe agisce solo sulla tabella figlia diretta del contenitore. Le eventuali tabelle annidate mantengono il proprio aspetto.
- L’ultima colonna e l’ultima riga non disegnano la linea esterna, già fornita dalla cornice.
- Non sono disponibili prefissi di larghezza o di stato.

## Vedi anche

- [Impostazioni predefinite delle tabelle](/it/utilities/tables/tables-default-parameters/)
- [Bordi della tabella](/it/utilities/tables/table-border/)
