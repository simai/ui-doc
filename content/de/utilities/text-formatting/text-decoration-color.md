---
title: "Farbe der Textdekoration"
description: "Färbt Unterstreichungen und andere Textlinien mit einer Farbrolle des Themes ein."
---

# Farbe der Textdekoration

Mit `decoration-*` legen Sie die Linienfarbe unabhängig von der Textfarbe fest. So kann die Linie eine Akzent- oder Statusfarbe tragen, während der Text seine normale Farbe behält.

## Beispiel

### Farbrollen

Akzent- und Statusfarben für unterstrichenen Text.

:::example {id="utilities/text-formatting/text-decoration-color" label="Akzent- und Statusrollen"}
:::

### Besondere Farbwerte

Mit `decoration-current` übernimmt die Linie die Textfarbe. `decoration-transparent` macht sie unsichtbar, ohne das Layout zu verändern.

:::example {id="utilities/text-formatting/text-decoration-color-keywords" label="decoration-current, decoration-transparent"}
:::

### Zustände

Das Präfix ändert die Linienfarbe nur im jeweiligen Zustand. Bewegen Sie den Mauszeiger über den ersten Link, fokussieren Sie den zweiten mit der Tabulatortaste und halten Sie den dritten gedrückt.

:::example {id="utilities/text-formatting/text-decoration-color-states" label="hover:, focus: und active:"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `decoration-inherit` | `text-decoration-color: var(--sf-inherit)` | — |
| `decoration-current` | `text-decoration-color: var(--sf-current)` | — |
| `decoration-transparent` | `text-decoration-color: var(--sf-transparent)` | — |
| `decoration-primary` | `text-decoration-color: var(--sf-primary)` | — |
| `decoration-secondary` | `text-decoration-color: var(--sf-secondary)` | — |
| `decoration-tertiary` | `text-decoration-color: var(--sf-tertiary)` | — |
| `decoration-error` | `text-decoration-color: var(--sf-error)` | — |
| `decoration-warning` | `text-decoration-color: var(--sf-warning)` | — |
| `decoration-success` | `text-decoration-color: var(--sf-success)` | — |
| `decoration-info` | `text-decoration-color: var(--sf-info)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Zustandspräfixe `active:`, `focus:` und `hover:`. Breakpoint-Präfixe stehen nicht zur Verfügung. Beispiel: `active:decoration-inherit`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-inherit` | `inherit` |
| `--sf-current` | `currentColor` |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Verwendung

Die Farbklasse erzeugt selbst keine Linie. Geben Sie sie einem bereits unterstrichenen Link oder einem Element mit `underline`. Die Rollen stammen aus der Gruppe `outline` für Linien und Grafiken. Für Text gibt es eigene Rollen.

```html
<a class="underline decoration-primary hover:decoration-current" href="/de/">Dokumentation</a>
<span class="underline decoration-wavy decoration-error">Tippfehler</span>
```

`decoration-transparent` in Kombination mit `hover:decoration-*` verbirgt die Linie, bis der Mauszeiger über dem Element steht.

## Einschränkungen

- Bei `decoration-inherit` wird die Linienfarbe nicht vom Elternelement übernommen. Die Variable `--sf-inherit` mit dem Wert `inherit` liefert hier keinen Wert für die Eigenschaft. Die Linie nimmt deshalb die Textfarbe an.
- `decoration-current` liest das Token `--sf-currentColor`, das im Theme nicht definiert ist. Die Linie übernimmt dennoch die Textfarbe, da dies der Standardwert der Eigenschaft ist.
- Kennzeichnen Sie Fehler zusätzlich zur Linienfarbe mit Text oder einem Symbol.

## Siehe auch

- [Textdekoration](/de/utilities/text-formatting/text-decoration/)
- [Textfarbe](/de/utilities/text-formatting/text-color/)
- [Farbrollen](/de/guide/colour/colour-roles/)
