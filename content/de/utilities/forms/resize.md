---
title: "Größe durch Ziehen ändern"
description: "Ermöglicht oder verbietet dem Benutzer das Ziehen der Textbereichs- und Blockscheibe an der Ecke."
---

# Größe durch Ziehen ändern

Die Klassen `resize-*` setzen `resize`. Damit bestimmen Sie, ob und in welche Richtung der Benutzer ein Element an seinem Größenänderungsgriff ziehen kann.

## Beispiel

### Textfeld

Ziehen Sie den Eckenpunkt im unteren rechten Feld. Unter jedem Feld befindet sich eine Klasse.

:::example {id="utilities/forms/resize" label="resize, resize-x, resize-y, resize-none"}
:::

### Block

Ein normaler Block dehnt sich nur dann, wenn ihm ein `overflow` mit einem Wert, der nicht `visible` ist, zugewiesen ist. Ohne ihn gibt es keine Winkel.

:::example {id="utilities/forms/resize-block" label="resize am Block mit und ohne overflow-auto"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `resize-none` | `--sf-resize: none; resize: var(--sf-resize)` | — |
| `resize-y` | `--sf-resize: vertical; resize: var(--sf-resize)` | — |
| `resize-x` | `--sf-resize: horizontal; resize: var(--sf-resize)` | — |
| `resize` | `--sf-resize: both; resize: var(--sf-resize)` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

| Klasse | Richtung |
| :--- | :--- |
| `resize` | beiden Achsen hinweg |
| `resize-y` | nur in Bezug auf die Höhe |
| `resize-x` | nur in Bezug auf die Breite |
| `resize-none` | Ziehen ist nicht erlaubt. |

Die Textfelder in einem Formular werden üblicherweise in der Höhe verlängert: die Breite wird von dem Formulargitter bestimmt.

```html
<textarea class="resize-y w-full" rows="4"></textarea>
```

Die Klasse schreibt den ausgewählten Wert in die Variable `--sf-resize` auf dem Element selbst und liest ihn danach dort ab.

## Einschränkungen

- Dem Block, außer der Klasse, benötigt [`overflow-*`](/de/utilities/layout/overflow/) mit dem Wert `auto`, `hidden` oder `scroll`; bei `textarea` ist es bereits vorhanden.
- Ein Element mit `resize-x` oder `resize` kann breiter als der Elterncontainer sein. Beschränken Sie die Breite mit der Klasse `max-w-*`.
- Der Winkel für das Ziehen mit der Maus ist in nicht allen mobilen Browsern vorhanden.
- Diese Klassen unterstützen keine Präfixe für Breakpoints oder Zustände.

## Siehe auch

- [Überschreitung des Elements](/de/utilities/layout/overflow/)
- [Eingabefelder](/de/components/forms/inputs/)
