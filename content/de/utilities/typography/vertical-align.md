---
title: "Vertikale Ausrichtung"
description: "Richtet ein Inline-Element innerhalb einer Textzeile an der Grundlinie, oben, mittig oder unten aus."
---

# Vertikale Ausrichtung

Diese Klassen steuern die vertikale Position eines Inline-Elements oder einer Tabellenzelle. Neben Grundlinie, Oberkante, Mitte und Unterkante stehen hoch- und tiefgestellte Positionen zur Verfügung. Verwenden Sie die Klassen etwa für Symbole und Bilder im Text oder für Tabellenzellen.

## Beispiel

### Position innerhalb der Zeile

Das Quadrat ist ein Inline-Element innerhalb der Textzeile. Der Hintergrund zeigt die Zeilenhöhe.

:::example {id="utilities/typography/vertical-align" label="text-baseline, text-top, text-middle, text-bottom"}
:::

### Hoch- und Tiefstellung

`text-sup` stellt das Element hoch, `text-sub` stellt es tief.

:::example {id="utilities/typography/vertical-align-indices" label="text-sup und text-sub"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `text-baseline` | `vertical-align: baseline` | — |
| `text-top` | `vertical-align: top` | — |
| `text-middle` | `vertical-align: middle` | — |
| `text-bottom` | `vertical-align: bottom` | — |
| `text-sup` | `vertical-align: super` | — |
| `text-sub` | `vertical-align: sub` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

Setzen Sie die Klasse direkt auf das Inline-Element:

```html
<p>Gespeichert <span class="sf-icon text-middle" aria-hidden="true">check</span></p>
<td class="text-top">Am oberen Rand der Tabellenzeile ausgerichtete Zelle</td>
```

Verwenden Sie für inhaltlich bedeutende Hoch- und Tiefstellungen, etwa in Formeln oder Einheiten, die HTML-Elemente `sup` und `sub`. `text-sup` und `text-sub` eignen sich für rein gestalterische Anwendungen.

## Einschränkungen

- Die Klassen wirken auf Inline-Elemente und Tabellenzellen. Zur Ausrichtung von Elementen in Flex- und Grid-Containern verwenden Sie die Klassen `items-*` und `self-*`.
- `text-sup` und `text-sub` verkleinern den Text nicht automatisch. Ergänzen Sie bei Bedarf `text-1/2`.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Textausrichtung](/de/utilities/typography/text-align/)
