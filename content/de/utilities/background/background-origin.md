---
title: "Bezugsbereich des Hintergrunds"
description: "Gibt an, von welchem Rand – Rahmen, inneren Abständen oder Inhalt – die Position des Hintergrundbildes abgetragen wird."
---

# Bezugsbereich des Hintergrunds

Mit `bg-origin-*` setzen Sie `background-origin`. Die Eigenschaft bestimmt, welcher Bereich des Elements als Bezugspunkt für die Positionierung des Hintergrundbilds dient.

## Beispiel

Alle drei Proben weisen eine gestrichene Rahmenlinie, interne Abstände und ein Bild ohne Wiederholung in der linken oberen Ecke auf. Nur der Abstand wird verändert.

:::example {id="utilities/background/background-origin" label="bg-origin-border, bg-origin-padding und bg-origin-content"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `bg-origin-border` | `background-origin: border-box` | — |
| `bg-origin-padding` | `background-origin: padding-box` | — |
| `bg-origin-content` | `background-origin: content-box` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:bg-origin-border`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

| Klasse | Von welchem Punkt wird der Hintergrund abgetragen? |
| :--- | :--- |
| `bg-origin-border` | vom äußeren Rand der Rahmenlinie |
| `bg-origin-padding` | von dem inneren Rand des Rahmens – der Standardwert des Browsers |
| `bg-origin-content` | vom Rand des Inhalts |

Die Klasse wirkt sich auf das Hintergrundbild aus, nicht auf die Hintergrundfarbe. Sie wird sichtbar, wenn das Bild keine Wiederholung hat oder eine Größe in Prozent angegeben ist: `bg-size-100` zusammen mit `bg-origin-content` dehnt das Bild an das Inhaltsbereichsgebiet aus.

```html
<div class="p-4 border-2 bg-origin-content bg-repeat-none bg-size-100"
     style="background-image: url(/images/pattern.svg)">…</div>
```

Mit dem Präfix der Klassebreite gilt ab der angegebenen Breite und größer, beispielsweise `md:bg-origin-border`.

## Einschränkungen

- Das Bild ist unter dem Rand sichtbar, nur dann, wenn der Hintergrund dort nicht abgeschnitten ist: bei `bg-clip-padding` oder `bg-clip-content` Klasse `bg-origin-border` verschiebt das Bild, aber ein Teil davon unter dem Rand wird nicht gezeichnet.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Hintergrundabtastung](/de/utilities/background/background-clip/)
- [Stand des Hintergrunds](/de/utilities/background/background-position/)
- [Hintergrundgröße](/de/utilities/background/background-size/)
