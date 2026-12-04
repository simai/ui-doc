---
title: "Startlinie einer Rasterzeile"
description: "Setzt das Grid-Element in die Zeile mit der angegebenen Nummer."
---

# Startlinie einer Rasterzeile

Die Klassen `row-start-*` setzen `grid-row-start`. Sie legen fest, in welcher Rasterzeile ein Element beginnt.

## Beispiel

### Liniennummer

Gitter mit drei Spalten. Die Linie `1` ist die obere Kante der ersten Zeile, daher positioniert `row-start-2` das Element in der zweiten Zeile, während die übrigen Elemente ihn umgehen.

:::example {id="utilities/grid/grid-row-start" label="row-start-2 und row-start-3 col-start-2"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `row-start-1` | `grid-row-start: 1` | — |
| `grid-row-start-1` | `grid-row-start: 1` | — |
| `row-start-2` | `grid-row-start: 2` | — |
| `grid-row-start-2` | `grid-row-start: 2` | — |
| `row-start-3` | `grid-row-start: 3` | — |
| `grid-row-start-3` | `grid-row-start: 3` | — |
| `row-start-4` | `grid-row-start: 4` | — |
| `grid-row-start-4` | `grid-row-start: 4` | — |
| `row-start-5` | `grid-row-start: 5` | — |
| `grid-row-start-5` | `grid-row-start: 5` | — |
| `row-start-6` | `grid-row-start: 6` | — |
| `grid-row-start-6` | `grid-row-start: 6` | — |
| `row-start-7` | `grid-row-start: 7` | — |
| `grid-row-start-7` | `grid-row-start: 7` | — |
| `row-start-auto` | `grid-row-start: auto` | — |
| `grid-row-start-auto` | `grid-row-start: auto` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:row-start-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `row-start-1` … `row-start-7` — Nummer der Linie, ab der der Elementbeginn erfolgt.
- `row-start-auto` — die Tastatur wählt die Tastatur ein; die Klasse ist nötig, um `row-start-*` auf einem anderen Bildschirmformat abzubrechen.

Mit `row-span-*` Klasse wird Anfang und Höhe festgelegt; mit [`row-end-*`](/de/utilities/grid/grid-row-end/) – Anfang und Ende. Zusammen mit [`col-start-*`](/de/utilities/grid/grid-column-start/) wird das Element in eine bestimmte Zelle platziert.

### Zelle nach Nummern

```html
<div class="grid grid-col-3 gap-2">
  <div class="row-start-2 col-start-3">Zweite Zeile, dritte Spalte</div>
</div>
```

### Zweites Name

Jedem Klasse ist ein zweites Name mit der Präfix `grid-`: `grid-row-start-2`, `grid-row-start-auto`. Die Werte sind identisch. In der Markierung schreiben Sie kurze Namen – sie entsprechen den spaltenbezogenen `col-start-*`.

## Einschränkungen

- Eine Zahl größer als die Anzahl der Zeilen fügt leere Zeilen bis zur gewünschten Position hinzu.
- Element mit der angegebenen Zeile wird vor allen anderen angezeigt, weshalb die sichtbare Reihenfolge von der Markierungsreihenfolge abweichen kann, nach der die Tastatur- und Bildschirmlesefunktionen navigieren.

## Siehe auch

- [Endposition der Netzzeile ](/de/utilities/grid/grid-row-end/)
- [Größen der Zeile des Gitters](/de/utilities/grid/grid-row/)
- [Anfangsposition der Schachtkolonne ](/de/utilities/grid/grid-column-start/)
