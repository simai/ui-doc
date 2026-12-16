---
title: "Linienenden"
description: "Gibt die Form der Enden einer nicht geschlossenen SVG-Linie an: geschnitten, runder oder quadratischer."
---

# Linienenden

Mit `linecap-*` setzen Sie `stroke-linecap` und bestimmen die Form der offenen Enden eines SVG-Pfads. Mit `linecap-round` erhalten die Enden eine Rundung.

## Beispiel

### Formulare

Die roten Linien markieren, wo der Weg endet.

:::example {id="utilities/svg/svg-stroke-line-cap" label="Formen der Linienenden"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `linecap-butt` | `stroke-linecap: butt` | — |
| `linecap-round` | `stroke-linecap: round` | — |
| `linecap-square` | `stroke-linecap: square` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Welche Form wählen?

| Klasse | Ende der Linie |
| :--- | :--- |
| `linecap-butt` | genau am Ende der Strecke abgeschnitten – Standardwert |
| `linecap-round` | abgerundet, ragt um die halbe Strichstärke über das Pfadende hinaus |
| `linecap-square` | quadratisch und projiziert um die Hälfte der Dicke |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

Die Eigenschaft erbt: Die Klasse auf `<svg>` wirkt auf alle Linien innerhalb.

## Einschränkungen

- Die Enden einer Form sind nur bei offenen Linien sichtbar; bei geschlossenen Konturen gibt es keine Enden.
- Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

## Siehe auch

- [Umschreibungswinkel](/de/utilities/svg/svg-stroke-line-join/)
- [Umfangsdicke](/de/utilities/svg/svg-stroke-width/)
