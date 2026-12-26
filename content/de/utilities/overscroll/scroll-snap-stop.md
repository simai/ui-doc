---
title: "An Einrastpunkten anhalten"
description: "Stellt es nicht sicher, dass bei schneller Scrolle ein Element übersprungen wird: die Leiste bleibt an jedem Element stehen und fährt nacheinander fort."
---

# An Einrastpunkten anhalten

`snap-always` und `snap-normal` setzen `scroll-snap-stop`. Mit `snap-always` muss der Browser am Einrastpunkt anhalten, auch wenn eine schnelle Geste sonst über das Element hinwegscrollen würde.

## Beispiel

Scrollen Sie die Leisten mit einem schnellen Bewegung — durch Swipe auf der Touchpad oder mit dem Finger. Karten mit der Breite der gesamten Leiste; mit `snap-normal` kann die Leiste mehrere Karten durchlaufen, mit `snap-always` bleibt sie an der nächsten.

:::example {id="utilities/overscroll/scroll-snap-stop" label="Überspringen und obligatorische Anhaltung"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `snap-normal` | `scroll-snap-stop: normal` | — |
| `snap-always` | `scroll-snap-stop: always` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Auswahl

| Klasse | Schnelle Scrollung |
| :--- | :--- |
| `snap-normal` | Das Element darf übersprungen werden (Standardverhalten) |
| `snap-always` | hält sich an jedem Element |

Die Klasse wird auf die Elemente gemeinsam mit der Ausrichtungsklasse gesetzt:

```html
<div class="flex overflow-auto snap-x snap-mandatory">
  <section class="snap-start snap-always shrink-none w-full">Schritt 1</section>
  <section class="snap-start snap-always shrink-none w-full">Schritt 2</section>
</div>
```

## Einschränkungen

- Klassen gelten nur auf Elemente mit Ausrichtung an der Bindung innerhalb eines Containers mit Bindungstyp.
- Die Mausrad-Scrollung erfolgt schrittweise und überspringt normalerweise keine Elemente; der Unterschied ist auf Touchpads und Touchscreens sichtbar.
- `snap-always` in der langen Leiste führt dazu, dass ein Element einzeln durchgescrollt wird. Für Katalog oder Galerie lassen Sie `snap-normal`.
- Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

## Siehe auch

- [Typ der Scrollungsbindung](/de/utilities/overscroll/scroll-snap-type/)
- [Ausrichtung der Scroll-Verknüpfung](/de/utilities/overscroll/scroll-snap-align/)
