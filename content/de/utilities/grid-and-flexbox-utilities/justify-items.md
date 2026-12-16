---
title: "Alle Elemente innerhalb ihrer Zellen auf der Hauptachse ausrichten"
description: "Aligns all grid elements horizontally within their cells."
---

# Alle Elemente innerhalb ihrer Zellen auf der Hauptachse ausrichten

Die Klassen `items-main-*` setzen `justify-items` am Grid-Container. Sie bestimmen, wie alle Elemente innerhalb ihrer jeweiligen Zelle auf der Inline-Achse ausgerichtet werden.

## Beispiel

### Werte

Gitter mit drei Spalten, Elemente mit Breite entsprechend ihrem Inhalt. Bezeichnung über dem Beispiel – Klassennamen des Containers.

:::example {id="utilities/grid-and-flexbox-utilities/justify-items" label="items-main-start, center, end, stretch"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `items-main-start` | `justify-items: start` | — |
| `items-main-end` | `justify-items: end` | — |
| `items-main-center` | `justify-items: center` | — |
| `items-main-stretch` | `justify-items: stretch` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:items-main-start`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `items-main-stretch` — Elemente, die die volle Breite der Zelle einnehmen; Standardwert. Die Klasse ist erforderlich, um sie bei einer anderen Bildschirmbreite anzuzeigen.
- `items-main-start`, `items-main-center`, `items-main-end` — Elemente ihrer Breite am Anfang, in der Mitte oder am Ende der Zelle.

### Knöpfe im Zentrum der Spalten

```html
<div class="grid grid-col-3 items-main-center gap-2">
  <button type="button">Einer</button>
  <button type="button">Zwei</button>
  <button type="button">Drei</button>
</div>
```

Einzelnen Element auszurichten erfolgt mit den Klassen [`self-main-*`](/de/utilities/grid-and-flexbox-utilities/justify-self/), beide Achsen gleichzeitig — [`items-*`](/de/utilities/grid-and-flexbox-utilities/place-items/).

## Einschränkungen

- Klassen funktionieren nur in der Gitterstruktur. Im flexiblen Container `justify-items` gilt dies nicht; entlang der Hauptachse werden dort die Elemente mit den Klassen [`justify-*`](/de/utilities/grid-and-flexbox-utilities/justify-content/) angeordnet.
- Die Zellenbegrenzung erfolgt in Richtung des Schreibens: bei `dir="rtl"` `items-main-start` wird sie rechtsbündig angeordnet.

## Siehe auch

- [Ausrichten eines einzelnen Elements in einer Zelle an der Hauptachse ](/de/utilities/grid-and-flexbox-utilities/justify-self/)
- [Ausrichtung jedes Elements in den Zellen an der Querachse ](/de/utilities/grid-and-flexbox-utilities/align-items/)
- [Anordnung von Elementen entlang beider Achsen](/de/utilities/grid-and-flexbox-utilities/place-items/)
