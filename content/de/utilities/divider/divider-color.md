---
title: "Farbe der Trennlinie"
description: "Färbt die Linien zwischen benachbarten Elementen des Containers mit der Farbrolle der Thematik."
---

# Farbe der Trennlinie

Klassen `divider-{Farbe}` werden dem Container zugewiesen und bestimmen die Farbe der Linien, die die Klassen darstellen [Stil der Trennlinie ](/de/utilities/divider/divider-width/). Wählen Sie `divider-outline-variant` für ruhige Listen, `divider-outline` für auffällige, hervorstehende und Statusrollen – wenn die Linie eine Bedeutung trägt.

## Beispiel

### Farbrollen

Listen mit `divider-y-2`; unter jedem — Farbe der Klasse.

:::example {id="utilities/divider/divider-color" label="Farbrollen für Trennlinien"}
:::

### Ausrichtung

Der Farbwechsel erfolgt bei der Mauspositionierung auf dem Container mit dem Präfix `hover:`. Positionieren Sie den Mauszeiger auf der Liste.

:::example {id="utilities/divider/divider-color-hover" label="hover:divider-primary"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `divide-transparent` (`.divide-transparent > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-transparent) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-current` (`.divide-current > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-current) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline` (`.divide-outline > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline-variant` (`.divide-outline-variant > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline-variant) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-primary` (`.divide-primary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-primary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-secondary` (`.divide-secondary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-secondary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-tertiary` (`.divide-tertiary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-tertiary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-error` (`.divide-error > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-error-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-warning` (`.divide-warning > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-warning-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-success` (`.divide-success > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-success-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-info` (`.divide-info > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-info-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite – nein; Zustände – `hover:`. Beispielsweise: `hover:divider-transparent`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-divider--alfa` | `1` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |

## Anwendung

| Aufgabe | Klasse |
| :--- | :--- |
| Stille Leitungen der Liste oder des Menüs | `divider-outline-variant` |
| Auffällige Linien | `divider-outline` |
| Akzent | `divider-primary`, `divider-secondary`, `divider-tertiary` |
| Status | `divider-error`, `divider-warning`, `divider-success` |
| Farbe des Texts des Containers | `divider-current` |
| Die Linie ist vorhanden, aber nicht sichtbar | `divider-transparent` |

Die Farbklasse zeichnet keine Linie allein: Ein Klassenschritt für die Stärke ist erforderlich.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">Eingehende</li>
  <li class="p-y-2">Gesendete</li>
</ul>
```

Jedem Klassen hat ein zweites Name mit `divide-` anstelle von `divider-`: `divide-primary` – das ist dasselbe wie `divider-primary`. In der Annotation schreiben Sie `divider-`.

## Einschränkungen

- `hover:` wird ausgelöst, sobald sich der Mauszeiger über den Container befindet, nicht über einen einzelnen Punkt.
- Das Familien-Element verfügt über keinen Präfix für die Bildschirmbreite.

## Siehe auch

- [Dicke des Trennungsstücks ](/de/utilities/divider/divider-width/)
- [Transparenz des Trennzeichens](/de/utilities/divider/divider-opacity/)
- [Farbe der Grenze](/de/utilities/border/border-color/)
