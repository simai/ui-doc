---
title: "Schriftgröße"
description: "Setzt Schriftgröße und Zeilenhöhe anhand der Typografieskala."
---

# Schriftgröße

Mit `text-*` setzen Sie Schriftgröße und Zeilenhöhe gemeinsam. Die Typografieskala reicht von `text-1/4` bis `text-12`. `text-1` entspricht der normalen Fließtextgröße.

## Beispiel

### Typografieskala

Links neben jedem Beispiel steht die verwendete Klasse.

:::example {id="utilities/typography/text-size" label="text-1/4 … text-12"}
:::

### Überschrift

In Kombination mit `text-1` bis `text-12` ersetzt `heading` die Zeilenhöhe durch die kompaktere Überschriftenzeilenhöhe derselben Stufe.

:::example {id="utilities/typography/text-size-heading" label="text-6 und text-6 heading"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `text-1/4` | `font-size: var(--sf-text--size-1/4); line-height: var(--sf-text--height-1/4)` | — |
| `text-1/3` | `font-size: var(--sf-text--size-1/3); line-height: var(--sf-text--height-1/3)` | — |
| `text-1/2` | `font-size: var(--sf-text--size-1/2); line-height: var(--sf-text--height-1/2)` | — |
| `text-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-text--height-1); .text-1.heading { line-height: var(--sf-title--height-1) }` | — |
| `text-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-text--height-2); .text-2.heading { line-height: var(--sf-title--height-2) }` | — |
| `text-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-text--height-3); .text-3.heading { line-height: var(--sf-title--height-3) }` | — |
| `text-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-text--height-4); .text-4.heading { line-height: var(--sf-title--height-4) }` | — |
| `text-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-text--height-5); .text-5.heading { line-height: var(--sf-title--height-5) }` | — |
| `text-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-text--height-6); .text-6.heading { line-height: var(--sf-title--height-6) }` | — |
| `text-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-text--height-7); .text-7.heading { line-height: var(--sf-title--height-7) }` | — |
| `text-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-text--height-8); .text-8.heading { line-height: var(--sf-title--height-8) }` | — |
| `text-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-text--height-9); .text-9.heading { line-height: var(--sf-title--height-9) }` | — |
| `text-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-text--height-10); .text-10.heading { line-height: var(--sf-title--height-10) }` | — |
| `text-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-text--height-11); .text-11.heading { line-height: var(--sf-title--height-11) }` | — |
| `text-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-text--height-12); .text-12.heading { line-height: var(--sf-title--height-12) }` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-text--size-1/4` | `0.625rem; ab lg: var(--sf-b0)` |
| `--sf-text--height-1/4` | `0.75rem; ab lg: var(--sf-b2)` |
| `--sf-text--size-1/3` | `0.75rem; ab lg: var(--sf-b2)` |
| `--sf-text--height-1/3` | `1rem; ab lg: var(--sf-b6)` |
| `--sf-text--size-1/2` | `0.75rem; ab lg: 0.875rem` |
| `--sf-text--height-1/2` | `1rem; ab lg: 1.25rem` |
| `--sf-text--size-1` | `var(--sf-b4); ab lg: var(--sf-b6)` |
| `--sf-text--height-1` | `var(--sf-c0); ab lg: var(--sf-c2)` |
| `--sf-text--size-2` | `var(--sf-b6); ab lg: var(--sf-c0)` |
| `--sf-text--height-2` | `var(--sf-c2); ab lg: var(--sf-c4)` |
| `--sf-text--size-3` | `var(--sf-b8); ab lg: var(--sf-c2)` |
| `--sf-text--height-3` | `var(--sf-c2); ab lg: var(--sf-c8)` |
| `--sf-text--size-4` | `var(--sf-c0); ab lg: var(--sf-c4)` |
| `--sf-text--height-4` | `var(--sf-c4); ab lg: var(--sf-d0)` |
| `--sf-text--size-5` | `var(--sf-c1); ab lg: var(--sf-c6)` |
| `--sf-text--height-5` | `var(--sf-c6); ab lg: var(--sf-d2)` |
| `--sf-text--size-6` | `var(--sf-c2); ab lg: var(--sf-c8)` |
| `--sf-text--height-6` | `var(--sf-c8); ab lg: var(--sf-d3)` |
| `--sf-text--size-7` | `var(--sf-c4); ab lg: var(--sf-d0)` |
| `--sf-text--height-7` | `var(--sf-d0); ab lg: var(--sf-d5)` |
| `--sf-text--size-8` | `var(--sf-c6); ab lg: var(--sf-d2)` |
| `--sf-text--height-8` | `var(--sf-d2); ab lg: var(--sf-d8)` |
| `--sf-text--size-9` | `var(--sf-c8); ab lg: var(--sf-d4)` |
| `--sf-text--height-9` | `var(--sf-d3); ab lg: var(--sf-e0)` |
| `--sf-text--size-10` | `var(--sf-d0); ab lg: var(--sf-d6)` |
| `--sf-text--height-10` | `var(--sf-d5); ab lg: var(--sf-e2)` |
| `--sf-text--size-11` | `var(--sf-d1); ab lg: var(--sf-d8)` |
| `--sf-text--height-11` | `var(--sf-d6); ab lg: var(--sf-e3)` |
| `--sf-text--size-12` | `var(--sf-d2); ab lg: var(--sf-e0)` |
| `--sf-text--height-12` | `var(--sf-d8); ab lg: var(--sf-e5)` |
| `--sf-title--height-1` | `var(--sf-b6); ab lg: var(--sf-b8)` |
| `--sf-title--height-2` | `var(--sf-b8); ab lg: var(--sf-c2)` |
| `--sf-title--height-3` | `var(--sf-c0); ab lg: var(--sf-c4)` |
| `--sf-title--height-4` | `var(--sf-c2); ab lg: var(--sf-c6)` |
| `--sf-title--height-5` | `var(--sf-c3); ab lg: var(--sf-c8)` |
| `--sf-title--height-6` | `var(--sf-c4); ab lg: var(--sf-d0)` |
| `--sf-title--height-7` | `var(--sf-c6); ab lg: var(--sf-d2)` |
| `--sf-title--height-8` | `var(--sf-c8); ab lg: var(--sf-d4)` |
| `--sf-title--height-9` | `var(--sf-d0); ab lg: var(--sf-d6)` |
| `--sf-title--height-10` | `var(--sf-d2); ab lg: var(--sf-d9)` |
| `--sf-title--height-11` | `var(--sf-d3); ab lg: var(--sf-e0)` |
| `--sf-title--height-12` | `var(--sf-d4); ab lg: var(--sf-e2)` |

In CSS wird der Schrägstrich im Namen mit einem Backslash maskiert: `var(--sf-text--size-1\/4)`.

## Verwendung

Stufen der Typografieskala:

| Klasse | Einsatzbereich |
| :--- | :--- |
| `text-1/4` … `text-1/2` | Kleine Beschriftungen, Zähler und Fußnoten |
| `text-1` | Normaler Fließtext |
| `text-2` … `text-4` | Großer Text und Zwischenüberschriften |
| `text-5` … `text-8` | Überschriften |
| `text-9` … `text-12` | Große Überschriften und Kennzahlen auf Übersichtsseiten |

Bei Überschriften lassen sich Schriftgröße, Zeilenhöhe und Stärke gemeinsam festlegen:

```html
<h2 class="text-6 heading weight-bold">Abschnittsüberschrift</h2>
<p class="text-1">Normaler Absatztext.</p>
<span class="text-1/2 color-on-surface-variant">Beschriftung</span>
```

Überschreiben Sie die Tokens `--sf-text--size-*` und `--sf-text--height-*` im Theme, um die Größen projektweit anzupassen.

## Einschränkungen

- `text-*` unterstützt keine Breakpoint-Präfixe. Eine Klasse wie `md:text-6` ist daher nicht verfügbar.
- `text-1/3` und `text-1/2` ergeben dieselbe Schriftgröße und Zeilenhöhe.
- `text-*` und `line-*` setzen `line-height` in derselben Kaskadenebene. Bei Kombination beider Klassen gilt die später eingebundene Regel.

## Siehe auch

- [Größe von Überschriften](/de/utilities/typography/title-size/)
- [Zeilenhöhe](/de/utilities/typography/line-height/)
- [Typografie](/de/guide/size-and-type/typography/)
- [Größenskala](/de/guide/size-and-type/scales/#basiseinheit-und-grundwertskala)
