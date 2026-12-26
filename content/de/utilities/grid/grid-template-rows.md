---
title: "Zeilenvorlage"
description: "Legt dem Grid-Container die Anzahl der Zeilen mit gleicher Höhe fest."
---

# Zeilenvorlage

Mit `grid-row-*` setzen Sie `grid-template-rows` und legen die Anzahl der Rasterzeilen fest. In Verbindung mit `grid-flow-col` können die Elemente von oben nach unten platziert werden, bevor die nächste Spalte beginnt.

## Beispiel

### Anzahl der Zeilen

Die Elemente von `grid-flow-col` füllen die Spalte von oben nach unten aus, und der Zeilen-Template bestimmt, wann die nächste Spalte beginnt. In einem Block mit festgelegter Höhe werden die Zeilen gleichmäßig nach Höhe geteilt, selbst wenn in einer der Zeilen mehr Text enthalten ist.

:::example {id="utilities/grid/grid-template-rows" label="grid-row-2, grid-row-3"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `grid-row-1` | `grid-template-rows: repeat(1, minmax(0, 1fr))` | — |
| `grid-row-2` | `grid-template-rows: repeat(2, minmax(0, 1fr))` | — |
| `grid-row-3` | `grid-template-rows: repeat(3, minmax(0, 1fr))` | — |
| `grid-row-4` | `grid-template-rows: repeat(4, minmax(0, 1fr))` | — |
| `grid-row-5` | `grid-template-rows: repeat(5, minmax(0, 1fr))` | — |
| `grid-row-6` | `grid-template-rows: repeat(6, minmax(0, 1fr))` | — |
| `grid-row-none` | `grid-template-rows: none` | — |
| `grid-row-subgrid` | `grid-template-rows: subgrid` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:grid-row-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `grid-row-1` … `grid-row-6` — Zeilen gleicher Höhe.
- `grid-row-none` — entfernt den Vorlage: Zeilen werden nach ihrem Inhalt erstellt, ihre Höhe wird durch Klassen [`auto-rows-*`](/de/utilities/grid/grid-auto-rows/).
- `grid-row-subgrid` — der eingebettete Block nimmt Zeilen von der übergeordneten Gitterstruktur auf; der Block muss im Elternblock mehrere Zeilen einnehmen.

### Liste pro Spalte

```html
<ul class="grid grid-row-4 grid-flow-col gap-1">
  <li>Punkt 1</li>
  <li>Punkt 2</li>
  <li>Punkt 3</li>
  <li>Punkt 4</li>
  <li>Punkt 5</li>
</ul>
```

## Einschränkungen

- Die Namen `grid-row-2` und `row-span-2` sind ähnlich, aber haben unterschiedliche Funktionen: Der erste definiert den Strukturvorlage für Containerzeilen, der zweite bestimmt, wie viele Zeilen ein Element einnimmt. Siehe [Größen einer Grid-Zeile](/de/utilities/grid/grid-row/).
- Zeilen werden angegeben als `minmax(0, 1fr)`: Wenn die Höhe des Blocks festgelegt ist, wird der Inhalt, der nicht genügend Platz hat, außerhalb der Zeile angezeigt.

## Siehe auch

- [Spaltendefinition für Grid](/de/utilities/grid/grid-template-columns/)
- [Größen der Zeile des Gitters](/de/utilities/grid/grid-row/)
- [Automatisches Netzgenerierung](/de/utilities/grid/grid-auto-flow/)
