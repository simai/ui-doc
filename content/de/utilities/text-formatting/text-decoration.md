---
title: "Textdekoration"
description: "Unterstreicht, überstreicht oder durchstreicht Text und kann eine vorhandene Linie entfernen, etwa die Unterstreichung eines Links."
---

# Textdekoration

Diese Klassen unterstreichen, überstreichen oder durchstreichen Text und können die Linie auch entfernen. Damit können Sie einen Link nur beim Überfahren unterstreichen oder einen nicht mehr aktuellen Wert durchstreichen.

## Beispiel

### Arten von Textlinien

Über jedem Beispiel steht die verwendete Klasse.

:::example {id="utilities/text-formatting/text-decoration" label="underline, overline, line-through, decoration-none"}
:::

### Zustände

Das Präfix wendet die Linie nur im jeweiligen Zustand an. Bewegen Sie den Mauszeiger über den ersten Link, fokussieren Sie den zweiten mit der Tabulatortaste und halten Sie den dritten gedrückt.

:::example {id="utilities/text-formatting/text-decoration-states" label="hover:, focus: und active:"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `underline` | `text-decoration-line: underline` | — |
| `overline` | `text-decoration-line: overline` | — |
| `line-through` | `text-decoration-line: line-through` | — |
| `decoration-none` | `text-decoration-line: none` | — |

[Bedingungen](/de/guide/utilities/conditions/): Zustandspräfixe `active:`, `focus:` und `hover:`. Breakpoint-Präfixe stehen nicht zur Verfügung. Beispiel: `active:underline`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

Diese Klasse bestimmt nur die Art der Textlinie. Farbe, Stil, Stärke und Abstand steuern eigene Klassen. Ergänzen Sie sie an einem Element, das bereits eine Linie hat:

```html
<a class="decoration-none hover:underline" href="/de/">Dokumentation</a>
<p class="underline decoration-wavy decoration-error decoration-2">Falsch geschriebenes Wort</p>
<span class="line-through color-on-surface-variant">1 990 ₽</span>
```

`decoration-none` entfernt die Linie des Elements selbst. Eine Linie, die von einem Vorfahren stammt, müssen Sie auf diesem Vorfahren entfernen.

## Einschränkungen

- `underline`, `overline` und `line-through` lassen sich nicht addieren. Jede Klasse setzt `text-decoration-line` vollständig. Entscheidend ist die in der Kaskade zuletzt wirksame Regel.
- Eine Unterstreichung kennzeichnet üblicherweise einen Link. Entfernen Sie sie im Fließtext, sorgen Sie für andere gut erkennbare Hinweise, etwa eine eigene Farbe sowie eine Unterstreichung bei Maus- und Tastaturfokus.

## Siehe auch

- [Farbe der Textdekoration](/de/utilities/text-formatting/text-decoration-color/)
- [Linienstil der Textdekoration](/de/utilities/text-formatting/text-decoration-style/)
- [Linienstärke](/de/utilities/text-formatting/text-formatting-thickness/)
- [Abstand der Unterstreichung](/de/utilities/text-formatting/text-decoration-offset/)
- [Links](/de/utilities/links/links-formatting/)
