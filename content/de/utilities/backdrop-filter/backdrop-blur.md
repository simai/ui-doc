---
title: "Hintergrund weichzeichnen"
description: "Das, was hinter dem Element sichtbar ist, wird verschwommen – es handelt sich um den Effekt von Mattglas."
---

# Hintergrund weichzeichnen

Die Klassen `backdrop-blur-*` zeichnen den Bereich hinter einem Element weich. Das Element selbst und sein Inhalt bleiben scharf. Das eignet sich für Panels und Kopfzeilen über Bildern oder scrollenden Inhalten.

## Beispiel

### Skala

In jedem Sample befindet sich ein Rahmen im Zentrum – ein Element mit der Klasse; das Bild darunter ändert sich nur innerhalb des Rahmens. `backdrop-blur` und `backdrop-blur-medium` ergeben das Gleiche.

:::example {id="utilities/backdrop-filter/backdrop-blur" label="Verschiedene Weichzeichnerstärken für den Hintergrund"}
:::

### Beim Hinzufügen

Führen Sie den Mauszeiger über das Bild: der Hintergrund hinter dem Rand verschwindet.

:::example {id="utilities/backdrop-filter/backdrop-blur-hover" label="hover:backdrop-blur-large"}
:::

### Mattplatte

Halbdurchsichtiger Hintergrund der Rolle, Blendlänge und Hintergrundintensität auf einer Leinwand.

:::example {id="utilities/backdrop-filter/backdrop-blur-combined" label="Hintergrundfilter kombinieren"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `backdrop-blur-small` | `--sf-backdrop-blur: blur(var(--sf-blur-small)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-medium` | `--sf-backdrop-blur: blur(var(--sf-blur-medium)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-large` | `--sf-backdrop-blur: blur(var(--sf-blur-large)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-none` | `--sf-backdrop-blur: blur(var(--sf-blur-none)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite — nein; Zustände — `hover:`. Beispielsweise: `hover:backdrop-blur-small`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-backdrop-brightness` | vom Theme festgelegt |
| `--sf-backdrop-contrast` | vom Theme festgelegt |
| `--sf-backdrop-grayscale` | vom Theme festgelegt |
| `--sf-backdrop-hue-rotate` | vom Theme festgelegt |
| `--sf-backdrop-invert` | vom Theme festgelegt |
| `--sf-backdrop-opacity` | vom Theme festgelegt |
| `--sf-backdrop-saturate` | vom Theme festgelegt |
| `--sf-backdrop-sepia` | vom Theme festgelegt |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## Anwendung

### Wie wird die Stufe ausgewählt?

| Klasse | Token | Radius |
| :--- | :--- | ---: |
| `backdrop-blur-none` | `--sf-blur-none` | 0 |
| `backdrop-blur-small` | `--sf-blur-small` | 2px |
| `backdrop-blur`, `backdrop-blur-medium` | `--sf-blur-medium` | 4px |
| `backdrop-blur-large` | `--sf-blur-large` | 8px |

Die Werte sind angegeben bei `1rem = 16px`. Die gleichen Tokens lesen die Klassen [Vorunterschreibungselement](/de/utilities/filters/filter-blur/).

### Mattplatte

Der Blendlage bedarf eines halbdurchsichtigen Hintergrunds: Er behält den Textkontrast, während das Blendlage feine Details darunter entfernt.

```html
<header class="sticky top-0 bg-surface-container-strong backdrop-blur-large backdrop-saturate-3">…</header>
```

Klassen verschiedener Familien von Hintergrundfilter werden auf einem Element zusammengefasst; die Klasse mit `hover:` wird den anderen hinzugefügt, nicht ersetzt.

## Einschränkungen

- Der Effekt ist nur dann sichtbar, wenn der Hintergrund des Elements transparent oder halbtransparent ist: ein nicht transparenter Hintergrund verdeckt, was hinter ihm liegt.
- Klassen von Hintergrundfiltern werden vererbt: Ein Element mit der Klasse `backdrop-*` innerhalb eines anderen solchen Elements erbt die Funktionen des Elternelements. Zum Beispiel `backdrop-sepia` innerhalb `backdrop-blur` vererbt die Schärfung sowie das Schärfen.
- Jeder Wert erzeugt für das Element einen neuen Überlappenden Kontext und enthält einen Block für die Nachfolger mit `position: fixed`.

## Siehe auch

- [Verdünnt Element](/de/utilities/filters/filter-blur/)
- [Helligkeit des Hintergrundes des Elements](/de/utilities/backdrop-filter/backdrop-brightness/)
- [Befüllung der Substratfläche](/de/utilities/backdrop-filter/backdrop-saturate/)
