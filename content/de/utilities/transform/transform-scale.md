---
title: "Skalierung"
description: "Verringert oder vergrößert das Element ganz oder entlang einer Achse – zur Reaktion auf die Maus-Position und zur Erzeugung von Erscheinungseffekten."
---

# Skalierung

Die Klassen `scale-*` vergrößern oder verkleinern ein Element. Sie können beide Achsen gemeinsam oder nur eine Achse skalieren.

## Beispiel

### Skala

Punktierter Strich – Größe des Elements ohne Skalierung. Beschriftung – Klasse.

:::example {id="utilities/transform/transform-scale" label="Skalierungsfaktoren"}
:::

### Eine Achse

`scale-x-*` und `scale-y-*` ändern nur die Breite oder nur die Höhe.

:::example {id="utilities/transform/transform-scale-axis" label="Achsweise skalieren"}
:::

### Beim Hinzufügen

Der Präfix `hover:` vergrößert das Element, solange der Mauszeiger darüber positioniert ist. Positionieren Sie den Mauszeiger auf die Proben; die Glätte ergibt die Klasse `transition-transform`.

:::example {id="utilities/transform/transform-scale-hover" label="Skalieren beim Überfahren"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `scale-0` | `transform: scale(0)` | — |
| `scale-x-0` | `transform: scaleX(0)` | — |
| `scale-y-0` | `transform: scaleY(0)` | — |
| `scale-80` | `transform: scale(0.8)` | — |
| `scale-x-80` | `transform: scaleX(0.8)` | — |
| `scale-y-80` | `transform: scaleY(0.8)` | — |
| `scale-90` | `transform: scale(0.9)` | — |
| `scale-x-90` | `transform: scaleX(0.9)` | — |
| `scale-y-90` | `transform: scaleY(0.9)` | — |
| `scale-95` | `transform: scale(0.95)` | — |
| `scale-x-95` | `transform: scaleX(0.95)` | — |
| `scale-y-95` | `transform: scaleY(0.95)` | — |
| `scale-100` | `transform: scale(1)` | — |
| `scale-x-100` | `transform: scaleX(1)` | — |
| `scale-y-100` | `transform: scaleY(1)` | — |
| `scale-105` | `transform: scale(1.05)` | — |
| `scale-x-105` | `transform: scaleX(1.05)` | — |
| `scale-y-105` | `transform: scaleY(1.05)` | — |
| `scale-110` | `transform: scale(1.1)` | — |
| `scale-x-110` | `transform: scaleX(1.1)` | — |
| `scale-y-110` | `transform: scaleY(1.1)` | — |
| `scale-120` | `transform: scale(1.2)` | — |
| `scale-x-120` | `transform: scaleX(1.2)` | — |
| `scale-y-120` | `transform: scaleY(1.2)` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite — nein; Zustände — `hover:`. Beispielsweise: `hover:scale-0`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Skala

Schrittzahl — kein Multiplikator: Schritte unter 1 verringern den Wert, Schritte über 1 erhöhen den Wert.

| Stufe | Skalierung |
| :--- | ---: |
| `0` | 0 |
| `1/4` | 0,8 |
| `1/3` | 0,9 |
| `1/2` | 0,95 |
| `1` | 1 |
| `2` | 1,05 |
| `3` | 1,1 |
| `4` | 1,2 |

Die Stufen sind für `scale-*`, `scale-x-*` und `scale-y-*` gleich. Ein `scale-2` oder `scale-3` reicht aus, um auf die Hervorhebung zu reagieren; `scale-1/2` eignet sich für den Klick-Effekt.

```html
<div class="transition-transform hover:scale-2">Kartenansicht</div>
```

### Verstecken und anzeigen

`scale-0` komprimiert das Element auf einen Punkt, bleibt jedoch in der Layout-Struktur und ist für Screen-Reader-Programme verfügbar. Um das Element vollständig zu entfernen, kombinieren Sie die Transformation mit [Sichtbarkeit](/de/utilities/layout/visibility/).

## Einschränkungen

- Die Dreh-, Skalierung-, Neigung- und Verschiebungs-Klassen bestimmen das gesamte Eigentum `transform` einer Zielobjekt, weshalb auf einem Element nur ein dieser Werte wirkt: `rotate-45 scale-2` drehen und vergrößern das Element nicht gleichzeitig. Sie kombinieren sich nur gegenseitig in Verschiebungen entlang der `x` und `y`.
- Die Transformation ändert die Tastaturanordnung nicht: benachbarte Elemente bleiben an ihren Plätzen, ein vergrößertes oder gedrehtes Element kann sie jedoch überdecken.
- Eine Vergrößerung führt dazu, dass bereits dargestellte Elemente verformt werden: Kleinteile und dünne Linien bei `scale-4` können verschwommen sein.
- Es gibt nur `hover:` als Präfixe; Präfixe für die Bildschirmbreite existieren nicht.

## Siehe auch

- [Punkt der Transformation](/de/utilities/transform/transform-origin/)
- [Drehung](/de/utilities/transform/transform-rotate/)
- [Allgemeine Eigenschaft des Übergangs](/de/utilities/animation/animation-transition-property/)
