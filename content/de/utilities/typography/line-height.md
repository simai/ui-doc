---
title: "Zeilenhöhe"
description: "Legt die Zeilenhöhe als Vielfaches der Schriftgröße oder als Wert aus der Typografieskala fest."
---

# Zeilenhöhe

`line-*` legt die Zeilenhöhe fest. Benannte Werte wie `line-tight` und `line-relaxed` sind Faktoren für die Schriftgröße. Zahlenwerte von `line-1` bis `line-12` entsprechen Stufen der Typografieskala. So können Sie mehrzeilige Überschriften kompakter setzen und langen Absätzen mehr Raum geben.

## Beispiel

### Faktor

Bei einem Faktor wächst die Zeilenhöhe mit der Schriftgröße. Der Hintergrund macht die Zeilenhöhe sichtbar.

:::example {id="utilities/typography/line-height" label="line-none … line-loose"}
:::

### Skala

Eine Skalenstufe gibt eine von der Schriftgröße unabhängige Zeilenhöhe vor.

:::example {id="utilities/typography/line-height-scale" label="line-1/2 … line-8"}
:::

### Bildschirmbreite

Ändern Sie die Breite des Vorschaufensters. Ab `md` nimmt der Zeilenabstand zu.

:::example {id="utilities/typography/line-height-responsive" label="line-tight md:line-loose"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `line-1/4` | `line-height: var(--sf-text--height-1/4)` | — |
| `line-1/3` | `line-height: var(--sf-text--height-1/3)` | — |
| `line-1/2` | `line-height: var(--sf-text--height-1/2)` | — |
| `line-1` | `line-height: var(--sf-text--height-1)` | — |
| `line-2` | `line-height: var(--sf-text--height-2)` | — |
| `line-3` | `line-height: var(--sf-text--height-3)` | — |
| `line-4` | `line-height: var(--sf-text--height-4)` | — |
| `line-5` | `line-height: var(--sf-text--height-5)` | — |
| `line-6` | `line-height: var(--sf-text--height-6)` | — |
| `line-7` | `line-height: var(--sf-text--height-7)` | — |
| `line-8` | `line-height: var(--sf-text--height-8)` | — |
| `line-9` | `line-height: var(--sf-text--height-9)` | — |
| `line-10` | `line-height: var(--sf-text--height-10)` | — |
| `line-11` | `line-height: var(--sf-text--height-11)` | — |
| `line-12` | `line-height: var(--sf-text--height-12)` | — |

Die bisherigen Klassennamen und ihre Nachfolger finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:line-1/4`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-text--height-1/4` | `0.75rem; ab lg: var(--sf-b2)` |
| `--sf-text--height-1/3` | `1rem; ab lg: var(--sf-b6)` |
| `--sf-text--height-1/2` | `1rem; ab lg: 1.25rem` |
| `--sf-text--height-1` | `var(--sf-c0); ab lg: var(--sf-c2)` |
| `--sf-text--height-2` | `var(--sf-c2); ab lg: var(--sf-c4)` |
| `--sf-text--height-3` | `var(--sf-c2); ab lg: var(--sf-c8)` |
| `--sf-text--height-4` | `var(--sf-c4); ab lg: var(--sf-d0)` |
| `--sf-text--height-5` | `var(--sf-c6); ab lg: var(--sf-d2)` |
| `--sf-text--height-6` | `var(--sf-c8); ab lg: var(--sf-d3)` |
| `--sf-text--height-7` | `var(--sf-d0); ab lg: var(--sf-d5)` |
| `--sf-text--height-8` | `var(--sf-d2); ab lg: var(--sf-d8)` |
| `--sf-text--height-9` | `var(--sf-d3); ab lg: var(--sf-e0)` |
| `--sf-text--height-10` | `var(--sf-d5); ab lg: var(--sf-e2)` |
| `--sf-text--height-11` | `var(--sf-d6); ab lg: var(--sf-e3)` |
| `--sf-text--height-12` | `var(--sf-d8); ab lg: var(--sf-e5)` |
| `--sf-text-height-1/4` | `var(--sf-text--height-1\/4)` |
| `--sf-text-height-1/3` | `var(--sf-text--height-1\/3)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-text-height-2` | `var(--sf-text--height-2)` |
| `--sf-text-height-3` | `var(--sf-text--height-3)` |
| `--sf-text-height-4` | `var(--sf-text--height-4)` |
| `--sf-text-height-5` | `var(--sf-text--height-5)` |
| `--sf-text-height-6` | `var(--sf-text--height-6)` |
| `--sf-text-height-7` | `var(--sf-text--height-7)` |
| `--sf-text-height-8` | `var(--sf-text--height-8)` |
| `--sf-text-height-9` | `var(--sf-text--height-9)` |
| `--sf-text-height-10` | `var(--sf-text--height-10)` |
| `--sf-text-height-11` | `var(--sf-text--height-11)` |
| `--sf-text-height-12` | `var(--sf-text--height-12)` |

In CSS wird der Schrägstrich im Namen mit einem Backslash maskiert: `var(--sf-text--height-1\/4)`.

## Verwendung

| Klasse | Faktor | Einsatzbereich |
| :--- | :--- | :--- |
| `line-none` | 1 | Einzelne Zeile mit Symbolen, Zahlen oder Schaltflächen |
| `line-tight` | 1,25 | Große Überschriften |
| `line-snug` | 1,375 | Zwischenüberschriften |
| `line-normal` | 1,5 | Normaler Fließtext |
| `line-relaxed` | 1,625 | Lange Absätze |
| `line-loose` | 2 | Locker gesetzter Text und Beschriftungen mit zusätzlichem Abstand |

Die Größenklasse `text-*` setzt Schriftgröße und Zeilenhöhe gemeinsam. Die Stufe `line-*` mit derselben Nummer ergibt dieselbe Zeilenhöhe wie `text-*`.

```html
<h1 class="text-10 line-tight">Mehrzeilige Überschrift</h1>
<p class="line-relaxed measure">Langer Absatz eines Artikels…</p>
```

## Einschränkungen

- `text-*` und `line-*` setzen `line-height` in derselben Kaskadenebene. Bei gleicher Spezifität gilt die später eingebundene Regel. Verwenden Sie für kompakt gesetzte Überschriften vorzugsweise `title-*` oder `text-* heading`.
- Einige Stufen haben denselben Wert: `line-1/3` und `line-1/2` ergeben dieselbe Zeilenhöhe, ebenso `line-2` und `line-3`.

## Siehe auch

- [Schriftgröße](/de/utilities/typography/text-size/)
- [Größe von Überschriften](/de/utilities/typography/title-size/)
- [Typografie](/de/guide/size-and-type/typography/)
