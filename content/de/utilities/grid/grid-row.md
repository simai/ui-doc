---
title: "Zeilenspanne"
description: "Gibt an, wie viele Zeilen der Gitterzeile das Element belegt."
---

# Zeilenspanne

Mit `row-span-*` setzen Sie `grid-row` und legen fest, wie viele Rasterzeilen ein Element überspannt.

## Beispiel

### Anzahl der Zeilen

Gitter mit drei Spalten. Auf dem ausgewiesenen Element wird seine Klasse angegeben. `row-span-full` arbeitet in einem Gitter mit Zeilenvorlage – hier `grid-row-3`.

:::example {id="utilities/grid/grid-row" label="row-span-2, row-span-3 und row-span-full"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `row-auto` | `grid-row: auto` | — |
| `row-span-1` | `grid-row: span 1 / span 1` | — |
| `row-span-2` | `grid-row: span 2 / span 2` | — |
| `row-span-3` | `grid-row: span 3 / span 3` | — |
| `row-span-4` | `grid-row: span 4 / span 4` | — |
| `row-span-5` | `grid-row: span 5 / span 5` | — |
| `row-span-6` | `grid-row: span 6 / span 6` | — |
| `row-span-full` | `grid-row: 1 / -1` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:row-auto`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `row-span-1` … `row-span-6` — das Element belegt so viele Zeilen, beginnend an der Stelle, an der die Layout-Verwendung es platziert.
- `row-span-full` — von der ersten bis zur letzten Zeile des Templates [`grid-row-*`](/de/utilities/grid/grid-template-rows/).
- `row-auto` — entfernt die Breite: das Element belegt eine Zeile.

Wo ein Element beginnt und endet, werden die Klassen [`row-start-*`](/de/utilities/grid/grid-row-start/) und [`row-end-*`](/de/utilities/grid/grid-row-end/) definiert.

### Große Karte in der Galerie

```html
<div class="grid grid-col-3 gap-2">
  <figure class="row-span-2">Hauptfotografie</figure>
  <figure>Foto</figure>
  <figure>Foto</figure>
  <figure>Foto</figure>
  <figure>Foto</figure>
</div>
```

### Zweites Name

Jedem Klass hat ein zweites Name mit der Präfix `grid-`: `grid-row-span-2`, `grid-row-span-full`, `grid-row-auto`. Die Werte sind identisch. In der Markierung schreiben Sie kurze Namen – sie entsprechen den spaltenbezogenen `col-span-*`.

## Einschränkungen

- `row-span-full` umfasst nur die Zeilen des Templates; in einem Netz ohne Template nimmt das Element eine Zeile ein.
- Verwenden Sie `row-span-2` nicht mit `grid-row-2` verwechseln: Die zweite Klasse definiert den Muster für Containerzeichenketten, nicht die Größe des Elements.

## Siehe auch

- [Gitterzeile-Vorlage](/de/utilities/grid/grid-template-rows/)
- [Anfangsposition der Netzzeile ](/de/utilities/grid/grid-row-start/)
- [Endposition der Netzzeile ](/de/utilities/grid/grid-row-end/)
- [Größe der Spalte des Gitters](/de/utilities/grid/grid-column/)
