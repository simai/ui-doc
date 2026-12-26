---
title: "Ursprung der Transformation"
description: "Gibt den Punkt an, um den das Element gedreht, skaliert und geschneidet wird: Mittelpunkt, Seite oder Ecke."
---

# Ursprung der Transformation

Die Klassen `origin-*` setzen `transform-origin`. Der Ursprung bestimmt den Bezugspunkt für eine Drehung oder Skalierung.

## Beispiel

### Drehung

Alle Proben sind um 15° gedreht (`rotate-15`); Punktlinie – der Ort ohne Drehung. Beschriftung – Klasse des Punktes: Winkel oder Seite, die an ihrem Platz bleiben.

:::example {id="utilities/transform/transform-origin" label="Drehpunkt"}
:::

### Skalierung

Proben wurden (`scale-1/4`) an verschiedene Punkte reduziert.

:::example {id="utilities/transform/transform-origin-scale" label="Ursprung der Skalierung"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `origin-center` | `transform-origin: center` | — |
| `origin-top` | `transform-origin: top` | — |
| `origin-top-inline-end` | `transform-origin: top right` | — |
| `origin-inline-end` | `transform-origin: right` | — |
| `origin-bottom-inline-end` | `transform-origin: bottom right` | — |
| `origin-bottom` | `transform-origin: bottom` | — |
| `origin-bottom-inline-start` | `transform-origin: bottom left` | — |
| `origin-inline-start` | `transform-origin: left` | — |
| `origin-top-inline-start` | `transform-origin: top left` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Auswählen des Punktes

| Klasse | Punkt |
| :--- | :--- |
| `origin-center` | Zentrum — Standardwert |
| `origin-top`, `origin-bottom` | Mitte der oberen oder unteren Kante |
| `origin-inline-start`, `origin-inline-end` | Mitte der linken oder rechten Kante |
| `origin-top-inline-start`, `origin-top-inline-end` | oben links oder rechts oben |
| `origin-bottom-inline-start`, `origin-bottom-inline-end` | der untere linke oder rechte Eckpunkt |

### Menü, das aus einer Schaltfläche aufgeht

Das Menü unter der Schaltfläche wird von der oberen Seite ausgehend nach unten ausgebreitet, nicht aus seinem Mittelpunkt:

```html
<div class="origin-top transition-transform scale-1/2">…</div>
```

## Einschränkungen

- Die Klassen `inline-start` und `inline-end` definieren die physikalischen Seiten: `left` und `right`. Bei der Schrift von rechts nach links werden sie nicht vertauscht.
- Eine Punkt selbst bewegt nichts – er benötigt Klassen für Drehung, Skalierung oder Neigung.
- Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

## Siehe auch

- [Drehung](/de/utilities/transform/transform-rotate/)
- [Skalierung](/de/utilities/transform/transform-scale/)
- [Neigung](/de/utilities/transform/transform-skew/)
