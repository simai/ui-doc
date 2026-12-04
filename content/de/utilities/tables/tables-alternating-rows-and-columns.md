---
title: "Abwechselnde Zeilen- und Spaltenfarben"
description: "Färbt jede zweite Zeile oder jeder zweite Spalte einer Tabelle, damit der Blick nicht einen Reihenverlust verliert."
---

# Abwechselnde Zeilen- und Spaltenfarben

`table-stripe` hinterlegt abwechselnde Zeilen, `table-stripe-col` abwechselnde Spalten. So lassen sich die Werte innerhalb einer Tabelle leichter verfolgen.

## Beispiel

Links nach Zeilen, rechts nach Spalten.

:::example {id="utilities/tables/tables-alternating-rows-and-columns" label="table-stripe und table-stripe-col"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `table-stripe` | `.table-stripe > tbody > tr:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr[aria-selected=true]:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` | `.table-stripe-col > :not(caption) > tr > :nth-child(2n) { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr:hover > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr[aria-selected=true] > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-table-stripe-bg` | vom Theme festgelegt |
| `--sf-table-stripe-color` | vom Theme festgelegt |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |

## Anwendung

Klassen werden zusammen mit `table` auf die Tabelle platziert; der Hintergrund der Zelle wird `table` gezeichnet, während die Striche ihre Variable ändern.

```html
<table class="table table-stripe">…</table>
```

| Klasse | Was ist ausgewählt? |
| :--- | :--- |
| `table-stripe` | 1. , 3. , 5. … Zeilen `tbody`; Header — nein |
| `table-stripe-col` | 2. und 4. … Spalten in allen Zeilen, einschließlich der Überschrift |

Farbe der Strichlinie – variable `--sf-table-stripe-bg`, Standard `var(--sf-surface-state-hover)` – Anzeigenschicht, 4 %; Textfarbe in der Strichlinie – `--sf-table-stripe-color`. Der halbtransparente Hintergrund ist auf jeder Oberfläche und in beiden Themen lesbar.

## Einschränkungen

- Die Striche überlappen `table-active` auf der Zeile und stimmen ihm farblich überein; siehe [Aktive Zeilen und Zellen](/de/utilities/tables/tables-active-rows-and-cells/).
- Die Zeilennummerierung erfolgt innerhalb jedes `tbody` erneut.
- Es gibt keine Präfixe für die Bildschirmbreite und den Status.

## Siehe auch

- [Aktive Zeilen und Zellen](/de/utilities/tables/tables-active-rows-and-cells/)
- [Standardwerte für Tabellen](/de/utilities/tables/tables-default-parameters/)
