---
title: "Zwischenräume"
description: "Abgegebene Klassen: zeichnen bis 2027-01-01, nehmen Sie in der neuen Annotation nicht mit."
---

# Zwischenräume

Die Klassen `space-x-*` und `space-y-*` sind gemäß C212 (4) veraltet. Bis zum 1. Januar 2027 wirken sie wie bisher. Der Loader protokolliert die erste Verwendung auf einer Seite in `SF.deprecations`. Verwenden Sie sie nicht in neuem Markup.

Die Abstände zwischen den Kindern werden vom `gap-x-N` oder `gap-y-N` auf dem Eltern-Flexbox- oder Gitterlayout festgelegt; `space-x-reverse` und `space-y-reverse` gehen mit ihnen. Weitere Informationen siehe [Abstände zwischen den Elementen](/de/utilities/grid-and-flexbox-utilities/gap/).
## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:space-x-0`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; ab lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; ab lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; ab lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); ab lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); ab lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); ab lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); ab lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); ab lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); ab lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); ab lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); ab lg: var(--sf-e0)` |

In CSS wird der Schrägstrich im Namen mit einem Backslash maskiert: `var(--sf-space-1\/4)`.
