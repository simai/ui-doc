---
title: "Strichstärke"
description: "Gibt die Stärke der Kontur von SVG-Formen in der Skala von 0 bis 10px an."
---

# Strichstärke

Die Klassen `stroke-0` bis `stroke-10` setzen `stroke-width`, die Strichstärke einer SVG-Kontur.

## Beispiel

### Skala

Schrittnummer — Dicke in Pixeln bei `1rem = 16px`. Im Beispiel entspricht ein Pixel des Bildes einem Pixel des Bildschirms.

:::example {id="utilities/svg/svg-stroke-width" label="Strichstärken"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird ab der angegebenen Breite und breiter ausgeführt. Ändern Sie die Fensterbreite: die Umrandung ist dicker ab der Breite `md` und noch dicker ab der Breite `xl`.

:::example {id="utilities/svg/svg-stroke-width-responsive" label="Rahmenbreite je nach Bildschirmbreite"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `stroke-1` | `stroke-width: var(--sf-line--border)` | — |
| `stroke-2` | `stroke-width: var(--sf-line--indicator)` | — |
| `stroke-3` | `stroke-width: var(--sf-a3)` | — |
| `stroke-4` | `stroke-width: var(--sf-a4)` | — |
| `stroke-5` | `stroke-width: var(--sf-a5)` | — |
| `stroke-6` | `stroke-width: var(--sf-a6)` | — |
| `stroke-7` | `stroke-width: var(--sf-a7)` | — |
| `stroke-8` | `stroke-width: var(--sf-a8)` | — |
| `stroke-9` | `stroke-width: var(--sf-a9)` | — |
| `stroke-10` | `stroke-width: var(--sf-b0)` | — |
| `stroke-0` | `stroke-width: var(--sf-0)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:stroke-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## Anwendung

### Skala

| Klasse | Token | Schriftstärke |
| :--- | :--- | ---: |
| `stroke-0` | `--sf-0` | 0 |
| `stroke-1` … `stroke-9` | `--sf-a1` … `--sf-a9` | 1px … 9px |
| `stroke-10` | `--sf-b0` | 10px |

### Skalierung des Bildes

Die Dicke ist in CSS-Einheiten angegeben, wird aber im SVG-Koordinatensystem gerendert: Wenn `viewBox` zwei Mal kleiner als die Größe des Elements ist, erscheint der Rand ebenfalls zweimal dicker. Ein Symbol `viewBox="0 0 24 24"` mit einer Größe von 48px und `stroke-2` zeichnet eine Linie mit einer Dicke von 4px.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## Einschränkungen

- Das Familienattribut besitzt keinen Präfix.

## Siehe auch

- [Farbe der Umrandung](/de/utilities/svg/svg-stroke-color/)
- [Ende der Umrandung ](/de/utilities/svg/svg-stroke-line-cap/)
- [Umschreibungswinkel](/de/utilities/svg/svg-stroke-line-join/)
