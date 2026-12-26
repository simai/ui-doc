---
title: "Hintergrundposition"
description: "Setzt ein Hintergrundbild in eine Ecke, an einer Seite oder im Zentrum des Elements."
---

# Hintergrundposition

Die Positionsklassen setzen `background-position` und richten ein Hintergrundbild an einer Ecke, Seite oder in der Mitte des Elements aus. In Kombination mit `bg-cover` bestimmen sie, welcher Bildausschnitt sichtbar bleibt.

## Beispiel

### Winkel, Seiten, Mittelpunkt

Neun Positionen eines Bildes ohne Wiederholung. Jeder Vorlage ist eine Klasse zugeordnet, die sie einstellt.

:::example {id="utilities/background/background-position" label="Neun Positionen"}
:::

### Andere Namen

`bg-top` und `bg-bottom` positionieren das Bild zentriert an der oberen oder unteren Seite. Klassen mit `inline-start` und `inline-end` ergeben die gleichen Positionen wie `left` und `right`.

:::example {id="utilities/background/background-position-names" label="bg-top, bg-bottom und die Klassen für inline-start und inline-end"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird ab der angegebenen Breite und breiter ausgeführt. Ändern Sie die Fensterbreite: Das Bild befindet sich im oberen linken Ecken, ab der Breite `md` wird es in die Mitte verschoben, ab der Breite `xl` in den unteren rechten Ecken.

:::example {id="utilities/background/background-position-responsive" label="Position je nach Bildschirmbreite"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `bg-bottom` | `background-position: bottom` | — |
| `bg-center` | `background-position: center` | — |
| `bg-center-top` | `background-position: center top` | — |
| `bg-center-bottom` | `background-position: center bottom` | — |
| `bg-inline-start` | `background-position: left` | — |
| `bg-inline-start-bottom` | `background-position: left bottom` | — |
| `bg-inline-start-top` | `background-position: left top` | — |
| `bg-inline-start-center` | `background-position: left center` | — |
| `bg-inline-end` | `background-position: right` | — |
| `bg-inline-end-bottom` | `background-position: right bottom` | — |
| `bg-inline-end-top` | `background-position: right top` | — |
| `bg-inline-end-center` | `background-position: right center` | — |
| `bg-top` | `background-position: top` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:bg-bottom`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

| Klassen | Wohin wird das Bild gerichtet? |
| :--- | :--- |
| `bg-left-top`, `bg-center-top`, `bg-right-top` | an die obere Seite: links, zentriert, rechts |
| `bg-left`, `bg-center`, `bg-right` | in der Höhe im Zentrum: links, im Zentrum, rechts |
| `bg-left-bottom`, `bg-center-bottom`, `bg-right-bottom` | an die untere Seite: links, zentriert, rechts |
| `bg-top`, `bg-bottom` | Mittig am oberen oder unteren Rand |
| `bg-inline-start…`, `bg-inline-end…` | genau wie `bg-left…` und `bg-right…` |

### Umschlag mit wichtiger Teile

Bei `bg-cover` wird das Bild an den Rändern abgeschnitten. Die Position bestimmt, welche Teil bleibt: bei Portrait – oben, bei Landschaft – unten.

```html
<div class="bg-cover bg-center-top h-f0"
     style="background-image: url(/images/portrait.jpg)"></div>
```

### Symbol im Feld

Kleine Abbildung ohne Wiederholung an der Randseite des Eingabefelds:

```html
<input class="bg-repeat-none bg-right bg-size-b6 p-x-2"
       style="background-image: url(/icons/search.svg)">
```

## Einschränkungen

- Die Klassen `bg-inline-start…` und `bg-inline-end…` definieren die physikalischen `left` und `right` und werden beim Schreiben von rechts nach links nicht vertauscht.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Hintergrundgröße](/de/utilities/background/background-size/)
- [Wiederholung des Hintergrunds](/de/utilities/background/background-repeat/)
- [Ursprüngliche Hintergrundregion](/de/utilities/background/background-origin/)
