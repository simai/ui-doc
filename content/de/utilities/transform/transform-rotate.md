---
title: "Drehung"
description: "Dreht das Element um einen Winkel zwischen 1° und 180° – zum Beispiel für schräge Markierungen, Pfeile und Symbole."
---

# Drehung

Die Klassen `rotate-*` drehen ein Element um den gewählten Winkel.

## Beispiel

### Skala

Punktierter Strich ist der Ort des Elements ohne Drehung. Drehung erfolgt um den Mittelpunkt; Beschriftung – Klasse.

:::example {id="utilities/transform/transform-rotate" label="Drehwinkel"}
:::

### Beim Hinzufügen

Der Präfix `hover:` dreht das Element, solange der Mauszeiger darüber positioniert ist. Positionieren Sie den Mauszeiger auf die Beispiele; die Glätte ergibt die Klasse `transition-transform`.

:::example {id="utilities/transform/transform-rotate-hover" label="Drehen beim Überfahren"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `rotate-0` | `transform: rotate(0deg)` | — |
| `rotate-1` | `transform: rotate(1deg)` | — |
| `-rotate-1` | `transform: rotate(-1deg)` | — |
| `rotate-2` | `transform: rotate(2deg)` | — |
| `-rotate-2` | `transform: rotate(-2deg)` | — |
| `rotate-3` | `transform: rotate(3deg)` | — |
| `-rotate-3` | `transform: rotate(-3deg)` | — |
| `rotate-5` | `transform: rotate(5deg)` | — |
| `-rotate-5` | `transform: rotate(-5deg)` | — |
| `rotate-15` | `transform: rotate(15deg)` | — |
| `-rotate-15` | `transform: rotate(-15deg)` | — |
| `rotate-45` | `transform: rotate(45deg)` | — |
| `-rotate-45` | `transform: rotate(-45deg)` | — |
| `rotate-90` | `transform: rotate(90deg)` | — |
| `-rotate-90` | `transform: rotate(-90deg)` | — |
| `rotate-180` | `transform: rotate(180deg)` | — |
| `-rotate-180` | `transform: rotate(-180deg)` | — |

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite — nein; Zustände — `hover:`. Beispielsweise: `hover:rotate-0`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Winkelwahl

Kleine Winkel `rotate-1` … `rotate-5` ergeben einen leichten Neigung, `rotate-15` und `rotate-45` — einen deutlichen, `rotate-90` und `rotate-180` drehen das Symbol. Die Zahl im Klassennamen ist der Winkel in Grad.

### Die sich drehende Pfeil

Das Pfeilsymbol eines aufklappbaren Bereichs kann sich beim Überfahren drehen oder sobald ein Skript die entsprechende Klasse setzt:

```html
<span class="sf-icon transition-transform hover:rotate-180" aria-hidden="true">expand_more</span>
```

Die Drehung erfolgt um eine Punkt, die durch die Klassen [Punkte der Transformation](/de/utilities/transform/transform-origin/) definiert werden.

## Einschränkungen

- Die Dreh-, Skalierung-, Neigung- und Verschiebungs-Klassen bestimmen das gesamte Eigentum `transform` einer Zielobjekt, weshalb auf einem Element nur ein dieser Werte wirkt: `rotate-45 scale-2` drehen und vergrößern das Element nicht gleichzeitig. Sie kombinieren sich nur gegenseitig in Verschiebungen entlang der `x` und `y`.
- Die Transformation ändert die Tastaturanordnung nicht: benachbarte Elemente bleiben an ihren Plätzen, ein vergrößertes oder gedrehtes Element kann sie jedoch überdecken.
- Negative Winkel existieren nicht: Im Projektstil werden gegen den Uhrzeigersinn gerichtete Drehungen definiert.
- Es gibt nur `hover:` als Präfixe; Präfixe für die Bildschirmbreite existieren nicht.

## Siehe auch

- [Punkt der Transformation](/de/utilities/transform/transform-origin/)
- [Skalierung](/de/utilities/transform/transform-scale/)
- [Allgemeine Eigenschaft des Übergangs](/de/utilities/animation/animation-transition-property/)
