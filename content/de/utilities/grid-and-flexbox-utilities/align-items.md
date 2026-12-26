---
title: "Alle Elemente auf der Querachse ausrichten"
description: "Aligns all flex container or grid items along the cross-axis: to the start, center, end, to the baseline, or to the full height."
---

# Alle Elemente auf der Querachse ausrichten

Die Klassen `items-cross-*` setzen `align-items` am Container. Damit legen Sie gemeinsam für alle Flex- oder Grid-Elemente fest, wie sie auf der Querachse ausgerichtet werden.

## Beispiel

### Werte

Flex-Container mit festgelegter Höhe, zweite Komponente mit zwei Textzeilen. Beschriftung über dem Beispiel – Klasse des Containern.

:::example {id="utilities/grid-and-flexbox-utilities/align-items" label="items-cross-start, center, end, stretch"}
:::

### Grundlinie

Text unterschiedlicher Länge. Die Mittelpunkte der Elemente werden zentriert, die Zeilen innerhalb der Elemente werden an der Baseline ausgerichtet.

:::example {id="utilities/grid-and-flexbox-utilities/align-items-baseline" label="items-cross-center und items-cross-baseline"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `items-cross-start` | `align-items: start` | — |
| `items-cross-end` | `align-items: end` | — |
| `items-cross-center` | `align-items: center` | — |
| `items-cross-baseline` | `align-items: baseline` | — |
| `items-cross-stretch` | `align-items: stretch` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:items-cross-start`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `items-cross-stretch` — die Elemente werden Höhe der Zeile entlang gestreckt; Standardwert. Die Klasse ist erforderlich, um sie bei einer anderen Bildschirmbreite wiederherzustellen.
- `items-cross-start`, `items-cross-center`, `items-cross-end` — Elemente ihrer Höhe am Anfang, in der Mitte oder am Ende.
- `items-cross-baseline` — Zeilen mit Text auf einer Linie: Beschriftung neben einer großen Zahl, Felder mit Beschriftungen unterschiedlicher Größen.

### Icon und Beschriftung

```html
<a class="flex items-cross-center gap-1" href="/profile">
  <img class="w-c0 h-c0" src="profile.svg" alt="">
  Profil
</a>
```

Ein einzelner Element wird mit den Klassen [`self-cross-*`](/de/utilities/grid-and-flexbox-utilities/align-self/) ausgerichtet. Die Ausrichtung entlang beider Achsen wird mit den Klassen [`items-*`](/de/utilities/grid-and-flexbox-utilities/place-items/) festgelegt.

## Einschränkungen

- Bei [`flex-col`](/de/utilities/flex/flex-direction/) verläuft die Querachse horizontal. Die Klassen richten die Elemente daher in der Breite aus.
- `items-cross-stretch` dehnt ein Element nicht aus, das eine Höhe besitzt.

## Siehe auch

- [Ausrichten eines einzelnen Elements an der Querachse](/de/utilities/grid-and-flexbox-utilities/align-self/)
- [Ausrichten des Inhalts an der Hauptachse](/de/utilities/grid-and-flexbox-utilities/justify-content/)
- [Anordnung von Elementen entlang beider Achsen](/de/utilities/grid-and-flexbox-utilities/place-items/)
