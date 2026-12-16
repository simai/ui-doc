---
title: "Startlinie einer Rasterspalte"
description: "Setzt das Grid-Element in die angegebene Spalte."
---

# Startlinie einer Rasterspalte

Die Klassen `col-start-*` setzen `grid-column-start` und bestimmen die Startlinie eines Elements im Spaltenraster. Damit lassen Sie vor einem Element Spalten frei oder platzieren es unabhängig von der Reihenfolge im Markup.

## Beispiel

### Liniennummer

Gitter mit sechs Spalten; die obere Reihe ist nummeriert. Die Linie `1` entspricht der linken Kante der ersten Spalte, weshalb `col-start-3` das Element in der dritten Spalte platziert.

:::example {id="utilities/grid/grid-column-start" label="col-start-3, col-start-2 col-span-4, col-start-5 col-span-2"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `col-start-1` | `grid-column-start: 1` | — |
| `col-start-2` | `grid-column-start: 2` | — |
| `col-start-3` | `grid-column-start: 3` | — |
| `col-start-4` | `grid-column-start: 4` | — |
| `col-start-5` | `grid-column-start: 5` | — |
| `col-start-6` | `grid-column-start: 6` | — |
| `col-start-7` | `grid-column-start: 7` | — |
| `col-start-8` | `grid-column-start: 8` | — |
| `col-start-9` | `grid-column-start: 9` | — |
| `col-start-10` | `grid-column-start: 10` | — |
| `col-start-11` | `grid-column-start: 11` | — |
| `col-start-12` | `grid-column-start: 12` | — |
| `col-start-13` | `grid-column-start: 13` | — |
| `col-start-auto` | `grid-column-start: auto` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:col-start-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `col-start-1` … `col-start-13` — Nummer der Linie, ab der der Elementbeginn erfolgt. In einem Gitter mit zwölf Spalten gibt es 13 Linien.
- `col-start-auto` — die Tastatur wählt die Tastatur ein; die Klasse ist nötig, um `col-start-*` auf einem anderen Bildschirmformat abzubrechen.

Mit `col-span-*` Klasse wird Anfang und Breite definiert; mit [`col-end-*`](/de/utilities/grid/grid-column-end/) – Anfang und Ende.

### Block im Zentrum des Gitters

```html
<div class="grid grid-col-12 gap-2">
  <article class="col-span-12 md:col-start-3 md:col-span-8">Text des Artikels</article>
</div>
```

## Einschränkungen

- Eine Nummer größer als die Anzahl der Template-Spalten fügt Spalten rechts vom Template hinzu.
- Linien werden in Richtung der Schrift gezählt: bei `dir="rtl"` ist die Linie `1` – rechter Rand des Gitters.

## Siehe auch

- [Endposition der Schalungskolonne ](/de/utilities/grid/grid-column-end/)
- [Größe der Spalte des Gitters](/de/utilities/grid/grid-column/)
- [Anfangsposition der Netzzeile ](/de/utilities/grid/grid-row-start/)
