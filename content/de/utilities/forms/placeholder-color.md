---
title: "Platzhalterfarbe"
description: "Färbt die Text-Hinweise in einem leeren Feld nach der Rolle des Themas, einschließlich bei Mausaufhoben und Fokus."
---

# Platzhalterfarbe

Die Klassen `placeholder-*` gestalten die Textfarbe von `::placeholder`, also der Platzhalterbeschriftung eines leeren Eingabefelds.

## Beispiel

### Farbrollen

Zu jedem Feld steht eine Hinweistabelle. Bei der Ausfüllung `bg-primary` übernimmt die Hinweise die parallele Funktion `placeholder-on-primary`.

:::example {id="utilities/forms/placeholder-color" label="Platzhalterfarben nach Farbrolle"}
:::

### Fokusierung und Ausrichtung

Der Präfix wendet die Farbe nur im Zustand an. Positionieren Sie den Mauszeiger auf das erste Feld und klicken Sie im zweiten – die Hinweise verschwinden.

:::example {id="utilities/forms/placeholder-color-states" label="hover:placeholder-* und focus:placeholder-*"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `placeholder-{Wert}` | `.placeholder-{Wert}::-webkit-input-placeholder { color: var(--sf-{Wert}) }; .placeholder-{Wert}::-moz-placeholder { color: var(--sf-{Wert}) }; .placeholder-{Wert}:-ms-input-placeholder { color: var(--sf-{Wert}) }; .placeholder-{Wert}::-ms-input-placeholder { color: var(--sf-{Wert}) }; .placeholder-{Wert}::placeholder { color: var(--sf-{Wert}) }` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{Wert}` | `.placeholder-on-{Wert}::-webkit-input-placeholder { color: var(--sf-on-{Wert}) }; .placeholder-on-{Wert}::-moz-placeholder { color: var(--sf-on-{Wert}) }; .placeholder-on-{Wert}:-ms-input-placeholder { color: var(--sf-on-{Wert}) }; .placeholder-on-{Wert}::-ms-input-placeholder { color: var(--sf-on-{Wert}) }; .placeholder-on-{Wert}::placeholder { color: var(--sf-on-{Wert}) }` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-surface-{Wert}` | `.placeholder-on-surface-{Wert}::-webkit-input-placeholder { color: var(--sf-on-surface-{Wert}) }; .placeholder-on-surface-{Wert}::-moz-placeholder { color: var(--sf-on-surface-{Wert}) }; .placeholder-on-surface-{Wert}:-ms-input-placeholder { color: var(--sf-on-surface-{Wert}) }; .placeholder-on-surface-{Wert}::-ms-input-placeholder { color: var(--sf-on-surface-{Wert}) }; .placeholder-on-surface-{Wert}::placeholder { color: var(--sf-on-surface-{Wert}) }` | `fixed`, `variant`, `inverse`, `disabled` |
| `placeholder-on-surface-inverse-fixed` | `.placeholder-on-surface-inverse-fixed::-webkit-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-moz-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed:-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::placeholder { color: var(--sf-on-surface-inverse-fixed) }` | — |
| `placeholder-on-{Wert}-container` | `.placeholder-on-{Wert}-container::-webkit-input-placeholder { color: var(--sf-on-{Wert}-container) }; .placeholder-on-{Wert}-container::-moz-placeholder { color: var(--sf-on-{Wert}-container) }; .placeholder-on-{Wert}-container:-ms-input-placeholder { color: var(--sf-on-{Wert}-container) }; .placeholder-on-{Wert}-container::-ms-input-placeholder { color: var(--sf-on-{Wert}-container) }; .placeholder-on-{Wert}-container::placeholder { color: var(--sf-on-{Wert}-container) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{Wert}-container-graphic` | `.placeholder-on-{Wert}-container-graphic::-webkit-input-placeholder { color: var(--sf-on-{Wert}-container-graphic) }; .placeholder-on-{Wert}-container-graphic::-moz-placeholder { color: var(--sf-on-{Wert}-container-graphic) }; .placeholder-on-{Wert}-container-graphic:-ms-input-placeholder { color: var(--sf-on-{Wert}-container-graphic) }; .placeholder-on-{Wert}-container-graphic::-ms-input-placeholder { color: var(--sf-on-{Wert}-container-graphic) }; .placeholder-on-{Wert}-container-graphic::placeholder { color: var(--sf-on-{Wert}-container-graphic) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite – nein; Zustände – `focus:`, `hover:`. Beispielsweise: `focus:placeholder-transparent`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-on-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-on-primary` | `light-dark(var(--sf-white), var(--sf-primary-20))` |
| `--sf-on-primary-container` | `light-dark(var(--sf-primary-10), var(--sf-primary-90))` |
| `--sf-on-primary-container-graphic` | `light-dark(var(--sf-primary-50), var(--sf-primary-70))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-on-secondary` | `light-dark(var(--sf-white), var(--sf-secondary-20))` |
| `--sf-on-secondary-container` | `light-dark(var(--sf-secondary-10), var(--sf-secondary-90))` |
| `--sf-on-secondary-container-graphic` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-70))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-on-tertiary` | `light-dark(var(--sf-white), var(--sf-tertiary-20))` |
| `--sf-on-tertiary-container` | `light-dark(var(--sf-tertiary-10), var(--sf-tertiary-90))` |
| `--sf-on-tertiary-container-graphic` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-70))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-on-error` | `light-dark(var(--sf-white), var(--sf-error-20))` |
| `--sf-on-error-container` | `light-dark(var(--sf-error-10), var(--sf-error-90))` |
| `--sf-on-error-container-graphic` | `light-dark(var(--sf-error-50), var(--sf-error-70))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-on-warning` | `light-dark(var(--sf-white), var(--sf-warning-20))` |
| `--sf-on-warning-container` | `light-dark(var(--sf-warning-10), var(--sf-warning-90))` |
| `--sf-on-warning-container-graphic` | `light-dark(var(--sf-warning-50), var(--sf-warning-70))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-on-success` | `light-dark(var(--sf-white), var(--sf-success-20))` |
| `--sf-on-success-container` | `light-dark(var(--sf-success-10), var(--sf-success-90))` |
| `--sf-on-success-container-graphic` | `light-dark(var(--sf-success-50), var(--sf-success-70))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-info` | `light-dark(var(--sf-white), var(--sf-info-20))` |
| `--sf-on-info-container` | `light-dark(var(--sf-info-10), var(--sf-info-90))` |
| `--sf-on-info-container-graphic` | `light-dark(var(--sf-info-50), var(--sf-info-70))` |

## Anwendung

Tipp – sekundärer Text, daher hat er auf der normalen Oberfläche die Farbe `placeholder-on-surface-variant`. Nehmen Sie die Rollen `placeholder-on-*` für Felder auf der Ausfüllfläche oder im Container der gleichen Rolle: `placeholder-on-primary` auf `bg-primary`, `placeholder-on-error-container` auf `bg-error-container`.

```html
<input class="bg-surface-area color-on-surface placeholder-on-surface-variant focus:placeholder-transparent"
       placeholder="Name und Vorname">
```

`focus:placeholder-transparent` versteckt den Tipp, sobald das Feld den Fokus erhält. Die Transparenz des Tippes wird separat vom Farbwert durch die Klassen [`placeholder-opacity-*`](/de/utilities/forms/placeholder-opacity/).

## Einschränkungen

- Die Hinweise ersetzen die Felder nicht: Sie verschwinden beim Eingeben, und Bildschirmleser lesen sie nicht immer. Legen Sie die Hinweise über das Element `label` oder `aria-label` fest.
- Eine helle Hinweiszeile auf einem hellen Hintergrund kann einen Kontrast von 4,5:1 nicht erreichen; prüfen Sie sie in beiden Themen.
- Das Familien-Element verfügt über keinen Präfix für die Bildschirmbreite.

## Siehe auch

- [Transparenz placeholder](/de/utilities/forms/placeholder-opacity/)
- [Textfarbe](/de/utilities/text-formatting/text-color/)
- [Eingabefelder](/de/components/forms/inputs/)
