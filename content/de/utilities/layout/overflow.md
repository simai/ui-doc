---
title: "Überlauf von Inhalten"
description: "Bestimmt, ob überstehende Inhalte sichtbar bleiben, abgeschnitten werden oder sich scrollen lassen."
---

# Überlauf von Inhalten

Die Klassen `overflow-*` setzen `overflow` für beide Achsen oder `overflow-x` bzw. `overflow-y` für eine einzelne Achse. Verwenden Sie sie für Bereiche mit begrenzter Höhe oder Breite, etwa Listen, Tabellen, Panels und Karten, deren Inhalt größer als die verfügbare Fläche werden kann.

## Beispiel

### Beide Achsen

Alle Beispiele haben dieselbe Höhe und enthalten denselben Text. Über jedem Beispiel steht die verwendete Klasse.

:::example {id="utilities/layout/overflow" label="overflow-visible, overflow-hidden, overflow-auto und overflow-scroll"}
:::

### Eine Achse

Klassen mit `-x-` und `-y-` steuern jeweils eine Achse. Im Beispiel scrollt eine breite Zeile horizontal und eine Liste vertikal.

:::example {id="utilities/layout/overflow-axis" label="overflow-x-* und overflow-y-*"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `overflow-auto` | `overflow: auto` | — |
| `overflow-hidden` | `overflow: hidden` | — |
| `overflow-visible` | `overflow: visible` | — |
| `overflow-scroll` | `overflow: scroll` | — |
| `overflow-x-auto` | `overflow-x: auto` | — |
| `overflow-y-auto` | `overflow-y: auto` | — |
| `overflow-x-hidden` | `overflow-x: hidden` | — |
| `overflow-y-hidden` | `overflow-y: hidden` | — |
| `overflow-x-visible` | `overflow-x: visible` | — |
| `overflow-y-visible` | `overflow-y: visible` | — |
| `overflow-x-scroll` | `overflow-x: scroll` | — |
| `overflow-y-scroll` | `overflow-y: scroll` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:overflow-auto`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

### Den passenden Wert wählen

- `overflow-visible` ist der Standardwert. Der Inhalt kann über die Grenzen des Elements hinausragen und benachbarte Elemente überdecken.
- `overflow-hidden` schneidet überstehenden Inhalt ab und blendet die Scrollleisten aus. Das eignet sich für Karten mit Bildern und abgerundeten Ecken oder zum Beschneiden dekorativer Ebenen.
- Mit `overflow-auto` erscheint die Scrollleiste nur, wenn der Inhalt nicht in den verfügbaren Bereich passt. Dies eignet sich für die meisten scrollbaren Bereiche.
- Mit `overflow-scroll` bleibt Platz für eine Scrollleiste reserviert, auch wenn der gesamte Inhalt in den Bereich passt. Ändert sich der Inhalt, springt das Layout daher nicht. Systeme mit überlagerten Scrollleisten, etwa macOS in der Standardeinstellung, zeigen die Leiste nur während des Scrollens.

### Breite Tabelle horizontal scrollen

```html
<div class="overflow-x-auto">
  <table class="w-full">…</table>
</div>
```

### Scrollbarer Bereich mit fester Höhe

```html
<ul class="h-f4 overflow-y-auto">…</ul>
```

### Scrollen je nach Bildschirmbreite

Mit einem Breakpoint-Präfix wirkt die Klasse ab der angegebenen Breite:

```html
<div class="overflow-x-auto md:overflow-visible"></div>
```

## Einschränkungen

- Wenn eine Achse nicht auf `visible` steht, berechnet der Browser `visible` auf der anderen Achse als `auto`. Die Kombination `overflow-x-hidden overflow-y-visible` ermöglicht vertikales Scrollen und verhindert, dass der Inhalt sichtbar über den Rand hinausragt.
- Beschneiden und Scrollen zeigen erst bei begrenzter Größe eine Wirkung. Geben Sie dem Bereich eine Höhe oder Breite.
- Enthält ein scrollbarer Bereich keine fokussierbaren Elemente, machen Sie den Bereich selbst per Tastatur zugänglich. Ergänzen Sie `tabindex="0"` und eine zugängliche Bezeichnung.
- Jeder Wert außer `overflow-visible` schneidet Schatten und überstehende Teile von Kindelementen an der Elementgrenze ab. Das betrifft auch absolut positionierte Tooltips und Menüs.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Scrollverhalten](/de/utilities/overscroll/overscroll-behavior/)
- [Text abschneiden](/de/utilities/typography/text-overflow/)
- [Seitenverhältnis](/de/utilities/layout/aspect-ratio/)
