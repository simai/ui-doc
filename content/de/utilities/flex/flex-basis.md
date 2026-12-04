---
title: "Basisgröße von Flex-Elementen"
description: "Legt die Größe des Flex-Elements fest, bevor der Container den freien Raum verteilt oder die Elemente zusammenzieht."
---

# Basisgröße von Flex-Elementen

Die Klassen `basis-*` setzen `flex-basis`, die Ausgangsgröße eines Flex-Elements auf der Hauptachse. Der Browser verteilt den verbleibenden Platz auf Grundlage dieser Größe.

## Beispiel

### Anteile

Die Anteil wird aus der Breite des Containers berechnet. Die Beschriftung über dem Beispiel – Klassen der Zeilenelemente.

:::example {id="utilities/flex/flex-basis" label="Bruchteile: Hälften, Drittel, Viertel und Zwölftel"}
:::

### Prozente

`basis-1` … `basis-100` bestimmen den Prozentsatz der Containerbreite mit einem Schritt von einem Prozent.

:::example {id="utilities/flex/flex-basis-percent" label="basis-10, basis-25, basis-50, basis-75, basis-100"}
:::

### auto, 0 und px

Bei `grow` nehmen beide Elemente das freie Platzraum. Bei `basis-auto` beginnen sie mit der Breite ihres Textes, weshalb das längere Element breiter bleibt; bei `basis-0` beginnen sie bei Null und teilen den Platz gleichmäßig.

:::example {id="utilities/flex/flex-basis-auto" label="basis-auto, basis-0 und basis-px"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird ab der angegebenen Breite und breiter ausgeführt. Ändern Sie die Fensterbreite: auf einem engen Bildschirm werden die Elemente pro Zeile einzeln angeordnet, ab der Breite `md` werden zwei pro Zeile angezeigt, im zweiten Beispiel ab der Breite `lg` vier pro Zeile.

:::example {id="utilities/flex/flex-basis-responsive" label="Basisgröße je nach Bildschirmbreite"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `basis-auto` | `flex-basis: auto` | — |
| `basis-1/2` | `flex-basis: 50%` | — |
| `basis-1/3` | `flex-basis: 33.333333%` | — |
| `basis-2/3` | `flex-basis: 66.666667%` | — |
| `basis-1/4` | `flex-basis: 25%` | — |
| `basis-3/4` | `flex-basis: 75%` | — |
| `basis-1/5` | `flex-basis: 20%` | — |
| `basis-2/5` | `flex-basis: 40%` | — |
| `basis-3/5` | `flex-basis: 60%` | — |
| `basis-4/5` | `flex-basis: 80%` | — |
| `basis-1/6` | `flex-basis: 16.666667%` | — |
| `basis-5/6` | `flex-basis: 83.333333%` | — |
| `basis-1/12` | `flex-basis: 8.333333%` | — |
| `basis-5/12` | `flex-basis: 41.666667%` | — |
| `basis-7/12` | `flex-basis: 58.333333%` | — |
| `basis-11/12` | `flex-basis: 91.666667%` | — |
| `basis-full` | `flex-basis: 100%` | — |
| `basis-px` | `flex-basis: 1px` | — |
| `basis-0` | `flex-basis: 0` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:basis-auto`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- Anteile `basis-1/2` … `basis-11/12` – für die Ausrichtung pro Spalte: Halbe, Drittel, Viertel, Sechstel und Zwölftel.
- Prozente `basis-1` … `basis-100` – wenn der benötigten Anteil nicht in der Skala vorhanden ist.
- `basis-auto` — die Größe wird aus `width` oder dem Inhalt entnommen.
- `basis-0` teilt gemeinsam mit `grow` das freie Platzraum gleichmäßig, unabhängig vom Inhalt; das gleiche gilt für [`flex-1`](/de/utilities/flex/flexibility/).
- `basis-full` und `basis-1/1` — die gesamte Breite des Containers: das Element belegt eine eigene Zeile im Container mit Umbruch.

### Spalten mit Zeilenumbruch

Die Basis arbeitet gemeinsam mit `flex-wrap`: Elemente mit `basis-full` werden einzeln angeordnet, während Elemente mit der Breitenvorlage mehrere pro Zeile angeordnet werden.

```html
<div class="flex flex-wrap">
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Kartenansicht</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Kartenansicht</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Kartenansicht</div>
</div>
```

## Einschränkungen

- Grundgröße ist die ursprüngliche Größe, nicht die endgültige. Wenn `flex-shrink` die Kompression erlaubt und Platz nicht verfügbar ist, wird das Element bereits; wenn `flex-grow` die Erweiterung erlaubt, wird es breiter. Die Summe der Anteile zusammen mit `gap` überschreitet die Breite des Containers, weshalb die Elemente mit `basis-1/2` und der Abstand dazwischen komprimiert werden.
- In einem Flex-Container mit `flex-col` verläuft die Hauptachse vertikal. Die Basisgröße legt hier die Höhe des Elements fest.
- `basis-0` macht den Element nicht sofort zu seinem minimalen Inhalt: ein langes Wort oder ein Bild hält die Breite.

## Siehe auch

- [Flexibles Größenverhalten](/de/utilities/flex/flexibility/)
- [Dehngeschwindigkeit der Bauteile ](/de/utilities/flex/flex-grow/)
- [Kompressibilität](/de/utilities/flex/flex-shrink/)
- [Elemente verschieben](/de/utilities/flex/flex-wrap/)
