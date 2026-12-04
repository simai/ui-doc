---
title: "Konturfarbe"
description: "Legt die Farbe der Kontur von SVG-Formen je nach Rolle der Themenbegrenzung fest."
---

# Konturfarbe

Die Klassen `stroke-*` setzen `stroke`, die Farbe der Kontur eines SVG-Pfads.

## Beispiel

### Farbrollen

:::example {id="utilities/svg/svg-stroke-color" label="Konturfarben"}
:::

### Beim Hinzufügen

Führen Sie den Mauszeiger über den Kreis: der Rand erhält die Farbe `primary`.

:::example {id="utilities/svg/svg-stroke-color-hover" label="hover:stroke-primary"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `stroke-transparent` | `stroke: var(--sf-transparent)` | — |
| `stroke-current` | `stroke: var(--sf-current)` | — |
| `stroke` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-outline` | `stroke: var(--sf-outline)` | — |
| `stroke-outline-variant` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-primary` | `stroke: var(--sf-primary)` | — |
| `stroke-secondary` | `stroke: var(--sf-secondary)` | — |
| `stroke-tertiary` | `stroke: var(--sf-tertiary)` | — |
| `stroke-error` | `stroke: var(--sf-error)` | — |
| `stroke-warning` | `stroke: var(--sf-warning)` | — |
| `stroke-success` | `stroke: var(--sf-success)` | — |
| `stroke-info` | `stroke: var(--sf-info)` | — |

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite — nein; Zustände — `hover:`. Beispielsweise: `hover:stroke-transparent`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Anwendung

### Wie eine Rolle auszuwählen ist

| Klasse | Rolle |
| :--- | :--- |
| `stroke`, `stroke-outline-variant` | ruhige Grenze: `--sf-outline-variant` |
| `stroke-outline` | signifikanter Grenzwert: `--sf-outline` |
| `stroke-primary`, `stroke-secondary`, `stroke-tertiary` | Grenze der betonenden Rolle: `--sf-primary-outline` … |
| `stroke-error`, `stroke-warning`, `stroke-success` | Grenze der Statusrolle |
| `stroke-current` | Farbe des Textes |
| `stroke-transparent` | ohne sichtbare Umrandung |

Die Farben der Kontur sind die Rollen der Grenzen (`--sf-outline-*`), nicht die Farben der Füllung: `stroke-primary` stimmt mit der Grenze des hervorgehobenen Bereichs überein, nicht mit der Füllung `fill-primary`.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## Einschränkungen

- Das Familien-Element verfügt über keinen Präfix für die Bildschirmbreite.

## Siehe auch

- [Umfangsdicke](/de/utilities/svg/svg-stroke-width/)
- [Füllungsfarbe](/de/utilities/svg/svg-fill-color/)
- [Farbe der Grenze](/de/utilities/border/border-color/)
