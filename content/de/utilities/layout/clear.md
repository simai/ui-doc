---
title: "Umbruch nach Floats"
description: "Verschiebt einen Block unter die vorausgehenden Floats auf der gewählten Seite."
---

# Umbruch nach Floats

Die Klassen `clear-*` setzen die Eigenschaft `clear`. Der Block beginnt unterhalb der vorausgehenden Floats auf der gewählten Seite. So können Sie nach einem Bild oder Einschub mit [Textumfluss](/de/utilities/layout/float/) einen neuen Abschnitt unterhalb des Bildes beginnen.

## Beispiel

Vor jedem Beispielblock stehen zwei Floats, ein niedriger am Zeilenanfang und ein höherer am Zeilenende. Über jedem Beispiel steht die Klasse des Blocks.

:::example {id="utilities/layout/clear" label="clear-none, clear-inline-start, clear-inline-end und clear-both"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `clear-inline-start` | `clear: inline-start` | — |
| `clear-inline-end` | `clear: inline-end` | — |
| `clear-both` | `clear: both` | — |
| `clear-none` | `clear: none` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:clear-inline-start`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

### Seite wählen

- Mit `clear-inline-start` beginnt der Block unterhalb der Elemente mit `float-inline-start`.
- Mit `clear-inline-end` beginnt der Block unterhalb der Elemente mit `float-inline-end`.
- Mit `clear-both` beginnt der Block unterhalb aller Floats.
- Mit `clear-none` steht der Block neben den Floats. Die Klasse hebt einen zuvor oder bei geringerer Bildschirmbreite festgelegten Umbruch auf.

```html
<img class="float-inline-start w-e5 m-inline-end-2" src="photo.jpg" alt="Foto">
<p>Der Text umfließt das Bild.</p>
<h2 class="clear-both">Der nächste Abschnitt beginnt unterhalb des Bildes</h2>
```

### Floats ab einem Breakpoint aufheben

Mit einem Breakpoint-Präfix wirkt die Klasse ab der angegebenen Breite:

```html
<div class="clear-both md:clear-none"></div>
```

### Container mit Floats

Damit ein Container seine Floats umschließt, geben Sie ihm [`flow-root`](/de/utilities/layout/display/). Ein leerer Block mit `clear-both` am Ende entfällt damit.

## Einschränkungen

- `clear-inline-start` setzt unabhängig von der Schreibrichtung `clear: left`, und `clear-inline-end` setzt `clear: right`. Bei einer Schreibrichtung von rechts nach links (`dir="rtl"`) stimmen diese Seiten nicht mit [`float-inline-start`](/de/utilities/layout/float/) und `float-inline-end` überein. Verwenden Sie dann `clear-both`.
- Bei direkten Kindern von Flex- und Grid-Containern hat `clear` keine Wirkung, da es dort keinen Textumfluss gibt.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Floats](/de/utilities/layout/float/)
- [Darstellung mit display](/de/utilities/layout/display/)
