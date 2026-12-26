---
title: "Konturabstand"
description: "Verschiebt den äußeren Rand vom Element um 1–4 Pixel von der Rahmenlinie ab."
---

# Konturabstand

Die Klassen `outline-offset-{n}` setzen `outline-offset`. Damit ändern Sie den Abstand zwischen Kontur und Rahmen, ohne die Abmessungen des Elements zu ändern.

## Beispiel

Grenze `outline-2 outline-primary` ohne Abstand und mit Abständen `1` … `4`.

:::example {id="utilities/outline/outline-offset" label="outline-offset-1 … outline-offset-4"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `outline-offset-1` | `outline-offset: var(--sf-a1)` | — |
| `outline-offset-2` | `outline-offset: var(--sf-a2)` | — |
| `outline-offset-3` | `outline-offset: var(--sf-a3)` | — |
| `outline-offset-4` | `outline-offset: var(--sf-a4)` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Anwendung

| Klasse | Abstand bei `1rem = 16px` |
| :--- | :--- |
| `outline-offset-1` | 1px |
| `outline-offset-2` | 2px |
| `outline-offset-3` | 3px |
| `outline-offset-4` | 4px |

Ohne Klasse für Abstand – 0: der Kontur liegt an der Rahmenkante.

```html
<a class="outline outline-2 outline-offset-2 outline-primary radius-ui" href="…">Link</a>
```

## Einschränkungen

- Klasse mit Null- und negativem Abstand gibt es nicht.
- Vorlagen für die Breite des Bildschirms und den Zustand beim Familienknoten existieren nicht: Abstand werden direkt festgelegt, und in Zuständen wird die Konturstärke oder -farbe geändert.

## Siehe auch

- [Dicke der äußeren Grenze ](/de/utilities/outline/outline-width/)
- [Farbe der äußeren Grenze](/de/utilities/outline/outline-color/)
- [Wahlring ](/de/utilities/outline/ring/)
