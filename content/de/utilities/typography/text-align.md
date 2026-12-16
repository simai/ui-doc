---
title: "Textausrichtung"
description: "Richtet Text am Zeilenanfang, in der Mitte, am Zeilenende oder im Blocksatz aus."
---

# Textausrichtung

Die Klassen richten Textzeilen innerhalb eines Blocks aus. `text-start` und `text-end` folgen der Schreibrichtung. Bei rechts nach links laufender Schrift liegt der Zeilenanfang rechts. Verwenden Sie diese logischen Ausrichtungen für richtungsabhängige Layouts.

## Beispiel

### Werte

Über jedem Beispiel steht die verwendete Klasse.

:::example {id="utilities/typography/text-align" label="text-start, text-center, text-end, text-justify"}
:::

### Schreibrichtung

Dasselbe Beispiel verwendet die Klasse einmal mit einer Schreibrichtung von links nach rechts und einmal von rechts nach links.

:::example {id="utilities/typography/text-align-direction" label="text-start und text-end mit dir=ltr und dir=rtl"}
:::

### Bildschirmbreite

Ändern Sie die Breite des Vorschaufensters. Ab `md` wird der Text am Zeilenanfang ausgerichtet.

:::example {id="utilities/typography/text-align-responsive" label="text-center md:text-start"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `text-start` | `text-align: start` | — |
| `text-center` | `text-align: center` | — |
| `text-end` | `text-align: end` | — |
| `text-justify` | `text-align: justify` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:text-start`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

Die Ausrichtung gilt für Inline-Inhalte im Block, etwa Text, Links, Icons und Inline-Blöcke. Um den Block selbst zu verschieben, verwenden Sie Flexbox oder Außenabstände.

```html
<td class="text-end num-tabular">1 204,50</td>
<p class="text-center md:text-start">Bildunterschrift unter der Karte</p>
```

Richten Sie Tabellenspalten mit Zahlen am Zeilenende aus und verwenden Sie `num-tabular`, damit die einzelnen Stellen untereinander stehen.

## Einschränkungen

- `text-justify` dehnt die Wortzwischenräume. In schmalen Spalten und ohne Silbentrennung (`hyphens`) können große Lücken entstehen.
- Langer zentrierter Text ist schwer lesbar. Verwenden Sie `text-center` für Überschriften und kurze Beschriftungen.

## Siehe auch

- [Schreibrichtung](/de/guide/size-and-type/directions/)
- [Ziffernvarianten](/de/utilities/typography/font-variant-numeric/)
