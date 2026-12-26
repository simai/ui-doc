---
title: "Linienverbindungen"
description: "Legt die Winkel für die Schnittpunkte der SVG-Umrandung fest."
---

# Linienverbindungen

Die Klassen `linejoin-*` setzen `stroke-linejoin` und bestimmen, wie zwei Segmente einer SVG-Kontur zusammentreffen. `linejoin-round` rundet die Ecke ab. `linejoin-bevel` schrägt sie ab.

## Beispiel

### Formulare

Einer gleiche spitzer Winkel mit dicker Umrandung.

:::example {id="utilities/svg/svg-stroke-line-join" label="Formen der Linienverbindungen"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `linejoin-miter` | `stroke-linejoin: miter` | — |
| `linejoin-arcs` | `stroke-linejoin: arcs` | — |
| `linejoin-bevel` | `stroke-linejoin: bevel` | — |
| `linejoin-miter-clip` | `stroke-linejoin: miter-clip` | — |
| `linejoin-round` | `stroke-linejoin: round` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Welche Form wählen?

| Klasse | Winkel |
| :--- | :--- |
| `linejoin-miter` | spitz — Standardwert |
| `linejoin-round` | rundgeformt |
| `linejoin-bevel` | abgeschnittener |
| `linejoin-miter-clip` | spitz, bei zu langer Spitze abgeflacht |
| `linejoin-arcs` | fortsetzt die Krümmung der Strecken durch Bögen |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

Die Eigenschaft erbt: Die Klasse auf `<svg>` wirkt auf alle Figuren innerhalb.

## Einschränkungen

- `linejoin-miter-clip` und `linejoin-arcs` unterstützen nicht alle Browser; in Chromium funktionieren sie nicht, und der Winkel wird wie mit `linejoin-miter` gezeichnet.
- Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

## Siehe auch

- [Ende der Umrandung ](/de/utilities/svg/svg-stroke-line-cap/)
- [Umfangsdicke](/de/utilities/svg/svg-stroke-width/)
