---
title: "Aktive Zeilen und Zellen"
description: "Markiert die ausgewählte Zeile oder Zelle einer Tabelle sowie die Zeile unter dem Mauszeiger."
---

# Aktive Zeilen und Zellen

Mit `table-active` kennzeichnen Sie eine aktive Tabellenzeile oder Zelle. `table-hover` hebt die Zeile hervor, über der sich der Mauszeiger befindet.

## Beispiel

### Ausgewählte Zeile und Zelle

`table-active` auf dem Element `tr` markiert die Zeile, auf dem Element `td` — eine Zelle.

:::example {id="utilities/tables/tables-active-rows-and-cells" label="table-active an einer Zeile und an einer Zelle"}
:::

### Zeile im Cursorposition

Führen Sie den Mauszeiger auf die Tabellezeile mit der Klasse `table-hover` aus.

:::example {id="utilities/tables/tables-active-rows-and-cells-hover" label="table-hover"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `table-active` | `--sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg); .table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; tr.table-active > :first-child { box-shadow: inset calc(var(--sf-px) * 2) 0 0 var(--sf-primary) }` | — |
| `table-stripe` | `:is(.table-stripe, .table-stripe-col) > :not(caption) > tr.table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; :is(.table-stripe, .table-stripe-col) > :not(caption) > tr > .table-active:nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr.table-active:nth-of-type(odd) > :nth-child(n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` (`.table-stripe-col > :not(caption) > tr.table-active > :nth-child(2n)`) | `--sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg)` | — |
| `table-hover` | `.table-hover > tbody > tr:hover > * { --sf-table-accent-bg: var(--sf-table-hover-bg); color: var(--sf-table-hover-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-hover.table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-table-active-bg` | vom Theme festgelegt |
| `--sf-table-active-color` | vom Theme festgelegt |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-px` | `1px` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-table-hover-bg` | vom Theme festgelegt |
| `--sf-table-hover-color` | vom Theme festgelegt |

## Anwendung

Beide Klassen arbeiten innerhalb der Tabelle mit der Klasse `table`: der Hintergrund der Zelle wird `table` gezeichnet, während die Klassen nur die Variable `--sf-table-accent-bg` ändern.

```html
<table class="table table-hover">
  <tbody>
    <tr class="table-active" aria-selected="true">…</tr>
    <tr>…</tr>
  </tbody>
</table>
```

`table-hover` werden auf die Tabelle gelegt; die Zeilen `tbody` werden hervorgehoben, der Header nicht. `table-active` werden auf die Zeile oder die Zelle gesetzt, die derzeit ausgewählt ist.

Farben bestimmen die Variablen der Tabelle:

| Variable | Wert im Klass `table` |
| :--- | :--- |
| `--sf-table-active-bg` | `var(--sf-surface-state-select)` |
| `--sf-table-active-color` | `var(--sf-on-surface)` |
| `--sf-table-hover-bg` | `var(--sf-surface-state-hover)` |
| `--sf-table-hover-color` | `var(--sf-on-surface)` |

## Einschränkungen

- Der Hintergrund der Auswahl stimmt mit dem Hintergrund der Striche überein [`table-stripe`](/de/utilities/tables/tables-alternating-rows-and-columns/): in der Tabelle mit Strichen ist die ausgewählte Zeile der Strichlinie nicht verschieden). Außerdem bestimmen die Striche und die Unterstrichung des Mauszeigers den Hintergrund der Zellen und überschreiben `table-active` auf der Zeile; in einer solchen Tabelle setzen Sie `table-active` auf die Zellen.
- Hervorhebung – nur Farbe. Der ausgewählten Zeile benötigt ein Merkmal für Screenreader, beispielsweise `aria-selected="true"` in der Tabelle mit der Rolle `grid`.
- Keine Präfixe für die Bildschirmbreite und den Status: `table-hover` reagiert auf den Mauszeiger.

## Siehe auch

- [Abwechselnd Zeilen und Spalten ](/de/utilities/tables/tables-alternating-rows-and-columns/)
- [Standardwerte für Tabellen](/de/utilities/tables/tables-default-parameters/)
