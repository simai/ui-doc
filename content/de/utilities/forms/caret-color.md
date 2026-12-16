---
title: "Farbe der Einfügemarke"
description: "Legt die Farbe des blinkenden Eingabecursors in einem Feld und in einem Textbereich je nach Thema fest."
---

# Farbe der Einfügemarke

Die Klassen `caret-*` setzen `caret-color`, die Farbe der Einfügemarke in einem editierbaren Feld.

## Beispiel

Klicken Sie im Feld: die Maus färbt sich dem Klasse. Seit `caret-transparent` ist sie nicht sichtbar.

:::example {id="utilities/forms/caret-color" label="Farbe der Einfügemarke"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `caret-transparent` | `caret-color: var(--sf-transparent)` | — |
| `caret-current` | `caret-color: var(--sf-current)` | — |
| `caret-on-surface` | `caret-color: var(--sf-on-surface)` | — |
| `caret-primary` | `caret-color: var(--sf-primary)` | — |
| `caret-secondary` | `caret-color: var(--sf-secondary)` | — |
| `caret-tertiary` | `caret-color: var(--sf-tertiary)` | — |
| `caret-error` | `caret-color: var(--sf-error)` | — |
| `caret-warning` | `caret-color: var(--sf-warning)` | — |
| `caret-success` | `caret-color: var(--sf-success)` | — |
| `caret-info` | `caret-color: var(--sf-info)` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Anwendung

Die Karuselle wird üblicherweise in der Farbe der Fokus- oder Feldstatusleiste lackiert:

```html
<input class="border border-error caret-error" aria-invalid="true">
```

Ohne Klasse nimmt die Tastatur die Farbe des Textes des Feldes. `caret-current` legt dies explizit fest – beispielsweise, um die Farbe des Textes innerhalb eines Blocks zurückzusetzen, in dem die Tastatur die Farbe verändert hat.

## Einschränkungen

- Vorfixen für Bildschirmbreite und Zustand im Familienkonto gibt es nicht: Die Maus ist nur im Feld mit Fokus sichtbar, daher ist `focus:` nicht erforderlich.
- `caret-transparent` versteckt den Eingabepunkt. Behalten Sie ihn nur dort, wo die Position etwas anderes anzeigt – beispielsweise in einem Feld mit eigenem Cursor.

## Siehe auch

- [Hervorhebungsfarbe](/de/utilities/forms/accent-color/)
- [Farbe Placeholder](/de/utilities/forms/placeholder-color/)
- [Eingabefelder](/de/components/forms/inputs/)
