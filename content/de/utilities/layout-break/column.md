---
title: "Textspalten"
description: "Teilt den Inhalt des Blocks in die angegebene Anzahl Spalten auf, wie in einer Zeitung."
---

# Textspalten

Die Klassen `layout-col-*` definieren die Eigenschaft `column-count`: Der Inhalt des Blocks fließt von Spalte zu Spalte, wie Text in einer Zeitung. Verwenden Sie sie für lange Texte, Listen und Karten mit variabler Höhe; für ein Gitter mit Zellen pro Zeile verwenden Sie [grid](/de/utilities/grid/grid-template-columns/).

## Beispiel

### Anzahl der Spalten

Sechs identische Elemente in zwei, drei und vier Spalten. Der Browser aligniert die Spalten Höhe.

:::example {id="utilities/layout-break/column" label="layout-col-2, layout-col-3, layout-col-4"}
:::

### Bildschirmbreite

Mit dem Präfix der Klassenschirme gilt ab der angegebenen Breite und breiter. Ändern Sie die Fensterbreite: auf einem engen Bildschirm wird der Text in eine Spalte angezeigt, ab der Breite `md` in zwei Spalten, ab der Breite `xl` in drei Spalten.

:::example {id="utilities/layout-break/column-responsive" label="Anzahl der Spalten entsprechend der Bildschirmbreite"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `layout-col-1` | `column-count: 1` | — |
| `layout-col-2` | `column-count: 2` | — |
| `layout-col-3` | `column-count: 3` | — |
| `layout-col-4` | `column-count: 4` | — |
| `layout-col-5` | `column-count: 5` | — |
| `layout-col-6` | `column-count: 6` | — |
| `layout-col-7` | `column-count: 7` | — |
| `layout-col-8` | `column-count: 8` | — |
| `layout-col-9` | `column-count: 9` | — |
| `layout-col-10` | `column-count: 10` | — |
| `layout-col-11` | `column-count: 11` | — |
| `layout-col-12` | `column-count: 12` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:layout-col-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Spalten und Abstand

Der Abstand zwischen den Spalten wird [`col-gap-*`](/de/utilities/layout-break/column-gap/), die Lücken – [`break-before-*`](/de/utilities/layout-break/break-before/), [`break-after-*`](/de/utilities/layout-break/break-after/) und [`break-inside-*`](/de/utilities/layout-break/break-inside/) festgelegt.

```html
<div class="layout-col-1 md:layout-col-2 col-gap-4">
  <article class="break-inside-avoid">Kartenansicht 1</article>
  <article class="break-inside-avoid">Kartenansicht 2</article>
</div>
```

### Abbruch der Spalten

`layout-col-1` gibt eine Spalte zurück, beispielsweise mit dem Präfix der Breite für eine schmale Anzeige.

```html
<div class="layout-col-2 lg:layout-col-1">
  <!-- Absätze -->
</div>
```

## Einschränkungen

- `layout-col-auto` legt `column-count: auto` fest. Ohne Breite der Spalte (`column-width`, dazu gibt es keine Hilfsfunktionen) teilt der Browser den Block nicht in Spalten auf, und der Inhalt bleibt in einer Spalte.
- Lesreihenfolge in Spalten: von oben nach unten, dann in die nächste Spalte. Für Karten, die zeilenweise gelesen werden, verwenden Sie den Grid.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Interkolumnarer Abstand](/de/utilities/layout-break/column-gap/)
- [Spaltung innerhalb des Elements](/de/utilities/layout-break/break-inside/)
- [Spaltendefinition für Grid](/de/utilities/grid/grid-template-columns/)
