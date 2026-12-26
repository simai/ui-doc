---
title: "Größenberechnung mit box-sizing"
description: "Bestimmt, ob Rahmen und Innenabstand in der angegebenen Breite und Höhe enthalten sind."
---

# Größenberechnung mit box-sizing

`box-border` und `box-content` setzen die Eigenschaft `box-sizing`. Sie bestimmt, ob Rahmen und Innenabstand in den vorgegebenen Maßen enthalten sind oder hinzukommen. Verwenden Sie die Klassen, um nur die Inhaltsfläche zu bemaßen oder die übliche Berechnung des Frameworks wiederherzustellen.

## Beispiel

Beide Beispiele haben dieselbe Breite und Höhe, denselben Innenabstand und denselben Rahmen. Die gestrichelte Linie zeigt die vorgegebenen Maße. Über jedem Beispiel steht die jeweilige Klasse.

:::example {id="utilities/layout/box-sizing" label="box-border und box-content"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `box-border` | `box-sizing: border-box` | — |
| `box-content` | `box-sizing: content-box` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

### Standardberechnung

Die Basisstile des Frameworks setzen `box-sizing: border-box` für alle Elemente und die Pseudoelemente `::before` und `::after`. Die angegebene Breite und Höhe schließen Rahmen und Innenabstände also bereits ein. Sie benötigen `box-border` nur, wenn eine vorrangige CSS-Regel die Berechnung geändert hat, etwa in einem Widget eines Drittanbieters.

### Größe der Inhaltsfläche

Mit `box-content` beziehen sich Breite und Höhe allein auf den Inhalt. Rahmen und Innenabstände kommen hinzu und vergrößern das Element. Das ist sinnvoll, wenn der Inhalt ein genaues Maß braucht, etwa eine Zeichenfläche oder ein Bild innerhalb eines Rahmens.

```html
<div class="box-content w-f2 h-e6 p-3 border-8 border-primary">
  Der Inhalt misst genau w-f2 × h-e6
</div>
```

## Einschränkungen

- Diese Klassen gelten bei jeder Bildschirmbreite und unterstützen keine Breakpoint- oder Zustandspräfixe.
- Verwenden Sie `box-content` auf einem Element mit `w-full`, wird es um Rahmen und Innenabstände breiter als sein Elternelement.

## Siehe auch

- [Breite](/de/utilities/sizes/width/)
- [Höhe](/de/utilities/sizes/height/)
- [Innenabstand](/de/utilities/indents/padding/)
