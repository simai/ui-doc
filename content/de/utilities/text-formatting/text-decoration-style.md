---
title: "Linienstil der Textdekoration"
description: "Zeichnet die Textlinie durchgezogen, doppelt, gepunktet, gestrichelt oder gewellt."
---

# Linienstil der Textdekoration

Diese Klassen verändern das Muster der Textlinie. Eine Wellenlinie kann einen Fehler kennzeichnen, eine gestrichelte Unterstreichung einen Begriff mit zusätzlicher Erläuterung.

## Beispiel

Derselbe Text ist mit unterschiedlichen Linienstilen unterstrichen. Über jedem Beispiel steht die verwendete Klasse.

:::example {id="utilities/text-formatting/text-decoration-style" label="Linienstile"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `decoration-solid` | `text-decoration-style: solid` | — |
| `decoration-double` | `text-decoration-style: double` | — |
| `decoration-dotted` | `text-decoration-style: dotted` | — |
| `decoration-dashed` | `text-decoration-style: dashed` | — |
| `decoration-wavy` | `text-decoration-style: wavy` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

Der Linienstil allein erzeugt keine Linie. Setzen Sie die Klasse auf einen Link oder auf ein Element mit `underline`, `overline` oder `line-through`. Die Linie ist standardmäßig durchgezogen. Mit `decoration-solid` stellen Sie diesen Stil wieder her.

```html
<abbr class="underline decoration-dotted" title="Cascading Style Sheets">CSS</abbr>
<span class="underline decoration-wavy decoration-error">Tippfehler</span>
```

## Einschränkungen

- Dünne gepunktete und gestrichelte Linien sind schwer erkennbar. Verwenden Sie mindestens die Linienstärke `decoration-2`.
- Vermitteln Sie die Bedeutung einer Linie zusätzlich zu ihrem Muster auf andere Weise.

## Siehe auch

- [Textdekoration](/de/utilities/text-formatting/text-decoration/)
- [Linienstärke](/de/utilities/text-formatting/text-formatting-thickness/)
- [Farbe der Textdekoration](/de/utilities/text-formatting/text-decoration-color/)
