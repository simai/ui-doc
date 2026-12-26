---
title: "Endlinie einer Rasterspalte"
description: "Legt die Gitterlinie fest, an der das Element endet."
---

# Endlinie einer Rasterspalte

Die Klassen `col-end-*` setzen `grid-column-end` und legen damit die Spaltenlinie fest, an der ein Element endet. Zusammen mit [`col-start-*`](/de/utilities/grid/grid-column-start/) geben Sie die Start- und Endlinie direkt an.

## Beispiel

### Liniennummer

Das Raster hat sechs Spalten. Die obere Zeile zeigt ihre Nummern. Linie `7` liegt am rechten Rand der sechsten Spalte. `col-start-1 col-end-7` nimmt deshalb die gesamte Zeile ein.

:::example {id="utilities/grid/grid-column-end" label="col-end-4, col-start-2 col-end-6, col-start-1 col-end-7"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `col-end-1` | `grid-column-end: 1` | — |
| `col-end-2` | `grid-column-end: 2` | — |
| `col-end-3` | `grid-column-end: 3` | — |
| `col-end-4` | `grid-column-end: 4` | — |
| `col-end-5` | `grid-column-end: 5` | — |
| `col-end-6` | `grid-column-end: 6` | — |
| `col-end-7` | `grid-column-end: 7` | — |
| `col-end-8` | `grid-column-end: 8` | — |
| `col-end-9` | `grid-column-end: 9` | — |
| `col-end-10` | `grid-column-end: 10` | — |
| `col-end-11` | `grid-column-end: 11` | — |
| `col-end-12` | `grid-column-end: 12` | — |
| `col-end-13` | `grid-column-end: 13` | — |
| `col-end-auto` | `grid-column-end: auto` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:col-end-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `col-end-1` … `col-end-13` — Nummer der Zeile, an der das Element endet. Ohne `col-start-*` nimmt das Element eine Spalte vor dieser Zeile ein.
- `col-end-auto` — Ende wählt die Tastatur; die Klasse dient dazu, `col-end-*` auf einem anderen Bildschirmformat zu deaktivieren.

### Anfang und Ende

```html
<div class="grid grid-col-6 gap-2">
  <div class="col-start-2 col-end-6">Spalten von der zweiten bis fünften</div>
</div>
```

## Einschränkungen

- Eine Nummer größer als die Anzahl der Template-Spalten fügt Spalten rechts vom Template hinzu.
- Linien werden in Richtung der Schrift gezählt: bei `dir="rtl"` ist die letzte Linie die linke Kante des Gitters.

## Siehe auch

- [Anfangsposition der Schachtkolonne ](/de/utilities/grid/grid-column-start/)
- [Größe der Spalte des Gitters](/de/utilities/grid/grid-column/)
- [Endposition der Netzzeile ](/de/utilities/grid/grid-row-end/)
