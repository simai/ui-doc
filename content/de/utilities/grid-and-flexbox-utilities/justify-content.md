---
title: "Inhalt auf der Hauptachse ausrichten"
description: "Drückt Elemente eines flexiblen Containern oder einer Grid-Spalte an Anfang, Mitte oder Ende und verteilt das freie Platz zwischen ihnen."
---

# Inhalt auf der Hauptachse ausrichten

Die Klassen `justify-*` setzen `justify-content`. Damit verteilen Sie freien Platz auf der Hauptachse eines Flex-Containers oder auf der Inline-Achse eines Grids.

## Beispiel

### Werte

Drei Elemente in einem flexiblen Container. Die Überschrift über dem Beispiel – Klasse des Containers.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content" label="justify-start … justify-evenly"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wirkt die Breite ab der angegebenen Breite und größer. Ändern Sie die Fensterbreite: auf engen Bildschirmen werden die Elemente zentriert, ab der Breite `md` werden sie an den Rändern angeordnet.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content-responsive" label="justify-center md:justify-between"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `content-main-start` | `justify-content: flex-start` | — |
| `content-main-end` | `justify-content: flex-end` | — |
| `content-main-center` | `justify-content: center` | — |
| `content-main-between` | `justify-content: space-between` | — |
| `content-main-around` | `justify-content: space-around` | — |
| `content-main-evenly` | `justify-content: space-evenly` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:justify-start`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `justify-start`, `justify-center`, `justify-end` — Elemente an der Anfang, im Zentrum oder am Ende.
- `justify-between` — äußerste Elemente an den Rändern, der Rest wird gleichmäßig zwischen den Elementen verteilt.
- `justify-around` — jedem Element hat auf beiden Seiten dieselben Felder, weshalb die Kantenbereiche nur halb so groß sind wie der Abstand zwischen den Elementen.
- `justify-evenly` — gleiche Verteilung zwischen den Elementen und an den Rändern.

### Header: Logo links, Menü rechts

```html
<header class="flex justify-between items-cross-center">
  <a href="/">Logo</a>
  <nav>Menü</nav>
</header>
```

Die Hauptachse wird in Richtung: bei [`flex-col`](/de/utilities/flex/flex-direction/) werden die Klassen vertikal ausgerichtet. Die Ausrichtung entlang der zweiten Achse wird für die Klassen [`items-cross-*`](/de/utilities/grid-and-flexbox-utilities/align-items/) festgelegt; beides gemeinsam: [`start-start` … `end-end`](/de/utilities/grid-and-flexbox-utilities/flex-align/).

### Zweites Name

Jeder Klasse hat einen zweiten Namen: `content-main-start`, `content-main-center`, `content-main-end`, `content-main-between`, `content-main-around`, `content-main-evenly`. Die Werte sind identisch. In der Markierung schreiben Sie `justify-*`.

## Einschränkungen

- Klassen verteilen nur freie Platz. Wenn ein Element sich ausdehnt (`grow`, `flex-1`), ist kein freier Platz vorhanden, und die Klasse ändert nichts.
- `justify-start` und `justify-end` folgen der Richtung des Schreibens: bei `dir="rtl"` beginnt die Zeile rechts.

## Siehe auch

- [Ausrichtung jedes Elements in den Zellen an der Querachse ](/de/utilities/grid-and-flexbox-utilities/align-items/)
- [Gleichzeitiges Ausrichten an zwei Achsen](/de/utilities/grid-and-flexbox-utilities/flex-align/)
- [Anordnung des Inhalts entlang beider Achsen](/de/utilities/grid-and-flexbox-utilities/place-content/)
- [Anordnungsrichtung](/de/utilities/flex/flex-direction/)
