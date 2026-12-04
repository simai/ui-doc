---
title: "Touch-Gesten"
description: "Legt fest, welche Gesten auf dem Touch-Bildschirm der Browser ausgeführt werden: Scrollen entlang der Achsen, Zoomen oder nichts."
---

# Touch-Gesten

Die Klassen `touch-*` setzen `touch-action` und bestimmen, welche Berührungsgesten der Browser für ein Element selbst verarbeitet.

## Beispiel

Führen Sie einen Finger entlang des Feldes in verschiedene Richtungen auf einem Touch-Bildschirm oder im Modus der Touch-Emulation in den Entwicklungswerkzeugen. Die Maus-Classe wird hierbei nicht berücksichtigt.

:::example {id="utilities/interactivity/touch-action" label="touch-auto, touch-pan-x, touch-pan-y, touch-none"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `touch-auto` | `touch-action: auto` | — |
| `touch-none` | `touch-action: none` | — |
| `touch-pan-x` | `touch-action: pan-x` | — |
| `touch-pan-left` | `touch-action: pan-left` | — |
| `touch-pan-right` | `touch-action: pan-right` | — |
| `touch-pan-y` | `touch-action: pan-y` | — |
| `touch-pan-up` | `touch-action: pan-up` | — |
| `touch-pan-down` | `touch-action: pan-down` | — |
| `touch-pinch-zoom` | `touch-action: pinch-zoom` | — |
| `touch-manipulation` | `touch-action: manipulation` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

| Klasse | Der Browser führt das selbst aus |
| :--- | :--- |
| `touch-auto` | alle Gesten |
| `touch-none` | nichts; die Gesten werden vom Skript empfangen |
| `touch-pan-x` | Die horizontale Scrollung |
| `touch-pan-y` | Die vertikale Scrollung |
| `touch-pan-left`, `touch-pan-right` | Die Ausführung, die links oder rechts begonnen hat |
| `touch-pan-up`, `touch-pan-down` | Die Scrollung, die von oben oder unten begonnen wurde |
| `touch-pinch-zoom` | Skalierung mit zwei Fingern |
| `touch-manipulation` | Scrolling und Skalierung, ohne Skalierung durch Doppelklick |

Horizontale Karusselle mit vertikaler Seitenscrollung:

```html
<div class="touch-pan-y">…Die Slides, die der Skript durchläuft…</div>
```

Karte oder Zeichenfläche, auf der ein Skript alle Gesten verarbeitet:

```html
<canvas class="touch-none"></canvas>
```

`touch-manipulation` entfernt die Verzögerung vor dem Berühren, die der Browser hält, um ein doppeltes Berühren zu erkennen.

## Einschränkungen

- `touch-none` auf einem großen Block entzieht dem Benutzer die Scroll- und Zoom-Funktion der Seite, solange der Finger auf dem Block bleibt.
- Browser unterstützen `pan-left`, `pan-right`, `pan-up`, `pan-down` und `pinch-zoom` nicht gleichmäßig; prüfen Sie auf den Zielgeräten.
- Diese Klassen unterstützen keine Präfixe für Breakpoints oder Zustände.

## Siehe auch

- [Pointer-Ereignisse](/de/utilities/forms/pointer-events/)
- [Scrollverhalten](/de/utilities/overscroll/overscroll-behavior/)
