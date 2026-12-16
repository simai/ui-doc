---
title: "Stil der Trennlinie"
description: "Legt den Stil der Linien zwischen benachbarten Elementen des Containers fest: füllende, Striche, Punkte, doppelte."
---

# Stil der Trennlinie

Klassen `divider-{Stil}` werden dem Container zugewiesen und bestimmen den Typ der Linien, die von den Klassen [Stärke des Trennlinien ](/de/utilities/divider/divider-width/) festgelegt werden. Verwenden Sie sie, wenn die Linie zwischen den Punkten gestrichelt, punktiert oder doppelt sein soll, und `divider-none`, um Linien zu entfernen.

## Beispiel

Listen mit `divider-y-3 divider-outline`; unter jedem — Klasse des Stils.

:::example {id="utilities/divider/divider-style" label="Stile für Trennlinien"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `divide-solid` (`.divide-solid > :not([hidden]) ~ :not([hidden])`) | `border-style: solid` | — |
| `divide-dashed` (`.divide-dashed > :not([hidden]) ~ :not([hidden])`) | `border-style: dashed` | — |
| `divide-dotted` (`.divide-dotted > :not([hidden]) ~ :not([hidden])`) | `border-style: dotted` | — |
| `divide-double` (`.divide-double > :not([hidden]) ~ :not([hidden])`) | `border-style: double` | — |
| `divide-none` (`.divide-none > :not([hidden]) ~ :not([hidden])`) | `border-style: none` | — |
| `divide-hidden` (`.divide-hidden > :not([hidden]) ~ :not([hidden])`) | `border-style: hidden !important` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

| Klasse | Linie |
| :--- | :--- |
| `divider-solid` | Gefüllt — Standard-Stil |
| `divider-dashed` | Striche |
| `divider-dotted` | Gepunktete Linie |
| `divider-double` | zwei Linien; deutlich durch Dicke `divider-y-3` |
| `divider-none`, `divider-hidden` | keine Leitungen vorhanden |

`divider-none` entfernt Linien, beispielsweise in einem eingebetteten Liste, die Klassen für Trennungen vom allgemeinen Template erhalten haben:

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant divider-none">…</ul>
```

Jedem Klasse ist ein zweites Name mit `divide-` anstelle von `divider-`. In der Annotation schreiben Sie `divider-`.

## Einschränkungen

- `divider-hidden` ist mit `!important` festgelegt und überschreibt jeden anderen Linienstil.
- Diese Klassen unterstützen keine Präfixe für Breakpoints oder Zustände.

## Siehe auch

- [Dicke des Trennungsstücks ](/de/utilities/divider/divider-width/)
- [Farbe des Trennzeichens](/de/utilities/divider/divider-color/)
- [Stil der Grenze](/de/utilities/border/border-style/)
