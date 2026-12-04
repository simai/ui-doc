---
title: "Ausrichtung am Einrastpunkt"
description: "Gibt an, an welchen Rand oder zum Zentrum des Containers ein Element angeklebt ist, wenn die Scrollung angehalten wird."
---

# Ausrichtung am Einrastpunkt

`snap-start`, `snap-center`, `snap-end` und `snap-align-none` setzen `scroll-snap-align` am Kindelement. Damit bestimmen Sie, welcher Teil des Elements an der Einrastposition des Containers ausgerichtet wird. Der Container selbst benötigt einen [Einrasttyp](/de/utilities/overscroll/scroll-snap-type/).

## Beispiel

Scrollen Sie die Bänder lateral und lassen Sie sie los. Unterschrift – Klasse auf Karten: die Karte bleibt an der Anfang des Bandes, im Mittelpunkt oder am Ende.

:::example {id="utilities/overscroll/scroll-snap-align" label="Anfang, Mittelpunkt und Ende"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `snap-start` | `scroll-snap-align: start` | — |
| `snap-end` | `scroll-snap-align: end` | — |
| `snap-center` | `scroll-snap-align: center` | — |
| `snap-align-none` | `scroll-snap-align: none` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Auswahl der Ausrichtung

| Klasse | Die Karte wird angehalten |
| :--- | :--- |
| `snap-start` | Am Anfang des Containers – für Listen mit Leserichtung von links nach rechts |
| `snap-center` | in der Mitte – für Carousels mit einer Karte im Fokus |
| `snap-end` | am Ende des Containers |
| `snap-align-none` | Kein Einrasten – etwa für einzelne Elemente in einer Liste |

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <figure class="snap-center shrink-none w-f6">…</figure>
  <figure class="snap-center shrink-none w-f6">…</figure>
</div>
```

Der Abstand zwischen dem Rand des Containers und der Karte wird als [innerer ](/de/utilities/overscroll/scroll-padding/) und [äußerer ](/de/utilities/overscroll/scroll-margin/) Scrollabstand festgelegt.

## Einschränkungen

- Ohne Typ der Bindung an den Container erledigen die Klassen nichts.
- `start` und `end` – logische Ränder: in der horizontalen Leiste bei Rechtschreibung von rechts nach links befindet sich das Ende rechts.
- Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

## Siehe auch

- [Typ der Scrollungsbindung](/de/utilities/overscroll/scroll-snap-type/)
- [Scrollbeschränkung](/de/utilities/overscroll/scroll-snap-stop/)
