---
title: "Streifenfarbe"
description: "Färbt die Striche eines karierten Hintergrunds mit der themenbezogenen Farbe."
---

# Streifenfarbe

Die Klassen `stripe-{Farbe}` wählen die Farbe eines [Streifenmusters](/de/utilities/stripes/stripes/) aus den Farbrollen des Themes.

## Beispiel

Jedem Probenbeispiel ist eine Farbklasse zugeordnet; Muster und Schritt bestimmen `stripe-3 stripe-size-4`.

:::example {id="utilities/stripes/stripes-color" label="Streifenfarben"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `stripe-transparent` | `--sf-stripe--color: var(--sf-transparent)` | — |
| `stripe-current` | `--sf-stripe--color: var(--sf-current)` | — |
| `stripe-inherit` | `--sf-stripe--color: var(--sf-inherit)` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |

## Anwendung

| Aufgabe | Klassen |
| :--- | :--- |
| Auffällige Linien | `stripe-on-surface`, `stripe-primary`, `stripe-secondary`, `stripe-tertiary` |
| Stille Leitungen | `stripe-surface-container-strong`, `stripe-primary-container`, `stripe-secondary-container`, `stripe-tertiary-container` |
| Textfarbe | `stripe-current` |
| Linien entfernen, Musterklasse beibehalten | `stripe-transparent` |

Die Klasse ändert die Variable `--sf-stripe--color`; ohne Klasse wird der Linienfarbe `surface-inverse` zugewiesen.

```html
<div class="stripe-4 stripe-size-4 stripe-primary-container h-e0"></div>
```

## Einschränkungen

- `stripe-inherit` nimmt den Wert der Variablen vom Elternteil – genauso wie ein Element ohne Farbklasse vererbt.
- Diese Klassen unterstützen keine Präfixe für Breakpoints oder Zustände.

## Siehe auch

- [Bänder](/de/utilities/stripes/stripes/)
- [Breite der Spur ](/de/utilities/stripes/stripes-size/)
