---
title: "Schriftstil"
description: "Stellt Text kursiv oder hebt die Kursivierung auf, etwa bei einem em-Element."
---

# Schriftstil

`italic` stellt Text kursiv, `italic-none` stellt ihn wieder aufrecht. Verwenden Sie die Klassen, wenn der Schriftstil eine rein gestalterische Funktion hat.

## Beispiel

`italic-none` hebt die Kursivierung auf, die der Browser dem Element `em` standardmäßig gibt.

:::example {id="utilities/typography/font-style" label="italic und italic-none"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `italic` | `font-style: italic` | — |
| `italic-none` | `font-style: normal` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

Verwenden Sie für eine inhaltliche Betonung `<em>`. Der Browser stellt das Element standardmäßig kursiv dar und Screenreader können die Betonung erkennen. Für rein gestalterische Änderungen reichen Klassen:

```html
<p class="italic color-on-surface-variant">Bildunterschrift</p>
<em class="italic-none weight-bold">Hervorhebung durch Fettdruck statt Kursivschrift</em>
```

## Einschränkungen

- Fehlt ein kursiver Schriftschnitt, kann der Browser die aufrechten Zeichen künstlich neigen.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Schriftstärke](/de/utilities/typography/font-weight/)
- [Schriftfamilie](/de/utilities/typography/font-family/)
