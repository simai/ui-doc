---
title: "Abstände zwischen Elementen"
description: "Legt die Abstände zwischen den Elementen einer Netzwerk- oder Flex-Containerstruktur anhand der Framework-Abstandsskala fest."
---

# Abstände zwischen Elementen

`gap-*` setzt den Abstand zwischen benachbarten Grid- oder Flex-Elementen. Mit `col-gap-*` und `row-gap-*` steuern Sie die Abstände zwischen Spalten und Zeilen getrennt.

## Beispiel

### Skala

Gitter mit vier Spalten in zwei Zeilen. Beschriftung über dem Beispiel – Containerklasse.

:::example {id="utilities/grid-and-flexbox-utilities/gap" label="gap-0 … gap-8"}
:::

### Sachgebiete

`col-gap-*` legt den Abstand zwischen den Spalten fest, `row-gap-*` den Abstand zwischen den Zeilen. Zusammen mit `gap-*` bestimmt die Klasse der Achse eine Achse. Im flexiblen Container mit Wordbreak funktionieren die Abstände entsprechend.

:::example {id="utilities/grid-and-flexbox-utilities/gap-axes" label="col-gap-4, row-gap-4, gap-1 col-gap-6 und ein Flex-Container"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird ab der angegebenen Breite und breiter ausgeführt. Ändern Sie die Fensterbreite: die Abstände wachsen ab der Breite `md` und erneut ab der Breite `lg`.

:::example {id="utilities/grid-and-flexbox-utilities/gap-responsive" label="gap-1/4 md:gap-2 lg:gap-6"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `gap-{Wert}` | `gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-x-{Wert}` | `column-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-y-{Wert}` | `row-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:gap-0`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; ab lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; ab lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; ab lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); ab lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); ab lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); ab lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); ab lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); ab lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); ab lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); ab lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); ab lg: var(--sf-e0)` |

In CSS wird der Schrägstrich im Namen mit einem Backslash maskiert: `var(--sf-space-1\/4)`.

## Anwendung

### Skala

Die Stufen nehmen die Werte aus den Tokens `--sf-space-*`. Mit der Breite `lg` sind die meisten Stufen größer.

| Klasse | Bis `lg` | Ab `lg` |
| :--- | ---: | ---: |
| `gap-0` | 0 | 0 |
| `gap-1/4` | 4px | 4px |
| `gap-1/3` | 8px | 8px |
| `gap-1/2` | 8px | 12px |
| `gap-1` | 12px | 16px |
| `gap-2` | 16px | 20px |
| `gap-3` | 16px | 24px |
| `gap-4` | 24px | 32px |
| `gap-5` | 32px | 40px |
| `gap-6` | 32px | 48px |
| `gap-7` | 40px | 64px |
| `gap-8` | 48px | 80px |

Die Werte sind angegeben bei `1rem = 16px`. Bis zur Breite `lg` stimmen die benachbarten Stufen `1/3` und `1/2`, `2` und `3`, `5` und `6` überein.

### Allgemeiner Intervall und einzelne Achse

Ein spezieller Klasseneinsatz ist stärker als der allgemeine: `gap-1 col-gap-6` gibt zwischen den Zeilen eine Stufe `1` und zwischen den Spalten eine Stufe `6`, unabhängig von der Reihenfolge der Klassen. Setzen Sie keine zwei Klassen derselben Achse mit unterschiedlichen Werten, z. B. `col-gap-2 col-gap-6`.

```html
<div class="grid grid-col-3 gap-2 row-gap-4">
  <!-- Säulen über Stufe 2, Zeilen über die Stufe 4 -->
</div>
```

### Andere Namen

- `g-*` — das gleiche wie `gap-*`.
- `gap-x-*` und `g-x-*` sind das Gleiche wie `col-gap-*`.
- `gap-y-*` und `g-y-*` sind das Gleiche wie `row-gap-*`.

In der Markierung schreiben Sie `gap-*`, `col-gap-*` und `row-gap-*`.

## Einschränkungen

- Der Abstand ist nur zwischen den Elementen. Abstand von den Rändern des Containers wird durch Klassen für den inneren Abstand `p-*` festgelegt.
- Negative Werte existieren nicht. Intervalle sind unabhängig von der Schriftrichtung und gleich bei `dir="rtl"`.
- `col-gap-*` legt `column-gap` fest und wirkt ebenfalls auf den Abstand zwischen den Spalten eines mehrspaltigen Textes.

## Siehe auch

- [Spaltendefinition für Grid](/de/utilities/grid/grid-template-columns/)
- [Elemente verschieben](/de/utilities/flex/flex-wrap/)
- [Abstände](/de/guide/size-and-type/spacing/)
