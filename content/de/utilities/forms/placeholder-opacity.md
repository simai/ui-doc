---
title: "Deckkraft des Platzhalters"
description: "Macht die Text-Hinweise in einem leeren Feld transparent oder dichter, ohne die Farbe zu verändern."
---

# Deckkraft des Platzhalters

Die Klassen `placeholder-opacity-*` legen die Deckkraft von `::placeholder` fest. Die Skala reicht von `0` (unsichtbar) bis `full` (volle Deckkraft).

## Beispiel

### Skala

Hinweis eines Farbtons `placeholder-primary` mit unterschiedlicher Transparenz. Unter jedem Feld – die Klasse.

:::example {id="utilities/forms/placeholder-opacity" label="Deckkraftstufen für Platzhalter"}
:::

### Fokusierung und Ausrichtung

Positionieren Sie den Mauszeiger auf das erste Feld – der Tipp wird dicht. Klicken Sie auf das zweite Feld – der Tipp wird blass.

:::example {id="utilities/forms/placeholder-opacity-states" label="hover:placeholder-opacity-* und focus:placeholder-opacity-*"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `placeholder-opacity-1` | `.placeholder-opacity-1::-webkit-input-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1::-moz-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1:-ms-input-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1::-ms-input-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1::placeholder { opacity: var(--sf-opacity-10, 0.1) }` | — |
| `placeholder-opacity-2` | `.placeholder-opacity-2::-webkit-input-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2::-moz-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2:-ms-input-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2::-ms-input-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2::placeholder { opacity: var(--sf-opacity-20, 0.2) }` | — |
| `placeholder-opacity-3` | `.placeholder-opacity-3::-webkit-input-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3::-moz-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3:-ms-input-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3::-ms-input-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3::placeholder { opacity: var(--sf-opacity-30, 0.3) }` | — |
| `placeholder-opacity-4` | `.placeholder-opacity-4::-webkit-input-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4::-moz-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4:-ms-input-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4::-ms-input-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4::placeholder { opacity: var(--sf-opacity-40, 0.4) }` | — |
| `placeholder-opacity-5` | `.placeholder-opacity-5::-webkit-input-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5::-moz-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5:-ms-input-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5::-ms-input-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5::placeholder { opacity: var(--sf-opacity-50, 0.5) }` | — |
| `placeholder-opacity-6` | `.placeholder-opacity-6::-webkit-input-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6::-moz-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6:-ms-input-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6::-ms-input-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6::placeholder { opacity: var(--sf-opacity-60, 0.6) }` | — |
| `placeholder-opacity-7` | `.placeholder-opacity-7::-webkit-input-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7::-moz-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7:-ms-input-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7::-ms-input-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7::placeholder { opacity: var(--sf-opacity-70, 0.7) }` | — |
| `placeholder-opacity-8` | `.placeholder-opacity-8::-webkit-input-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8::-moz-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8:-ms-input-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8::-ms-input-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8::placeholder { opacity: var(--sf-opacity-80, 0.8) }` | — |
| `placeholder-opacity-9` | `.placeholder-opacity-9::-webkit-input-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9::-moz-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9:-ms-input-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9::-ms-input-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9::placeholder { opacity: var(--sf-opacity-90, 0.9) }` | — |
| `placeholder-opacity-full` | `.placeholder-opacity-full::-webkit-input-placeholder { opacity: 1 }; .placeholder-opacity-full::-moz-placeholder { opacity: 1 }; .placeholder-opacity-full:-ms-input-placeholder { opacity: 1 }; .placeholder-opacity-full::-ms-input-placeholder { opacity: 1 }; .placeholder-opacity-full::placeholder { opacity: 1 }` | — |
| `placeholder-opacity-0` | `.placeholder-opacity-0::-webkit-input-placeholder { opacity: 0 }; .placeholder-opacity-0::-moz-placeholder { opacity: 0 }; .placeholder-opacity-0:-ms-input-placeholder { opacity: 0 }; .placeholder-opacity-0::-ms-input-placeholder { opacity: 0 }; .placeholder-opacity-0::placeholder { opacity: 0 }` | — |

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite – nein; Zustände – `focus:`, `hover:`. Beispielsweise: `focus:placeholder-opacity-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-opacity-10` | `10%` |
| `--sf-opacity-20` | `20%` |
| `--sf-opacity-30` | `30%` |
| `--sf-opacity-40` | `40%` |
| `--sf-opacity-50` | `50%` |
| `--sf-opacity-60` | `60%` |
| `--sf-opacity-70` | `70%` |
| `--sf-opacity-80` | `80%` |
| `--sf-opacity-90` | `90%` |

## Anwendung

Stufe `placeholder-opacity-{n}` verleiht Unsichtbarkeit `n × 10%`: `3` – 30 %, `6` – 60 %. `placeholder-opacity-full` – 100 %, `placeholder-opacity-0` versteckt die Hinweise.

```html
<input class="placeholder-primary placeholder-opacity-6 focus:placeholder-opacity-3"
       placeholder="Suche im Katalog">
```

Die Farbe der Hinweise wird durch die Klassen [`placeholder-*`](/de/utilities/forms/placeholder-color/); transparente Schicht darauf aufgebracht.

## Einschränkungen

- Browser zeichnen die Hinweise standardmäßig mit ihrer Transparenz; die Klasse ersetzt diese, weshalb `placeholder-opacity-full` eine dichtere Hinweise anzeigen kann als ohne Klasse.
- Eine geringe Transparenz verringert den Kontrast: eine Hinweise auf Stufen unter `6` verschwinden leicht hinter dem Hintergrund.
- Das Familien-Element verfügt über keinen Präfix für die Bildschirmbreite.

## Siehe auch

- [Farbe Placeholder](/de/utilities/forms/placeholder-color/)
- [Transparenz](/de/utilities/filters/opacity/)
