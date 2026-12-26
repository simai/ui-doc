---
title: "Umbrüche innerhalb eines Elements"
description: "Ermöglicht oder verbietet die Aufteilung eines Elements zwischen Spalten oder Seiten."
---

# Umbrüche innerhalb eines Elements

Die Klassen `break-inside-*` definieren die Eigenschaft `break-inside`: sie erlauben oder verbieten, dass ein Element zwischen Spalten oder Seiten aufgeteilt wird. Verwenden Sie sie für Karten, Tabellen und Abbildungen in einem mehrspaltigen Block ([`layout-col-*`](/de/utilities/layout-break/column/)) sowie beim Druck, um sicherzustellen, dass der Block als Ganzes bleibt.

## Beispiel

### Ganze Karte

Ohne Klasse ist die Karte 2 in Spalten aufgeteilt. Sie wird von `break-inside-avoid` oder `break-inside-avoid-column` ganz in die nächste Spalte überführt.

:::example {id="utilities/layout-break/break-inside" label="break-inside-avoid und break-inside-avoid-column"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `break-inside-auto` | `-webkit-column-break-inside: auto; -moz-column-break-inside: auto; break-inside: auto` | — |
| `break-inside-avoid` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid` | — |
| `break-inside-avoid-page` | `break-inside: avoid-page` | — |
| `break-inside-avoid-column` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid-column` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:break-inside-auto`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Anzeigetyp wählen

- `break-inside-avoid` — teilen Sie den Element nicht zwischen den Spalten oder Seiten auf.
- `break-inside-avoid-column` — nicht zwischen den Spalten teilen; beim Druck kann die Seite den Elemente schneiden.
- `break-inside-avoid-page` — nicht zwischen Seiten bei der Druckung aufteilen; das Element kann in Spalten aufgeteilt werden.
- `break-inside-auto` — Browser-Lösung; das Element verhält sich ohne Klasse.

### Karten in Spalten

```html
<div class="layout-col-3">
  <article class="break-inside-avoid">Kartenansicht 1</article>
  <article class="break-inside-avoid">Kartenansicht 2</article>
  <article class="break-inside-avoid">Kartenansicht 3</article>
</div>
```

### Tabelle beim Drucken

```html
<table class="break-inside-avoid-page">
  <!-- Zeilen der Tabelle -->
</table>
```

## Einschränkungen

- Klassen funktionieren nur innerhalb eines mehrspaltigen Blocks oder beim Druck.
- Verbot des Zerschneidens – Bitte an den Browser: Ein Element oberhalb der Spalte oder der Seite wird dennoch geschnitten.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Umbruch vor einem Element](/de/utilities/layout-break/break-before/)
- [Spalte ](/de/utilities/layout-break/break-after/) wird unterbrochen
- [Säulen](/de/utilities/layout-break/column/)
