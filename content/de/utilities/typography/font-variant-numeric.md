---
title: "Ziffernvarianten"
description: "Aktiviert Ziffernvarianten der Schrift, etwa gleich breite Ziffern, Brüche oder eine durchgestrichene Null."
---

# Ziffernvarianten

Die Klassen `num-*` aktivieren OpenType-Funktionen für Zahlen. Mit `num-tabular` stehen die Ziffern in Tabellen und Zählern stellenweise untereinander. Weitere Varianten eignen sich für Brüche, Ordnungszahlen und Code.

## Beispiel

### Varianten

Über jedem Beispiel steht die verwendete Klasse. Das Schriftbild ändert sich nur, wenn die Schrift die jeweilige Funktion unterstützt.

:::example {id="utilities/typography/font-variant-numeric" label="Ziffernformen"}
:::

### Proportionale Ziffern und Tabellenziffern

Mit `num-tabular` nehmen alle Ziffern gleich viel Platz ein. Dadurch stehen die Stellen in einer Spalte genau untereinander.

:::example {id="utilities/typography/font-variant-numeric-tabular" label="num-proportional und num-tabular"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `num-ordinal` | `font-feature-settings: var(--sf-text-num-ordinal); font-variant-numeric: var(--sf-text-num-ordinal)` | — |
| `num-slashed-zero` | `font-feature-settings: var(--sf-text-num-slashed-zero); font-variant-numeric: var(--sf-text-num-slashed-zero)` | — |
| `num-lining` | `font-feature-settings: var(--sf-text-num-lining); font-variant-numeric: var(--sf-text-num-lining)` | — |
| `num-oldstyle` | `font-feature-settings: var(--sf-text-num-oldstyle); font-variant-numeric: var(--sf-text-num-oldstyle)` | — |
| `num-proportional` | `font-feature-settings: var(--sf-text-num-proportional); font-variant-numeric: var(--sf-text-num-proportional)` | — |
| `num-tabular` | `font-feature-settings: var(--sf-text-num-tabular); font-variant-numeric: var(--sf-text-num-tabular)` | — |
| `num-diagonal` | `font-feature-settings: var(--sf-text-num-diagonal); font-variant-numeric: var(--sf-text-num-diagonal)` | — |
| `num-stacked-fractions` | `font-feature-settings: var(--sf-text-num-stacked-fractions); font-variant-numeric: var(--sf-text-num-stacked-fractions)` | — |
| `num-normal` | `font-feature-settings: var(--sf-text-num-normal); font-variant-numeric: var(--sf-text-num-normal)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

| Klasse | Wirkung |
| :--- | :--- |
| `num-tabular` | Gleich breite Ziffern für Tabellen, Preise und Zeitangaben |
| `num-proportional` | Proportionale Ziffern für Fließtext |
| `num-lining` | Ziffern in Höhe der Großbuchstaben (Versalziffern) |
| `num-oldstyle` | Ziffern mit Ober- und Unterlängen in Höhe der Kleinbuchstaben (Mediävalziffern) |
| `num-slashed-zero` | Durchgestrichene Null zur Unterscheidung vom Buchstaben O |
| `num-ordinal` | Hochgestellte Endungen bei Ordnungszahlen, etwa im Englischen bei 1st |
| `num-diagonal` | Brüche mit schrägem Bruchstrich |
| `num-stacked-fractions` | Brüche mit waagerechtem Bruchstrich |
| `num-normal` | Setzt besondere Ziffernformen zurück |

```html
<td class="text-end num-tabular">1 204,50</td>
```

## Einschränkungen

- Die Klassen lassen sich nicht addieren. Jede Klasse setzt `font-variant-numeric` vollständig, sodass die in der Kaskade zuletzt wirksame Regel entscheidet. Für Kombinationen wie Tabellenziffern mit durchgestrichener Null definieren Sie eine eigene Klasse:

  ```css
  .num-code {
    font-variant-numeric: tabular-nums slashed-zero;
  }
  ```

- Unterstützt die Schrift eine Ziffernvariante nicht, verwendet sie ihre normalen Ziffern.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Schriftfamilie](/de/utilities/typography/font-family/)
- [Textausrichtung](/de/utilities/typography/text-align/)
