---
title: "Alle Elemente auf beiden Achsen ausrichten"
description: "Ein Klassenteil aligniert die Netzzeilen in den Zellen sowohl horizontal als auch vertikal."
---

# Alle Elemente auf beiden Achsen ausrichten

Die Klassen `items-*` setzen `place-items`, die Kurzschreibweise für `align-items` und `justify-items`. Mit `items-center` zentrieren Sie die Grid-Elemente jeweils innerhalb ihrer eigenen Zelle.

## Beispiel

### Werte

Gitter mit drei Spalten der angegebenen Höhe. Beschriftung über dem Muster – Containerklasse.

:::example {id="utilities/grid-and-flexbox-utilities/place-items" label="items-start, items-center, items-end, items-stretch"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `items-start` | `align-items: start; justify-items: start; place-items: start` | — |
| `items-end` | `align-items: end; justify-items: end; place-items: end` | — |
| `items-center` | `align-items: center; justify-items: center; place-items: center` | — |
| `items-stretch` | `align-items: stretch; justify-items: stretch; place-items: stretch` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:items-start`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `items-start`, `items-center`, `items-end` — Elemente ihrer Größe am Anfang, im Zentrum oder am Ende der Zelle entlang beider Achsen.
- `items-stretch` — Elemente für die ganze Zelle; Standardwert der Gitter.

### Symbole in der Mitte der Zellen

```html
<div class="grid grid-col-4 auto-rows-fr items-center gap-1">
  <img src="1.svg" alt="Erster">
  <img src="2.svg" alt="Zweiter">
  <img src="3.svg" alt="Dritter">
  <img src="4.svg" alt="Viertel">
</div>
```

Entlang einer Achse werden die Klassen [`items-cross-*`](/de/utilities/grid-and-flexbox-utilities/align-items/) und [`items-main-*`](/de/utilities/grid-and-flexbox-utilities/justify-items/) ausgerichtet.

## Einschränkungen

- Im flex-Container wirkt nur die vertikale Komponente: `flex items-center` aligniert die Elemente entlang der Querrichtung, wie `items-cross-center`. Entlang der Hauptachse werden die Elemente über Klassen [`justify-*`](/de/utilities/grid-and-flexbox-utilities/justify-content/) angeordnet.

## Siehe auch

- [Ausrichtung jedes Elements in den Zellen an der Querachse ](/de/utilities/grid-and-flexbox-utilities/align-items/)
- [Ausrichtung jedes Elements an der Hauptachse innerhalb der Zelle](/de/utilities/grid-and-flexbox-utilities/justify-items/)
- [Einzelnes Element einfügen](/de/utilities/grid-and-flexbox-utilities/place-self/)
