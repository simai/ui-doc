---
title: "Innenliegender Ring"
description: "Verschiebt das Ring innerhalb des Elements, um das Container mit verstecktem Overflow nicht zu schneiden."
---

# Innenliegender Ring

`ring-inset` verlagert einen [Ring](/de/utilities/outline/ring/) nach innen. Das ist beispielsweise sinnvoll, wenn ein äußerer Ring durch `overflow-hidden` abgeschnitten würde.

## Beispiel

Punkt 2 ist im Container mit verstecktem Überschreiten durch ein Ringmuster hervorgehoben. Äußere Kanten des Rings wurden an den Rändern des Containers abgeschnitten, innerhalb des Rings ist er vollständig sichtbar.

:::example {id="utilities/outline/ring-inset" label="ring-2 und ring-2 ring-inset"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `ring-inset` | `--sf-ring-inset: inset` | — |

[Bedingungen](/de/guide/utilities/conditions/): Zustandspräfixe `focus-visible:`, `focus:` und `hover:`. Breakpoint-Präfixe stehen nicht zur Verfügung. Beispiel: `focus-visible:ring-inset`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

`ring-inset` ändert nur die Position des Rings; die Dicke und die Farbe werden durch die Klassen `ring-{n}` und `ring-{Farbe}` festgelegt. Der Ring bewegt sich nur in diesem Zustand nach innen.

```html
<ul class="overflow-hidden radius-surface border border-outline-variant">
  <li tabindex="0" class="p-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset">Punkt</li>
</ul>
```

## Einschränkungen

- Die innere Ringfläche liegt über den inneren Abständen und kann den Rand des Inhalts ohne Abstand abdecken.
- Das Family hat keine Präfixe für die Bildschirmbreite; es gibt die Zustände `hover:`, `focus:` und `focus-visible:`.

## Siehe auch

- [Wahlring ](/de/utilities/outline/ring/)
- [Überlauf](/de/utilities/layout/overflow/)
