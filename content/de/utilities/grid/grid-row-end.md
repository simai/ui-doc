---
title: "Endlinie einer Rasterzeile"
description: "Legt die Netzlinie fest, an der der Elemente vertikal endet."
---

# Endlinie einer Rasterzeile

Die Klassen `row-end-*` setzen `grid-row-end` und bestimmen die Rasterlinie, an der ein Element in Zeilenrichtung endet. Zusammen mit [`row-start-*`](/de/utilities/grid/grid-row-start/) geben Sie die Start- und Endlinie direkt an.

## Beispiel

### Anfang und Ende

Gitter mit drei Spalten. `row-start-1 row-end-3` belegt die Zeilen von der ersten bis zur zweiten: die Linie `3` liegt am unteren Rand der zweiten Zeile.

:::example {id="utilities/grid/grid-row-end" label="row-start-1 row-end-3 und row-start-2 row-end-4"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `row-end-1` | `grid-row-end: 1` | — |
| `grid-row-end-1` | `grid-row-end: 1` | — |
| `row-end-2` | `grid-row-end: 2` | — |
| `grid-row-end-2` | `grid-row-end: 2` | — |
| `row-end-3` | `grid-row-end: 3` | — |
| `grid-row-end-3` | `grid-row-end: 3` | — |
| `row-end-4` | `grid-row-end: 4` | — |
| `grid-row-end-4` | `grid-row-end: 4` | — |
| `row-end-5` | `grid-row-end: 5` | — |
| `grid-row-end-5` | `grid-row-end: 5` | — |
| `row-end-6` | `grid-row-end: 6` | — |
| `grid-row-end-6` | `grid-row-end: 6` | — |
| `row-end-7` | `grid-row-end: 7` | — |
| `grid-row-end-7` | `grid-row-end: 7` | — |
| `row-end-auto` | `grid-row-end: auto` | — |
| `grid-row-end-auto` | `grid-row-end: auto` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:row-end-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `row-end-1` … `row-end-7` — Nummer der Zeile, an der das Element endet. Ohne `row-start-*` nimmt das Element eine Zeile vor dieser Zeile ein.
- `row-end-auto` — Ende wählt die Tastatur; die Klasse dient dazu, `row-end-*` auf einem anderen Bildschirmformat zu deaktivieren.

### Seitenblock mit drei Zeilen

```html
<div class="grid grid-col-3 gap-2">
  <aside class="row-start-1 row-end-4">Seitliche Block</aside>
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>
```

### Zweites Name

Jedem Klasse ist ein zweites Name mit der Präfix `grid-`: `grid-row-end-3`, `grid-row-end-auto`. Die Werte sind identisch. In der Markierung schreiben Sie kurze Namen – sie entsprechen den spaltenbezogenen `col-end-*`.

## Einschränkungen

- Eine Zahl größer als die Anzahl der Zeilen fügt leere Zeilen bis zur gewünschten Position hinzu.

## Siehe auch

- [Anfangsposition der Netzzeile ](/de/utilities/grid/grid-row-start/)
- [Größen der Zeile des Gitters](/de/utilities/grid/grid-row/)
- [Endposition der Schalungskolonne ](/de/utilities/grid/grid-column-end/)
