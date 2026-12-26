---
title: "Position von Bildern und Videos"
description: "Wählt aus, welche Teil des Bildes oder Videos sichtbar ist, wenn es nicht mit dem Bereich des Elements übereinstimmt."
---

# Position von Bildern und Videos

Die Klassen `object-*` setzen `object-position`. Damit bestimmen Sie, welcher Teil eines Bilds oder Videos innerhalb seiner Fläche ausgerichtet wird. Kombinieren Sie sie mit `object-cover` oder `object-none`, um den sichtbaren Bildausschnitt zu wählen.

## Beispiel

### Anschlusspunkte

Das gleiche Bild im ursprünglichen Format (`object-none`) befindet sich in den gleichen Bereichen; die Positionsklasse wählt den sichtbaren Teil. Die Beschriftung über dem Beispiel ist die Positionsklasse.

:::example {id="utilities/objects/object-position" label="Neun Anbindungspunkte"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `object-bottom` | `object-position: bottom` | — |
| `object-center` | `object-position: center` | — |
| `object-inline-start` | `object-position: left` | — |
| `object-inline-start-bottom` | `object-position: left bottom` | — |
| `object-inline-start-top` | `object-position: left top` | — |
| `object-inline-end` | `object-position: right` | — |
| `object-inline-end-bottom` | `object-position: right bottom` | — |
| `object-inline-end-top` | `object-position: right top` | — |
| `object-top` | `object-position: top` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:object-bottom`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

Standardmäßig wird das Bild zentriert angezeigt – das ist `object-center`. Die Position ist nur sichtbar, wenn das Bild der Region entlang mindestens einer Achse größer ist: mit `object-cover` wird bestimmt, welchen Rand abzuschneiden, mit `object-none` welchen Abschnitt anzuzeigen.

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="Porträt">
<img class="w-e6 h-e6 object-none object-inline-start-bottom" src="map.png" alt="Karte">
```

Mit dem Präfix der Breite ändert sich die Position ab der angegebenen Breite und wird breiter: `object-center md:object-top`.

## Einschränkungen

- `inline-start` und `inline-end` – logische Seiten: beim Schreiben von links nach rechts sind dies die linke und rechte Kante; bei `dir="rtl"` werden sie vertauscht. `object-inline-start` presst das Bild an den Anfang der Zeile.
- Klassen wirken auf austauschbare Elemente (`<img>`, `<video>` und ähnliche). Ab `object-fill` hat die Position keine Wirkung: das Bild nimmt den gesamten Bereich ein.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Inhalte in eine Fläche einpassen](/de/utilities/objects/object-fit/)
