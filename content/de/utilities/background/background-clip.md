---
title: "Zuschnitt des Hintergrunds"
description: "Begrenzt den Hintergrund des Elements durch den Rahmen, den inneren Abstand, den Inhalt oder die Schriftform."
---

# Zuschnitt des Hintergrunds

Die Klassen `bg-clip-*` setzen `background-clip`. Damit begrenzen Sie die Hintergrundfläche auf den Rahmenbereich, den Bereich innerhalb des Rahmens, den Inhalt oder die Konturen des Textes.

## Beispiel

### Rahmen, Abstände, Inhalt

Alle drei Proben weisen eine gestrichelte Rahmenlinie und interne Abstände auf. Der Hintergrundfarbe ist in den Lücken der Rahmenlinie nur bei `bg-clip-border` sichtbar; bei `bg-clip-content` bleiben die inneren Abstände leer.

:::example {id="utilities/background/background-clip" label="bg-clip-border, bg-clip-padding und bg-clip-content"}
:::

### Hintergrund in Buchstaben

`bg-clip-text` lässt den Hintergrund nur hinter den Buchstaben sichtbar; die Textfarbe wird transparent, sodass der Hintergrund sichtbar wird.

:::example {id="utilities/background/background-clip-text" label="bg-clip-text mit Farbverlauf"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `bg-clip-border` | `background-clip: border-box` | — |
| `bg-clip-padding` | `background-clip: padding-box` | — |
| `bg-clip-content` | `background-clip: content-box` | — |
| `bg-clip-text` | `background-clip: text` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:bg-clip-border`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

| Klasse | Wo ist der Hintergrund sichtbar? |
| :--- | :--- |
| `bg-clip-border` | bis zum äußeren Rand der Rahmenlinie – der Standardwert des Browsers |
| `bg-clip-padding` | bis zum inneren Rand des Rahmens, außerhalb des Rahmens ist der Hintergrund nicht sichtbar |
| `bg-clip-content` | nur mit dem Inhalt, ohne inneren Abstand |
| `bg-clip-text` | nur innerhalb der Buchstaben des Textes |

### Text mit Gradienten

`bg-clip-text` arbeitet in Kombination mit einem transparenten Textfarb- und Hintergrundbild – einem Gradienten oder einem Bild.

```html
<h2 class="bg-clip-text color-transparent gr-line-2 gr1-primary gr2-tertiary">
  Überschrift mit Gradienten
</h2>
```

### Bildschirmbreite

Mit dem Präfix der Klassebreite gilt ab der angegebenen Breite und größer, beispielsweise `md:bg-clip-padding`.

## Einschränkungen

- Beim `bg-clip-text` gemeinsam mit `color-transparent` ist der Text ohne Hintergrundbild nicht sichtbar. Prüfen Sie den Kontrast des Gradienten gegenüber dem Hintergrund der Seite in heller und dunkler Tema.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Ursprüngliche Hintergrundregion](/de/utilities/background/background-origin/)
- [Gradientansicht](/de/utilities/background/background-gradient-type/)
- [Textfarbe](/de/utilities/text-formatting/text-color/)
