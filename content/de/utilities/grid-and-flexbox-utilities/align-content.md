---
title: "Inhalt auf der Querachse ausrichten"
description: "Stellt die Zeilen des flexiblen Containern mit Umbruch oder die Zeilen des Gitters entlang der Querrichtung bereit, wenn ausreichend Platz vorhanden ist und ein Überschuss besteht."
---

# Inhalt auf der Querachse ausrichten

Die Klassen `content-cross-*` setzen `align-content`. Sie verteilen die Zeilen eines mehrzeiligen Flex-Containers oder die Spuren eines Grids auf der Querachse, wenn freier Platz vorhanden ist.

## Beispiel

### Werte

Flex-Container mit `flex-wrap` angegebener Höhe: fünf Elemente in zwei Zeilen. Beschriftung über dem Beispiel – Klasse des Containern.

:::example {id="utilities/grid-and-flexbox-utilities/align-content" label="content-cross-start … content-cross-stretch"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `content-cross-start` | `align-content: flex-start` | — |
| `content-cross-end` | `align-content: flex-end` | — |
| `content-cross-center` | `align-content: center` | — |
| `content-cross-between` | `align-content: space-between` | — |
| `content-cross-around` | `align-content: space-around` | — |
| `content-cross-evenly` | `align-content: space-evenly` | — |
| `content-cross-stretch` | `align-content: stretch` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:content-cross-start`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `content-cross-start`, `content-cross-center`, `content-cross-end` — Zeilen an der Anfang, in der Mitte oder am Ende.
- `content-cross-between`, `content-cross-around`, `content-cross-evenly` — freier Abstand zwischen den Zeilen, wie bei [`justify-between`, `justify-around`, `justify-evenly`](/de/utilities/grid-and-flexbox-utilities/justify-content/).
- `content-cross-stretch` — die Zeilen werden gestreckt und teilen die Höhe; dieser Wert ist standardmäßig im Flex-Container definiert.

### Markierungen im Block der vorgegebenen Höhe

```html
<div class="flex flex-wrap content-cross-start gap-1 h-f0">
  <span>Marke</span>
  <span>Marke</span>
  <span>Marke</span>
</div>
```

## Einschränkungen

- Im flexiblen Container wirkt die Klasse nur in Kombination mit [`flex-wrap`](/de/utilities/flex/flex-wrap/) oder `flex-wrap-reverse`.
- Ein freier Höhenwert ist erforderlich: Bei einem Container ohne definierte Höhe beanspruchen die Zeilen die volle Höhe, und es gibt nichts, was ausgeglichen werden könnte.
- Klassen `content-cross-*` verschieben ganze Zeilen. Die Elemente innerhalb einer Zeile werden den Klassen [`items-cross-*`](/de/utilities/grid-and-flexbox-utilities/align-items/) zugeordnet.

## Siehe auch

- [Ausrichtung jedes Elements in den Zellen an der Querachse ](/de/utilities/grid-and-flexbox-utilities/align-items/)
- [Anordnung des Inhalts entlang beider Achsen](/de/utilities/grid-and-flexbox-utilities/place-content/)
- [Elemente verschieben](/de/utilities/flex/flex-wrap/)
