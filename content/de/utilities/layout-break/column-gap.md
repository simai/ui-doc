---
title: "Abstand zwischen Textspalten"
description: "Gibt den Abstand zwischen den Spalten auf der Maßskala für Abstände an."
---

# Abstand zwischen Textspalten

Klassen `col-gap-*` definieren die Eigenschaft `column-gap` mit einem Wert aus der Skala der Abstande (`--sf-space-*`). Verwenden Sie sie, um Spalten in einem mehrspaltigen Block ([`layout-col-*`](/de/utilities/layout-break/column/)) oder in einem Grid- und Flex-Container zu trennen.

## Beispiel

### Skala

Drei Spalten mit unterschiedlichen Abständen. Der gestrichelte Strich zwischen den Spalten wurde nur als Beispiel gezeichnet; die Beschriftung über dem Beispiel zeigt die Intervallklasse.

:::example {id="utilities/layout-break/column-gap" label="Skala des interkollänen Abstands"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:col-gap-0`.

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

### Multikolumniger Text

```html
<div class="layout-col-2 col-gap-4">
  <!-- Absätze -->
</div>
```

### Gitter und Flex

`col-gap-*` ändert nur den Abstand zwischen den Spalten; der Abstand zwischen den Zeilen wird von `row-gap-*` oder dem allgemeinen `gap-*` festgelegt. In einem Fall klärt `col-gap-*` den allgemeinen `gap-*`: in `gap-8 col-gap-2` werden die Zeilen mit dem Schritt `8` und die Spalten mit dem Schritt `2` abgetrennt.

```html
<div class="grid grid-col-3 gap-8 col-gap-2">
  <!-- Grid-Elemente -->
</div>
```

### Bildschirmbreite

Ein Präfix der Klassebreite gilt ab der angegebenen Breite und größer.

```html
<div class="layout-col-2 col-gap-2 md:col-gap-6">
  <!-- Absätze -->
</div>
```

## Einschränkungen

- Die Linie zwischen den Spalten der Hilfsfunktion wird nicht gezeichnet.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Säulen](/de/utilities/layout-break/column/)
- [Spaltendefinition für Grid](/de/utilities/grid/grid-template-columns/)
