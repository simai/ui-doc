---
title: "Füllfarbe"
description: "Legt die Füllung von SVG-Formen mit dem Farbton der Thematik fest."
---

# Füllfarbe

Die Klassen `fill-*` setzen die SVG-Eigenschaft `fill`. Damit wählen Sie die Farbe, mit der eine Form ausgefüllt wird.

## Beispiel

### Akzent- und Statusfarben

:::example {id="utilities/svg/svg-fill-color" label="Rollen für Akzente und Zustände"}
:::

### Container

Leichte Farbtöne für große Figuren und Hintergründe von Illustrationen.

:::example {id="utilities/svg/svg-fill-color-container" label="fill-*-container"}
:::

### Oberfläche und Text

Farben der Flächen und des Textes darauf. Der Rand zeigt die Grenzen heller Figuren.

:::example {id="utilities/svg/svg-fill-color-surface" label="Farbrollen für Oberflächen und Text"}
:::

### Halbdurchlässig

Halbdurchlässige Rollen für die Ausbildung (`-select`) und Schicht (`-overlay`) auf der Substrat.

:::example {id="utilities/svg/svg-fill-color-transparent" label="fill-*-state-select, fill-*-container-strong"}
:::

### Besondere Farbwerte

`fill-current` nimmt den Textfarbe, `fill-transparent` entfernt den Hintergrund.

:::example {id="utilities/svg/svg-fill-color-keywords" label="fill-current und fill-transparent"}
:::

### Beim Hinzufügen

Positionieren Sie den Mauszeiger auf die Figuren. Die Klasse `hover:fill-{Rolle}` gibt den Farbton des Hinweises für eine Rolle an – er ist entweder dunkler oder heller als der Grundfarbe.

:::example {id="utilities/svg/svg-fill-color-hover" label="hover:fill-*"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `fill-{Wert}` | `fill: var(--sf-{Wert})` | `transparent`, `current`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-surface-{Wert}` | `fill: var(--sf-surface-{Wert})` | `page`, `area`, `2`, `3`, `4`, `inverse`, `disabled` |
| `fill-surface-inverse-fixed` | `fill: var(--sf-surface-inverse-fixed)` | — |
| `fill-{Wert}-container` | `fill: var(--sf-{Wert}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-on-surface` | `fill: var(--sf-on-surface)` | — |
| `fill-on-surface-variant` | `fill: var(--sf-on-surface-variant)` | — |
| `fill-{Wert}-state-select` | `fill: var(--sf-{Wert}-state-select)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-{Wert}-container-strong` | `fill: var(--sf-{Wert}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-hue-container-graphic` | `fill: var(--sf-on-hue-container-graphic)` | — |
| `hover:fill-{Wert}-container` (`.hover:fill-{Wert}-container:hover`) | `fill: var(--sf-{Wert}-container-hover)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `hover:fill-on-surface` (`.hover:fill-on-surface:hover`) | `fill: var(--sf-on-surface-hover)` | — |
| `hover:fill-{Wert}-state` (`.hover:fill-{Wert}-state:hover`) | `fill: var(--sf-{Wert}-state-hover)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `hover:fill-{Wert}` (`.hover:fill-{Wert}:hover`) | `fill: var(--sf-{Wert}-hover)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite — nein; Zustände — `hover:`. Beispielsweise: `hover:fill-surface-container`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-surface-3` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-20))` |
| `--sf-surface-4` | `light-dark(var(--sf-neutral-85), var(--sf-neutral-25))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-surface-inverse-fixed` | `var(--sf-neutral-20)` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-surface-state-select` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-state-select` | `light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-90--alfa-8))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-state-select` | `light-dark(var(--sf-secondary-50--alfa-8), var(--sf-secondary-90--alfa-8))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-state-select` | `light-dark(var(--sf-tertiary-50--alfa-8), var(--sf-tertiary-90--alfa-8))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-state-select` | `light-dark(var(--sf-error-50--alfa-8), var(--sf-error-90--alfa-8))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-state-select` | `light-dark(var(--sf-warning-50--alfa-8), var(--sf-warning-90--alfa-8))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-state-select` | `light-dark(var(--sf-success-50--alfa-8), var(--sf-success-90--alfa-8))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-state-select` | `light-dark(var(--sf-info-50--alfa-8), var(--sf-info-90--alfa-8))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-on-hue-container-graphic` | vom Theme festgelegt |
| `--sf-surface-container-hover` | `light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16))` |
| `--sf-on-surface-hover` | `light-dark(var(--sf-neutral-15), var(--sf-neutral-85))` |
| `--sf-surface-state-hover` | `light-dark(var(--sf-neutral-50--alfa-4), var(--sf-neutral-90--alfa-4))` |
| `--sf-primary-hover` | `light-dark(var(--sf-primary-35), var(--sf-primary-85))` |
| `--sf-primary-container-hover` | `light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-28))` |
| `--sf-primary-state-hover` | `light-dark(var(--sf-primary-50--alfa-4), var(--sf-primary-90--alfa-4))` |
| `--sf-secondary-hover` | `light-dark(var(--sf-secondary-35), var(--sf-secondary-85))` |
| `--sf-secondary-container-hover` | `light-dark(var(--sf-secondary-50--alfa-16), var(--sf-secondary-50--alfa-28))` |
| `--sf-secondary-state-hover` | `light-dark(var(--sf-secondary-50--alfa-4), var(--sf-secondary-90--alfa-4))` |
| `--sf-tertiary-hover` | `light-dark(var(--sf-tertiary-35), var(--sf-tertiary-85))` |
| `--sf-tertiary-container-hover` | `light-dark(var(--sf-tertiary-50--alfa-16), var(--sf-tertiary-50--alfa-28))` |
| `--sf-tertiary-state-hover` | `light-dark(var(--sf-tertiary-50--alfa-4), var(--sf-tertiary-90--alfa-4))` |
| `--sf-error-hover` | `light-dark(var(--sf-error-35), var(--sf-error-85))` |
| `--sf-error-container-hover` | `light-dark(var(--sf-error-50--alfa-16), var(--sf-error-50--alfa-28))` |
| `--sf-error-state-hover` | `light-dark(var(--sf-error-50--alfa-4), var(--sf-error-90--alfa-4))` |
| `--sf-warning-hover` | `light-dark(var(--sf-warning-35), var(--sf-warning-85))` |
| `--sf-warning-container-hover` | `light-dark(var(--sf-warning-50--alfa-16), var(--sf-warning-50--alfa-28))` |
| `--sf-warning-state-hover` | `light-dark(var(--sf-warning-50--alfa-4), var(--sf-warning-90--alfa-4))` |
| `--sf-success-hover` | `light-dark(var(--sf-success-35), var(--sf-success-85))` |
| `--sf-success-container-hover` | `light-dark(var(--sf-success-50--alfa-16), var(--sf-success-50--alfa-28))` |
| `--sf-success-state-hover` | `light-dark(var(--sf-success-50--alfa-4), var(--sf-success-90--alfa-4))` |
| `--sf-info-hover` | `light-dark(var(--sf-info-35), var(--sf-info-85))` |
| `--sf-info-container-hover` | `light-dark(var(--sf-info-50--alfa-16), var(--sf-info-50--alfa-28))` |
| `--sf-info-state-hover` | `light-dark(var(--sf-info-50--alfa-4), var(--sf-info-90--alfa-4))` |

## Anwendung

### Wie eine Rolle auszuwählen ist

| Aufgabe | Klassen |
| :--- | :--- |
| Farbiger Textzeichen nebenan | `fill-current` |
| hervorhebender oder Statussymbol | `fill-primary`, `fill-secondary`, `fill-tertiary`, `fill-error`, `fill-warning`, `fill-success` |
| große Figur, Hintergrundillustration | `fill-*-container` |
| neutrale Grafik | `fill-on-surface`, `fill-on-surface-variant`, `fill-surface-*` |
| Beleuchtung über eine andere Grafik | `fill-*-state-select`, `fill-*-container-strong` |

### Farbiger Text-Icon

`fill-current` wählt die Textfarbe des Elements: der Symbol ändert die Farbe gemeinsam mit dem Text, einschließlich beim Hervorheben einer Link.

```html
<a class="flex items-center gap-1 color-primary" href="#">
  <svg class="svg-1 fill-current" viewBox="0 0 24 24" aria-hidden="true">…</svg>
  Herunterladen
</a>
```

### Beim Hinzufügen

Klassen `hover:fill-*` gehören den Rollen `surface-container`, `on-surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, ihren Containern (`hover:fill-primary-container` …) und halbtransparenten Rollen (`hover:fill-primary-state` …). Sie nehmen die Farbe des Mauszeigers der Rolle (`--sf-primary-hover` …) auf, nicht die Hintergrundfarbe: `fill-primary hover:fill-primary` verändert den Farbton beim Hinzufügen des Mauszeigers. Der vollständige Liste finden Sie in der Tabelle der Klassen.

## Einschränkungen

- Die Zeile mit den Bedingungen unter der Tabelle der Klassen nennt nicht `hover:`: Die Hover-Regeln für diese Familie liegen in ihrer Haupt- CSS-Datei. Die Klassen `hover:fill-*` aus der Tabelle funktionieren.
- `hover:fill-surface-state` und andere `hover:fill-*-state` haben keine Paar ohne Vorsuffix: Ein normaler Klasse halbtransparenter Rolle heißt `fill-*-state-select` oder `fill-*-container-strong`.
- Die Füllklasse wirkt nicht auf eine Figur, deren Farbe durch den Attribut `style` festgelegt ist; das Attribut `fill` der Klasse überschreibt.

## Siehe auch

- [Farbe der Umrandung](/de/utilities/svg/svg-stroke-color/)
- [SVG-Füllung in Markenfarben](/de/utilities/svg/svg-fill-brand/)
- [Textfarbe](/de/utilities/text-formatting/text-color/)
