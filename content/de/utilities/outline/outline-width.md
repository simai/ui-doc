---
title: "Konturbreite"
description: "Legt die Dicke des äußeren Konturs zwischen 0 und 4 Pixeln fest."
---

# Konturbreite

Mit `outline-{n}` setzen Sie `outline-width`. Der Stil der Kontur wird mit `outline` festgelegt. Für gebräuchliche Breiten stehen `outline-0`, `outline-1` und `outline-2` zur Verfügung. Die Stufen `3` und `4` erzeugen breitere Konturen. Beachten Sie bei der Gestaltung von [Fokusmarkierungen](/de/guide/size-and-type/focus/) auch das Präfix `focus-visible:`.

## Beispiel

### Skala

Jedem Sample ist eine Klasse der Dicke zugeordnet; Farbe und Abstand bestimmen `outline-primary outline-offset-2`.

:::example {id="utilities/outline/outline-width" label="outline-0 … outline-4"}
:::

### Fokus

Der Kontur verfärbt sich nur im Fokus. Klicken Sie auf die erste Schaltfläche und verschieben Sie den Fokus auf die zweite Tastenkombination mit der Tab-Taste: `focus:` wird in beiden Fällen aktiv, `focus-visible:` – nur bei der Nutzung der Tastatur.

:::example {id="utilities/outline/outline-width-states" label="focus: und focus-visible:"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `outline-1` | `outline-width: var(--sf-line--border); :where(.outline-1) { outline-style: solid }` | — |
| `outline-2` | `outline-width: var(--sf-line--indicator); :where(.outline-2) { outline-style: solid }` | — |
| `outline-3` | `outline-width: var(--sf-a3); :where(.outline-3) { outline-style: solid }` | — |
| `outline-4` | `outline-width: var(--sf-a4); :where(.outline-4) { outline-style: solid }` | — |
| `outline-0` | `outline-width: var(--sf-0); :where(.outline-0) { outline-style: solid }` | — |

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite – nein; Zustände – `focus-visible:`, `focus:`. Beispielsweise: `focus-visible:outline-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |

## Anwendung

| Klasse | Dicke bei `1rem = 16px` |
| :--- | :--- |
| `outline-0` | 0 |
| `outline-1` | 1px |
| `outline-2` | 2px |
| `outline-3` | 3px |
| `outline-4` | 4px |

Die Kontur-Dickeklasse enthält nicht: Der Standard-Stil der Kontur für das Element ist `none`. Fügen Sie die Klasse `outline` aus dem Kern oder die Klasse [Stil](/de/utilities/outline/outline-style/) hinzu.

### Klassen des Kerns outline und outline-none

| Klasse | CSS |
| :--- | :--- |
| `outline` | `outline: var(--sf-px) var(--sf-outline-variant) solid` |
| `outline-none` | `outline-width: var(--sf-0)` |

`outline` enthält einen kontinuierlichen Rand in einem Pixel der Grenzfarbe: Er bestimmt sofort die Dicke, die Farbe und den Stil, während die Klassen für Dicke und Farbe danach jeweils nur ein eigenes Eigenschaftswert festlegen. `outline-none` entfernt die Konturdicke. Diese Klassen verfügen über keinen Präfix der Bildschirmbreite und des Zustands.

Die Tastaturfokussierung wird nicht durch diese Klassen gezeichnet: das Kernmodul bestimmt sie über die Regel `:focus-visible` der Fokusvariablen, siehe [„Fokus“](/de/guide/size-and-type/focus/). `outline-none` auf dem Element, das den Fokus erhält, entfernt das Ringelement. Die Klasse `outline` im Fokus ersetzt das Ringelement durch einen dünnen Rand; um den Fokus sichtbar zu halten, fügen Sie Zustandsklassen hinzu, beispielsweise `focus-visible:outline-2 focus-visible:outline-primary`.

```html
<button class="outline outline-1 outline-primary outline-offset-2 focus-visible:outline-4">Senden</button>
```

## Einschränkungen

- `outline-0` lässt den Kontur ohne Dicke übrig; auf dem Element im Fokus entfernt er den sichtbaren Fokus.
- Das Familien-Attribut für die Bildschirmbreite existiert nicht; es gibt die Zustände `focus:` und `focus-visible:`.

## Siehe auch

- [Stil der äußeren Grenze](/de/utilities/outline/outline-style/)
- [Farbe der äußeren Grenze](/de/utilities/outline/outline-color/)
- [Ausrichtung der äußeren Grenze](/de/utilities/outline/outline-offset/)
- [Fokus](/de/guide/size-and-type/focus/)
