---
title: "Konturstil"
description: "Legt den Stil der Außenkonturlinie fest: gestrichelt, gepunktet, doppelt — oder entfernt die Kontur."
---

# Konturstil

Die Klassen `outline-{Stil}` setzen `outline-style` und bestimmen, wie die äußere Konturlinie gezeichnet wird.

## Beispiel

Zu jedem Beispiel gehört eine Stilklasse; Farbe und Abstand bestimmen `outline-primary outline-offset-2`.

:::example {id="utilities/outline/outline-style" label="Konturstile"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `outline-solid` | `outline-style: solid` | — |
| `outline-dashed` | `outline-style: dashed` | — |
| `outline-dotted` | `outline-style: dotted` | — |
| `outline-double` | `outline-style: double` | — |
| `outline-hidden` | `outline-style: hidden` | — |
| `outline-none` | `outline-style: none` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

| Klasse | Linie |
| :--- | :--- |
| `outline-solid` | Ganzes |
| `outline-dashed` | Striche |
| `outline-dotted` | Gepunktete Linie |
| `outline-double` | zwei Linien; deutlich durch Dicke `outline-3` |
| `outline-none` | Kein Kontur vorhanden |

Standardmäßig ist der Konturstil `none`: ohne Stilklasse oder Klasse `outline` wird der Kontur nicht gezeichnet.

```html
<div class="outline-dashed outline-2 outline-outline outline-offset-4">Stelle zum Einfügen</div>
```

## Einschränkungen

- `outline-hidden` im Ausgabe ist nicht gültig: Der Wert `hidden` ist für die Eigenschaft `outline-style` nicht erlaubt und der Browser ignoriert die Deklaration. Um den Kontur zu entfernen, nehmen Sie `outline-none`.
- `outline-none` auf dem fokussierten Element entfernt das sichtbare Fokus-Highlight. Der Fokus sollte nicht entfernt werden, ohne ihn durch ein anderes auffälliges Highlight zu ersetzen.
- Diese Klassen unterstützen keine Präfixe für Breakpoints oder Zustände.

## Siehe auch

- [Dicke der äußeren Grenze ](/de/utilities/outline/outline-width/)
- [Farbe der äußeren Grenze](/de/utilities/outline/outline-color/)
- [Fokus](/de/guide/size-and-type/focus/)
