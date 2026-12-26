---
title: "Umbruch vor einem Element"
description: "Legt fest, ob das Element eine neue Spalte oder Seite beginnt."
---

# Umbruch vor einem Element

Die Klassen `break-before-*` definieren die Eigenschaft `break-before`: sie erlauben, verbieten oder verlangen, dass eine Spalte oder eine Seite vor dem Element unterbrochen wird. Verwenden Sie sie in einem mehrspaltigen Block ([`layout-col-*`](/de/utilities/layout-break/column/)) und bei der Druckung, wenn der Abschnitt mit einer neuen Spalte oder Seite beginnen muss.

## Beispiel

### Bruch einer Säule

Die Spalte links wird automatisch ausgefüllt; rechts steht auf Element 2 der Wert `break-before-column` und beginnt somit die zweite Spalte gemeinsam mit allen folgenden Elementen.

:::example {id="utilities/layout-break/break-before" label="break-before-column"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `break-before-auto` | `-webkit-column-break-before: auto; -moz-column-break-before: auto; break-before: auto` | — |
| `break-before-avoid` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid` | — |
| `break-before-all` | `-webkit-column-break-before: all; -moz-column-break-before: all; break-before: all` | — |
| `break-before-avoid-page` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid-page` | — |
| `break-before-page` | `-webkit-column-break-before: page; -moz-column-break-before: page; break-before: page` | — |
| `break-before-left` | `-webkit-column-break-before: left; -moz-column-break-before: left; break-before: left` | — |
| `break-before-right` | `-webkit-column-break-before: right; -moz-column-break-before: right; break-before: right` | — |
| `break-before-column` | `-webkit-column-break-before: column; -moz-column-break-before: column; break-before: column` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:break-before-auto`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Textspalten

`break-before-column` beginnt mit dem Element eine neue Spalte, selbst wenn im vorherigen Element noch Platz vorhanden ist.

```html
<div class="layout-col-2">
  <section>Erste Teil</section>
  <section class="break-before-column">Zweite Teil – mit einer neuen Spalte</section>
</div>
```

### Drucken

`break-before-page` beginnt den Element auf einer neuen Seite. `break-before-left` und `break-before-right` fügen eine oder zwei Seiten hinzu, sodass das Element die linke oder rechte Seite beginnt – bei doppelseitiger Druckung. `break-before-all` trennt alle eingebetteten Bereiche sofort: Spalte und Seite. Die Aktion ist im Vorschaubild des Drucks sichtbar.

```html
<section>Kapitel 1</section>
<section class="break-before-page">Kapitel 2 — von einer neuen Seite</section>
```

### Verbot des Abbruchs

`break-before-avoid` bittet um keine Unterbrechung der Spalte oder der Seite vor dem Element – beispielsweise vor der Unterschrift zu einem Bild. `break-before-avoid-page` verbietet ausschließlich die Unterbrechung der Seite. `break-before-auto` gibt die Entscheidung dem Browser zurück.

```html
<figure>
  <img src="chart.png" alt="Zeitplan">
  <figcaption class="break-before-avoid">Unterschrift zum Diagramm</figcaption>
</figure>
```

## Einschränkungen

- Klassen wirken nur innerhalb eines Multikolonnenblocks oder beim Drucken; im Flex- und Grid-Container gibt es keinen Break.
- Verbot des Spaltens – Bitte an den Browser: Wenn ein Element nicht Platz findet, wird der Spalt trotzdem erfolgen. Die Unterstützung von `avoid` in Spalten ist bei Browsern unvollständig.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Spalte ](/de/utilities/layout-break/break-after/) wird unterbrochen
- [Spaltung innerhalb des Elements](/de/utilities/layout-break/break-inside/)
- [Säulen](/de/utilities/layout-break/column/)
- [Elemente im Drucklayout anzeigen](/de/utilities/print/display-print/)
