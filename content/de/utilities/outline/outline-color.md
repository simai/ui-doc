---
title: "Konturfarbe"
description: "Färbt den äußeren Rand des Elements mit der Farbe der Thematik, einschließlich bei Mausaufhoben, Fokus und Klick."
---

# Konturfarbe

Die Klassen `outline-{Farbe}` setzen `outline-color`, die Farbe der Kontur außerhalb des Elementrahmens. Die Farbrollen des Themes erlauben beispielsweise eine neutrale oder farblich hervorgehobene Kontur.

## Beispiel

### Farbrollen

Jedem Sample ist eine Farbklasse zugeordnet; der Kontur werden `outline outline-2` und `outline-offset-2` abgezogen.

:::example {id="utilities/outline/outline-color" label="Konturfarbenrollen"}
:::

### Zustände

Der Präfix wird der Farbe nur im Zustand zugeordnet. Positionieren Sie den Mauszeiger auf die erste Schaltfläche, fokussieren Sie die zweite Tastenkombination mit der Tab-Taste, klicken Sie und halten Sie die dritte Schaltfläche gedrückt.

:::example {id="utilities/outline/outline-color-states" label="hover:, focus-visible: und active:"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `outline-transparent` | `outline-color: var(--sf-transparent)` | — |
| `outline-current` | `outline-color: var(--sf-current)` | — |
| `outline-outline` | `outline-color: var(--sf-outline)` | — |
| `outline-outline-variant` | `outline-color: var(--sf-outline-variant)` | — |
| `outline-primary` | `outline-color: var(--sf-primary-outline)` | — |
| `outline-secondary` | `outline-color: var(--sf-secondary-outline)` | — |
| `outline-tertiary` | `outline-color: var(--sf-tertiary-outline)` | — |
| `outline-error` | `outline-color: var(--sf-error-outline)` | — |
| `outline-warning` | `outline-color: var(--sf-warning-outline)` | — |
| `outline-success` | `outline-color: var(--sf-success-outline)` | — |
| `outline-info` | `outline-color: var(--sf-info-outline)` | — |

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite – nein; Zustände – `active:`, `focus-visible:`, `focus:`, `hover:`. Beispielsweise: `active:outline-transparent`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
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
| Stillkontur | `outline-outline-variant` |
| Signifikanter neutrale Kontur | `outline-outline` |
| Auswählen, Festlegen | `outline-primary` |
| Status | `outline-error`, `outline-warning`, `outline-success` |
| Textfarbe | `outline-current` |
| Grenze vorhanden, aber nicht sichtbar | `outline-transparent` |

Der Farbklasse des Kontur wird nicht gezeichnet: Der Standardstil des Konturs des Elements ist `none`. Die Klasse `outline` aus dem Kern enthält einen kontinuierlichen Kontur von 1px im Farbton `outline-variant`; die Farbklasse übermalen, die Klasse [Dicke](/de/utilities/outline/outline-width/) ändert die Dicke.

```html
<div class="outline outline-2 outline-offset-2 outline-primary radius-surface">Ausgewählte Karte</div>
```

### Fokus

Das Kern zeichnet den Fokus über die Tastatur (`:focus-visible`) mit einem Token-Kontur `--sf-focus--*`. Die Klasse `focus-visible:outline-*` übermalen diesen Kontur auf einem Element; für den gesamten Projekt ändern Sie die Token.

## Einschränkungen

- `focus:` wird ausgelöst und bei Klick mit der Maus; für den Fokus über die Tastatur verwenden Sie `focus-visible:`.
- Das Familien-Element verfügt über keinen Präfix für die Bildschirmbreite.
- Der Kontur wiederholt das abgerundete Element in modernen Browsern; in älteren bleibt er rechteckig.

## Siehe auch

- [Dicke der äußeren Grenze ](/de/utilities/outline/outline-width/)
- [Stil der äußeren Grenze](/de/utilities/outline/outline-style/)
- [Ausrichtung der äußeren Grenze](/de/utilities/outline/outline-offset/)
- [Fokus](/de/guide/size-and-type/focus/)
