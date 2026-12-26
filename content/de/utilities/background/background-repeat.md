---
title: "Hintergrundwiederholung"
description: "Legt fest, ob das Hintergrundbild wiederholt wird und entlang welcher Achsen."
---

# Hintergrundwiederholung

Die Klassen `bg-repeat*` setzen `background-repeat`. Sie legen fest, ob das Hintergrundbild horizontal, vertikal, in beiden Richtungen oder gar nicht wiederholt wird.

## Beispiel

Die gleiche Fliese mit verschiedenen Wiederholungs-Klassen. Die Probenbreite ist nicht ein Vielfaches der Fliese: `bg-repeat` schneidet die äußeren Fliesen ab, `bg-repeat-space` verschiebt ganze Fliesen, `bg-repeat-round` skaliert sie.

:::example {id="utilities/background/background-repeat" label="Wiederholungsarten"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `bg-repeat` | `background-repeat: repeat` | — |
| `bg-repeat-none` | `background-repeat: no-repeat` | — |
| `bg-repeat-x` | `background-repeat: repeat-x` | — |
| `bg-repeat-y` | `background-repeat: repeat-y` | — |
| `bg-repeat-round` | `background-repeat: round` | — |
| `bg-repeat-space` | `background-repeat: space` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:bg-repeat`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

| Klasse | Wie passt das Bild her? |
| :--- | :--- |
| `bg-repeat` | an beiden Achsen werden die äußeren Platten abgeschnitten – der Browserwert standardmäßig |
| `bg-repeat-x` | eine Zeile horizontal |
| `bg-repeat-y` | ein Spalte senkrecht zur Vertikalen |
| `bg-repeat-none` | eine Bild ohne Wiederholung |
| `bg-repeat-space` | ganze Fliesen mit gleichen Abständen zwischen ihnen |
| `bg-repeat-round` | ganze Fliesen, komprimiert oder dehnt, um das Element zu füllen |

### Einzelfoto

Für eine Illustration oder einen Symbol nehmen Sie `bg-repeat-none` mit seiner Position und Größe:

```html
<div class="bg-repeat-none bg-center bg-contain h-f0"
     style="background-image: url(/images/empty-state.svg)"></div>
```

Mit dem Präfix der Klassebreite gilt ab der angegebenen Breite und größer, beispielsweise `md:bg-repeat-none`.

## Einschränkungen

- `bg-repeat` und `bg-repeat-space` für das Bild eines Elements größer als das Bild liefern eine abgeschnittene Platte.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Hintergrundgröße](/de/utilities/background/background-size/)
- [Stand des Hintergrunds](/de/utilities/background/background-position/)
- [Muster Hintergrund](/de/utilities/background/background-pattern/)
