---
title: "Element weichzeichnen"
description: "Vermischt das Element gemeinsam mit dem Inhalt – schwach, mittel oder stark."
---

# Element weichzeichnen

Die Klassen `blur-*` zeichnen das gesamte Element einschließlich Bild, Text und Hintergrund weich. Das eignet sich für Bildplatzhalter während des Ladens, einen gedämpften Hintergrund hinter einem Dialog oder einen Hover-Effekt.

## Beispiel

### Skala

Die Beispiele zeigen drei Weichzeichnerstärken und den Wert null. `blur` und `blur-medium` sind gleichwertig.

:::example {id="utilities/filters/filter-blur" label="Verschiedene Weichzeichnerstärken"}
:::

### Beim Hinzufügen

Führen Sie den Mauszeiger über das Bild: es wird scharf.

:::example {id="utilities/filters/filter-blur-hover" label="hover:blur-none"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `blur-small` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-small))` | — |
| `blur-medium` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-medium))` | — |
| `blur-large` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-large))` | — |
| `blur-none` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-none))` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite – nein; Zustände – `hover:`. Beispielsweise: `hover:blur-small`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## Anwendung

### Wie wird die Stufe ausgewählt?

| Klasse | Token | Radius |
| :--- | :--- | ---: |
| `blur-none` | `--sf-blur-none` | 0 |
| `blur-small` | `--sf-blur-small` | 2px |
| `blur`, `blur-medium` | `--sf-blur-medium` | 4px |
| `blur-large` | `--sf-blur-large` | 8px |

Die Werte sind angegeben bei `1rem = 16px`. Die gleichen Token lesen die Hintergrundverzerrungen [Hintergrundverzerrung](/de/utilities/backdrop-filter/backdrop-blur/): geänderter Token ändert beide Familien.

### Effekt beim Hinzufügen der Maus

Die Klasse `transition` macht die Filterwechsel glatt:

```html
<img class="blur-large hover:blur-none transition" src="photo.jpg" alt="Foto">
```

`blur-none` ist erforderlich, um das durch eine Klasse mit Zustands- oder Bildschirmbreitenpräfix definierte Rauschen zu beseitigen.

## Einschränkungen

- Auf dem Element wirkt eine Filterklasse. Jedes Familienprofil des Filtersets (`blur-*`, `brightness-*`, `contrast-*`, `grayscale`, `hue-rotate-*`, `invert`, `saturate-*`, `sepia`) definiert das Eigentum `filter` vollständig und deaktiviert die Funktionen der übrigen Familien; daher bleibt aus `blur-small grayscale` nur jenes Klasse, dessen Regel später im CSS steht. Um zwei Filter zu kombinieren, stellen Sie die zweite Klasse auf die Wrapper-Elemente.
- Die Klasse mit `hover:` definiert ebenfalls einen vollständigen Filter: Bei der Mausaufnahme ersetzt sie den Filter des Elements, nicht dass sie ihm hinzugefügt wird.
- Jeder Wert, einschließlich `blur-none`, erzeugt für das Element einen neuen Überlappendatenkontext und enthält einen Block für die Nachfolger mit `position: fixed`.

## Siehe auch

- [Verdünning des Hintergrunds des Elements](/de/utilities/backdrop-filter/backdrop-blur/)
- [Transparenz](/de/utilities/filters/opacity/)
- [Farbmischung](/de/utilities/filters/mix-blend-mode/)
