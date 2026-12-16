---
title: "Größe von Überschriften"
description: "Gibt einem beliebigen Element die Schriftgröße und kompakte Zeilenhöhe einer Überschrift."
---

# Größe von Überschriften

Die Größenklassen `title-1` bis `title-12` verwenden dieselbe Schriftgröße wie die entsprechende Stufe von `text-*`, aber eine kompaktere Zeilenhöhe für große, mehrzeilige Texte. Die Stufen `title-7` bis `title-12` sind größer als `h1` und eignen sich etwa für Banner und den Einstieg einer Landingpage. Das vollständige Erscheinungsbild einer Überschrift einschließlich Schriftfamilie, Stärke und Abständen liefern die Klassen `sf-h-1` bis `sf-h-6`.

## Beispiel

### Skala

Links neben jedem Beispiel steht die verwendete Klasse.

:::example {id="utilities/typography/title-size" label="title-1 … title-12"}
:::

### Vergleich mit dem Fließtext

Beide Beispiele haben dieselbe Schriftgröße. Bei `title-5` stehen die Zeilen dichter beieinander.

:::example {id="utilities/typography/title-size-compare" label="text-5 und title-5"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `title-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-title--height-1)` | — |
| `title-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-title--height-2)` | — |
| `title-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-title--height-3)` | — |
| `title-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-title--height-4)` | — |
| `title-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-title--height-5)` | — |
| `title-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-title--height-6)` | — |
| `title-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-title--height-7)` | — |
| `title-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-title--height-8)` | — |
| `title-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-title--height-9)` | — |
| `title-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-title--height-10)` | — |
| `title-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-title--height-11)` | — |
| `title-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-title--height-12)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-text--size-1` | `var(--sf-b4); ab lg: var(--sf-b6)` |
| `--sf-title--height-1` | `var(--sf-b6); ab lg: var(--sf-b8)` |
| `--sf-text--size-2` | `var(--sf-b6); ab lg: var(--sf-c0)` |
| `--sf-title--height-2` | `var(--sf-b8); ab lg: var(--sf-c2)` |
| `--sf-text--size-3` | `var(--sf-b8); ab lg: var(--sf-c2)` |
| `--sf-title--height-3` | `var(--sf-c0); ab lg: var(--sf-c4)` |
| `--sf-text--size-4` | `var(--sf-c0); ab lg: var(--sf-c4)` |
| `--sf-title--height-4` | `var(--sf-c2); ab lg: var(--sf-c6)` |
| `--sf-text--size-5` | `var(--sf-c1); ab lg: var(--sf-c6)` |
| `--sf-title--height-5` | `var(--sf-c3); ab lg: var(--sf-c8)` |
| `--sf-text--size-6` | `var(--sf-c2); ab lg: var(--sf-c8)` |
| `--sf-title--height-6` | `var(--sf-c4); ab lg: var(--sf-d0)` |
| `--sf-text--size-7` | `var(--sf-c4); ab lg: var(--sf-d0)` |
| `--sf-title--height-7` | `var(--sf-c6); ab lg: var(--sf-d2)` |
| `--sf-text--size-8` | `var(--sf-c6); ab lg: var(--sf-d2)` |
| `--sf-title--height-8` | `var(--sf-c8); ab lg: var(--sf-d4)` |
| `--sf-text--size-9` | `var(--sf-c8); ab lg: var(--sf-d4)` |
| `--sf-title--height-9` | `var(--sf-d0); ab lg: var(--sf-d6)` |
| `--sf-text--size-10` | `var(--sf-d0); ab lg: var(--sf-d6)` |
| `--sf-title--height-10` | `var(--sf-d2); ab lg: var(--sf-d9)` |
| `--sf-text--size-11` | `var(--sf-d1); ab lg: var(--sf-d8)` |
| `--sf-title--height-11` | `var(--sf-d3); ab lg: var(--sf-e0)` |
| `--sf-text--size-12` | `var(--sf-d2); ab lg: var(--sf-e0)` |
| `--sf-title--height-12` | `var(--sf-d4); ab lg: var(--sf-e2)` |

## Verwendung

Die Elemente `h1` bis `h6` haben Standardgrößen: `h1` entspricht `title-6`, `h2` entspricht `title-5`, `h3` entspricht `title-3`, `h4` entspricht `title-2`, und `h5` und `h6` entsprechen `title-1` (siehe [Überschriftenhierarchie](/de/guide/size-and-type/typography/#größenstufen-für-überschriften)). Wählen Sie die Überschriftenebene nach der Dokumentstruktur. Soll das Element wie eine Überschrift einer anderen Ebene aussehen, verwenden Sie `sf-h-1` bis `sf-h-6`. `title-*` ändert nur Größe und Zeilenhöhe, etwa für eine große Bannerüberschrift:

```html
<h2 class="title-8 weight-bold">Abschnittsüberschrift auf einer Landingpage</h2>
<p class="sf-h-3">Beschriftung im Stil einer Überschrift dritter Ebene</p>
```

Schriftgröße und Zeilenhöhe von `h1` bis `h6` werden durch die Tokens `--sf-heading-{N}--size` und `--sf-heading-{N}--height` bestimmt. Überschreiben Sie sie im Theme, um die Überschriften im gesamten Projekt anzupassen. Die Basisklassen `sf-h-1` bis `sf-h-6` geben dem Element das vollständige Erscheinungsbild der jeweiligen Überschriftenebene einschließlich Größe, Schriftfamilie, Stärke und Abständen.

## Einschränkungen

- Die Klassen ändern nur das Aussehen. Screenreader erkennen Überschriften anhand der HTML-Elemente `h1` bis `h6`.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Schriftgröße](/de/utilities/typography/text-size/)
- [Zeilenhöhe](/de/utilities/typography/line-height/)
- [Typografie](/de/guide/size-and-type/typography/)
