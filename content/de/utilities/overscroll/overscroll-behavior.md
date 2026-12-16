---
title: "Verhalten am Rand eines Scrollbereichs"
description: "Erlaubt keine Seitenwechsel oder Übergänge zu Elternbereichen, wenn der Bereich den Rand erreicht."
---

# Verhalten am Rand eines Scrollbereichs

Die Klassen `scroll-over-*` setzen `overscroll-behavior` und bestimmen, was am Rand eines Scrollbereichs geschieht, etwa ob die Scrollbewegung an den übergeordneten Bereich weitergegeben wird.

## Beispiel

Drehen Sie das Rad oder den Finger den inneren Block bis zum Ende und fahren Sie fort: Bei `scroll-over-auto` wechselt die Scrollung auf die Elternregion, bei `contain` und `none` wird sie angehalten. Die Schaltfläche setzt den inneren Block sofort am Ende; die Zähler zeigen die Position beider Bereiche an.

:::example {id="utilities/overscroll/overscroll-behavior" label="Drehkette"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `scroll-over-auto` | `-ms-scroll-chaining: chained; overscroll-behavior: auto` | — |
| `scroll-over-x-auto` | `overscroll-behavior-x: auto` | — |
| `scroll-over-y-auto` | `overscroll-behavior-y: auto` | — |
| `scroll-over-contain` | `-ms-scroll-chaining: none; overscroll-behavior: contain` | — |
| `scroll-over-x-contain` | `overscroll-behavior-x: contain` | — |
| `scroll-over-y-contain` | `overscroll-behavior-y: contain` | — |
| `scroll-over-none` | `-ms-scroll-chaining: none; overscroll-behavior: none` | — |
| `scroll-over-x-none` | `overscroll-behavior-x: none` | — |
| `scroll-over-y-none` | `overscroll-behavior-y: none` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Anzeigetyp wählen

| Klasse | Was geschieht am Rand? |
| :--- | :--- |
| `scroll-over-auto` | Die Scrolle geht auf den Elternelement über – das Verhalten des Browsers als Standard. |
| `scroll-over-contain` | Die Scrollung bleibt im Bereich; Randeffekte (Spiegelung, Lichtreflexe) werden beibehalten. |
| `scroll-over-none` | Die Scrollung bleibt im Bereich, keine Effekte am Rand. |

Normalerweise reicht `scroll-over-contain`: die Seite im Fenster bewegt sich nicht, der Rückruf am Rand bleibt jedoch gewohnt.

```html
<div class="max-h-f4 overflow-auto scroll-over-contain">
  <!-- Inhalt der Leiste -->
</div>
```

### Eine Achse

Die Klassen `scroll-over-x-*` und `scroll-over-y-*` bestimmen das Verhalten nur in horizontaler oder vertikaler Richtung. Zum Beispiel führt eine horizontale Leiste keine Seitenverschiebung nach außen, aber eine vertikale Scrollung durch sie erfolgt:

```html
<div class="flex overflow-auto scroll-over-x-contain">
  <!-- Karten der Leinwand -->
</div>
```

`scroll-over-none` auf dem Wurzelelement deaktiviert den Fix „Ziehen zum Aktualisieren“ in mobilen Browsern.

## Einschränkungen

- Die Klasse wirkt ausschließlich auf den Scroll-Element: Ohne `overflow-auto` oder `overflow-scroll` gibt es nichts, woran es begrenzt werden könnte.
- Die Eigenschaft stört nicht bei der Scroll-Funktion durch Skript oder beim Übergang über einen Anchor.
- Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

## Siehe auch

- [Glatkeit der Scroll-Funktion](/de/utilities/overscroll/overscroll-behavior-smooth/)
- [Überlauf](/de/utilities/layout/overflow/)
