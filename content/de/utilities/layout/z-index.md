---
title: "Stapelreihenfolge mit z-index"
description: "Legt fest, welches von mehreren sich überlagernden positionierten Elementen im Vordergrund liegt."
---

# Stapelreihenfolge mit z-index

Die Klassen `z-*` bestimmen die Stapelreihenfolge. Überlagern sich positionierte Elemente, erscheint das mit dem höheren Wert im Vordergrund. Damit können Sie innerhalb eines Blocks zum Beispiel ein Abzeichen über eine Karte oder eine fixierte Leiste über den Inhalt legen.

## Beispiel

Drei Ebenen liegen im selben positionierten Block. Oben liegt `z-2`, darunter `z-1` und ganz unten `z-0`, obwohl das letzte Element im Markup zuletzt steht.

:::example {id="utilities/layout/z-index" label="Stapelreihenfolge"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `z-auto` | `z-index: auto` | — |
| `z--1` | `z-index: var(--sf-z-index--1)` | — |
| `z-1` | `z-index: var(--sf-z-index-1)` | — |
| `z-2` | `z-index: var(--sf-z-index-2)` | — |
| `z-3` | `z-index: var(--sf-z-index-3)` | — |
| `z-4` | `z-index: var(--sf-z-index-4)` | — |
| `z-5` | `z-index: var(--sf-z-index-5)` | — |
| `z-6` | `z-index: var(--sf-z-index-6)` | — |
| `z-7` | `z-index: var(--sf-z-index-7)` | — |
| `z-8` | `z-index: var(--sf-z-index-8)` | — |
| `z-9` | `z-index: var(--sf-z-index-9)` | — |
| `z-0` | `z-index: var(--sf-z-index-0)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:z-auto`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-z-index--1` | `-1` |
| `--sf-z-index-1` | `10` |
| `--sf-z-index-2` | `20` |
| `--sf-z-index-3` | `30` |
| `--sf-z-index-4` | `40` |
| `--sf-z-index-5` | `50` |
| `--sf-z-index-6` | `60` |
| `--sf-z-index-7` | `70` |
| `--sf-z-index-8` | `80` |
| `--sf-z-index-9` | `90` |
| `--sf-z-index-0` | `0` |

## Verwendung

### Ein Element vor seinen Nachbarn anzeigen

Setzen Sie die Klasse auf ein positioniertes Element (`relative`, `absolute`, `fixed`, `sticky`) oder auf ein Flex- bzw. Grid-Element.

```html
<div class="relative">
  <img src="product.jpg" alt="Sessel „Komfort“">
  <span class="absolute top-0 inline-end-0 z-1">Rabatt 20 %</span>
</div>
```

### Hinter dem Inhalt platzieren

`z--1` platziert das Element unter seinen Nachbarn im selben Stapelkontext, etwa als dekorativen Hintergrund hinter Text.

### Ebenen auf einen Block beschränken

Die Werte werden nur innerhalb desselben Stapelkontexts verglichen. Setzen Sie [`isolate`](/de/utilities/layout/isolation/) auf einen Block, damit seine internen Ebenen unabhängig von den übrigen Ebenen der Seite angeordnet werden.

## Einschränkungen

- Außerhalb von Flex- und Grid-Layouts hat `z-index` auf statisch positionierte Elemente keine Wirkung.
- Ein hoher Wert hebt ein Element nicht aus seinem Stapelkontext heraus. Das Kind eines Blocks mit `z-1` kann daher nicht über einem benachbarten Block mit `z-2` liegen.
