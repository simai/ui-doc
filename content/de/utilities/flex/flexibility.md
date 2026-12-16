---
title: "Flexibilität von Elementen"
description: "Eine Klasse bestimmt, ob das Flex-Element wächst, komprimiert wird und ab welcher Größe es beginnt."
---

# Flexibilität von Elementen

Die Klassen `flex-*` setzen mit der Kurzschreibweise `flex` gleichzeitig Wachstumsfaktor, Schrumpffaktor und Basisgröße eines Flex-Elements. Für gängige Kombinationen ersetzt eine solche Klasse die einzelnen Klassen `grow`, `shrink` und `basis-*`.

## Beispiel

### Wachstum

Drei Elemente mit unterschiedlicher Textlänge, jeder hat eine Klasse. Die Elemente mit `flex-1` weisen gleiche Breite auf, die mit `flex-auto` sind länger und bleiben breiter, die mit `flex-initial` wachsen nicht aus und der Platz bleibt frei.

:::example {id="utilities/flex/flexibility" label="flex-1, flex-auto und flex-initial"}
:::

### Kompression

Der Container ist breiter als die Elemente zusammen. Das Element mit `flex-none` oder `flex-content` behält die Breite seines Textes, das Element mit `flex-initial` wird komprimiert und springt auf die nächste Zeile.

:::example {id="utilities/flex/flexibility-none" label="flex-none, flex-content und flex-initial in einem schmalen Container"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `flex-1` | `flex: 1 1 0%` | — |
| `flex-auto` | `flex: 1 1 auto` | — |
| `flex-content` | `flex: 1 0 auto` | — |
| `flex-initial` | `flex: 0 1 auto` | — |
| `flex-none` | `flex: none` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:flex-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

| Klasse | Wächst | Es wird komprimiert. | Beginnt mit |
| :--- | :--- | :--- | :--- |
| `flex-1` | ja | ja | Null — Elemente teilen den Platz gleichmäßig. |
| `flex-auto` | ja | ja | seiner Ausgangsgröße |
| `flex-content` | ja | nein | seiner Ausgangsgröße |
| `flex-initial` | nein | ja | seiner Ausgangsgröße |
| `flex-none` | nein | nein | seiner Ausgangsgröße |

`flex-initial` wiederholt den Standardwert für das Flex-Element; die Klasse ist erforderlich, um ihn bei einer anderen Bildschirmbreite zurückzugeben.

### Spalten gleicher Breite

```html
<div class="flex gap-2">
  <div class="flex-1">Säule</div>
  <div class="flex-1">Spalte mit langem Text</div>
  <div class="flex-1">Säule</div>
</div>
```

### Seitenleiste und Hauptbereich

```html
<div class="flex gap-2">
  <aside class="flex-none w-g0">Feste Breitenleiste</aside>
  <main class="flex-1 min-w-0">Hauptbereich</main>
</div>
```

## Einschränkungen

- Klassen gelten nur für direkten Nachfolger des Flex-Container.
- `flex-1` macht den Element nicht automatisch zu dem längsten Wort oder Bild; fügen Sie dazu `min-w-0` hinzu.
- `flex` auf dieser Seite – der Wert der Eigenschaft des Elements. Die Klasse `flex`, die das Element zu einem flexiblen Container macht, wird auf der Seite [Anzeige des Elements](/de/utilities/layout/display/) beschrieben.

## Siehe auch

- [Dehngeschwindigkeit der Bauteile ](/de/utilities/flex/flex-grow/)
- [Kompressibilität](/de/utilities/flex/flex-shrink/)
- [Grundgröße](/de/utilities/flex/flex-basis/)
- [Anzeigetyp eines Elements](/de/utilities/layout/display/)
