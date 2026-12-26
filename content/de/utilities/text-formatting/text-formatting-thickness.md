---
title: "Linienstärke"
description: "Legt die Stärke von Unterstreichungen und anderen Textlinien fest."
---

# Linienstärke

Die nummerierten Klassen `decoration-*` bestimmen die Linienstärke. So können Sie etwa den aktiven Menüeintrag oder einen hervorgehobenen Fachbegriff deutlicher unterstreichen oder eine dezentere Linie wählen.

## Beispiel

Derselbe Text erscheint mit unterschiedlich starken Unterstreichungen. Über jedem Beispiel steht die verwendete Klasse.

:::example {id="utilities/text-formatting/text-formatting-thickness" label="Skala der Linienstärken"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `decoration-auto` | `text-decoration-thickness: auto` | — |
| `decoration-font` | `text-decoration-thickness: from-font` | — |
| `decoration-0` | `text-decoration-thickness: var(--sf-a0)` | — |
| `decoration-1` | `text-decoration-thickness: var(--sf-line--border)` | — |
| `decoration-2` | `text-decoration-thickness: var(--sf-line--indicator)` | — |
| `decoration-3` | `text-decoration-thickness: var(--sf-a3)` | — |
| `decoration-4` | `text-decoration-thickness: var(--sf-a4)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-a0` | `0rem` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Verwendung

Die Linienstärke allein erzeugt keine Linie. Setzen Sie die Klasse auf einen Link oder auf ein Element mit `underline`, `overline` oder `line-through`. Bei `decoration-auto` bestimmt der Browser die Stärke. `decoration-font` verwendet den in der Schrift hinterlegten Wert.

```html
<a class="underline decoration-2 decoration-primary decoration-offset-2" href="/de/">Aktiver Abschnitt</a>
```

## Einschränkungen

- `decoration-0` setzt die Stärke auf null. Mit `decoration-none` entfernen Sie die Linie zuverlässig.
- Die Skalenwerte sind in `rem` angegeben und skalieren nicht mit der Schriftgröße.

## Siehe auch

- [Textdekoration](/de/utilities/text-formatting/text-decoration/)
- [Linienstil der Textdekoration](/de/utilities/text-formatting/text-decoration-style/)
- [Abstand der Unterstreichung](/de/utilities/text-formatting/text-decoration-offset/)
