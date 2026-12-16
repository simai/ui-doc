---
title: "Automatische Platzierung im Raster"
description: "Legt fest, wie die Gitterelemente ohne ein bestimmtes Plazierungspunkt verteilen: pro Zeile oder pro Spalte, mit oder ohne Auslassung."
---

# Automatische Platzierung im Raster

Die Klassen `grid-flow-*` setzen `grid-auto-flow`. Sie bestimmen, in welcher Richtung der Grid-Container Elemente ohne feste Position anordnet und ob Lücken aufgefüllt werden. Damit können Sie beispielsweise Elemente spaltenweise anordnen oder unterschiedlich breite Karten dicht packen.

## Beispiel

### Zeilen und Spalten

Die Elemente mit `grid-flow-row` füllen die Zeile aus und wechseln auf die nächste; die mit `grid-flow-col` füllen die Spalte von oben nach unten – hier in einem Gitter mit zwei Zeilen.

:::example {id="utilities/grid/grid-auto-flow" label="grid-flow-row und grid-flow-col"}
:::

### Füllen von Lücken

Elemente 2 und 3 sind breit. Ohne Dichtung danach bleiben in der Zeile leere Felder; mit `grid-flow-row-dense` werden die folgenden Elemente in die Lücken eingefügt, und die sichtbare Reihenfolge ändert sich.

:::example {id="utilities/grid/grid-auto-flow-dense" label="grid-flow-row und grid-flow-row-dense"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `grid-flow-row` | `grid-auto-flow: row` | — |
| `grid-flow-col` | `grid-auto-flow: column` | — |
| `grid-flow-row-dense` | `grid-auto-flow: row dense` | — |
| `grid-flow-col-dense` | `grid-auto-flow: column dense` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:grid-flow-row`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `grid-flow-row` — pro Zeilen; Standardwert für den Grid-Container. Die Klasse ist erforderlich, um sie auf einem anderen Bildschirmformat anzuzeigen.
- `grid-flow-col` — spaltenweise. Die Anzahl der Zeilen wird durch den Vorlageformat [`grid-row-*`](/de/utilities/grid/grid-template-rows/) festgelegt; sonst werden alle Elemente in eine einzige Zeile gestellt.
- `grid-flow-row-dense` und `grid-flow-col-dense` – das gleiche, aber die Elemente füllen die Lücken, die von breiten Nachbarn hinterlassen wurden.

### Dichte Galerie

```html
<div class="grid grid-col-4 grid-flow-row-dense gap-2">
  <figure class="col-span-2">Weitlaufendes Foto</figure>
  <figure class="col-span-3">Panorama</figure>
  <figure>Foto</figure>
  <figure>Foto</figure>
</div>
```

## Einschränkungen

- Bei der Verschließung stimmt der sichtbare Reihenfolge mit der Markierungsreihenfolge nicht überein, nach der die Tastatur- und Bildschirmzugriff-Programme navigieren. Verwenden Sie ihn nicht dort, wo die Reihenfolge von Bedeutung ist: in Listen mit Links, Formularen, Schritten.

## Siehe auch

- [Spaltendefinition für Grid](/de/utilities/grid/grid-template-columns/)
- [Gitterzeile-Vorlage](/de/utilities/grid/grid-template-rows/)
- [Automatische Spaltenbreite der Tabelle](/de/utilities/grid/grid-auto-columns/)
