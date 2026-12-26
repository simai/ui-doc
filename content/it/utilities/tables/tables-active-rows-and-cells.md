---
title: "Righe e celle attive"
description: "Evidenzia una riga o cella selezionata e la riga sotto il puntatore."
---

# Righe e celle attive

La classe `table-active` applica uno sfondo di selezione a una riga o cella. `table-hover` evidenzia la riga sotto il puntatore. Usale per tabelle in cui si può selezionare o aprire una riga con un clic.

## Esempio

### Riga e cella selezionate

`table-active` su un elemento `tr` evidenzia la riga, su un elemento `td` una sola cella.

:::example {id="utilities/tables/tables-active-rows-and-cells" label="table-active su una riga e su una cella"}
:::

### Riga sotto il puntatore

Passa il puntatore su una riga della tabella con classe `table-hover`.

:::example {id="utilities/tables/tables-active-rows-and-cells-hover" label="table-hover"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `table-active` | `--sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg); .table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; tr.table-active > :first-child { box-shadow: inset calc(var(--sf-px) * 2) 0 0 var(--sf-primary) }` | — |
| `table-stripe` | `:is(.table-stripe, .table-stripe-col) > :not(caption) > tr.table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; :is(.table-stripe, .table-stripe-col) > :not(caption) > tr > .table-active:nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr.table-active:nth-of-type(odd) > :nth-child(n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` (`.table-stripe-col > :not(caption) > tr.table-active > :nth-child(2n)`) | `--sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg)` | — |
| `table-hover` | `.table-hover > tbody > tr:hover > * { --sf-table-accent-bg: var(--sf-table-hover-bg); color: var(--sf-table-hover-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-hover.table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-table-active-bg` | definito dal tema |
| `--sf-table-active-color` | definito dal tema |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-px` | `1px` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-table-hover-bg` | definito dal tema |
| `--sf-table-hover-color` | definito dal tema |

## Utilizzo

Entrambe le classi funzionano dentro una tabella con classe `table`. Lo sfondo della cella è disegnato da `table`. Le classi cambiano soltanto la sua variabile `--sf-table-accent-bg`.

```html
<table class="table table-hover">
  <tbody>
    <tr class="table-active" aria-selected="true">…</tr>
    <tr>…</tr>
  </tbody>
</table>
```

Applica `table-hover` alla tabella per evidenziare le righe di `tbody` al passaggio del puntatore. L’intestazione rimane esclusa. Applica `table-active` alla riga o alla cella selezionata.

Le variabili della tabella definiscono i colori:

| Variabile | Valore nella classe `table` |
| :--- | :--- |
| `--sf-table-active-bg` | `var(--sf-surface-state-select)` |
| `--sf-table-active-color` | `var(--sf-on-surface)` |
| `--sf-table-hover-bg` | `var(--sf-surface-state-hover)` |
| `--sf-table-hover-color` | `var(--sf-on-surface)` |

## Limitazioni

- Lo sfondo di selezione coincide con quello delle righe alternate [`table-stripe`](/it/utilities/tables/tables-alternating-rows-and-columns/), perciò una riga selezionata può confondersi con una riga già colorata. Inoltre, gli sfondi alternati e l’evidenziazione al passaggio del puntatore si applicano alle celle e prevalgono su `table-active` assegnato alla riga. In quel caso applica `table-active` alle celle.
- L’evidenziazione modifica soltanto il colore. Indica la riga selezionata anche agli screen reader, per esempio con `aria-selected="true"` in una tabella con ruolo `grid`.
- Non ci sono prefissi di larghezza o di stato: `table-hover` reagisce direttamente al puntatore.

## Vedi anche

- [Alternanza di righe e colonne](/it/utilities/tables/tables-alternating-rows-and-columns/)
- [Impostazioni predefinite delle tabelle](/it/utilities/tables/tables-default-parameters/)
