---
title: "Tabellenlayout"
description: "Wählt fest, wie der Browser die Spaltenbreiten berechnet: entweder anhand des Inhalts aller Zellen oder anhand der ersten Zeile."
---

# Tabellenlayout

`table-auto` und `table-fixed` setzen `table-layout`. Bei automatischem Layout beeinflussen die Zellinhalte die Spaltenbreiten. Mit `table-fixed` folgt die Tabelle dem festen Layoutalgorithmus.

## Beispiel

Einheitliche Tabellen mit unterschiedlichen Klassen. Der lange Text bei `table-auto` nimmt der Spalte fast die gesamte Breite, bei `table-fixed` teilen die Spalten die Breite gleichmäßig, und der Text wird umgebrochen.

:::example {id="utilities/tables/table-layout" label="table-auto und table-fixed"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `table-auto` | `table-layout: auto` | — |
| `table-fixed` | `table-layout: fixed` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

| Klasse | Spaltenbreite |
| :--- | :--- |
| `table-auto` | inhalt aller Zellen; Standardverhalten von Tabellen |
| `table-fixed` | nach der Breite der ersten Zeile oder der Elemente `col`; der Rest wird gleichmäßig aufgeteilt |

Mit `table-fixed` wird die Spaltenbreite in der Zelle der ersten Zeile festgelegt:

```html
<table class="table table-fixed">
  <thead>
    <tr><th class="w-e0">Code</th><th>Beschreibung</th><th class="w-f0">Status</th></tr>
  </thead>
  …
</table>
```

`table-fixed` zeichnet große Tabellen schneller: dem Browser muss nicht alle Zeilen lesen, um die Spaltenbreiten zu ermitteln.

## Einschränkungen

- `table-fixed` ist aktiv, solange der Tabelle eine Breite zugewiesen ist; die Klasse `table` definiert `width: 100%`.
- Ein langes Wort ohne Leerzeichen in einer engen Spalte `table-fixed` übergeht die Zelle; füge dem Wort einen Word-Übertrag hinzu.
- Es gibt keine Präfixe für die Bildschirmbreite und den Status.

## Siehe auch

- [Standardwerte für Tabellen](/de/utilities/tables/tables-default-parameters/)
- [Grenzen und Intervalle der Tabelle](/de/utilities/tables/table-border-spacing/)
