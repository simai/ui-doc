---
title: "Richtung der Flex-Elemente"
description: "Bildet Flex-Elemente in einer Reihe oder in einer Spalte an, in der direkten oder umgekehrten Reihenfolge."
---

# Richtung der Flex-Elemente

`flex-row` und `flex-col` setzen `flex-direction`. Die Varianten mit `-reverse` kehren die Richtung um. Verwenden Sie die Klassen auf einem [Flex-Container](/de/utilities/layout/display/) mit `flex`.

## Beispiel

### Zeile und Spalte

Drei Elemente in einer bestimmten Reihenfolge der Markierung. Die Bezeichnung über dem Beispiel – Klasse des Containers.

:::example {id="utilities/flex/flex-direction" label="flex-row, flex-row-reverse, flex-col, flex-col-reverse"}
:::

### Bildschirmbreite

Mit dem Präfix für die Klassenspanne gilt ab der angegebenen Breite und breiter. Ändern Sie die Fensterbreite: auf einem engen Bildschirm werden die Elemente in Spalten angeordnet, ab einer Breite von `md` werden sie in Zeilen angeordnet.

:::example {id="utilities/flex/flex-direction-responsive" label="flex-col md:flex-row"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `flex-row` | `flex-direction: row` | — |
| `flex-col` | `flex-direction: column` | — |
| `flex-row-reverse` | `flex-direction: row-reverse` | — |
| `flex-col-reverse` | `flex-direction: column-reverse` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:flex-row`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `flex-row` — Standardrichtung für einen Flex-Container; die Klasse dient dazu, die Zeile nach `flex-col` auf einer anderen Bildschirmbreite zu verschieben.
- `flex-col` — Elemente ineinander: Form, Menü, Liste von Karten auf dem Smartphone.
- `flex-row-reverse` und `flex-col-reverse` ändern nur die Anzeigereihenfolge; in der Markierung bleiben die Elemente in der ursprünglichen Reihenfolge.

### Spalte auf dem Telefon, Zeile auf dem großen Bildschirm

```html
<div class="flex flex-col md:flex-row gap-2">
  <aside class="md:basis-1/4">Filter</aside>
  <main class="md:basis-3/4">Liste</main>
</div>
```

Die Ausrichtung ändert den Sinn anderer Klassen: bei `flex-col` werden die Klassen [`justify-*`](/de/utilities/grid-and-flexbox-utilities/justify-content/) vertikal und [`items-cross-*`](/de/utilities/grid-and-flexbox-utilities/align-items/) horizontal ausgerichtet.

## Einschränkungen

- `flex-row` folgt der Richtung des Schreibens: bei `dir="rtl"` geht die Zeile von rechts nach links, und bei `flex-row-reverse` von links nach rechts.
- Die Varianten mit `-reverse` stimmen nicht mit der Markierung überein, nach der die Tastaturfokus- und Bildschirmleser-Programme navigieren. Wenn die Reihenfolge für den Sinn relevant ist, ändern Sie die Reihenfolge in der Markierung, nicht in der Klasse.

## Siehe auch

- [Anzeigetyp eines Elements](/de/utilities/layout/display/)
- [Elemente verschieben](/de/utilities/flex/flex-wrap/)
- [Sortierung](/de/utilities/grid-and-flexbox-utilities/order/)
- [Ausrichten des Inhalts an der Hauptachse](/de/utilities/grid-and-flexbox-utilities/justify-content/)
