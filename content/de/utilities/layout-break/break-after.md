---
title: "Umbruch nach einem Element"
description: "Legt fest, ob nach dem Element eine neue Spalte oder eine neue Seite beginnt."
---

# Umbruch nach einem Element

Die Klassen `break-after-*` definieren die Eigenschaft `break-after`: sie erlauben, verbieten oder verlangen, dass eine Spalte oder eine Seite direkt nach dem Element abgebrochen wird. Verwenden Sie sie in einem mehrspaltigen Block ([`layout-col-*`](/de/utilities/layout-break/column/)) und bei der Druckung, wenn der Abschnitt eine Spalten- oder Seitenablage erfordert.

## Beispiel

### Bruch einer Säule

Die Linkspfeiler werden selbst gefüllt; rechts nach dem Element 2 steht `break-after-column`, und das Element 3 beginnt die zweite Spalte.

:::example {id="utilities/layout-break/break-after" label="break-after-column"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `break-after-auto` | `-webkit-column-break-after: auto; -moz-column-break-after: auto; break-after: auto` | — |
| `break-after-avoid` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid` | — |
| `break-after-all` | `-webkit-column-break-after: all; -moz-column-break-after: all; break-after: all` | — |
| `break-after-avoid-page` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid-page` | — |
| `break-after-page` | `-webkit-column-break-after: page; -moz-column-break-after: page; break-after: page` | — |
| `break-after-left` | `-webkit-column-break-after: left; -moz-column-break-after: left; break-after: left` | — |
| `break-after-right` | `-webkit-column-break-after: right; -moz-column-break-after: right; break-after: right` | — |
| `break-after-column` | `-webkit-column-break-after: column; -moz-column-break-after: column; break-after: column` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:break-after-auto`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Textspalten

`break-after-column` beendet die Spalte nach dem Element: Das nächste Element beginnt eine neue Spalte, selbst wenn noch Platz in der aktuellen Spalte vorhanden ist.

```html
<div class="layout-col-2">
  <section class="break-after-column">Erste Teil</section>
  <section>Zweite Teil – mit einer neuen Spalte</section>
</div>
```

### Drucken

`break-after-page` beginnt eine neue Seite nach dem Element. `break-after-left` und `break-after-right` fügen eine oder zwei Seiten hinzu, sodass die nächste Seite links oder rechts liegt – bei doppelseitiger Druckung. `break-after-all` trennt alle eingebetteten Bereiche sofort: die Spalte und die Seite. Die Aktion ist im Vorschaubild des Drucks sichtbar.

```html
<section class="break-after-page">Kapitel 1</section>
<section>Kapitel 2 — von einer neuen Seite</section>
```

### Verbot des Abbruchs

`break-after-avoid` bittet um keine Unterbrechung der Spalte oder der Seite nach dem Element – beispielsweise nach einem Überschrift –, damit das Element nicht ohne Text bleibt. `break-after-avoid-page` verbietet ausschließlich die Unterbrechung der Seite. `break-after-auto` gibt der Browser die Entscheidung zurück.

```html
<h2 class="break-after-avoid">Abschnittsüberschrift</h2>
<p>Erster Absatz des Abschnitts</p>
```

## Einschränkungen

- Klassen wirken nur innerhalb eines Multikolonnenblocks oder beim Drucken; im Flex- und Grid-Container gibt es keinen Break.
- Verbot des Spaltens – Bitte an den Browser: Wenn ein Element nicht Platz findet, wird der Spalt trotzdem erfolgen. Die Unterstützung von `avoid` in Spalten ist bei Browsern unvollständig.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Umbruch vor einem Element](/de/utilities/layout-break/break-before/)
- [Spaltung innerhalb des Elements](/de/utilities/layout-break/break-inside/)
- [Säulen](/de/utilities/layout-break/column/)
- [Elemente im Drucklayout anzeigen](/de/utilities/print/display-print/)
